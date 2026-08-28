<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

require_once "db.php";

$sql = "SELECT id, name, email, phone, skills FROM candidates";

$result = $conn->query($sql);

$candidates = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $candidates[] = $row;
    }
}

echo json_encode($candidates);

$conn->close();

?>

