const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const authRoutes = require("./routes/auth"); // Import auth routes

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // Add your MySQL password if set
  database: "gym",
});

// Check Database Connection
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed: " + err.message);
    return;
  }
  console.log("✅ Connected to MySQL Database");
});

// Routes
app.use("/auth", authRoutes); // Mount authentication routes

// 📌 User Profile API
app.get("/api/user/:id", (req, res) => {
  const userId = req.params.id;
  const sql = "SELECT id, username, email FROM users WHERE id = ?";
  
  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.length === 0) return res.status(404).json({ message: "User not found" });

    res.json(result[0]);
  });
});

// 📌 Workout Plans API
app.get("/api/workout/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "SELECT * FROM workout_plans WHERE user_id = ?";

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(result);
  });
});

// 📌 Progress Tracking API
app.get("/api/progress/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "SELECT * FROM progress WHERE user_id = ? ORDER BY date DESC";

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(result);
  });
});

// 📌 BMI Calculator API
app.post("/api/bmi", (req, res) => {
  const { height, weight } = req.body;
  if (!height || !weight) return res.status(400).json({ error: "Height and weight required" });

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  res.json({ bmi, category: getBMICategory(bmi) });
});

const getBMICategory = (bmi) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 24.9) return "Normal weight";
  if (bmi < 29.9) return "Overweight";
  return "Obese";
};

// 📌 Subscription Details API
app.get("/api/subscription/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "SELECT * FROM subscriptions WHERE user_id = ?";

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.length === 0) return res.status(404).json({ message: "No subscription found" });

    res.json(result[0]);
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
