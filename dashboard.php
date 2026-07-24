<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Code Editing Clone</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="dashboard.css">
</head>
<body>

    <div class="app-layout">
        
        <!-- ========================================================
             LEFT SIDEBAR NAVIGATION
             ======================================================== -->
        <aside class="sidebar">
            <div class="sidebar-brand">
                <a href="index.php" class="logo" style="display: flex; align-items: center; gap: 0.8rem; text-decoration: none;">
                    <img src="logo.png" alt="Logo" style="height: 42px; width: auto; object-fit: contain; border-radius: 6px;">
                    <div class="brand-text">
                        <span class="brand-title" style="font-size: 1.15rem; font-weight: 800; color: #fff;">Code Editing Clone</span>
                        <span class="brand-tagline" style="font-size: 0.72rem; color: var(--text-muted);">Learn. Debug. Master.</span>
                    </div>
                </a>
            </div>

            <nav class="sidebar-menu">
                <ul>
                    <li class="menu-item active">
                        <a href="dashboard.php"><i class="fa-solid fa-chart-simple"></i> Dashboard</a>
                    </li>
                    <li class="menu-item">
                        <a href="challenges.php"><i class="fa-solid fa-code-branch"></i> Challenges</a>
                    </li>
                    <li class="menu-item">
                        <a href="#" id="btn-sidebar-leaderboard"><i class="fa-solid fa-ranking-star"></i> Leaderboards</a>
                    </li>
                    <li class="menu-item">
                        <a href="profile.php"><i class="fa-solid fa-user-ninja"></i> Profile</a>
                    </li>
                    <li class="menu-item">
                        <a href="#" id="btn-logout-sidebar"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
                    </li>
                    <li class="menu-item">
                        <a href="settings.php"><i class="fa-solid fa-gears"></i> Settings</a>
                    </li>
                </ul>
            </nav>

            <!-- Sidebar Promo Box -->
            <div class="sidebar-promo">
                <img src="rocket_3d.jpg" alt="Rocket Launch" class="promo-img">
                <h4>Level Up Your Coding Skills!</h4>
                <p>Solve challenges, earn points and become a Code Master!</p>
            </div>
        </aside>

        <!-- ========================================================
             MAIN CONTENT WINDOW
             ======================================================== -->
        <main class="main-content">
            
            <!-- Top Header Navbar -->
            <header class="main-header">
                <div class="header-search">
                    <!-- Placeholder spacing or search bar -->
                </div>
                <div class="header-actions">
                    <div class="bell-notification" title="Notifications">
                        <i class="fa-regular fa-bell"></i>
                        <span class="bell-dot"></span>
                    </div>
                    <div class="user-dropdown">
                        <div class="user-avatar-wrapper">
                            <img src="avatar2.jpg" alt="User Avatar" id="header-avatar-img" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                        </div>
                        <span class="user-greeting" id="header-user-greeting">Hello, User! <i class="fa-solid fa-chevron-down"></i></span>
                    </div>
                </div>
            </header>

            <div class="scroll-arena">
                
                <!-- Hero Welcome Banner -->
                <section class="welcome-banner">
                    <div class="welcome-text">
                        <div class="welcome-headline">
                            <span class="hand-wave">👋</span>
                            <h1>Welcome back, <span id="welcome-username" class="highlight-text">Player</span>!</h1>
                        </div>
                        <p class="welcome-desc">
                            Keep solving, keep growing. You're one step closer to becoming <span class="champion-glow">a coding champion!</span>
                        </p>
                    </div>
                    <div class="welcome-art">
                        <img src="laptop_mug_3d.jpg" alt="Workspace 3D" class="hero-3d-img">
                    </div>
                </section>

                <!-- Gamified Stats Row -->
                <section class="stats-row">
                    <!-- Stat Card 1: Level -->
                    <div class="stat-card border-green">
                        <div class="stat-icon-container bg-green-dim">
                            <i class="fa-solid fa-chart-line text-green"></i>
                        </div>
                        <div class="stat-content">
                            <span class="stat-lbl">Current Level</span>
                            <h3 class="stat-val" id="stat-level-text">Level 1</h3>
                            <div class="progress-container">
                                <div class="progress-bar bg-green" id="level-progress-bar" style="width: 20%;"></div>
                            </div>
                            <span class="stat-meta" id="stat-level-sub">Next: Level 2 &bull; 20%</span>
                        </div>
                    </div>

                    <!-- Stat Card 3: Coins -->
                    <div class="stat-card border-yellow">
                        <div class="stat-icon-container bg-yellow-dim">
                            <i class="fa-solid fa-coins text-yellow"></i>
                        </div>
                        <div class="stat-content">
                            <span class="stat-lbl">Coins</span>
                            <h3 class="stat-val" id="stat-coins-text">50</h3>
                            <span class="stat-meta text-yellow">Use coins for hints</span>
                        </div>
                    </div>

                    <!-- Stat Card 4: Streak -->
                    <div class="stat-card border-orange">
                        <div class="stat-icon-container bg-orange-dim">
                            <i class="fa-solid fa-fire text-orange"></i>
                        </div>
                        <div class="stat-content">
                            <span class="stat-lbl">Daily Streak</span>
                            <h3 class="stat-val" id="stat-streak-text">1 Day</h3>
                            <span class="stat-meta text-orange">Great going!</span>
                        </div>
                    </div>
                </section>

                <!-- Ready to Code Action Block -->
                <section class="ready-to-code-panel">
                    <div class="ready-content">
                        <h2>Ready to Code?</h2>
                        <p>Choose a challenge and start debugging!</p>
                        <div class="ready-buttons">
                            <a href="challenges.php" class="btn-solid-purple">
                                <i class="fa-solid fa-rocket"></i> Start Challenge
                            </a>
                            <a href="challenges.php" class="btn-outline-white" id="btn-random-challenge">
                                <i class="fa-solid fa-dice"></i> Random Challenge
                            </a>
                        </div>
                    </div>
                    <div class="ready-badge">
                        <img src="trophy_3d.jpg" alt="Trophy Cup" class="trophy-img">
                    </div>
                </section>

                <!-- Your Progress Overview -->
                <section class="overview-section">
                    <h3 class="section-title">Your Progress Overview</h3>
                    <div class="overview-grid">
                        <div class="overview-card">
                            <div class="card-icon check-circle"><i class="fa-solid fa-circle-check"></i></div>
                            <div class="card-info">
                                <span class="card-lbl">Challenges Solved</span>
                                <h4 class="card-val" id="overview-solved-count">0</h4>
                            </div>
                        </div>
                        <div class="overview-card">
                            <div class="card-icon target-accuracy"><i class="fa-solid fa-bullseye"></i></div>
                            <div class="card-info">
                                <span class="card-lbl">Accuracy</span>
                                <h4 class="card-val" id="overview-accuracy">100%</h4>
                            </div>
                        </div>
                        <div class="overview-card">
                            <div class="card-icon streak-fire"><i class="fa-solid fa-fire-flame-curved"></i></div>
                            <div class="card-info">
                                <span class="card-lbl">Best Streak</span>
                                <h4 class="card-val" id="overview-best-streak">7 Days</h4>
                            </div>
                        </div>
                        <div class="overview-card">
                            <div class="card-icon badge-medal"><i class="fa-solid fa-award"></i></div>
                            <div class="card-info">
                                <span class="card-lbl">Badges Earned</span>
                                <h4 class="card-val" id="overview-badges-count">6</h4>
                            </div>
                        </div>
                    </div>
                </section>

    <!-- Leaderboard Modal Overlay -->
    <div class="leaderboard-modal-overlay" id="leaderboard-modal">
        <div class="leaderboard-card-container">
            <button class="btn-close-leaderboard" id="btn-close-leaderboard">&times;</button>
            <h2 class="leaderboard-title">Leaderboard</h2>
            

            <!-- Leaderboard Header Labels -->
            <div class="leaderboard-header-row">
                <span class="col-rank">Rank</span>
                <span class="col-name">Name</span>
                <span class="col-points">Points</span>
            </div>
            
            <!-- Rows List -->
            <div class="leaderboard-rows-list" id="leaderboard-list">
                <!-- Rank 1 -->
                <div class="leaderboard-row">
                    <div class="col-rank rank-medal gold">
                        <i class="fa-solid fa-medal"></i>
                    </div>
                    <div class="col-name-wrapper">
                        <img src="avatar1.jpg" alt="Rahul" class="avatar-circle av-1">
                        <span class="user-name">Rahul</span>
                    </div>
                    <span class="col-points value">1200</span>
                </div>
                <!-- Rank 2 -->
                <div class="leaderboard-row">
                    <div class="col-rank rank-medal silver">
                        <i class="fa-solid fa-medal"></i>
                    </div>
                    <div class="col-name-wrapper">
                        <img src="avatar2.jpg" alt="Priya" class="avatar-circle av-2">
                        <span class="user-name">Priya</span>
                    </div>
                    <span class="col-points value">1150</span>
                </div>
                <!-- Rank 3 -->
                <div class="leaderboard-row">
                    <div class="col-rank rank-medal bronze">
                        <i class="fa-solid fa-medal"></i>
                    </div>
                    <div class="col-name-wrapper">
                        <img src="avatar3.jpg" alt="Aman" class="avatar-circle av-3">
                        <span class="user-name">Aman</span>
                    </div>
                    <span class="col-points value">1000</span>
                </div>
                <!-- Rank 4 -->
                <div class="leaderboard-row">
                    <div class="col-rank rank-number">4</div>
                    <div class="col-name-wrapper">
                        <img src="avatar4.jpg" alt="Kunal" class="avatar-circle av-4">
                        <span class="user-name">Kunal</span>
                    </div>
                    <span class="col-points value">950</span>
                </div>
                <!-- Rank 5 -->
                <div class="leaderboard-row">
                    <div class="col-rank rank-number">5</div>
                    <div class="col-name-wrapper">
                        <img src="avatar5.jpg" alt="Sneha" class="avatar-circle av-5">
                        <span class="user-name">Sneha</span>
                    </div>
                    <span class="col-points value">900</span>
                </div>
            </div>
            
            <!-- Bottom Button -->
            <button class="btn-view-full-leaderboard" id="btn-view-full-leaderboard">View Full Leaderboard</button>
        </div>
    </div>

    <!-- Custom Script -->
    <script src="dashboard.js?v=1.0.7"></script>
    <script src="notifications.js?v=1.0.1"></script>
</body>
</html>
