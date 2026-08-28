<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Candidate ID is required"
    ]);
    exit;
}

$id = intval($data["id"]);

$sql = "DELETE FROM candidates WHERE id = ?";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    echo json_encode([
        "success" => false,
        "message" => "Database error"
    ]);
    exit;
}

$stmt->bind_param("i", $id);

if ($stmt->execute()) {

    if ($stmt->affected_rows > 0) {
        echo json_encode([
            "success" => true,
            "message" => "Candidate deleted successfully"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Candidate not found"
        ]);
    }

} else {
    echo json_encode([
        "success" => false,
        "message" => "Failed to delete candidate"
    ]);
}

$stmt->close();
$conn->close();

?>