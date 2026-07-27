<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Settings - Code Editing Clone</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="dashboard.css">
    <link rel="stylesheet" href="settings.css">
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
                    <li class="menu-item">
                        <a href="profile.php"><i class="fa-solid fa-user-ninja"></i> Profile</a>
                    </li>
                    <li class="menu-item">
                        <a href="#" id="btn-logout-sidebar"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
                    </li>
                    <li class="menu-item active">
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
                    <h2 class="page-title-label"><i class="fa-solid fa-gear"></i> System Settings</h2>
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

            <!-- Scroll Area for Settings Contents -->
            <div class="scroll-arena" style="max-width: 600px; margin: 0 auto; width: 100%;">
                
                <div class="settings-list-container">
                    
                    <!-- Group 1: Account -->
                    <div class="settings-group-card">
                        <div class="settings-item" id="set-account">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-user-shield group-icon-accent"></i>
                                <span>Account Management</span>
                            </div>
                            <div class="settings-item-right">
                                <span class="badge-status-warning">Low account security</span>
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                    </div>

                    <!-- Group 2: Preferences -->
                    <div class="settings-group-card">
                        <div class="settings-item" id="set-notifications">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-bell group-icon-accent"></i>
                                <span>Message Notification</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                        <div class="settings-item" id="set-privacy">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-lock group-icon-accent"></i>
                                <span>Privacy</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                        <div class="settings-item" id="set-general">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-sliders group-icon-accent"></i>
                                <span>General</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                    </div>

                    <!-- Group 3: Memory / Cache -->
                    <div class="settings-group-card">
                        <div class="settings-item" id="set-clear-cache">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-trash-can group-icon-accent"></i>
                                <span>Clear Cache</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                    </div>

                    <!-- Group 4: Diagnostics & Tools -->
                    <div class="settings-group-card">
                        <div class="settings-item" id="set-quick-repair">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-screwdriver-wrench group-icon-accent"></i>
                                <span>Quick Repair</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                        <div class="settings-item" id="set-test-network">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-network-wired group-icon-accent"></i>
                                <span>Test Network</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                        <div class="settings-item" id="set-upload-log">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-cloud-arrow-up group-icon-accent"></i>
                                <span>Upload log</span>
                            </div>
                            <div class="settings-item-right">
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                    </div>

                    <!-- Group 5: Info -->
                    <div class="settings-group-card">
                        <div class="settings-item" id="set-about">
                            <div class="settings-item-left">
                                <i class="fa-solid fa-circle-info group-icon-accent"></i>
                                <span>About Us</span>
                            </div>
                            <div class="settings-item-right">
                                <span class="badge-status-normal">V 6.3.5</span>
                                <i class="fa-solid fa-chevron-right chevron-nav"></i>
                            </div>
                        </div>
                    </div>

                    <!-- Group 6: Logout action row -->
                    <div class="settings-logout-card" id="set-logout">
                        <span>Log Out</span>
                    </div>

                </div>

            </div>
        </main>
        
    <!-- Universal Settings Details Modal -->
    <div class="settings-detail-modal-overlay" id="settings-detail-modal">
        <div class="settings-detail-card">
            <button class="btn-close-detail-modal" id="btn-close-detail">&times;</button>
            <h2 id="detail-modal-title"><i class="fa-solid fa-gear"></i> Settings Info</h2>
            <div id="detail-modal-content">
                <!-- Injected dynamically by settings.js -->
            </div>
        </div>
    </div>

    <!-- Script triggers -->
    <script src="settings.js?v=1.0.1"></script>
</body>
</html>
