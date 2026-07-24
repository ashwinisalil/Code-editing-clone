<?php
// leaderboard_data.php - Fetch top users sorted by XP points dynamically

header('Content-Type: application/json');
require_once 'db.php';

try {
    // Fetch top 10 real users sorted by Coins descending who have earned coins
    $stmt = $pdo->query("SELECT `username`, `handle`, `avatar`, `coins`, `level` FROM `users` WHERE `email` NOT LIKE '%@mock.com' AND `coins` > 0 ORDER BY `coins` DESC LIMIT 10");
    $topUsers = $stmt->fetchAll();

    echo json_encode([
        'status' => 'success',
        'leaderboard' => $topUsers
    ]);

} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Server error: ' . $e->getMessage()]);
}
?>
