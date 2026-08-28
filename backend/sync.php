<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

require_once __DIR__ . "/vendor/autoload.php";
require_once __DIR__ . "/db.php";

$spreadsheetId = "1Tk8i8hccbM74gp4A25uKigeReXEWpbbT0s7X-hW6g5k";
$range = "Sheet1!A:E";

try {

    // Connect to Google Sheets
    $client = new Google\Client();

    $client->setAuthConfig(__DIR__ . "/credentials.json");
    $client->addScope(Google\Service\Sheets::SPREADSHEETS_READONLY);

    $service = new Google\Service\Sheets($client);

    // Read candidates from Google Sheet
    $response = $service->spreadsheets_values->get(
        $spreadsheetId,
        $range
    );

    $values = $response->getValues();

    if (empty($values)) {
        echo json_encode([
            "success" => false,
            "message" => "No data found in Google Sheet"
        ]);
        exit;
    }

    // Remove header row
    $header = array_shift($values);

    $synced = 0;

    // Insert/update candidates in MySQL
    foreach ($values as $row) {

        if (count($row) < 5) {
            continue;
        }

        $id = $row[0];
        $name = $row[1];
        $email = $row[2];
        $phone = $row[3];
        $skills = $row[4];

        $stmt = $conn->prepare(
            "INSERT INTO candidates
            (id, name, email, phone, skills)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
            name = VALUES(name),
            email = VALUES(email),
            phone = VALUES(phone),
            skills = VALUES(skills)"
        );

        $stmt->bind_param(
            "issss",
            $id,
            $name,
            $email,
            $phone,
            $skills
        );

        if ($stmt->execute()) {
            $synced++;
        }

        $stmt->close();
    }

    echo json_encode([
        "success" => true,
        "message" => "Candidates synced successfully",
        "synced" => $synced
    ]);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

$conn->close();

?>