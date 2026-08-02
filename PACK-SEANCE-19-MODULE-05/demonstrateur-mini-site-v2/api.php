<?php
// Démonstration facultative. Nécessite un serveur compatible PHP.
header('Content-Type: application/json; charset=utf-8');

$response = [
    'statut' => 'succes',
    'message' => 'Cette réponse JSON a été produite côté serveur.',
    'source' => 'api.php'
];

echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

