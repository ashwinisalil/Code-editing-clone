<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Coding Arena - Code Editing Clone</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- Fluid Mesh Background -->
    <div class="fluid-background">
        <div class="blob blob-cyan"></div>
        <div class="blob blob-purple"></div>
        <div class="blob blob-pink"></div>
    </div>

    <!-- Playground Header Navbar -->
    <header class="navbar">
        <div class="nav-container">
            <a href="index.php" class="logo">
                <img src="logo.png" alt="Code Editing Clone Logo" class="logo-img-new">
                <span class="logo-text" style="font-size: 1.45rem; font-weight: 900; background: linear-gradient(90deg, var(--primary), var(--secondary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Code Editing Clone</span>
            </a>
            
            <nav class="nav-menu">
                <ul>
                    <li><a href="index.php" class="nav-link"><i class="fa-solid fa-house"></i> Home</a></li>
                    <li><a href="dashboard.php" class="nav-link"><i class="fa-solid fa-chart-simple"></i> Dashboard</a></li>
                    <li><a href="challenges.php" class="nav-link active"><i class="fa-solid fa-code"></i> Play Arena</a></li>
                </ul>
            </nav>
            
            <div class="nav-actions">
                <!-- User Stats in Navigation -->
                <div class="nav-stats">
                    <div class="nav-stat coins" title="Coins">
                        <i class="fa-solid fa-coins"></i> <span id="header-coins">50</span>
                    </div>
                    <div class="nav-stat points" title="XP Points">
                        <i class="fa-solid fa-star"></i> <span id="header-xp">50</span>
                    </div>
                </div>
                <div id="auth-buttons-container" style="display: flex; align-items: center; gap: 1rem;">
                    <!-- Dynamically swapped by script.js -->
                </div>
            </div>
        </div>
    </header>

    <main style="padding: 3rem 0;">
        <!-- Interactive Game Demo Section -->
        <section id="game-demo" class="demo-section">
            <div class="container">
                <div class="section-header">
                    <h2>Coding Arena</h2>
                    <p>Select a language, choose your difficulty, pick a problem, and correct the bugs. Remember: NO copy-pasting allowed!</p>
                </div>

                <!-- Language Selector Grid -->
                <div class="language-cards-grid" id="lang-selector-row">
                    <!-- C -->
                    <div class="lang-card active" data-lang="C">
                        <div class="lang-icon-shield c-shield">C</div>
                        <h4 class="lang-card-title">C</h4>
                        <p class="lang-card-desc">Master the fundamentals of C programming.</p>
                        <button class="btn-lang-action">Selected</button>
                    </div>
                    <!-- C++ -->
                    <div class="lang-card" data-lang="C++">
                        <div class="lang-icon-shield cpp-shield">C++</div>
                        <h4 class="lang-card-title">C++</h4>
                        <p class="lang-card-desc">Object-oriented programming power.</p>
                        <button class="btn-lang-action">Choose</button>
                    </div>
                    <!-- Java -->
                    <div class="lang-card" data-lang="Java">
                        <div class="lang-icon-shield java-shield"><i class="fa-solid fa-mug-hot"></i></div>
                        <h4 class="lang-card-title">Java</h4>
                        <p class="lang-card-desc">Write once, run anywhere with Java.</p>
                        <button class="btn-lang-action">Choose</button>
                    </div>
                    <!-- Python -->
                    <div class="lang-card" data-lang="Python">
                        <div class="lang-icon-shield python-shield"><i class="fa-brands fa-python"></i></div>
                        <h4 class="lang-card-title">Python</h4>
                        <p class="lang-card-desc">Simple, powerful & beginner friendly.</p>
                        <button class="btn-lang-action">Choose</button>
                    </div>
                    <!-- HTML -->
                    <div class="lang-card" data-lang="HTML">
                        <div class="lang-icon-shield html-shield"><i class="fa-brands fa-html5"></i></div>
                        <h4 class="lang-card-title">HTML</h4>
                        <p class="lang-card-desc">The structural markup of the web.</p>
                        <button class="btn-lang-action">Choose</button>
                    </div>
                    <!-- PHP -->
                    <div class="lang-card" data-lang="PHP">
                        <div class="lang-icon-shield php-shield"><i class="fa-brands fa-php"></i></div>
                        <h4 class="lang-card-title">PHP</h4>
                        <p class="lang-card-desc">Server-side web scripting engine.</p>
                        <button class="btn-lang-action">Choose</button>
                    </div>
                </div>

                <!-- Difficulty Selector and Problem List Selector -->
                <div class="arena-selectors">
                    <div class="difficulty-tabs">
                        <button class="btn-diff active" data-diff="easy">Easy</button>
                        <button class="btn-diff" data-diff="medium">Medium</button>
                        <button class="btn-diff" data-diff="hard">Hard</button>
                    </div>
                    <div class="problem-badges" id="problem-badges-container">
                        <!-- Badges 1 to 10 generated dynamically -->
                    </div>
                </div>

                <div class="playground-layout">
                    <!-- Column 1: Level details & Interactive Code Editor -->
                    <div class="playground-column editor-side">
                        <!-- Level Question Objective Card -->
                        <div class="question-card">
                            <div class="question-header">
                                <span class="badge-level" id="display-problem-title">Problem 1: Hello World</span>
                                <h3 id="display-level-lang">Language: C</h3>
                            </div>
                            <p class="question-desc" id="display-question-text">
                                Task: Spot the syntax error and correct it.
                            </p>
                            <!-- Top Hint Display Banner -->
                            <div id="top-hint-display" class="top-hint-banner">
                                <span class="hint-banner-title"><i class="fa-solid fa-lightbulb"></i> Active Hint:</span>
                                <p id="top-hint-text"></p>
                            </div>
                        </div>

                        <!-- Mini Code Editor -->
                        <div class="mini-editor-card">
                            <div class="editor-header">
                                <div class="editor-dots">
                                    <span class="dot red"></span>
                                    <span class="dot yellow"></span>
                                    <span class="dot green"></span>
                                </div>
                                <span class="editor-tab active" id="editor-filename"><i class="fa-solid fa-file-code"></i> main.c</span>
                                <span class="editor-lang" id="editor-lang-indicator">C</span>
                            </div>
                            
                            <div class="editor-body">
                                <div class="editor-line-numbers" id="editor-line-nums">
                                    <!-- Dynamic line numbers -->
                                </div>
                                <textarea id="editor-textarea" class="code-editor-textarea" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Write/Edit your code here..."></textarea>
                            </div>

                            <!-- Interactive Error Correction Panel -->
                            <div class="editor-fix-panel" id="fix-panel">
                                <div class="fix-panel-header">
                                    <span>
                                        <i class="fa-solid fa-triangle-exclamation"></i>
                                        <span id="fix-error-title">Find and correct the bug in the code editor above!</span>
                                    </span>
                                </div>
                                <div class="fix-input-row" style="justify-content: flex-end; align-items: center; gap: 15px;">
                                    <span id="compiler-status-badge" class="status-badge-inline"></span>
                                    <button class="btn-run" id="btn-run-code" style="width: 180px;">
                                        <i class="fa-solid fa-square-check"></i> Submit Code
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Column 2: System Terminal, Hints, and Interview Preparation Gift -->
                    <div class="playground-column sidebar-side">
                        <!-- Terminal Card -->
                        <div class="terminal-card">
                            <div class="terminal-header">
                                <span><i class="fa-solid fa-terminal"></i> Output Terminal</span>
                                <span class="terminal-status" id="terminal-status">Ready</span>
                            </div>
                            <div class="terminal-body" id="terminal-output">
                                <p class="terminal-log-info">System initialized.</p>
                                <p class="terminal-log-info">Awaiting compiler run...</p>
                            </div>
                            
                            <!-- Gamified Success Rewards Overlay -->
                            <div class="reward-overlay" id="reward-overlay">
                                <div class="reward-content">
                                    <div class="reward-badge">
                                        <i class="fa-solid fa-circle-check animate-pop"></i>
                                    </div>
                                    <h2>Problem Solved!</h2>
                                    <p>Excellent! You successfully resolved the code bug.</p>
                                    <div class="rewards-row" style="margin-bottom: 1.5rem;">
                                        <div class="reward-pill xp">
                                            <i class="fa-solid fa-star"></i> <span>+10 Coins / +10 XP</span>
                                        </div>
                                    </div>
                                    <button class="btn-next-level" id="btn-next-problem" style="background: var(--primary); border: 2px solid #fff; border-radius: 12px; color: #fff; padding: 10px 24px; font-weight: 800; cursor: pointer;">Next Problem <i class="fa-solid fa-arrow-right"></i></button>
                                </div>
                            </div>
                        </div>

                        <!-- Hints Wallet Card -->
                        <div class="hints-card">
                            <div class="hints-header">
                                <span><i class="fa-solid fa-lightbulb"></i> Hints Corner</span>
                                <span class="hints-cost-info"><i class="fa-solid fa-coins"></i> Cost: 5 coins</span>
                            </div>
                            <div class="hints-container">
                                <!-- Hint 1 -->
                                <div class="hint-item" id="hint-1-box">
                                    <div class="hint-title-row">
                                        <h4>Hint 1</h4>
                                        <span class="hint-status-badge locked" id="hint-1-status">Locked</span>
                                    </div>
                                    <div class="hint-content-wrapper">
                                        <div class="hint-blur-overlay" id="hint-1-overlay">
                                            <button class="btn-unlock" id="btn-unlock-hint-1">
                                                <i class="fa-solid fa-lock"></i> Unlock for 5 Coins
                                            </button>
                                        </div>
                                        <p class="hint-text" id="hint-1-text">Unlock to view hint...</p>
                                    </div>
                                </div>
                                <!-- Hint 2 -->
                                <div class="hint-item" id="hint-2-box">
                                    <div class="hint-title-row">
                                        <h4>Hint 2</h4>
                                        <span class="hint-status-badge locked" id="hint-2-status">Locked</span>
                                    </div>
                                    <div class="hint-content-wrapper">
                                        <div class="hint-blur-overlay" id="hint-2-overlay">
                                            <button class="btn-unlock" id="btn-unlock-hint-2">
                                                <i class="fa-solid fa-lock"></i> Unlock for 5 Coins
                                            </button>
                                        </div>
                                        <p class="hint-text" id="hint-2-text">Unlock to view hint...</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Interview preparation gift box -->
                        <div class="interview-gift-card locked" id="interview-gift-card">
                            <div class="gift-header">
                                <i class="fa-solid fa-gift gift-icon animate-bounce"></i>
                                <h3>Interview Prep Gift</h3>
                            </div>
                            <p class="gift-desc" id="gift-desc-text">Complete all 30 problems in C to unlock this premium guide!</p>
                            <button class="btn-claim-gift" id="btn-claim-gift" disabled>
                                <i class="fa-solid fa-lock"></i> Locked
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Interview Questions Modal -->
    <div class="gift-modal-overlay" id="gift-modal-overlay">
        <div class="gift-modal-card">
            <div class="gift-modal-header">
                <h2><i class="fa-solid fa-gift"></i> <span id="gift-modal-lang">C</span> Interview Preparation Guide</h2>
                <button class="btn-close-modal" id="btn-close-gift-modal">&times;</button>
            </div>
            <div class="gift-modal-body" id="gift-modal-content">
                <!-- 10 Questions dynamically loaded -->
            </div>
        </div>
    </div>

    <!-- Custom Database & Script -->
    <script src="challenges_db.js?v=1.0.1"></script>
    <script src="script.js?v=1.0.6"></script>
    <script src="notifications.js?v=1.0.1"></script>
</body>
</html>
