// script.js - Code Editing Clone main execution, editor validation, and gamified progress engine

document.addEventListener("DOMContentLoaded", () => {
    
    // File Protocol Check & Auto-Redirect helper
    if (window.location.protocol === "file:") {
        const confirmRedirect = confirm("You are currently viewing this page as a local file (file://).\nPHP backend and database features require XAMPP local server to work.\n\nWould you like to redirect to http://localhost/CodeEditingClone/ ?");
        if (confirmRedirect) {
            const pathParts = window.location.pathname.split('/');
            const filename = pathParts[pathParts.length - 1] || "index.php";
            window.location.href = "http://localhost/CodeEditingClone/" + filename;
            return;
        }
    }

    // Redirect to login if user is not logged in and is on challenges.html page
    const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";
    const isPlayArenaPage = window.location.href.includes("challenges.php");
    if (!isLoggedIn && isPlayArenaPage) {
        alert("Please log in to enter the Coding Arena!");
        window.location.href = "login.php?mode=signin";
        return;
    }

    // Swap Auth Buttons based on Login State in header navbar
    const authContainer = document.getElementById("auth-buttons-container");
    if (authContainer) {
        const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";
        const username = localStorage.getItem("username") || "Coder";
        if (isLoggedIn) {
            const userAvatar = localStorage.getItem("useravatar") || "";
            let avatarHtml = `
                <div class="avatar-circle" style="width: 35px; height: 35px; border-radius: 50%; background: var(--secondary); border: 2.5px solid #000; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; box-shadow: 2px 2px 0px #000;">
                    ${username.charAt(0).toUpperCase()}
                </div>
            `;
            if (userAvatar) {
                avatarHtml = `
                    <img src="${userAvatar}" id="header-avatar-img" style="width: 35px; height: 35px; border-radius: 50%; border: 2.5px solid #000; box-shadow: 2px 2px 0px #000; object-fit: cover;">
                `;
            }

            authContainer.innerHTML = `
                <div class="user-profile-badge" style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
                    ${avatarHtml}
                    <span style="color: #fff; font-weight: 800; font-size: 0.95rem;">${username}</span>
                </div>
            `;
            authContainer.querySelector(".user-profile-badge").addEventListener("click", () => {
                window.location.href = "profile.php";
            });
        } else {
            authContainer.innerHTML = `
                <a href="login.php?mode=signin" class="btn-login">Login</a>
                <a href="login.php?mode=signup" class="btn-register">Register</a>
            `;
        }
    }

    // Redirect Start Learning button if logged in
    const heroCtaBtn = document.querySelector(".hero-cta .btn-primary");
    if (heroCtaBtn) {
        const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";
        if (isLoggedIn) {
            heroCtaBtn.setAttribute("href", "dashboard.php");
            heroCtaBtn.innerHTML = 'Go to Dashboard <i class="fa-solid fa-arrow-right"></i>';
        } else {
            heroCtaBtn.setAttribute("href", "login.php");
        }
    }

    // ==========================================
    // 1. GAME STATE INITIALIZATION
    // ==========================================
    const savedCoins = localStorage.getItem("gameState_coins");
    const savedXp = localStorage.getItem("gameState_xp");
    const savedLevel = localStorage.getItem("gameState_currentLevel");
    const savedClaimedDays = localStorage.getItem("gameState_claimedDays");

    let initSolved = {};
    try {
        initSolved = JSON.parse(localStorage.getItem("gameState_solvedChallenges") || "{}");
        if (Array.isArray(initSolved) || !initSolved) initSolved = {};
    } catch(e) { initSolved = {}; }

    let initHints = {};
    try {
        initHints = JSON.parse(localStorage.getItem("gameState_unlockedHints") || "{}");
        if (Array.isArray(initHints) || !initHints) initHints = {};
    } catch(e) { initHints = {}; }

    const gameState = {
        coins: savedCoins !== null ? parseInt(savedCoins) : 50,
        xp: savedXp !== null ? parseInt(savedXp) : 50,
        currentLevel: savedLevel !== null ? parseInt(savedLevel) : 1,
        dailyClaimed: localStorage.getItem("gameState_dailyClaimed") === "true",
        claimedDays: savedClaimedDays ? JSON.parse(savedClaimedDays) : [],
        solvedChallenges: initSolved,
        unlockedHints: initHints,
        activeLang: localStorage.getItem("gameState_activeLang") || "C",
        activeDiff: localStorage.getItem("gameState_activeDiff") || "easy",
        activeProblem: parseInt(localStorage.getItem("gameState_activeProblem") || "1"),
        attempts: localStorage.getItem("gameState_attempts") !== null ? parseInt(localStorage.getItem("gameState_attempts")) : 0
    };

    // DOM References
    const headerCoins = document.getElementById("header-coins");
    const headerXp = document.getElementById("header-xp");
    const hintsWalletCoins = document.getElementById("hints-wallet-coins");

    const problemBadgesContainer = document.getElementById("problem-badges-container");
    const displayProblemTitle = document.getElementById("display-problem-title");
    const displayLevelLang = document.getElementById("display-level-lang");
    const displayQuestionText = document.getElementById("display-question-text");
    const editorFilename = document.getElementById("editor-filename");
    const editorLangIndicator = document.getElementById("editor-lang-indicator");
    const editorTextarea = document.getElementById("editor-textarea");
    const editorLineNums = document.getElementById("editor-line-nums");

    const btnRunCode = document.getElementById("btn-run-code");
    const compilerStatusBadge = document.getElementById("compiler-status-badge");
    const terminalStatus = document.getElementById("terminal-status");
    const terminalOutput = document.getElementById("terminal-output");
    const rewardOverlay = document.getElementById("reward-overlay");
    const btnNextProblem = document.getElementById("btn-next-problem");

    const btnUnlockHint1 = document.getElementById("btn-unlock-hint-1");
    const topHintDisplay = document.getElementById("top-hint-display");
    const topHintText = document.getElementById("top-hint-text");
    const btnUnlockHint2 = document.getElementById("btn-unlock-hint-2");
    const hint1Overlay = document.getElementById("hint-1-overlay");
    const hint2Overlay = document.getElementById("hint-2-overlay");
    const hint1TextEl = document.getElementById("hint-1-text");
    const hint2TextEl = document.getElementById("hint-2-text");
    const hint1StatusBadge = document.getElementById("hint-1-status");
    const hint2StatusBadge = document.getElementById("hint-2-status");

    const interviewGiftCard = document.getElementById("interview-gift-card");
    const btnClaimGift = document.getElementById("btn-claim-gift");
    const giftDescText = document.getElementById("gift-desc-text");
    const giftModalOverlay = document.getElementById("gift-modal-overlay");
    const giftModalLang = document.getElementById("gift-modal-lang");
    const giftModalContent = document.getElementById("gift-modal-content");
    const btnCloseGiftModal = document.getElementById("btn-close-gift-modal");

    const btnClaimDaily = document.getElementById("btn-claim-daily");
    const rewardStatus = document.getElementById("reward-status");

    // ==========================================
    // 2. SAVING & SYNCHRONIZING GAME STATE
    // ==========================================
    const saveGameStateToStorage = () => {
        localStorage.setItem("gameState_coins", gameState.coins);
        localStorage.setItem("gameState_xp", gameState.xp);
        localStorage.setItem("gameState_currentLevel", gameState.currentLevel);
        localStorage.setItem("gameState_solvedChallenges", JSON.stringify(gameState.solvedChallenges));
        localStorage.setItem("gameState_unlockedHints", JSON.stringify(gameState.unlockedHints));
        localStorage.setItem("gameState_attempts", gameState.attempts);
        localStorage.setItem("gameState_activeLang", gameState.activeLang);
        localStorage.setItem("gameState_activeDiff", gameState.activeDiff);
        localStorage.setItem("gameState_activeProblem", gameState.activeProblem);

        // Sync game progress with PHP backend in the background
        const email = localStorage.getItem("useremail");
        if (email) {
            fetch("sync_profile.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: email,
                    action: "save",
                    coins: gameState.coins,
                    xp: gameState.xp,
                    level: gameState.currentLevel,
                    attempts: gameState.attempts,
                    solved_challenges: gameState.solvedChallenges,
                    unlocked_hints: gameState.unlockedHints
                })
            })
            .catch(err => console.warn("Failed background database sync: ", err));
        }
    };

    const updateStatsUI = () => {
        if (headerCoins) headerCoins.textContent = gameState.coins;
        if (headerXp) headerXp.textContent = gameState.xp.toLocaleString();
        if (hintsWalletCoins) hintsWalletCoins.textContent = gameState.coins;
        saveGameStateToStorage();
        updateInterviewGiftStatus();
    };

    const printToTerminal = (text, type) => {
        if (!terminalOutput) return;
        const line = document.createElement("p");
        if (type === "success") line.className = "terminal-log-success";
        else if (type === "error") line.className = "terminal-log-error";
        else line.className = "terminal-log-info";
        line.textContent = text;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    // ==========================================
    // 3. CODE EDITOR HANDLERS & LINE NUMBERS
    // ==========================================
    const updateLineNumbers = () => {
        if (!editorTextarea || !editorLineNums) return;
        const linesCount = editorTextarea.value.split("\n").length;
        editorLineNums.innerHTML = "";
        for (let i = 1; i <= linesCount; i++) {
            const numDiv = document.createElement("div");
            numDiv.textContent = i;
            editorLineNums.appendChild(numDiv);
        }
    };

    if (editorTextarea) {
        editorTextarea.addEventListener("input", updateLineNumbers);

        // Sync scroll of textarea and line numbers column
        editorTextarea.addEventListener("scroll", () => {
            if (editorLineNums) {
                editorLineNums.scrollTop = editorTextarea.scrollTop;
            }
        });

        // DISABLE COPY, CUT AND PASTE
        editorTextarea.addEventListener("copy", (e) => {
            e.preventDefault();
            printToTerminal("Error: Copying code is disabled in the Coding Arena! Type your code manually.", "error");
        });

        editorTextarea.addEventListener("cut", (e) => {
            e.preventDefault();
            printToTerminal("Error: Cutting code is disabled in the Coding Arena!", "error");
        });

        editorTextarea.addEventListener("paste", (e) => {
            e.preventDefault();
            printToTerminal("Warning: Code paste action blocked! Do not copy-paste from other sources. Practice writing the syntax.", "error");
        });
    }

    // ==========================================
    // 4. LOAD SPECIFIC PROBLEM & RENDER HINTS
    // ==========================================
    const getFileExtension = (lang) => {
        switch(lang) {
            case "C": return "c";
            case "C++": return "cpp";
            case "Java": return "java";
            case "Python": return "py";
            case "HTML": return "html";
            case "PHP": return "php";
            default: return "txt";
        }
    };

    const loadProblem = (lang, diff, problemId) => {
        gameState.activeLang = lang;
        gameState.activeDiff = diff;
        gameState.activeProblem = parseInt(problemId);

        // Sync language cards UI selection state
        document.querySelectorAll(".lang-card").forEach(c => {
            const cardLang = c.getAttribute("data-lang");
            const btn = c.querySelector(".btn-lang-action");
            if (cardLang === lang) {
                c.classList.add("active");
                if (btn) btn.textContent = "Selected";
            } else {
                c.classList.remove("active");
                if (btn) btn.textContent = "Choose";
            }
        });

        // Reset compiler status badge and top hint banner
        if (compilerStatusBadge) {
            compilerStatusBadge.style.display = "none";
            compilerStatusBadge.className = "status-badge-inline";
        }
        if (topHintDisplay) {
            topHintDisplay.style.display = "none";
        }

        // Retrieve dataset
        const problemList = window.challengesDatabase[lang][diff];
        const problem = problemList.find(p => parseInt(p.id) === parseInt(problemId)) || problemList[0];

        // Compute dynamic Level Number (1 to 30)
        let levelNum = problem.id;
        if (diff === "medium") levelNum += 10;
        else if (diff === "hard") levelNum += 20;

        // Set titles
        displayProblemTitle.textContent = `Level ${levelNum}: ${problem.title}`;
        displayLevelLang.textContent = `Language: ${lang}`;
        displayQuestionText.textContent = problem.question;
        editorFilename.innerHTML = `<i class="fa-solid fa-file-code"></i> main.${getFileExtension(lang)}`;
        editorLangIndicator.textContent = lang;

        // Load code lines
        editorTextarea.value = problem.incorrect;
        updateLineNumbers();

        // Render Hints
        renderHintsForProblem(lang, diff, problem.id, problem);
        
        // Render selector grids
        renderProblemBadges();
        saveGameStateToStorage();
        updateInterviewGiftStatus();
        
        terminalStatus.textContent = "Ready";
        terminalStatus.className = "terminal-status";
        if (terminalOutput) {
            terminalOutput.innerHTML = `<p class="terminal-log-info">System initialized.</p><p class="terminal-log-info">Loaded ${lang} ${diff} challenge: '${problem.title}'.</p>`;
        }
    };

    const visibleHints = {};

    const renderHintsForProblem = (lang, diff, problemId, problem) => {
        const key = `${lang}_${diff}_${problemId}`;
        const unlocked = gameState.unlockedHints[key] || [false, false];
        if (!visibleHints[key]) {
            visibleHints[key] = [false, false];
        }

        const setupHint = (idx, textVal, textEl, overlayEl, statusEl) => {
            if (unlocked[idx]) {
                statusEl.textContent = "Unlocked";
                statusEl.className = "hint-status-badge unlocked";
                
                if (visibleHints[key][idx]) {
                    overlayEl.style.display = "none";
                    textEl.textContent = textVal;
                    
                    // Display the unlocked and revealed hint in the top display banner
                    if (topHintDisplay && topHintText) {
                        topHintText.textContent = textVal;
                        topHintDisplay.style.display = "flex";
                    }
                } else {
                    overlayEl.style.display = "flex";
                    overlayEl.innerHTML = `<button class="btn-reveal-hint" style="background: var(--yellow); border: 2.5px solid #000; border-radius: 8px; color: #000; padding: 6px 14px; font-weight: 800; font-size: 0.85rem; cursor: pointer; box-shadow: 2px 2px 0px #000;"><i class="fa-solid fa-eye"></i> Click to Show Hint</button>`;
                    textEl.textContent = "Click button above to view hint...";
                    
                    overlayEl.querySelector(".btn-reveal-hint").addEventListener("click", () => {
                        visibleHints[key][idx] = true;
                        renderHintsForProblem(lang, diff, problemId, problem);
                        playClaimSound();
                    });
                }
            } else {
                statusEl.textContent = "Locked";
                statusEl.className = "hint-status-badge locked";
                overlayEl.style.display = "flex";
                overlayEl.innerHTML = `<button class="btn-unlock"><i class="fa-solid fa-lock"></i> Unlock for 5 Coins</button>`;
                textEl.textContent = "Unlock to view hint...";
                
                overlayEl.querySelector(".btn-unlock").addEventListener("click", () => {
                    unlockHint(idx);
                });
            }
        };

        setupHint(0, problem.hint1, hint1TextEl, hint1Overlay, hint1StatusBadge);
        setupHint(1, problem.hint2, hint2TextEl, hint2Overlay, hint2StatusBadge);
    };

    const unlockHint = (hintIndex) => {
        const lang = gameState.activeLang;
        const diff = gameState.activeDiff;
        const problemId = parseInt(gameState.activeProblem);
        const key = `${lang}_${diff}_${problemId}`;

        if (gameState.coins < 5) {
            alert("Insufficient coins! Complete challenges or check-in daily to earn more.");
            printToTerminal("Error: Unlocking hint failed due to insufficient coins.", "error");
            return;
        }

        // Deduct coins
        gameState.coins -= 5;
        
        if (!gameState.unlockedHints[key]) {
            gameState.unlockedHints[key] = [false, false];
        }
        gameState.unlockedHints[key][hintIndex] = true;

        updateStatsUI();

        // Add Hint Used Notification
        const hintNotif = {
            id: "notif_hint_" + Date.now(),
            type: "hint",
            icon: "💡",
            message: `<strong>Hint ${hintIndex + 1} unlocked.</strong> 5 Coins deducted.`,
            time: "Just now"
        };
        let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
        notifs.unshift(hintNotif);
        localStorage.setItem("gameState_notificationsList", JSON.stringify(notifs));
        localStorage.setItem("gameState_notificationsRead", "false");
        
        // Refresh display
        const problemList = window.challengesDatabase[lang][diff];
        const problem = problemList.find(p => parseInt(p.id) === problemId);
        renderHintsForProblem(lang, diff, problemId, problem);

        printToTerminal(`Hint ${hintIndex + 1} unlocked! Spent 5 coins.`, "success");
        playClaimSound();
    };



    // ==========================================
    // 5. PROBLEM SOLVED SUBMISSION & VERIFICATION
    // ==========================================
    const normalizeCode = (code) => {
        // Strip out comments, tabs, line endings, and all whitespaces to make verification robust
        return code
            .replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm, '$1') // remove comments
            .replace(/\s+/g, '') // remove all whitespaces/tabs/newlines
            .trim();
    };

    if (btnRunCode) {
        btnRunCode.addEventListener("click", () => {
            const lang = gameState.activeLang;
            const diff = gameState.activeDiff;
            const problemId = gameState.activeProblem;

            const problemList = window.challengesDatabase[lang][diff];
            const problem = problemList.find(p => parseInt(p.id) === parseInt(problemId));

            const userCode = editorTextarea.value;

            // Verify that they actually modified/edited the incorrect program
            if (userCode.trim() === problem.incorrect.trim()) {
                printToTerminal("Error: Code has not been modified! Please edit the code to fix the bug.", "error");
                if (compilerStatusBadge) {
                    compilerStatusBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Edit Code First!';
                    compilerStatusBadge.className = "status-badge-inline wrong";
                }
                return;
            }

            // Reset compiler status badge
            if (compilerStatusBadge) {
                compilerStatusBadge.style.display = "none";
                compilerStatusBadge.className = "status-badge-inline";
            }

            // Increment attempt counter and save state
            gameState.attempts += 1;
            saveGameStateToStorage();

            terminalStatus.textContent = "Compiling...";
            terminalStatus.className = "terminal-status compiling";
            printToTerminal("Connecting to compiler engine...", "info");

            setTimeout(() => {
                printToTerminal("Running syntax check logic...", "info");
            }, 300);

            setTimeout(() => {
                const normUser = normalizeCode(userCode);
                const normCorrect = normalizeCode(problem.correct);

                if (normUser === normCorrect) {
                    // PROBLEM SOLVED CORRECTLY
                    printToTerminal("Success! Compiled without warnings.", "success");
                    printToTerminal("All verification tests passed.", "success");
                    terminalStatus.textContent = "Success";
                    terminalStatus.className = "terminal-status";

                    if (compilerStatusBadge) {
                        compilerStatusBadge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Program is Correct!';
                        compilerStatusBadge.className = "status-badge-inline correct";
                    }

                    // Save solved state
                    const langSolved = gameState.solvedChallenges[lang] || [];
                    const probKey = `${diff}_${problemId}`;
                    if (!langSolved.includes(probKey)) {
                        langSolved.push(probKey);
                        gameState.solvedChallenges[lang] = langSolved;
                        
                        // Award reward coins and XP
                        gameState.coins += 10;
                        gameState.xp += 10;
                        updateStatsUI();
                        renderProblemBadges();
                    }

                    // Add Completed Challenge Notification
                    const completedNotif = {
                        id: "notif_solved_" + Date.now(),
                        type: "goal",
                        icon: "✅",
                        message: `<strong>Congratulations!</strong> You solved the challenge. You earned +10 Points and +10 Coins.`,
                        time: "Just now"
                    };
                    let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
                    notifs.unshift(completedNotif);
                    localStorage.setItem("gameState_notificationsList", JSON.stringify(notifs));
                    localStorage.setItem("gameState_notificationsRead", "false");

                    // Display success reward panel
                    setTimeout(() => {
                        rewardOverlay.classList.add("show");
                        playLevelUpSound();
                    }, 600);
                } else {
                    // Add Wrong Answer Notification
                    const wrongNotif = {
                        id: "notif_wrong_" + Date.now(),
                        type: "streak",
                        icon: "❌",
                        message: `<strong>Incorrect solution.</strong> Try again! You can use a hint if needed.`,
                        time: "Just now"
                    };
                    let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
                    notifs.unshift(wrongNotif);
                    localStorage.setItem("gameState_notificationsList", JSON.stringify(notifs));
                    localStorage.setItem("gameState_notificationsRead", "false");

                    printToTerminal("Compilation Error: Program check failed!", "error");
                    printToTerminal("Expected correct code format:", "info");
                    printToTerminal(problem.correct, "success");
                    terminalStatus.textContent = "Error";
                    terminalStatus.className = "terminal-status";

                    if (compilerStatusBadge) {
                        compilerStatusBadge.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Program is Wrong!';
                        compilerStatusBadge.className = "status-badge-inline wrong";
                        
                        // Force layout reflow to restart css animation
                        compilerStatusBadge.style.animation = 'none';
                        compilerStatusBadge.offsetHeight;
                        compilerStatusBadge.style.animation = null;
                    }
                }
            }, 900);
        });
    }

    if (btnNextProblem) {
        btnNextProblem.addEventListener("click", () => {
            rewardOverlay.classList.remove("show");
            const currentProbId = parseInt(gameState.activeProblem);
            if (currentProbId < 10) {
                loadProblem(gameState.activeLang, gameState.activeDiff, currentProbId + 1);
            } else {
                alert("You completed all challenges in this level! Try changing difficulties or check other languages.");
                loadProblem(gameState.activeLang, gameState.activeDiff, 1);
            }
        });
    }

    // ==========================================
    // 6. RENDER GRID INPUT SELECTORS
    // ==========================================
    const renderProblemBadges = () => {
        problemBadgesContainer.innerHTML = "";
        const lang = gameState.activeLang;
        const diff = gameState.activeDiff;
        const solved = gameState.solvedChallenges[lang] || [];

        for (let i = 1; i <= 10; i++) {
            const probKey = `${diff}_${i}`;
            const prevProbKey = `${diff}_${i - 1}`;
            
            // Check if unlocked: Problem 1 is always unlocked, others require previous problem solved
            const isUnlocked = (i === 1) || solved.includes(prevProbKey);
            
            const badge = document.createElement("div");
            badge.className = "problem-badge";
            
            let badgeLevelNum = i;
            if (diff === "medium") badgeLevelNum += 10;
            else if (diff === "hard") badgeLevelNum += 20;
            
            badge.textContent = badgeLevelNum;

            if (!isUnlocked) {
                badge.classList.add("locked");
                badge.style.opacity = "0.45";
                badge.style.cursor = "not-allowed";
                badge.title = `Level ${badgeLevelNum} is locked! Complete previous levels to unlock.`;
                badge.innerHTML = `<i class="fa-solid fa-lock" style="font-size: 0.8rem;"></i>`;
                
                badge.addEventListener("click", () => {
                    alert(`Level ${badgeLevelNum} is locked! Please solve Level ${badgeLevelNum - 1} first.`);
                });
            } else {
                if (i === gameState.activeProblem) {
                    badge.classList.add("active");
                } else if (solved.includes(probKey)) {
                    badge.classList.add("solved");
                    badge.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
                }

                badge.addEventListener("click", () => {
                    loadProblem(lang, diff, i);
                });
            }

            problemBadgesContainer.appendChild(badge);
        }
    };

    // Hook Language cards
    document.querySelectorAll(".lang-card").forEach(card => {
        card.addEventListener("click", () => {
            const targetLang = card.getAttribute("data-lang");
            loadProblem(targetLang, gameState.activeDiff, 1);
        });
    });

    // Hook Difficulty tabs
    document.querySelectorAll(".btn-diff").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".btn-diff").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const targetDiff = btn.getAttribute("data-diff");
            loadProblem(gameState.activeLang, targetDiff, 1);
        });
    });

    // ==========================================
    // 7. INTERVIEW GIFT PREPARATION SYSTEM
    // ==========================================
    const updateInterviewGiftStatus = () => {
        if (!giftDescText || !interviewGiftCard || !btnClaimGift) return;
        const lang = gameState.activeLang;
        const solved = gameState.solvedChallenges[lang] || [];
        
        // Count solved total
        const totalSolvedCount = solved.length;
        giftDescText.textContent = `Complete all 30 problems in ${lang} to unlock this premium guide! (Solved: ${totalSolvedCount}/30)`;

        if (totalSolvedCount >= 30) {
            interviewGiftCard.classList.remove("locked");
            interviewGiftCard.classList.add("unlocked");
            btnClaimGift.removeAttribute("disabled");
            btnClaimGift.innerHTML = '<i class="fa-solid fa-gift"></i> Open Prep Gift';
        } else {
            interviewGiftCard.classList.remove("unlocked");
            interviewGiftCard.classList.add("locked");
            btnClaimGift.setAttribute("disabled", "true");
            btnClaimGift.innerHTML = '<i class="fa-solid fa-lock"></i> Locked';
        }
    };

    if (btnClaimGift) {
        btnClaimGift.addEventListener("click", () => {
            const lang = gameState.activeLang;
            giftModalLang.textContent = lang;

            // Generate modal content
            giftModalContent.innerHTML = "";
            const qas = window.challengesDatabase[lang]["interviews"];

            qas.forEach((qa, idx) => {
                const qaItem = document.createElement("div");
                qaItem.className = "qa-item";
                qaItem.innerHTML = `
                    <div class="qa-question">
                        <span>Q${idx + 1}:</span>
                        <h4>${qa.q}</h4>
                    </div>
                    <div class="qa-answer">
                        <p>${qa.a}</p>
                    </div>
                `;
                giftModalContent.appendChild(qaItem);
            });

            giftModalOverlay.classList.add("show");
        });
    }

    if (btnCloseGiftModal) {
        btnCloseGiftModal.addEventListener("click", () => {
            giftModalOverlay.classList.remove("show");
        });
    }

    // ==========================================
    // 8. DAILY CHECK-IN REWARDS
    // ==========================================
    const renderCalendarGrid = () => {
        const calendarGrid = document.getElementById("calendar-grid");
        if (!calendarGrid) return;

        calendarGrid.innerHTML = "";
        const nextClaimIndex = gameState.claimedDays.length + 1;

        for (let day = 1; day <= 7; day++) {
            const dayDiv = document.createElement("div");
            dayDiv.className = "calendar-day";
            dayDiv.setAttribute("data-day", day);

            let rewardAmt = 10;
            if (day === 7) rewardAmt = 50;
            else rewardAmt = 10 + (day - 1) * 5;

            dayDiv.setAttribute("data-amt", rewardAmt);
            dayDiv.innerHTML = `Day ${day} <span class="reward-amt">+${rewardAmt}c</span>`;

            if (gameState.claimedDays.includes(day)) {
                dayDiv.classList.add("claimed");
            } else if (day === nextClaimIndex && !gameState.dailyClaimed) {
                dayDiv.classList.add("active");
            }

            calendarGrid.appendChild(dayDiv);
        }

        if (btnClaimDaily) {
            if (gameState.dailyClaimed) {
                btnClaimDaily.disabled = true;
                btnClaimDaily.textContent = "Claimed Today";
                if (rewardStatus) {
                    rewardStatus.textContent = "Claimed Today";
                    rewardStatus.className = "claim-indicator claimed";
                }
            } else {
                btnClaimDaily.disabled = false;
                btnClaimDaily.textContent = "Claimed Today's Coins";
                if (rewardStatus) {
                    rewardStatus.textContent = "Not Claimed";
                    rewardStatus.className = "claim-indicator";
                }
            }
        }
    };

    if (btnClaimDaily) {
        btnClaimDaily.addEventListener("click", () => {
            if (gameState.dailyClaimed) return;

            const nextClaimIndex = gameState.claimedDays.length + 1;
            const activeDayEl = document.querySelector(`.calendar-day[data-day="${nextClaimIndex}"]`);

            if (activeDayEl) {
                const rewardAmount = parseInt(activeDayEl.getAttribute("data-amt"));
                
                gameState.coins += rewardAmount;
                gameState.dailyClaimed = true;
                gameState.claimedDays.push(nextClaimIndex);

                updateStatsUI();
                renderCalendarGrid();
                playClaimSound();
                printToTerminal(`Daily rewards claimed! Added +${rewardAmount} coins.`, "success");
            }
        });
    }

    // ==========================================
    // 9. CORE AUDIO ENGINE & TRIGGERS
    // ==========================================
    function playLevelUpSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            let osc1 = audioCtx.createOscillator();
            let gain1 = audioCtx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            gain1.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc1.start();
            osc1.stop(audioCtx.currentTime + 0.2);
            
            setTimeout(() => {
                let osc2 = audioCtx.createOscillator();
                let gain2 = audioCtx.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
                gain2.gain.setValueAtTime(0.06, audioCtx.currentTime);
                gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
                osc2.connect(gain2);
                gain2.connect(audioCtx.destination);
                osc2.start();
                osc2.stop(audioCtx.currentTime + 0.25);
            }, 150);
        } catch (e) {}
    }

    function playClaimSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            let osc = audioCtx.createOscillator();
            let gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880.00, audioCtx.currentTime); // A5
            gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.2);
        } catch (e) {}
    }

    // ==========================================
    // 10. PAGE INITIATION
    // ==========================================
    updateStatsUI();
    renderCalendarGrid();
    
    // Load initial problem from database if elements exist
    if (displayProblemTitle) {
        loadProblem(gameState.activeLang, gameState.activeDiff, gameState.activeProblem);
    }

});
