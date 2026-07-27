<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Profile - Code Editing Clone</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="dashboard.css">
    <link rel="stylesheet" href="profile.css">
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
                    <li class="menu-item">
                        <a href="dashboard.php"><i class="fa-solid fa-chart-simple"></i> Dashboard</a>
                    </li>
                    <li class="menu-item">
                        <a href="challenges.php"><i class="fa-solid fa-code-branch"></i> Challenges</a>
                    </li>
                    <li class="menu-item">
                        <a href="dashboard.php#leaderboards"><i class="fa-solid fa-ranking-star"></i> Leaderboards</a>
                    </li>
                    <li class="menu-item active">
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
                    <h2 class="page-title-label"><i class="fa-solid fa-user-circle"></i> My Profile</h2>
                </div>
                <div class="header-actions">
                    <div class="bell-notification" title="Notifications">
                        <i class="fa-regular fa-bell"></i>
                        <span class="bell-dot"></span>
                    </div>
                    <div class="user-dropdown">
                        <div class="user-avatar-wrapper">
                            <img src="avatar2.jpg" alt="User Avatar" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        <span class="user-greeting" id="header-user-greeting">Hello, Guest <i class="fa-solid fa-chevron-down"></i></span>
                    </div>
                </div>
            </header>

            <!-- Scroll Area for Profile Contents -->
            <div class="scroll-arena">
                
                <!-- Card 1: Profile Header Card -->
                <div class="profile-header-card">
                    <div class="profile-avatar-box">
                        <img src="avatar2.jpg" alt="User Profile Image" id="profile-avatar-img">
                        <button class="btn-edit-avatar" title="Change Avatar"><i class="fa-solid fa-pen"></i></button>
                    </div>
                    <div class="profile-details-box">
                        <div class="name-edit-row">
                            <h2 id="profile-name">Riya Sharma</h2>
                            <span class="profile-username" id="profile-username">@riya_coder</span>
                        </div>
                        <span class="profile-email" id="profile-email">riya.sharma@example.com</span>
                        <p class="profile-bio" id="profile-bio">Code Debugger | Problem Solver | Logic Master</p>
                        <p class="profile-meta">Member since May 2024</p>
                        
                        <button class="btn-edit-profile" id="btn-edit-profile">
                            <i class="fa-solid fa-pen-to-square"></i> Edit Profile
                        </button>
                    </div>
                    <div class="profile-level-badge">
                        <span class="lvl-badge-text" id="profile-level-badge-text">Level 1</span>
                    </div>
                </div>

                <!-- Card 2: Stats Row Card (Level, Coins, Streak, Rank) -->
                <div class="profile-stats-card">
                    <div class="p-stat-item">
                        <div class="p-stat-icon coins-gold">
                            <i class="fa-solid fa-coins"></i>
                        </div>
                        <div class="p-stat-info">
                            <h3 id="profile-coins">4200</h3>
                            <p>Coins</p>
                        </div>
                    </div>

                    <div class="p-stat-item">
                        <div class="p-stat-icon streak-fire">
                            <i class="fa-solid fa-fire"></i>
                        </div>
                        <div class="p-stat-info">
                            <h3 id="profile-streak">32</h3>
                            <p>Day Streak</p>
                        </div>
                    </div>

                    <div class="p-stat-item">
                        <div class="p-stat-icon rank-trophy">
                            <i class="fa-solid fa-trophy"></i>
                        </div>
                        <div class="p-stat-info">
                            <h3 id="profile-rank">#24</h3>
                            <p>Global Rank</p>
                        </div>
                    </div>
                </div>

                <!-- Card 3: Programming Skills (Language Progress Bars) -->
                <div class="profile-section-card">
                    <h3 class="section-card-title"><i class="fa-solid fa-terminal"></i> Programming Level</h3>
                    <div class="programming-skills-container">
                        <!-- HTML -->
                        <div class="skill-progress-row">
                            <span class="skill-name">HTML</span>
                            <div class="progress-bar-track">
                                <div class="progress-bar-fill html-fill" id="progress-fill-HTML" style="width: 0%;"></div>
                            </div>
                            <span class="skill-percent" id="progress-text-HTML">Level 1</span>
                        </div>
                        <!-- C -->
                        <div class="skill-progress-row">
                            <span class="skill-name">C</span>
                            <div class="progress-bar-track">
                                <div class="progress-bar-fill c-fill" id="progress-fill-C" style="width: 0%;"></div>
                            </div>
                            <span class="skill-percent" id="progress-text-C">Level 1</span>
                        </div>
                        <!-- C++ -->
                        <div class="skill-progress-row">
                            <span class="skill-name">C++</span>
                            <div class="progress-bar-track">
                                <div class="progress-bar-fill cpp-fill" id="progress-fill-Cpp" style="width: 0%;"></div>
                            </div>
                            <span class="skill-percent" id="progress-text-Cpp">Level 1</span>
                        </div>
                        <!-- Python -->
                        <div class="skill-progress-row">
                            <span class="skill-name">Python</span>
                            <div class="progress-bar-track">
                                <div class="progress-bar-fill python-fill" id="progress-fill-Python" style="width: 0%;"></div>
                            </div>
                            <span class="skill-percent" id="progress-text-Python">Level 1</span>
                        </div>
                        <!-- Java -->
                        <div class="skill-progress-row">
                            <span class="skill-name">Java</span>
                            <div class="progress-bar-track">
                                <div class="progress-bar-fill java-fill" id="progress-fill-Java" style="width: 0%;"></div>
                            </div>
                            <span class="skill-percent" id="progress-text-Java">Level 1</span>
                        </div>
                        <!-- PHP -->
                        <div class="skill-progress-row">
                            <span class="skill-name">PHP</span>
                            <div class="progress-bar-track">
                                <div class="progress-bar-fill php-fill" id="progress-fill-PHP" style="width: 0%;"></div>
                            </div>
                            <span class="skill-percent" id="progress-text-PHP">Level 1</span>
                        </div>
                    </div>
                </div>

                <!-- Card 4: Gifts Section (Mock 3D Gifts list) -->
                <div class="profile-section-card">
                    <h3 class="section-card-title"><i class="fa-solid fa-gift"></i> Unlocked Gifts</h3>
                    <div class="gifts-grid">
                        <div class="gift-box-item">
                            <div class="gift-icon">🎁</div>
                            <h4>Starter Pack</h4>
                        </div>
                        <div class="gift-box-item">
                            <div class="gift-icon">💎</div>
                            <h4>Diamond Badge</h4>
                        </div>
                        <div class="gift-box-item">
                            <div class="gift-icon">🚀</div>
                            <h4>Speed Booster</h4>
                        </div>
                        <div class="gift-box-item">
                            <div class="gift-icon">👑</div>
                            <h4>Code King</h4>
                        </div>
                    </div>
                </div>

                <!-- Card 5: Achievements Grid & Completed split row -->
                <div class="profile-split-row">
                    <!-- Achievements Panel -->
                    <div class="profile-sub-card">
                        <div class="sub-card-header">
                            <h3><i class="fa-solid fa-medal"></i> Achievements</h3>
                        </div>
                        <div class="achievements-grid-display">
                            <div class="achievement-item-card">
                                <span class="ach-emoji">🏆</span>
                                <h5>Independent Coder</h5>
                            </div>
                            <div class="achievement-item-card">
                                <span class="ach-emoji">⚡</span>
                                <h5>Fast Debugger</h5>
                            </div>
                            <div class="achievement-item-card">
                                <span class="ach-emoji">🔥</span>
                                <h5>30 Days Streak</h5>
                            </div>
                            <div class="achievement-item-card">
                                <span class="ach-emoji">💻</span>
                                <h5>100 Programs</h5>
                            </div>
                        </div>
                    </div>

                    <!-- Completed Challenges Panel -->
                    <div class="profile-sub-card">
                        <div class="sub-card-header">
                            <h3><i class="fa-solid fa-list-check"></i> Recent Challenges</h3>
                        </div>
                        <ul class="recent-challenges-list" id="recent-challenges-list">
                            <li>
                                <div class="rc-info">
                                    <i class="fa-solid fa-circle-check rc-success"></i>
                                    <span>Python Exception Hunt</span>
                                </div>
                                <span class="rc-status-badge">Completed</span>
                            </li>
                            <li>
                                <div class="rc-info">
                                    <i class="fa-solid fa-circle-check rc-success"></i>
                                    <span>C Pointer Puzzle</span>
                                </div>
                                <span class="rc-status-badge">Completed</span>
                            </li>
                            <li>
                                <div class="rc-info">
                                    <i class="fa-solid fa-circle-check rc-success"></i>
                                    <span>Java Error Fix</span>
                                </div>
                                <span class="rc-status-badge">Completed</span>
                            </li>
                            <li>
                                <div class="rc-info">
                                    <i class="fa-solid fa-circle-check rc-success"></i>
                                    <span>HTML Layout Debug</span>
                                </div>
                                <span class="rc-status-badge">Completed</span>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </main>
        
    </div>

    <!-- ========================================================
         EDIT PROFILE POPUP MODAL OVERLAY
         ======================================================== -->
    <div class="edit-profile-modal-overlay" id="edit-profile-modal">
        <div class="edit-profile-card">
            <button class="btn-close-edit-modal" id="btn-close-edit">&times;</button>
            <h2 class="edit-modal-title"><i class="fa-solid fa-user-edit"></i> Edit Profile</h2>
            
            <form id="form-edit-profile">
                <div class="form-group">
                    <label for="input-edit-name">Display Name</label>
                    <input type="text" id="input-edit-name" placeholder="Enter display name" required autocomplete="off">
                </div>
                <div class="form-group">
                    <label for="input-edit-username">Username</label>
                    <input type="text" id="input-edit-username" placeholder="Enter username (e.g. @sans_24)" required autocomplete="off">
                </div>
                <div class="form-group">
                    <label for="input-edit-bio">Bio Tagline</label>
                    <input type="text" id="input-edit-bio" placeholder="Enter bio description" required autocomplete="off">
                </div>
                <button type="submit" class="btn-submit-profile-edit">Save Changes</button>
            </form>
        </div>
    </div>

    <!-- Hidden File Input for Avatar Selection -->
    <input type="file" id="avatar-file-input" accept="image/*" style="display:none;">

    <!-- Image Viewer Modal Overlay -->
    <div class="image-viewer-overlay" id="avatar-viewer-modal">
        <div class="image-viewer-container">
            <button class="btn-close-image-viewer" id="btn-close-viewer">&times;</button>
            <img src="" alt="Full Avatar Preview" id="viewer-preview-img">
        </div>
    </div>

    <style>
    .image-viewer-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        backdrop-filter: blur(10px);
        z-index: 999999;
        display: none;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    .image-viewer-overlay.show {
        display: flex;
        opacity: 1;
    }
    .image-viewer-container {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .image-viewer-container img {
        max-width: 100%;
        max-height: 80vh;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8);
        border: 3px solid rgba(138, 92, 246, 0.4);
        transform: scale(0.9);
        transition: transform 0.3s ease;
    }
    .image-viewer-overlay.show img {
        transform: scale(1);
    }
    .btn-close-image-viewer {
        position: absolute;
        top: -45px;
        right: 0;
        background: none;
        border: none;
        color: #fff;
        font-size: 2.5rem;
        cursor: pointer;
        line-height: 1;
        transition: color 0.2s, transform 0.2s;
    }
    .btn-close-image-viewer:hover {
        color: #a78bfa;
        transform: scale(1.1);
    }
    </style>

    <!-- Script triggers -->
    <script src="challenges_db.js?v=1.0.1"></script>
    <script src="profile.js?v=1.0.8"></script>
    <script src="notifications.js?v=1.0.1"></script>
</body>
</html>
