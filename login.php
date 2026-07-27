<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Join Code Editing Clone</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="login.css">
</head>
<body>

    <!-- Dynamic 3D Grid particles background -->
    <div class="space-bg">
        <div class="starfield"></div>
        <div class="grid-3d"></div>
    </div>

    <div class="login-wrapper">
        <!-- Top Navbar -->
        <header class="login-header">
            <a href="index.php" class="logo">
                <img src="logo.png" alt="Code Editing Clone Logo" class="logo-img-new">
                <span class="logo-text">Code Editing Clone</span>
            </a>
            <a href="index.php" class="back-home"><i class="fa-solid fa-arrow-left"></i> Back to Home</a>
        </header>

        <!-- Main Content Area -->
        <div class="login-container" id="login-container">
            
            <!-- Left Info Panel -->
            <div class="info-panel">
                <div class="welcome-section">
                    <h1 class="welcome-title">Join <span class="highlight-text">Code Editing Clone</span></h1>
                    <p class="welcome-subtitle">Start your coding journey today!</p>
                </div>

                <!-- 3D Laptop/Workspace illustration -->
                <div class="illustration-box">
                    <img src="laptop_mug_3d.jpg" alt="Workspace 3D" class="main-3d-art">
                    <div class="radial-purple-glow"></div>
                </div>

                <!-- Benefits Cards Row -->
                <div class="benefits-row">
                    <div class="benefit-card">
                        <div class="benefit-icon bg-cyan-dim"><i class="fa-solid fa-bullseye text-cyan"></i></div>
                        <div class="benefit-content">
                            <h5>Solve Challenges</h5>
                            <p>Fix errors and improve skills</p>
                        </div>
                    </div>
                    <div class="benefit-card">
                        <div class="benefit-icon bg-yellow-dim"><i class="fa-solid fa-award text-yellow"></i></div>
                        <div class="benefit-content">
                            <h5>Earn Rewards</h5>
                            <p>Collect points, coins and badges</p>
                        </div>
                    </div>
                    <div class="benefit-card">
                        <div class="benefit-icon bg-purple-dim"><i class="fa-solid fa-chart-line text-purple"></i></div>
                        <div class="benefit-content">
                            <h5>Level Up</h5>
                            <p>Unlock new levels and become a pro</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Volumetric Form Card -->
            <div class="form-panel">
                <div class="auth-card">
                    <!-- Avatar Profile Header -->
                    <div class="avatar-header">
                        <div class="avatar-ring">
                            <i class="fa-solid fa-user-astronaut"></i>
                        </div>
                    </div>

                    <!-- Dynamic Card Heading -->
                    <div class="card-heading">
                        <h2 id="auth-title">Create Your Account</h2>
                        <p id="auth-subtitle">Fill in the details to get started</p>
                    </div>

                    <!-- Registration & Login Form -->
                    <form id="auth-form">
                        <!-- Full Name (Only in Sign Up mode) -->
                        <div class="input-field signup-field">
                            <i class="fa-solid fa-user"></i>
                            <input type="text" id="name" placeholder="Full Name" required>
                        </div>

                        <!-- Email Address -->
                        <div class="input-field">
                            <i class="fa-solid fa-envelope"></i>
                            <input type="email" id="email" placeholder="Email Address" required>
                        </div>

                        <!-- Password -->
                        <div class="input-field">
                            <i class="fa-solid fa-lock"></i>
                            <input type="password" id="password" placeholder="Password" required>
                        </div>

                        <!-- Forgot Password Link -->
                        <div class="forgot-link-wrapper" id="forgot-link-wrapper" style="text-align: right; margin-top: -8px; margin-bottom: 15px; display: none;">
                            <a href="#" id="forgot-password-trigger" style="color: #a78bfa; font-size: 0.8rem; text-decoration: none; font-weight: 600; transition: opacity 0.2s;">Forgot Password?</a>
                        </div>

                        <!-- Confirm Password (Only in Sign Up mode) -->
                        <div class="input-field signup-field">
                            <i class="fa-solid fa-lock"></i>
                            <input type="password" id="confirm-password" placeholder="Confirm Password" required>
                        </div>

                        <!-- Submit Button -->
                        <button type="submit" class="btn-submit" id="btn-auth-submit">
                            <i class="fa-solid fa-user-plus"></i> <span id="btn-text">Register</span>
                        </button>
                    </form>

                    <div class="divider">
                        <span>OR</span>
                    </div>

                    <!-- Dynamic bottom link -->
                    <div class="toggle-link">
                        <span id="toggle-lbl">Already have an account?</span>
                        <a href="#" id="auth-toggle-btn">Login</a>
                    </div>
                </div>
            </div>

        </div>
    </div>

    <!-- Forgot Password Modal Overlay -->
    <div class="forgot-modal-overlay" id="forgot-modal">
        <div class="forgot-card">
            <button class="btn-close-forgot-modal" id="btn-close-forgot">&times;</button>
            <h2 class="forgot-modal-title" style="color: #fff; font-size: 1.5rem; font-weight: 800; margin-bottom: 5px;"><i class="fa-solid fa-key" style="color: #a78bfa; margin-right: 8px;"></i> Reset Password</h2>
            <p class="forgot-modal-subtitle" style="color: #8585ad; font-size: 0.85rem; margin-bottom: 25px;">Enter your email and new password to reset it</p>
            
            <form id="form-forgot-password">
                <div class="form-group" style="margin-bottom: 20px; text-align: left;">
                    <label for="forgot-email" style="display: block; font-size: 0.85rem; color: #cbd5e1; margin-bottom: 6px; font-weight: 600;">Email Address</label>
                    <input type="email" id="forgot-email" placeholder="Enter your email" required style="width: 100%; padding: 12px; background: rgba(255,255,255,0.04); border: 1px solid rgba(138, 92, 246, 0.2); border-radius: 10px; color: #fff; outline: none; font-family: 'Outfit';">
                </div>
                <div class="form-group" style="margin-bottom: 25px; text-align: left;">
                    <label for="forgot-new-password" style="display: block; font-size: 0.85rem; color: #cbd5e1; margin-bottom: 6px; font-weight: 600;">New Password</label>
                    <input type="password" id="forgot-new-password" placeholder="Enter new password" required style="width: 100%; padding: 12px; background: rgba(255,255,255,0.04); border: 1px solid rgba(138, 92, 246, 0.2); border-radius: 10px; color: #fff; outline: none; font-family: 'Outfit';">
                </div>
                <button type="submit" class="btn-submit-forgot" style="width: 100%; padding: 14px; background: #8a5cf6; color: #fff; border: none; border-radius: 10px; font-weight: 800; cursor: pointer; transition: background 0.2s, transform 0.1s; font-family: 'Outfit';">Reset Password</button>
            </form>
        </div>
    </div>

    <style>
    .forgot-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(12px);
        z-index: 999999;
        display: none;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    .forgot-modal-overlay.show {
        display: flex;
        opacity: 1;
    }
    .forgot-card {
        background: rgba(22, 22, 34, 0.98);
        border: 1px solid rgba(138, 92, 246, 0.25);
        border-radius: 20px;
        padding: 35px 30px;
        width: 90%;
        max-width: 420px;
        text-align: center;
        position: relative;
        box-shadow: 0 20px 45px rgba(0, 0, 0, 0.7);
        font-family: 'Outfit', sans-serif;
    }
    .btn-close-forgot-modal {
        position: absolute;
        top: 18px;
        right: 18px;
        background: none;
        border: none;
        color: #8585ad;
        font-size: 1.8rem;
        cursor: pointer;
        line-height: 1;
        transition: color 0.2s;
    }
    .btn-close-forgot-modal:hover {
        color: #fff;
    }
    .btn-submit-forgot:hover {
        background: #7c3aed;
    }
    .btn-submit-forgot:active {
        transform: scale(0.98);
    }
    </style>

    <!-- Custom Script -->
    <script src="login.js?v=1.0.2"></script>
</body>
</html>
