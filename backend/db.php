<?php

$env = parse_ini_file(__DIR__ . '/.env');

$host = $env['DB_HOST'];
$port = (int)$env['DB_PORT'];
$username = $env['DB_USERNAME'];
$password = $env['DB_PASSWORD'];
$database = $env['DB_DATABASE'];

$conn = new mysqli(
    $host,
    $username,
    $password,
    $database,
    $port
);

if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

?>