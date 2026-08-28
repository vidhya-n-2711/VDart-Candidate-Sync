<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (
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

$name = trim($data["name"]);
$email = trim($data["email"]);
$phone = trim($data["phone"]);
$skills = trim($data["skills"]);

if ($name === "" || $email === "" || $phone === "" || $skills === "") {
    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

$sql = "INSERT INTO candidates (name, email, phone, skills)
        VALUES (?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    echo json_encode([
        "success" => false,
        "message" => "Database error"
    ]);
    exit;
}

$stmt->bind_param("ssss", $name, $email, $phone, $skills);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Candidate added successfully",
        "id" => $stmt->insert_id
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Failed to add candidate",
        "error" => $stmt->error
    ]);
}

$stmt->close();
$conn->close();

?>