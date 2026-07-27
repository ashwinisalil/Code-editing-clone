// dashboard.js - Dynamic session updates and CodeClash dashboard interactions

document.addEventListener("DOMContentLoaded", () => {
    
    // File Protocol Check & Auto-Redirect helper
    if (window.location.protocol === "file:") {
        const confirmRedirect = confirm("You are currently viewing this page as a local file (file://).\nPHP backend and database features require XAMPP local server to work.\n\nWould you like to redirect to http://localhost/CodeEditingClone/ ?");
        if (confirmRedirect) {
            const pathParts = window.location.pathname.split('/');
            const filename = pathParts[pathParts.length - 1] || "dashboard.php";
            window.location.href = "http://localhost/CodeEditingClone/" + filename;
            return;
        }
    }

    // ==========================================
    // 1. SESSION VERIFICATION & DATA LOADING
    // ==========================================
    const userLoggedIn = localStorage.getItem("userLoggedIn");
    const username = localStorage.getItem("username");

    if (userLoggedIn !== "true" || !username) {
        // Unauthenticated user, redirect to login page
        alert("Please log in to access your player dashboard!");
        window.location.href = "login.php?mode=signin";
        return;
    }

    // Retrieve stats from LocalStorage (with default fallbacks)
    const coins = localStorage.getItem("gameState_coins") || "50";
    const xp = localStorage.getItem("gameState_xp") || "0";
    const level = localStorage.getItem("gameState_currentLevel") || "1";
    const claimedDaysStr = localStorage.getItem("gameState_claimedDays") || "[]";
    const claimedDays = JSON.parse(claimedDaysStr);

    // Compute Streak count
    const streakCount = claimedDays.length > 0 ? claimedDays.length : 1;

    // Reusable helper to update overview panel values dynamically
    const updateOverviewUI = (lvlVal, streakCount, solvedObj, attemptsCount) => {
        let solvedCount = 0;
        if (solvedObj && typeof solvedObj === 'object' && !Array.isArray(solvedObj)) {
            Object.keys(solvedObj).forEach(lang => {
                solvedCount += (solvedObj[lang] || []).length;
            });
        }
        
        // Dynamic Accuracy: (solvedCount / safeAttempts) * 100 (Cap at 100% max)
        const safeAttempts = Math.max(attemptsCount, solvedCount);
        const accuracy = safeAttempts > 0 ? Math.round((solvedCount / safeAttempts) * 100) : 100;

        const solvedCountEl = document.getElementById("overview-solved-count");
        const accuracyEl = document.getElementById("overview-accuracy");
        const streakEl = document.getElementById("overview-best-streak");
        const badgesEl = document.getElementById("overview-badges-count");

        if (solvedCountEl) solvedCountEl.textContent = solvedCount;
        if (accuracyEl) accuracyEl.textContent = `${accuracy}%`;
        if (streakEl) streakEl.textContent = `${streakCount} Days`;
        if (badgesEl) badgesEl.textContent = lvlVal * 2;
    };

    // ==========================================
    // 2. DOM POPULATION & DYNAMIC CONTENT
    // ==========================================
    // Set Profile Names
    document.getElementById("welcome-username").textContent = username;
    document.getElementById("header-user-greeting").innerHTML = `Hello, ${username} <i class="fa-solid fa-chevron-down"></i>`;
    const userAvatar = localStorage.getItem("useravatar") || "avatar2.jpg";
    const headerAvatar = document.getElementById("header-avatar-img");
    if (headerAvatar) headerAvatar.src = userAvatar;
    // Set Wallets UI
    const coinsTextEl = document.getElementById("stat-coins-text");
    const xpTextEl = document.getElementById("stat-xp-text");
    const streakTextEl = document.getElementById("stat-streak-text");

    if (coinsTextEl) coinsTextEl.textContent = coins;
    if (xpTextEl) xpTextEl.textContent = parseInt(xp).toLocaleString();
    if (streakTextEl) streakTextEl.textContent = `${streakCount} Days`;

    // Fetch latest profile state from database in the background to ensure sync
    const userEmail = localStorage.getItem("useremail");
    if (userEmail) {
        fetch("sync_profile.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: userEmail, action: "load" })
        })
        .then(res => res.json())
        .then(resData => {
            if (resData.status === "success") {
                const dbData = resData.data;
                // Update storage
                localStorage.setItem("username", dbData.username);
                localStorage.setItem("userusername", dbData.handle);
                localStorage.setItem("userbio", dbData.bio);
                localStorage.setItem("useravatar", dbData.avatar || "avatar2.jpg");
                localStorage.setItem("gameState_coins", dbData.coins);
                localStorage.setItem("gameState_xp", dbData.xp);
                localStorage.setItem("gameState_currentLevel", dbData.level);
                localStorage.setItem("gameState_solvedChallenges", dbData.solved_challenges || "{}");
                localStorage.setItem("gameState_unlockedHints", dbData.unlocked_hints || "{}");

                // Update UI elements dynamically
                const headerAvatarDb = document.getElementById("header-avatar-img");
                if (headerAvatarDb && dbData.avatar) headerAvatarDb.src = dbData.avatar;

                document.getElementById("welcome-username").textContent = dbData.username;
                document.getElementById("header-user-greeting").innerHTML = `Hello, ${dbData.username} <i class="fa-solid fa-chevron-down"></i>`;
                
                if (coinsTextEl) coinsTextEl.textContent = dbData.coins;
                if (xpTextEl) xpTextEl.textContent = parseInt(dbData.xp).toLocaleString();
                
                const levelTextEl = document.getElementById("stat-level-text");
                const levelSubEl = document.getElementById("stat-level-sub");
                const levelProgressBar = document.getElementById("level-progress-bar");
                const dbLvlVal = parseInt(dbData.level);

                if (levelTextEl) levelTextEl.textContent = `Level ${dbLvlVal}`;
                
                let dbProgressPercent = 20;
                if (dbLvlVal === 1) {
                    dbProgressPercent = 35;
                    if (levelSubEl) levelSubEl.innerHTML = `Next: Level 2 &bull; 35%`;
                } else if (dbLvlVal === 2) {
                    dbProgressPercent = 65;
                    if (levelSubEl) levelSubEl.innerHTML = `Next: Level 3 &bull; 65%`;
                } else {
                    dbProgressPercent = 85;
                    if (levelSubEl) levelSubEl.innerHTML = `Next: Level ${dbLvlVal + 1} &bull; 85%`;
                }
                if (levelProgressBar) levelProgressBar.style.width = `${dbProgressPercent}%`;

                // Update dynamic overview values from DB state
                let dbSolved = {};
                try {
                    dbSolved = JSON.parse(dbData.solved_challenges || "{}");
                    if (Array.isArray(dbSolved)) dbSolved = {};
                } catch(e) {}
                updateOverviewUI(dbLvlVal, streakCount, dbSolved, parseInt(dbData.attempts || "0"));
            }
        })
        .catch(err => console.warn("Failed loading synced stats from DB:", err));
    }

    // Dynamic Level progress computation
    const lvlVal = parseInt(level);
    const levelTextEl = document.getElementById("stat-level-text");
    const levelProgressBar = document.getElementById("level-progress-bar");
    const levelSubEl = document.getElementById("stat-level-sub");

    levelTextEl.textContent = `Level ${lvlVal}`;
    
    let progressPercent = 20;
    if (lvlVal === 1) {
        progressPercent = 35;
        levelSubEl.innerHTML = `Next: Level 2 &bull; 35%`;
    } else if (lvlVal === 2) {
        progressPercent = 65;
        levelSubEl.innerHTML = `Next: Level 3 &bull; 65%`;
    } else {
        progressPercent = 90;
        levelSubEl.innerHTML = `Next: Level 4 &bull; 90%`;
    }
    levelProgressBar.style.width = `${progressPercent}%`;

    // Dynamic Overview Data
    let safeInitSolved = {};
    try {
        safeInitSolved = JSON.parse(localStorage.getItem("gameState_solvedChallenges") || "{}");
        if (Array.isArray(safeInitSolved)) safeInitSolved = {};
    } catch(e) {}
    const initAttempts = parseInt(localStorage.getItem("gameState_attempts") || "0");
    updateOverviewUI(lvlVal, streakCount, safeInitSolved, initAttempts);

    // ==========================================
    // 3. ACTION EVENT BINDINGS
    // ==========================================
    // Random Challenge trigger
    const btnRandom = document.getElementById("btn-random-challenge");
    if (btnRandom) {
        btnRandom.addEventListener("click", (e) => {
            e.preventDefault();
            const langs = ["C", "C++", "Java", "Python", "HTML", "PHP"];
            const diffs = ["easy", "medium", "hard"];
            const randLang = langs[Math.floor(Math.random() * langs.length)];
            const randDiff = diffs[Math.floor(Math.random() * diffs.length)];
            const randProb = Math.floor(Math.random() * 10) + 1;
            
            localStorage.setItem("gameState_activeLang", randLang);
            localStorage.setItem("gameState_activeDiff", randDiff);
            localStorage.setItem("gameState_activeProblem", randProb);
            window.location.href = "challenges.php";
        });
    }

    // Connect User dropdown / Logout link toggle
    const userDropdown = document.querySelector(".user-dropdown");
    if (userDropdown) {
        userDropdown.addEventListener("click", (e) => {
            e.stopPropagation();
            const confirmLogout = confirm("Would you like to logout from Code Editing Clone?");
            if (confirmLogout) {
                // Clear session details
                localStorage.removeItem("userLoggedIn");
                localStorage.removeItem("username");
                localStorage.removeItem("useremail");
                
                alert("Successfully logged out. See you soon, Champion!");
                window.location.href = "index.php";
            }
        });
    }

    // Sidebar Logout connection
    const btnLogoutSidebar = document.getElementById("btn-logout-sidebar");
    if (btnLogoutSidebar) {
        btnLogoutSidebar.addEventListener("click", (e) => {
            e.preventDefault();
            const confirmLogout = confirm("Would you like to logout from Code Editing Clone?");
            if (confirmLogout) {
                localStorage.removeItem("userLoggedIn");
                localStorage.removeItem("username");
                localStorage.removeItem("useremail");
                alert("Successfully logged out. See you soon, Champion!");
                window.location.href = "index.php";
            }
        });
    }

    // ==========================================
    // 4. LEADERBOARD MODAL EVENT HANDLERS
    // ==========================================
    const leaderboardModal = document.getElementById("leaderboard-modal");
    const btnSidebarLeaderboard = document.getElementById("btn-sidebar-leaderboard");
    const btnCloseLeaderboard = document.getElementById("btn-close-leaderboard");
    const btnViewFullLeaderboard = document.getElementById("btn-view-full-leaderboard");
    const tabGlobal = document.getElementById("tab-global");
    const tabFriends = document.getElementById("tab-friends");

    // Helper to fetch and render leaderboard dynamically from MySQL
    const loadLeaderboardData = () => {
        const listContainer = document.getElementById("leaderboard-list");
        if (!listContainer) return;

        fetch("leaderboard_data.php")
        .then(res => res.json())
        .then(data => {
            if (data.status === "success") {
                listContainer.innerHTML = "";
                data.leaderboard.forEach((user, idx) => {
                    const rankNum = idx + 1;
                    const row = document.createElement("div");
                    row.className = "leaderboard-row";
                    
                    let rankHtml = "";
                    if (rankNum === 1) rankHtml = `<div class="col-rank rank-medal gold"><i class="fa-solid fa-medal"></i></div>`;
                    else if (rankNum === 2) rankHtml = `<div class="col-rank rank-medal silver"><i class="fa-solid fa-medal"></i></div>`;
                    else if (rankNum === 3) rankHtml = `<div class="col-rank rank-medal bronze"><i class="fa-solid fa-medal"></i></div>`;
                    else rankHtml = `<div class="col-rank rank-number">${rankNum}</div>`;

                    const avatarImg = user.avatar || "avatar2.jpg";
                    const handle = user.handle || `@user_${user.username.toLowerCase()}`;
                    
                    row.innerHTML = `
                        ${rankHtml}
                        <div class="col-name-wrapper">
                            <img src="${avatarImg}" alt="${user.username}" class="avatar-circle av-${rankNum}">
                            <span class="user-name">${user.username} <span style="font-size:0.75rem; color:var(--text-muted); font-weight:normal; margin-left:4px;">${handle}</span></span>
                        </div>
                        <span class="col-points value">${parseInt(user.coins).toLocaleString()}</span>
                    `;
                    listContainer.appendChild(row);
                });
            }
        })
        .catch(err => console.error("Error loading dynamic leaderboard:", err));
    };

    // Open Modal
    if (btnSidebarLeaderboard && leaderboardModal) {
        btnSidebarLeaderboard.addEventListener("click", (e) => {
            e.preventDefault();
            leaderboardModal.classList.add("show");
            loadLeaderboardData();
        });
    }

    // Open leaderboard modal if loaded with #leaderboards hash
    if (window.location.hash === "#leaderboards" && leaderboardModal) {
        leaderboardModal.classList.add("show");
        loadLeaderboardData();
    }

    // Close Modal
    if (btnCloseLeaderboard && leaderboardModal) {
        btnCloseLeaderboard.addEventListener("click", () => {
            leaderboardModal.classList.remove("show");
        });
    }

    // Close Modal by clicking outside
    if (leaderboardModal) {
        leaderboardModal.addEventListener("click", (e) => {
            if (e.target === leaderboardModal) {
                leaderboardModal.classList.remove("show");
            }
        });
    }

    // Modal Tabs Switching
    if (tabGlobal && tabFriends) {
        tabGlobal.addEventListener("click", () => {
            tabGlobal.classList.add("active");
            tabFriends.classList.remove("active");
        });
        tabFriends.addEventListener("click", () => {
            tabFriends.classList.add("active");
            tabGlobal.classList.remove("active");
        });
    }

    // Full Leaderboard Action Click
    if (btnViewFullLeaderboard) {
        btnViewFullLeaderboard.addEventListener("click", () => {
            alert("Viewing full Leaderboard stats... Feature coming soon in next release!");
        });
    }

    // Play retro game welcome chime on loaded dashboard
    playDashboardWelcomeSound();

    function playDashboardWelcomeSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            let osc = audioCtx.createOscillator();
            let gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.35);
        } catch (e) {}
    }

    // Trigger Welcome Toast if they just logged in
    const justLoggedIn = localStorage.getItem("justLoggedInFlag");
    if (justLoggedIn === "true") {
        localStorage.removeItem("justLoggedInFlag");
        setTimeout(() => {
            if (window.showNotificationToast) {
                window.showNotificationToast("🎉", `<strong>Welcome back, ${username}!</strong> Ready for today's coding challenge?`, "goal");
            }
        }, 800);
    }

});
