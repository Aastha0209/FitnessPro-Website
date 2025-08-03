<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "gym");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "DB connection failed"]);
    exit();
}

$sql = "SELECT * FROM meal_plans";
$result = $conn->query($sql);
$plans = [];

while ($row = $result->fetch_assoc()) {
    // Corrected from 'meals' to 'meal_plan'
    $row['meal_plan'] = json_decode($row['meal_plan'], true);
    $plans[] = $row;
}

echo json_encode(["success" => true, "data" => $plans]);
?>

