<?php
$host = "localhost";
$user = "root";  // Default MySQL user
$pass = "";      // Keep empty if no password
$dbname = "gym"; // Your database name

// Create connection
$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection
if ($conn->connect_error) {
    die("❌ Connection failed: " . $conn->connect_error);
} else {
    echo "✅ Database connected successfully!";
}
?>
