const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db"); // Import MySQL connection
const router = express.Router();

// User Signup Route
router.post("/signup", (req, res) => {
  const { username, email, password } = req.body;

  // Check if user already exists
  const checkUserQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkUserQuery, [email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0) return res.status(400).json({ message: "User already exists!" });

    // Hash Password
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return res.status(500).json({ error: err.message });

      // Insert User
      const insertUserQuery = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
      db.query(insertUserQuery, [username, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        res.status(201).json({ message: "User registered successfully!" });
      });
    });
  });
});

// User Login Route
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  const checkUserQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkUserQuery, [email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(400).json({ message: "User not found!" });

    const user = result[0];

    // Compare Password
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials!" });

      // Generate JWT Token
      const token = jwt.sign({ id: user.id }, "your_secret_key", { expiresIn: "1h" });

      res.status(200).json({ message: "Login successful!", token });
    });
  });
});

module.exports = router;
