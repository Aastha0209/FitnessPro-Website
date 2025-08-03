<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "gym");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "DB connection failed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"));

$action = $data->action ?? '';
$id = $data->id ?? 0;

$name = $data->name ?? '';
$level = $data->level ?? '';
$description = $data->description ?? '';
$duration = $data->duration ?? '';
$exercises = $data->exercises ?? '';

if ($action === "get") {
    $result = $conn->query("SELECT * FROM workout_plans");
    $plans = [];
    while ($row = $result->fetch_assoc()) {
        $plans[] = $row;
    }
    echo json_encode(["success" => true, "data" => $plans]);
} elseif ($action === "add") {
    $stmt = $conn->prepare("INSERT INTO workout_plans (name, level, description, duration, exercises) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $name, $level, $description, $duration, $exercises);
    $success = $stmt->execute();
    echo json_encode(["success" => $success]);
} elseif ($action === "update") {
    $stmt = $conn->prepare("UPDATE workout_plans SET name=?, level=?, description=?, duration=?, exercises=? WHERE id=?");
    $stmt->bind_param("sssssi", $name, $level, $description, $duration, $exercises, $id);
    $success = $stmt->execute();
    echo json_encode(["success" => $success]);
} elseif ($action === "delete") {
    $stmt = $conn->prepare("DELETE FROM workout_plans WHERE id=?");
    $stmt->bind_param("i", $id);
    $success = $stmt->execute();
    echo json_encode(["success" => $success]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid action"]);
}
?>