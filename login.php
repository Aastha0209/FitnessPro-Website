<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Database connection
$conn = new mysqli("localhost", "root", "", "gym");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit();
}

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['email']) || !isset($data['password'])) {
    echo json_encode(["success" => false, "message" => "Email or password not provided"]);
    exit();
}

$email = $data['email'];
$password = $data['password'];

// Check if the login is for admin
if ($email === "admin@gmail.com" && $password === "admin123") {
    echo json_encode([
        "success" => true,
        "message" => "Admin login successful",
        "role" => "admin",
        "redirect_to" => "admin_dashboard.php"
    ]);
    exit();
}

// Check if user exists for normal user login
$sql = "SELECT * FROM users WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();

    // Check password using password_verify (if you used hashing in signup)
    if (password_verify($password, $user['password'])) {
        echo json_encode([
            "success" => true,
            "message" => "User login successful",
            "role" => "user",
            "redirect_to" => "dashboard.php"
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Incorrect password"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "User not found"]);
}

$conn->close();
?>