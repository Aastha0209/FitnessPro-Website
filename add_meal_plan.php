<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "gym");
$data = json_decode(file_get_contents("php://input"), true);

$name = $data['name'];
$type = $data['type'];
$goal = $data['goal'];
$items = $data['items'];

$sql = "INSERT INTO meal_plans (name, type, goal, items) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssss", $name, $type, $goal, $items);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}
?>
