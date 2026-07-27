<?php
// auth_forgot.php - Handle forgot password reset request
header('Content-Type: application/json');
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$email = isset($input['email']) ? strtolower(trim($input['email'])) : '';
$newPassword = isset($input['password']) ? trim($input['password']) : '';

if (empty($email) || empty($newPassword)) {
    echo json_encode(['status' => 'error', 'message' => 'Email and new password are required.']);
    exit;
}

try {
    // Check if user exists
    $stmt = $pdo->prepare("SELECT * FROM `users` WHERE `email` = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user) {
        echo json_encode(['status' => 'error', 'message' => 'Account with this email does not exist.']);
        exit;
    }

    // Update password
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
    $updateStmt = $pdo->prepare("UPDATE `users` SET `password` = ? WHERE `email` = ?");
    $updateStmt->execute([$hashedPassword, $email]);

    echo json_encode(['status' => 'success', 'message' => 'Password reset successfully! You can now log in.']);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
