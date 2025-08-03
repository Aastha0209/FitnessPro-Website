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
$email = $data->email ?? '';

if ($action === "delete") {
    $query = $conn->prepare("DELETE FROM users WHERE id = ?");
    $query->bind_param("i", $id);
    $success = $query->execute();
    echo json_encode(["success" => $success]);
} elseif ($action === "update") {
    $query = $conn->prepare("UPDATE users SET name = ?, email = ? WHERE id = ?");
    $query->bind_param("ssi", $name, $email, $id);
    $success = $query->execute();
    echo json_encode(["success" => $success]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid action"]);
}
?>