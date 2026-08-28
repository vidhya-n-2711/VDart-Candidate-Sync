<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: PUT");
header("Access-Control-Allow-Headers: Content-Type");

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (
    !isset($data["id"]) ||
    !isset($data["name"]) ||
    !isset($data["email"]) ||
    !isset($data["phone"]) ||
    !isset($data["skills"])
) {
    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

$id = $data["id"];
$name = trim($data["name"]);
$email = trim($data["email"]);
$phone = trim($data["phone"]);
$skills = trim($data["skills"]);

if (
    $name === "" ||
    $email === "" ||
    $phone === "" ||
    $skills === ""
) {
    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

$sql = "UPDATE candidates
        SET name = ?, email = ?, phone = ?, skills = ?
        WHERE id = ?";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    echo json_encode([
        "success" => false,
        "message" => "Database error"
    ]);
    exit;
}

$stmt->bind_param(
    "ssssi",
    $name,
    $email,
    $phone,
    $skills,
    $id
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Candidate updated successfully"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Failed to update candidate"
    ]);
}

$stmt->close();
$conn->close();

?>