<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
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

// Get user_id from query parameters
$user_id = $_GET['user_id'] ?? '';

// Validate input
if (empty($user_id)) {
    echo json_encode(["success" => false, "message" => "User ID is required"]);
    exit();
}

// Fetch progress entries for the user
$sql = "SELECT * FROM progress WHERE user_id = ? ORDER BY date DESC";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$progress_history = [];
while ($row = $result->fetch_assoc()) {
    $progress_history[] = $row;
}

echo json_encode(["success" => true, "progress" => $progress_history]);

$conn->close();
?>