<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "gym");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "DB connection failed"]);
    exit();
}

$result = $conn->query("SELECT * FROM workout_plans");
$plans = [];

while ($row = $result->fetch_assoc()) {
    $plans[] = $row;
}

echo json_encode(["success" => true, "data" => $plans]);
?>