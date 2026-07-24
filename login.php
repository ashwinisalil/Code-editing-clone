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

    <!-- Custom Script -->
    <script src="login.js?v=1.0.1"></script>
</body>
</html>
