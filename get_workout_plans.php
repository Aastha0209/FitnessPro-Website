<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "gym");

if ($conn->connect_error) {
  die(json_encode(["success" => false, "message" => "Connection failed"]));
}

$sql = "SELECT * FROM workout_plans";
$result = $conn->query($sql);

$plans = [];

while ($row = $result->fetch_assoc()) {
  $plans[] = $row;
}

echo json_encode([
  "success" => true,
  "data" => $plans
]);
?>