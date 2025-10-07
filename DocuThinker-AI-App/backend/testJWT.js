const jwt = require("jsonwebtoken");

const JWT_SECRET = "your_jwt_secret"; // Use the same as in your .env

// Generate a token
const token = jwt.sign({ userId: "12345" }, JWT_SECRET, { expiresIn: "1h" });
console.log("Generated JWT:", token);

// Verify the token
const decoded = jwt.verify(token, JWT_SECRET);
console.log("Decoded JWT:", decoded);
