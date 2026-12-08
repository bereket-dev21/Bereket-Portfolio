
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const pool = require("./db");

const app = express();
// ADMIN TOKEN VERIFICATION
function verifyAdminToken(req, res, next) {
    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access denied. Login required."
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.username !== process.env.ADMIN_USERNAME) {
            throw new Error("Invalid admin");
        }

        req.admin = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
}

const corsOptions = {
    origin: [
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "https://bereket-dev21.github.io"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
    res.send("Bereket Portfolio Backend is Running!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Backend connected successfully!"
    });
});

// Database Connection Test
app.get("/api/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            success: true,
            message: "PostgreSQL connected successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// POST: Save Contact Message
app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email and message are required."
            });
        }

        const result = await pool.query(
            `INSERT INTO contact_messages
            (name, email, subject, message)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [name, email, subject || null, message]
        );

        res.status(201).json({
            success: true,
            message: "Your message was saved successfully!",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("DATABASE ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to save message."
        });
    }
});

// GET: Load All Contact Messages
app.get("/api/contact", verifyAdminToken, async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM contact_messages ORDER BY id DESC"
        );

        res.json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        console.error("FETCH ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to load contact messages."
        });
    }
});

// DELETE: Remove Contact Message
app.delete("/api/contact/:id", verifyAdminToken, async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM contact_messages WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        res.json({
            success: true,
            message: "Message deleted successfully!"
        });

    } catch (error) {
        console.error("DELETE ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete message."
        });
    }
});
// ADMIN LOGIN API
app.post("/api/admin/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required."
            });
        }

        if (username !== process.env.ADMIN_USERNAME) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        const token = jwt.sign(
            { username },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            success: true,
            message: "Admin login successful!",
            token
        });

    } catch (error) {
        console.error("Admin Login Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
