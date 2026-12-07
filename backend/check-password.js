require("dotenv").config();
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your admin password: ", async (password) => {
    const match = await bcrypt.compare(
        password,
        process.env.ADMIN_PASSWORD_HASH
    );

    console.log(match ? "PASSWORD MATCH" : "PASSWORD DOES NOT MATCH");
    rl.close();
});