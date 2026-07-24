<?php
// upload_avatar.php - Handle profile picture uploads
header('Content-Type: application/json');
require_once 'db.php';
session_start();

$email = isset($_SESSION['useremail']) ? $_SESSION['useremail'] : '';
if (empty($email)) {
    $email = isset($_POST['email']) ? trim($_POST['email']) : '';
}

if (empty($email)) {
    echo json_encode(['status' => 'error', 'message' => 'User not authenticated.']);
    exit;
}

if (!isset($_FILES['avatar'])) {
    echo json_encode(['status' => 'error', 'message' => 'No file uploaded.']);
    exit;
}

$file = $_FILES['avatar'];
$allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

if (!in_array($file['type'], $allowedTypes)) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid image format. Allowed formats: JPG, PNG, GIF, WebP.']);
    exit;
}

if ($file['size'] > 5 * 1024 * 1024) {
    echo json_encode(['status' => 'error', 'message' => 'Image size exceeds the 5MB limit.']);
    exit;
}

$targetDir = 'uploads/';
if (!file_exists($targetDir)) {
    mkdir($targetDir, 0777, true);
}

$ext = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'avatar_' . md5($email) . '_' . time() . '.' . $ext;
$targetFilePath = $targetDir . $filename;

if (move_uploaded_file($file['tmp_name'], $targetFilePath)) {
    try {
        $stmt = $pdo->prepare("UPDATE `users` SET `avatar` = ? WHERE `email` = ?");
        $stmt->execute([$targetFilePath, $email]);

        echo json_encode([
            'status' => 'success',
            'message' => 'Avatar updated successfully!',
            'avatarPath' => $targetFilePath
        ]);
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Failed to save uploaded file.']);
}
?>
