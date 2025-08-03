<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$database = "gym";

$conn = new mysqli($servername, $username, $password, $database);
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit();
}

// Get data from POST request
$input = json_decode(file_get_contents("php://input"), true);
$user_id = $input['user_id'] ?? '';
$date = $input['date'] ?? '';
$weight = $input['weight'] ?? '';
$note = $input['note'] ?? '';

// Validate input
if (empty($user_id) || empty($date) || empty($weight)) {
    echo json_encode(["success" => false, "message" => "Missing required fields"]);
    exit();
}

// Insert progress entry into the database
$sql = "INSERT INTO progress (user_id, date, weight, note) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("isss", $user_id, $date, $weight, $note);
$stmt->execute();

if ($stmt->affected_rows > 0) {
    echo json_encode(["success" => true, "message" => "Progress saved successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to save progress"]);
}

$conn->close();
?>