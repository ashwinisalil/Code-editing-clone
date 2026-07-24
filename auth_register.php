<?php
// auth_register.php - User Registration API Endpoint

header('Content-Type: application/json');
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
    exit;
}

// Read raw JSON input or post parameters
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$username = isset($input['username']) ? trim($input['username']) : '';
$email = isset($input['email']) ? trim($input['email']) : '';
$password = isset($input['password']) ? trim($input['password']) : '';

if (empty($username) || empty($email) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Please fill in all fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid email address format.']);
    exit;
}

try {
    // Check if email already exists
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM `users` WHERE `email` = ?");
    $stmt->execute([$email]);
    if ($stmt->fetchColumn() > 0) {
        echo json_encode(['status' => 'error', 'message' => 'An account with this email already exists.']);
        exit;
    }

    // Insert new user
    $passHash = password_hash($password, PASSWORD_BCRYPT);
    $handle = '@' . strtolower(preg_replace('/\s+/', '', $username)) . rand(10, 99);
    
    $insertStmt = $pdo->prepare("
        INSERT INTO `users` (`username`, `email`, `password`, `handle`, `coins`, `xp`, `level`, `solved_challenges`, `unlocked_hints`) 
        VALUES (?, ?, ?, ?, 50, 50, 1, '{}', '{}')
    ");
    $insertStmt->execute([$username, $email, $passHash, $handle]);

    echo json_encode([
        'status' => 'success',
        'message' => 'Registration successful! You can now log in.',
        'data' => [
            'username' => $username,
            'email' => $email,
            'handle' => $handle
        ]
    ]);

} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Server error: ' . $e->getMessage()]);
}
?>
