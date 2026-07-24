<?php
// auth_login.php - User Authentication API Endpoint

header('Content-Type: application/json');
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
    exit;
}

// Read raw JSON input or post parameters
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$email = isset($input['email']) ? trim($input['email']) : '';
$password = isset($input['password']) ? trim($input['password']) : '';

if (empty($email) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Please enter both email and password.']);
    exit;
}

try {
    // Retrieve user record
    $stmt = $pdo->prepare("SELECT * FROM `users` WHERE `email` = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password'])) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid email or password.']);
        exit;
    }

    // Return profile and game state data
    echo json_encode([
        'status' => 'success',
        'message' => 'Login successful!',
        'data' => [
            'username' => $user['username'],
            'email' => $user['email'],
            'handle' => $user['handle'],
            'bio' => $user['bio'],
            'avatar' => $user['avatar'],
            'coins' => $user['coins'],
            'xp' => $user['xp'],
            'level' => $user['level'],
            'streak' => $user['streak'],
            'solved_challenges' => $user['solved_challenges'],
            'unlocked_hints' => $user['unlocked_hints']
        ]
    ]);

} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Server error: ' . $e->getMessage()]);
}
?>
