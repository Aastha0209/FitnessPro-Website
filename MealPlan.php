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

// Get the goal and diet type from the request
$input = json_decode(file_get_contents("php://input"), true);
$goal = $input['goal'] ?? '';
$diet_type = $input['diet'] ?? '';

// Validate input
if (empty($goal) || empty($diet_type)) {
    echo json_encode(["success" => false, "message" => "Missing goal or diet type"]);
    exit();
}

// Fetch meal plan from the database
$sql = "SELECT meal_plan FROM meal_plans WHERE goal = ? AND diet_type = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $goal, $diet_type);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $meal_plan = $result->fetch_assoc()['meal_plan'];
    echo json_encode(["success" => true, "meal_plan" => json_decode($meal_plan)]);
} else {
    echo json_encode(["success" => false, "message" => "Meal plan not found for selected goal and diet"]);
}

$conn->close();
?>