
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your new admin password: ", async (password) => {
    try {
        if (password.length < 12) {
            console.log("Password must be at least 12 characters.");
            rl.close();
            return;
        }

        const hash = await bcrypt.hash(password, 12);
        const secret = crypto.randomBytes(48).toString("hex");

        console.log("\n========== ADMIN CREDENTIALS ==========");
        console.log("ADMIN_PASSWORD_HASH=" + hash);
        console.log("JWT_SECRET=" + secret);
        console.log("=======================================");

        console.log("\nCopy both values into your .env file.");
    } catch (error) {
        console.error("Error generating admin credentials:", error.message);
    } finally {
        rl.close();
    }
});
