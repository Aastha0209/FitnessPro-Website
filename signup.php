<?php
// Headers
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

// Handle JSON or form-data
$input = json_decode(file_get_contents("php://input"), true);

if ($input) {
    // From JSON
    $name = $input['username'] ?? '';
    $email = $input['email'] ?? '';
    $plainPassword = $input['password'] ?? '';
} else {
    // From form-data
    $name = $_POST['username'] ?? '';
    $email = $_POST['email'] ?? '';
    $plainPassword = $_POST['password'] ?? '';
}

// Validate required fields
if (empty($name) || empty($email) || empty($plainPassword)) {
    echo json_encode(["success" => false, "message" => "Missing required fields"]);
    exit();
}

// Hash password
$hashedPassword = password_hash($plainPassword, PASSWORD_DEFAULT);

// Insert query
$sql = "INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, NOW())";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $name, $email, $hashedPassword);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Signup successful!"]);
} else {
    echo json_encode(["success" => false, "message" => "Signup failed: " . $stmt->error]);
}

$conn->close();
?>

