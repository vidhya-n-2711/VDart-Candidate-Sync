<?php

require_once __DIR__ . '/vendor/autoload.php';

$spreadsheetId = '1Tk8i8hccbM74gp4A25uKigeReXEWpbbT0s7X-hW6g5k';
$range = 'Sheet1!A:E';

$client = new Google\Client();

$client->setAuthConfig(__DIR__ . '/credentials.json');
$client->addScope(Google\Service\Sheets::SPREADSHEETS_READONLY);

$service = new Google\Service\Sheets($client);

$response = $service->spreadsheets_values->get(
    $spreadsheetId,
    $range
);

$values = $response->getValues();

header('Content-Type: application/json');

echo json_encode($values);