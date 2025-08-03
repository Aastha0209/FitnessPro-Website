<?php
// Show errors (for debugging)
ini_set('display_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");

// Connect to DB
$conn = new mysqli("localhost", "root", "", "gym");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed: " . $conn->connect_error]);
    exit();
}

// Get raw JSON input
$input = file_get_contents("php://input");
$data = json_decode($input, true);

// Log input for debugging (optional)
// file_put_contents("input_log.txt", $input); // Uncomment if needed

// Extract fields
$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$message = $data['message'] ?? '';

// Validate
if (!$name || !$email || !$message) {
    echo json_encode(["success" => false, "message" => "All fields are required"]);
    exit();
}

// Prepare & insert
$stmt = $conn->prepare("INSERT INTO user_contacts (name, email, message, submitted_at) VALUES (?, ?, ?, NOW())");

if (!$stmt) {
    echo json_encode(["success" => false, "message" => "Prepare failed: " . $conn->error]);
    exit();
}

$stmt->bind_param("sss", $name, $email, $message);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Message saved successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Execute failed: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>


