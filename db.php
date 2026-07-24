<?php
// db.php - Database connection using PDO for Code Editing Clone

$host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'code_editing_clone';

try {
    // Attempt connection without dbname first, in case database doesn't exist yet
    $pdo = new PDO("mysql:host=$host;charset=utf8", $db_user, $db_pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    
    // Create database if not exists
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$db_name` CHARACTER SET utf8 COLLATE utf8_general_ci;");
    $pdo->exec("USE `$db_name`;");
    
    // Create Users table if not exists
    $createUsersTable = "
    CREATE TABLE IF NOT EXISTS `users` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `username` VARCHAR(100) NOT NULL,
        `email` VARCHAR(100) UNIQUE NOT NULL,
        `password` VARCHAR(255) NOT NULL,
        `handle` VARCHAR(50) DEFAULT '',
        `bio` VARCHAR(255) DEFAULT 'Code Debugger | Problem Solver | Logic Master',
        `avatar` VARCHAR(50) DEFAULT 'avatar2.jpg',
        `coins` INT DEFAULT 50,
        `xp` INT DEFAULT 0,
        `level` INT DEFAULT 1,
        `streak` INT DEFAULT 0,
        `solved_challenges` TEXT,
        `unlocked_hints` TEXT,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8;
    ";
    $pdo->exec($createUsersTable);
    
    // Add attempts column if it does not exist (self-healing schema update)
    try {
        $pdo->exec("ALTER TABLE `users` ADD COLUMN `attempts` INT DEFAULT 0 AFTER `streak` ");
    } catch (PDOException $e) {}

    // Alter avatar column width to VARCHAR(255) to support custom avatar paths (uploads/...)
    try {
        $pdo->exec("ALTER TABLE `users` MODIFY COLUMN `avatar` VARCHAR(255) DEFAULT 'avatar2.jpg' ");
    } catch (PDOException $e) {}
    
    // Create Feedbacks table if not exists
    $createFeedbacksTable = "
    CREATE TABLE IF NOT EXISTS `feedbacks` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `name` VARCHAR(100) NOT NULL,
        `email` VARCHAR(100) NOT NULL,
        `message` TEXT NOT NULL,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8;
    ";
    $pdo->exec($createFeedbacksTable);
    
    // Check if table needs seeding
    $stmt = $pdo->query("SELECT COUNT(*) FROM `users` WHERE `email` LIKE '%@mock.com'");
    $mockCount = $stmt->fetchColumn();

    if ($mockCount == 0) {
        $mockUsers = [
            [
                'username' => 'Rahul',
                'email' => 'rahul@mock.com',
                'password' => password_hash('rahul123', PASSWORD_BCRYPT),
                'handle' => '@rahul_ninja',
                'bio' => 'Competitive programmer | Dynamic Programming expert',
                'avatar' => 'avatar1.jpg',
                'coins' => 500,
                'xp' => 12000,
                'level' => 15,
                'streak' => 12,
                'solved_challenges' => '{"C":["easy_1","easy_2"],"Python":["easy_1"]}',
                'unlocked_hints' => '{}'
            ],
            [
                'username' => 'Priya',
                'email' => 'priya@mock.com',
                'password' => password_hash('priya123', PASSWORD_BCRYPT),
                'handle' => '@priya_astro',
                'bio' => 'Web enthusiast | Frontend engineer',
                'avatar' => 'avatar2.jpg',
                'coins' => 450,
                'xp' => 11500,
                'level' => 14,
                'streak' => 9,
                'solved_challenges' => '{"HTML":["easy_1","easy_2"]}',
                'unlocked_hints' => '{}'
            ],
            [
                'username' => 'Aman',
                'email' => 'aman@mock.com',
                'password' => password_hash('aman123', PASSWORD_BCRYPT),
                'handle' => '@aman_secret',
                'bio' => 'Logic Builder | Bug hunter',
                'avatar' => 'avatar3.jpg',
                'coins' => 380,
                'xp' => 10000,
                'level' => 12,
                'streak' => 5,
                'solved_challenges' => '{"C++":["easy_1"]}',
                'unlocked_hints' => '{}'
            ],
            [
                'username' => 'Kunal',
                'email' => 'kunal@mock.com',
                'password' => password_hash('kunal123', PASSWORD_BCRYPT),
                'handle' => '@kunal_dev',
                'bio' => 'System designer | Java developer',
                'avatar' => 'avatar4.jpg',
                'coins' => 320,
                'xp' => 9500,
                'level' => 10,
                'streak' => 4,
                'solved_challenges' => '{"Java":["easy_1"]}',
                'unlocked_hints' => '{}'
            ],
            [
                'username' => 'Sneha',
                'email' => 'sneha@mock.com',
                'password' => password_hash('sneha123', PASSWORD_BCRYPT),
                'handle' => '@sneha_grad',
                'bio' => 'Fullstack intern | Loves debugging puzzles',
                'avatar' => 'avatar5.jpg',
                'coins' => 280,
                'xp' => 9000,
                'level' => 9,
                'streak' => 2,
                'solved_challenges' => '{"PHP":["easy_1"]}',
                'unlocked_hints' => '{}'
            ]
        ];

        $insertSql = "
        INSERT INTO `users` (`username`, `email`, `password`, `handle`, `bio`, `avatar`, `coins`, `xp`, `level`, `streak`, `solved_challenges`, `unlocked_hints`) 
        VALUES (:username, :email, :password, :handle, :bio, :avatar, :coins, :xp, :level, :streak, :solved_challenges, :unlocked_hints)
        ";
        
        $insertStmt = $pdo->prepare($insertSql);
        foreach ($mockUsers as $user) {
            $insertStmt->execute($user);
        }
    }
    
} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'status' => 'error',
        'message' => 'Database connection failed: ' . $e->getMessage()
    ]);
    exit;
}
?>
