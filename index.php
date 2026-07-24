<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Code Editing Clone - Learn Coding Like Playing A Game</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;700&family=Outfit:wght@300;400;500;600;700;900&display=swap" rel="stylesheet">
    <!-- FontAwesome for Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Fluid Animated Background (3 Bright Neon Colors Mesh) -->
    <div class="fluid-background">
        <div class="blob blob-cyan"></div>
        <div class="blob blob-purple"></div>
        <div class="blob blob-pink"></div>
    </div>

    <!-- Sticky Navigation Bar -->
    <header class="navbar">
        <div class="nav-container">
            <!-- Logo with dynamic image fallback handler -->
                <a href="index.php" class="logo">
                <img src="logo.png" alt="Code Editing Clone Logo" class="logo-img-new">
            </a>
            
            <nav class="nav-menu">
                <ul>
                    <li><a href="#" class="nav-link active"><i class="fa-solid fa-house"></i> Home</a></li>
                    <li><a href="#about" class="nav-link"><i class="fa-solid fa-circle-info"></i> About Us</a></li>
                    <li><a href="#features" class="nav-link"><i class="fa-solid fa-gamepad"></i> Features</a></li>
                    <li><a href="#languages" class="nav-link"><i class="fa-solid fa-laptop-code"></i> Languages</a></li>
                    <li><a href="#feedback" class="nav-link"><i class="fa-solid fa-comments"></i> Feedback</a></li>
                </ul>
            </nav>
            
            <div class="nav-actions">
                <!-- User Stats in Navigation -->
                <div class="nav-stats">
                    <div class="nav-stat coins">
                        <i class="fa-solid fa-coins"></i> <span id="header-coins">50</span>
                    </div>
                    <div class="nav-stat points">
                        <i class="fa-solid fa-star"></i> <span id="header-xp">50</span>
                    </div>
                </div>
                <div id="auth-buttons-container" style="display: flex; align-items: center; gap: 1rem;">
                    <a href="login.php?mode=signin" class="btn-login">Login</a>
                    <a href="login.php?mode=signup" class="btn-register">Register</a>
                </div>
            </div>
        </div>
    </header>

    <main>
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="hero-container">
                <!-- Hero Left: Text & CTA -->
                <div class="hero-content">
                    <div class="badge">
                        <i class="fa-solid fa-graduation-cap"></i> Gamified Debugging
                    </div>
                    <!-- 3D Interactive Text Heading -->
                    <h1 class="title-3d">Learn Coding<br>Like Playing<br><span class="gradient-text">A Game</span></h1>
                    <p class="hero-subtext">
                        Solve coding challenges. Fix syntax and logic errors. Earn rewards. Unlock levels. Become a coding expert.
                    </p>
                    <div class="hero-cta">
                        <a href="login.php" class="btn-primary">
                            Start Learning <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>

                <!-- Hero Right: Coder Illustration & Floating Badges -->
                <div class="hero-image-container">
                    <!-- Base Illustration -->
                    <div class="hero-image-wrapper">
                        <img src="hero-coder.jpg" alt="Developer Coding" class="hero-main-img">
                        <div class="img-glow-overlay"></div>
                    </div>

                    <!-- Floating Neon Badges (C, C++, Java, Python, PHP, HTML) -->
                    <div class="floating-badge badge-html" data-lang="HTML">
                        <i class="fa-brands fa-html5"></i>
                    </div>
                    <div class="floating-badge badge-php" data-lang="PHP">
                        <i class="fa-brands fa-php"></i>
                    </div>
                    <div class="floating-badge badge-java" data-lang="Java">
                        <i class="fa-brands fa-java"></i>
                    </div>
                    <div class="floating-badge badge-c" data-lang="C">
                        <span class="c-text">C</span>
                    </div>
                    <div class="floating-badge badge-cpp" data-lang="C++">
                        <span class="cpp-text">C++</span>
                    </div>
                    <div class="floating-badge badge-python" data-lang="Python">
                        <i class="fa-brands fa-python"></i>
                    </div>
                    <div class="floating-badge badge-code" data-lang="Code Editor">
                        <i class="fa-solid fa-code"></i>
                    </div>
                </div>
            </div>

            <!-- Floating Stats Panel (Glassmorphic) -->
            <div class="stats-panel-container">
                <div class="stats-panel">
                    <div class="stat-item trophy">
                        <div class="stat-icon-wrapper">
                            <i class="fa-solid fa-trophy"></i>
                        </div>
                        <div class="stat-info">
                            <h3>1200+</h3>
                            <p>Challenges</p>
                        </div>
                    </div>
                    <div class="stat-divider"></div>
                    <div class="stat-item users">
                        <div class="stat-icon-wrapper">
                            <i class="fa-solid fa-users"></i>
                        </div>
                        <div class="stat-info">
                            <h3>50K+</h3>
                            <p>Users</p>
                        </div>
                    </div>
                    <div class="stat-divider"></div>
                    <div class="stat-item languages">
                        <div class="stat-icon-wrapper">
                            <i class="fa-solid fa-code"></i>
                        </div>
                        <div class="stat-info">
                            <h3>6 Languages</h3>
                            <p>C, C++, Java, Py, PHP, HTML</p>
                        </div>
                    </div>
                    <div class="stat-divider"></div>
                    <div class="stat-item levels">
                        <div class="stat-icon-wrapper">
                            <i class="fa-solid fa-gamepad"></i>
                        </div>
                        <div class="stat-info">
                            <h3>100+</h3>
                            <p>Game Levels</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Coding Arena has been moved to its own dedicated page: challenges.html -->

        <!-- How It Works Section -->
        <section id="how-it-works" class="how-it-works-section">
            <div class="container">
                <div class="section-header">
                    <h2>How It Works</h2>
                    <p>Start your gamified learning journey in three simple steps.</p>
                </div>
                <div class="steps-grid">
                    <div class="step-card">
                        <div class="step-icon-wrapper">01</div>
                        <h3>Choose a Level</h3>
                        <p>Pick your target coding language and unlock easy, medium, or hard difficulty levels.</p>
                        <div class="glow-border"></div>
                    </div>
                    <div class="step-card">
                        <div class="step-icon-wrapper">02</div>
                        <h3>Find & Fix Bugs</h3>
                        <p>Analyze compiler trace outputs to target syntax errors inside our custom text workspace.</p>
                        <div class="glow-border"></div>
                    </div>
                    <div class="step-card">
                        <div class="step-icon-wrapper">03</div>
                        <h3>Earn Points & Coins</h3>
                        <p>Succeed to earn XP points to level up, and coins to buy hints when facing difficult bugs.</p>
                        <div class="glow-border"></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Languages Section -->
        <section id="languages" class="languages-section">
            <div class="container">
                <div class="section-header">
                    <h2>Supported Languages</h2>
                    <p>Master syntax nuances across 6 core web and system architectures.</p>
                </div>
                <div class="languages-grid">
                    <div class="lang-show-card html">
                        <i class="fa-brands fa-html5"></i>
                        <h3>HTML</h3>
                        <p>Document Structure</p>
                    </div>
                    <div class="lang-show-card php">
                        <i class="fa-brands fa-php"></i>
                        <h3>PHP</h3>
                        <p>Server-side Scripts</p>
                    </div>
                    <div class="lang-show-card java">
                        <i class="fa-brands fa-java"></i>
                        <h3>Java</h3>
                        <p>Application Objects</p>
                    </div>
                    <div class="lang-show-card c">
                        <span class="c-symbol">C</span>
                        <h3>C Language</h3>
                        <p>Compiling Mechanics</p>
                    </div>
                    <div class="lang-show-card cpp">
                        <span class="cpp-symbol">C++</span>
                        <h3>C++ Code</h3>
                        <p>Systems Logic</p>
                    </div>
                    <div class="lang-show-card python">
                        <i class="fa-brands fa-python"></i>
                        <h3>Python</h3>
                        <p>Indentation Blocks</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section id="features" class="features-section">
            <div class="container">
                <div class="section-header">
                    <h2>Game Features</h2>
                    <p>Designed to help you master debugging logic, code structures, and language-specific details.</p>
                </div>

                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon orange-glow">
                            <i class="fa-solid fa-code-branch"></i>
                        </div>
                        <h3>Multi-Language Selection</h3>
                        <p>Practice and master syntax nuances across multiple backend and structural languages: C, C++, Java, Python, PHP, and HTML.</p>
                        <div class="glow-border"></div>
                    </div>

                    <div class="feature-card">
                        <div class="feature-icon cyan-glow">
                            <i class="fa-solid fa-gauge-high"></i>
                        </div>
                        <h3>Graded Difficulty Levels</h3>
                        <p>Scale up from basic missing characters (Easy) to complex array boundaries, pointer allocations, and namespace conflicts (Hard).</p>
                        <div class="glow-border"></div>
                    </div>

                    <div class="feature-card">
                        <div class="feature-icon yellow-glow">
                            <i class="fa-solid fa-coins"></i>
                        </div>
                        <h3>Hint Economy Wallet</h3>
                        <p>Spend coins to buy progressive hints when stuck. Hints provide line context, compiler rule explanations, or direct code corrections.</p>
                        <div class="glow-border"></div>
                    </div>

                    <div class="feature-card">
                        <div class="feature-icon purple-glow">
                            <i class="fa-solid fa-award"></i>
                        </div>
                        <h3>Streaks & Badges Rewards</h3>
                        <p>Maintain daily login streaks to claim bonus coins, gain XP to level up, and unlock merits badges to show off on the leaderboards.</p>
                        <div class="glow-border"></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Us Section -->
        <section id="about" class="about-section">
            <div class="container about-container">
                <div class="about-text-content">
                    <h2>Play, Debug, Level Up</h2>
                    <p>
                        Traditional coding platforms test you on structural algorithm generation. But in professional settings, up to 70% of developer time is spent reading, understanding, and debugging existing code.
                    </p>
                    <p>
                        Code Editing Clone focuses specifically on teaching you how to debug. Through gamified levels, you will build a sharp eye for syntax defects and logic flaws, turning debugging into second nature.
                    </p>
                    <ul class="about-checklist">
                        <li><i class="fa-solid fa-circle-check"></i> Interactive in-browser compiler engine.</li>
                        <li><i class="fa-solid fa-circle-check"></i> Hundreds of pre-built challenges in 6 major languages.</li>
                        <li><i class="fa-solid fa-circle-check"></i> Competitive global leaderboards.</li>
                    </ul>
                </div>
                <div class="about-card-visual">
                    <div class="visual-badge-list">
                        <div class="visual-badge-item">
                            <span class="badge-num">1</span>
                            <span class="badge-lbl">Read Code</span>
                        </div>
                        <div class="visual-badge-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                        <div class="visual-badge-item">
                            <span class="badge-num">2</span>
                            <span class="badge-lbl">Fix Errors</span>
                        </div>
                        <div class="visual-badge-arrow"><i class="fa-solid fa-arrow-right"></i></div>
                        <div class="visual-badge-item">
                            <span class="badge-num">3</span>
                            <span class="badge-lbl">Earn Coins</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Feedback Section -->
        <section id="feedback" class="contact-section">
            <div class="container">
                <div class="section-header">
                    <h2>Submit Feedback</h2>
                    <p>Have suggestions, bugs to report, or custom level requests? Send us your feedback and our team will review it.</p>
                </div>

                <div class="contact-layout">
                    <!-- Info details -->
                    <div class="contact-info">
                        <div class="info-card">
                            <i class="fa-solid fa-envelope"></i>
                            <div>
                                <h4>Email</h4>
                                <p>support@codeeditingclone.com</p>
                            </div>
                        </div>
                        <div class="info-card">
                            <i class="fa-solid fa-phone"></i>
                            <div>
                                <h4>Phone</h4>
                                <p>+1 (800) 123-4567</p>
                            </div>
                        </div>
                        <div class="info-card">
                            <i class="fa-solid fa-map-location-dot"></i>
                            <div>
                                <h4>Our HQ</h4>
                                <p>Coding Arena, Science City, India</p>
                            </div>
                        </div>
                    </div>

                    <!-- Feedback Form -->
                    <div class="contact-form-card">
                        <form id="contact-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="name">Name</label>
                                    <input type="text" id="name" placeholder="John Doe" required>
                                </div>
                                <div class="form-group">
                                    <label for="email">Email</label>
                                    <input type="email" id="email" placeholder="john@example.com" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="message">Your Feedback</label>
                                <textarea id="message" rows="5" placeholder="Share your thoughts or report issues with us..." required></textarea>
                            </div>
                            <button type="submit" class="btn-submit">
                                Send Feedback <i class="fa-solid fa-paper-plane"></i>
                            </button>
                        </form>
                        <div class="contact-success-msg" id="contact-success">
                            <i class="fa-solid fa-paper-plane"></i> Feedback submitted successfully! Thank you for helping us improve.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer>
        <div class="footer-container">
            <div class="footer-brand">
                <a href="#" class="logo">
                    <i class="fa-solid fa-code"></i> Code Editing Clone
                </a>
                <p>An interactive, gamified e-learning environment built to accelerate syntax comprehension and debugging agility.</p>
            </div>
            <div class="footer-links-grid">
                <div class="links-column">
                    <h4>Navigation</h4>
                    <a href="#">Home</a>
                    <a href="#about">About Us</a>
                    <a href="#features">Features</a>
                    <a href="#languages">Languages</a>
                    <a href="#how-it-works">How It Works</a>
                </div>
                <div class="links-column">
                    <h4>Socials</h4>
                    <a href="#"><i class="fa-brands fa-github"></i> GitHub</a>
                    <a href="#"><i class="fa-brands fa-discord"></i> Discord</a>
                    <a href="#"><i class="fa-brands fa-twitter"></i> Twitter</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Code Editing Clone. All Rights Reserved. Learn by Debugging &bull; Level Up &bull; Earn Coins.</p>
        </div>
    </footer>

    <!-- Custom Script -->
    <script src="script.js"></script>
    <script>
        document.addEventListener("DOMContentLoaded", () => {
            const feedbackForm = document.getElementById("contact-form");
            const successMsg = document.getElementById("contact-success");

            if (feedbackForm) {
                feedbackForm.addEventListener("submit", (e) => {
                    e.preventDefault();

                    const nameVal = document.getElementById("name").value.trim();
                    const emailVal = document.getElementById("email").value.trim();
                    const messageVal = document.getElementById("message").value.trim();

                    // Send to backend save_feedback.php
                    fetch("save_feedback.php", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            name: nameVal,
                            email: emailVal,
                            message: messageVal
                        })
                    })
                    .then(res => res.json())
                    .then(data => {
                        if (data.status === "success") {
                            // Show success message using .show class
                            if (successMsg) {
                                successMsg.innerHTML = `<i class="fa-solid fa-paper-plane"></i> ${data.message}`;
                                successMsg.classList.add("show");
                            }
                            feedbackForm.reset();
                            
                            // Hide success message after 5 seconds
                            setTimeout(() => {
                                if (successMsg) successMsg.classList.remove("show");
                            }, 5000);
                        } else {
                            alert("Error: " + data.message);
                        }
                    })
                    .catch(err => {
                        console.error("Feedback submit error: ", err);
                        alert("Database server connection error! Please make sure to run setup_db.php to configure MySQL.");
                    });
                });
            }
        });
    </script>
</body>
</html>
