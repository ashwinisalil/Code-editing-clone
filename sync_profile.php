<?php
// sync_profile.php - Synchronize Game State between localStorage and MySQL

header('Content-Type: application/json');
require_once 'db.php';

// Accept raw JSON payload
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$email = isset($input['email']) ? trim($input['email']) : '';
$action = isset($input['action']) ? trim($input['action']) : 'save'; // 'save' or 'load'

if (empty($email)) {
    echo json_encode(['status' => 'error', 'message' => 'User email is required for synchronization.']);
    exit;
}

try {
    if ($action === 'load') {
        $stmt = $pdo->prepare("SELECT * FROM `users` WHERE `email` = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user) {
            echo json_encode(['status' => 'error', 'message' => 'User not found.']);
            exit;
        }

        $rankStmt = $pdo->prepare("SELECT COUNT(*) + 1 AS rank FROM `users` WHERE `email` NOT LIKE '%@mock.com' AND `coins` > (SELECT `coins` FROM `users` WHERE `email` = ?)");
        $rankStmt->execute([$email]);
        $rankRow = $rankStmt->fetch();
        $globalRank = intval($rankRow['rank'] ?? 1);

        echo json_encode([
            'status' => 'success',
            'action' => 'load',
            'data' => [
                'username' => $user['username'],
                'handle' => $user['handle'],
                'bio' => $user['bio'],
                'avatar' => $user['avatar'],
                'coins' => $user['coins'],
                'xp' => $user['xp'],
                'level' => $user['level'],
                'streak' => $user['streak'],
                'rank' => $globalRank,
                'attempts' => intval($user['attempts'] ?? 0),
                'solved_challenges' => ($user['solved_challenges'] === '[]' || empty($user['solved_challenges'])) ? '{}' : $user['solved_challenges'],
                'unlocked_hints' => ($user['unlocked_hints'] === '[]' || empty($user['unlocked_hints'])) ? '{}' : $user['unlocked_hints']
            ]
        ]);
        exit;
    } else {
        // Save current frontend state to MySQL
        $username = isset($input['username']) ? trim($input['username']) : null;
        $handle = isset($input['handle']) ? trim($input['handle']) : null;
        $bio = isset($input['bio']) ? trim($input['bio']) : null;
        
        $coins = isset($input['coins']) ? intval($input['coins']) : null;
        $xp = isset($input['xp']) ? intval($input['xp']) : null;
        $level = isset($input['level']) ? intval($input['level']) : null;
        $streak = isset($input['streak']) ? intval($input['streak']) : null;
        $attempts = isset($input['attempts']) ? intval($input['attempts']) : null;
        
        $solved = isset($input['solved_challenges']) ? $input['solved_challenges'] : null;
        $hints = isset($input['unlocked_hints']) ? $input['unlocked_hints'] : null;

        // Fetch existing data first to merge or replace
        $stmt = $pdo->prepare("SELECT * FROM `users` WHERE `email` = ?");
        $stmt->execute([$email]);
        $existing = $stmt->fetch();

        if (!$existing) {
            echo json_encode(['status' => 'error', 'message' => 'User not found to update.']);
            exit;
        }

        // Prepare dynamic update query parameters
        $updateData = [];
        $queryParts = [];

        if ($username !== null) { $queryParts[] = "`username` = ?"; $updateData[] = $username; }
        if ($handle !== null) { $queryParts[] = "`handle` = ?"; $updateData[] = $handle; }
        if ($bio !== null) { $queryParts[] = "`bio` = ?"; $updateData[] = $bio; }
        if ($coins !== null) { $queryParts[] = "`coins` = ?"; $updateData[] = $coins; }
        if ($xp !== null) { $queryParts[] = "`xp` = ?"; $updateData[] = $xp; }
        if ($level !== null) { $queryParts[] = "`level` = ?"; $updateData[] = $level; }
        if ($streak !== null) { $queryParts[] = "`streak` = ?"; $updateData[] = $streak; }
        if ($attempts !== null) { $queryParts[] = "`attempts` = ?"; $updateData[] = $attempts; }
        if ($solved !== null) {
            $solvedStr = is_array($solved) ? json_encode($solved) : $solved;
            if ($solvedStr === '[]' || empty($solvedStr)) {
                $solvedStr = '{}';
            }
            $queryParts[] = "`solved_challenges` = ?";
            $updateData[] = $solvedStr;
        }
        if ($hints !== null) {
            $hintsStr = is_array($hints) ? json_encode($hints) : $hints;
            if ($hintsStr === '[]' || empty($hintsStr)) {
                $hintsStr = '{}';
            }
            $queryParts[] = "`unlocked_hints` = ?";
            $updateData[] = $hintsStr;
        }

        if (empty($queryParts)) {
            echo json_encode(['status' => 'success', 'message' => 'No parameters sent to update.']);
            exit;
        }

        $updateData[] = $email; // for where clause
        $sql = "UPDATE `users` SET " . implode(", ", $queryParts) . " WHERE `email` = ?";
        
        $updateStmt = $pdo->prepare($sql);
        $updateStmt->execute($updateData);

        echo json_encode(['status' => 'success', 'message' => 'Profile synced to database successfully!']);
    }

} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Server error during sync: ' . $e->getMessage()]);
}
?>
