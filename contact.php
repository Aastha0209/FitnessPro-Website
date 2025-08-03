<?php
// Enable CORS if you're accessing via frontend
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// Connect to the database
$conn = new mysqli("localhost", "root", "", "gym");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit();
}

// Fetch contact messages
$sql = "SELECT id, name, email, message, submitted_at FROM user_contacts ORDER BY submitted_at DESC";
$result = $conn->query($sql);

$messages = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $messages[] = $row;
    }
    echo json_encode(["success" => true, "data" => $messages]);
} else {
    echo json_encode(["success" => true, "data" => [], "message" => "No messages found"]);
}

$conn->close();
?>
