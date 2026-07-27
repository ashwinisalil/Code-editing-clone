// profile.js - Dynamic session updates, Edit Profile modal controller, and profile metrics

document.addEventListener("DOMContentLoaded", () => {
    
    // File Protocol Check & Auto-Redirect helper
    if (window.location.protocol === "file:") {
        const confirmRedirect = confirm("You are currently viewing this page as a local file (file://).\nPHP backend and database features require XAMPP local server to work.\n\nWould you like to redirect to http://localhost/CodeEditingClone/ ?");
        if (confirmRedirect) {
            const pathParts = window.location.pathname.split('/');
            const filename = pathParts[pathParts.length - 1] || "profile.php";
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
        alert("Please log in to view your profile!");
        window.location.href = "login.php";
        return;
    }

    // Load Profile fields with default fallbacks
    const email = localStorage.getItem("useremail") || "riya.sharma@example.com";
    const userBio = localStorage.getItem("userbio") || "Code Debugger | Problem Solver | Logic Master";
    const userHandle = localStorage.getItem("userusername") || "@riya_coder";
    const userAvatar = localStorage.getItem("useravatar") || "avatar2.jpg";
    
    const coins = localStorage.getItem("gameState_coins") || "4200";
    const xp = localStorage.getItem("gameState_xp") || "8500";
    const level = localStorage.getItem("gameState_currentLevel") || "18";

    // Set Avatar images
    const pAvatar = document.getElementById("profile-avatar-img");
    const headerAvatar = document.getElementById("header-avatar-img");
    if (pAvatar) pAvatar.src = userAvatar;
    if (headerAvatar) headerAvatar.src = userAvatar;

    // Set Text Contents
    const pName = document.getElementById("profile-name");
    const pUsername = document.getElementById("profile-username");
    const pEmail = document.getElementById("profile-email");
    const pBio = document.getElementById("profile-bio");
    const headerGreeting = document.getElementById("header-user-greeting");
    const lvlBadge = document.getElementById("profile-level-badge-text");
    const currLvl = document.getElementById("profile-current-level");
    const pCoins = document.getElementById("profile-coins");
    const statsLvl = document.getElementById("profile-stats-level");
    const statsXp = document.getElementById("profile-stats-xp");
    const pStreak = document.getElementById("profile-streak");

    if (pName) pName.textContent = username;
    if (pUsername) pUsername.textContent = userHandle;
    if (pEmail) pEmail.textContent = email;
    if (pBio) pBio.textContent = userBio;
    
    if (headerGreeting) headerGreeting.innerHTML = `Hello, ${username} <i class="fa-solid fa-chevron-down"></i>`;
    
    if (lvlBadge) lvlBadge.textContent = `Level ${level}`;
    if (currLvl) currLvl.textContent = `Level ${level}`;
    if (pCoins) pCoins.textContent = coins;
    
    // Set Level XP text
    const xpVal = parseInt(xp);
    if (statsLvl) statsLvl.textContent = `Level ${level}`;
    if (statsXp) statsXp.textContent = `${xpVal.toLocaleString()} / 10000 XP`;

    // Dynamic Streak & Rank (Load from local storage or use mock fallbacks)
    const claimedDaysStr = localStorage.getItem("gameState_claimedDays") || "[]";
    const claimedDays = JSON.parse(claimedDaysStr);
    const streakCount = claimedDays.length > 0 ? claimedDays.length : 1;
    if (pStreak) pStreak.textContent = streakCount;

    const pRank = document.getElementById("profile-rank");
    if (pRank) {
        pRank.textContent = `#${localStorage.getItem("user_global_rank") || "1"}`;
    }

    // Fetch latest profile state from database in the background to ensure sync
    if (email) {
        fetch("sync_profile.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, action: "load" })
        })
        .then(res => res.json())
        .then(resData => {
            if (resData.status === "success") {
                const dbData = resData.data;
                localStorage.setItem("username", dbData.username);
                localStorage.setItem("userusername", dbData.handle);
                localStorage.setItem("userbio", dbData.bio);
                localStorage.setItem("useravatar", dbData.avatar || "avatar2.jpg");
                localStorage.setItem("user_global_rank", dbData.rank || "1");
                localStorage.setItem("gameState_coins", dbData.coins);
                localStorage.setItem("gameState_xp", dbData.xp);
                localStorage.setItem("gameState_currentLevel", dbData.level);
                localStorage.setItem("gameState_solvedChallenges", dbData.solved_challenges || "{}");
                localStorage.setItem("gameState_unlockedHints", dbData.unlocked_hints || "{}");

                // Update UI elements dynamically
                const pAvatarDb = document.getElementById("profile-avatar-img");
                const headerAvatarDb = document.getElementById("header-avatar-img");
                if (pAvatarDb && dbData.avatar) pAvatarDb.src = dbData.avatar;
                if (headerAvatarDb && dbData.avatar) headerAvatarDb.src = dbData.avatar;
                
                const pRankDb = document.getElementById("profile-rank");
                if (pRankDb && dbData.rank) {
                    pRankDb.textContent = `#${dbData.rank}`;
                }
                const pNameDb = document.getElementById("profile-name");
                const pUsernameDb = document.getElementById("profile-username");
                const pBioDb = document.getElementById("profile-bio");
                const headerGreetingDb = document.getElementById("header-user-greeting");
                const lvlBadgeDb = document.getElementById("profile-level-badge-text");
                const currLvlDb = document.getElementById("profile-current-level");
                const pCoinsDb = document.getElementById("profile-coins");
                const statsLvlDb = document.getElementById("profile-stats-level");
                const statsXpDb = document.getElementById("profile-stats-xp");

                if (pNameDb) pNameDb.textContent = dbData.username;
                if (pUsernameDb) pUsernameDb.textContent = dbData.handle;
                if (pBioDb) pBioDb.textContent = dbData.bio;
                if (headerGreetingDb) headerGreetingDb.innerHTML = `Hello, ${dbData.username} <i class="fa-solid fa-chevron-down"></i>`;
                
                if (lvlBadgeDb) lvlBadgeDb.textContent = `Level ${dbData.level}`;
                if (currLvlDb) currLvlDb.textContent = `Level ${dbData.level}`;
                if (pCoinsDb) pCoinsDb.textContent = dbData.coins;
                
                const dbXpVal = parseInt(dbData.xp);
                if (statsLvlDb) statsLvlDb.textContent = `Level ${dbData.level}`;
                if (statsXpDb) statsXpDb.textContent = `${dbXpVal.toLocaleString()} / 10000 XP`;

                // Recalculate completed challenges
                let dbSolved = JSON.parse(dbData.solved_challenges || "{}");
                if (Array.isArray(dbSolved) || !dbSolved) {
                    dbSolved = {};
                }
                let dbTotalSolved = 0;
                ["C", "C++", "Java", "Python", "HTML", "PHP"].forEach(lang => {
                    const solvedList = dbSolved[lang] || [];
                    dbTotalSolved += solvedList.length;
                });
                const dbPercent = Math.round((dbTotalSolved / 60) * 100);
                
                const fractionElDb = document.getElementById("profile-completed-fraction");
                const percentElDb = document.getElementById("profile-completed-percent");
                const barElDb = document.getElementById("profile-completion-bar");

                if (fractionElDb) fractionElDb.textContent = `${dbTotalSolved} / 60`;
                if (percentElDb) percentElDb.textContent = `${dbPercent}%`;
                if (barElDb) barElDb.style.width = `${dbPercent}%`;

                // Update individual language levels dynamically from DB state
                updateLanguageProgressUI(dbSolved);
                updateRecentChallengesUI(dbSolved);
            }
        })
        .catch(err => console.warn("Failed loading synced stats from DB:", err));
    }

    // ==========================================
    // 2. LANGUAGE SKILLS COMPLETION PROGRESS
    // ==========================================
    const solvedStr = localStorage.getItem("gameState_solvedChallenges") || "{}";
    const solvedChallenges = JSON.parse(solvedStr);
    
    let totalSolved = 0;
    const languages = ["C", "C++", "Java", "Python", "HTML", "PHP"];

    languages.forEach(lang => {
        const solvedList = solvedChallenges[lang] || [];
        totalSolved += solvedList.length;
    });

    // Update Completed Challenges panel
    const maxChallenges = 60;
    const completionPercent = Math.round((totalSolved / maxChallenges) * 100);
    
    const fractionEl = document.getElementById("profile-completed-fraction");
    const percentEl = document.getElementById("profile-completed-percent");
    const barEl = document.getElementById("profile-completion-bar");

    if (fractionEl) fractionEl.textContent = `${totalSolved} / ${maxChallenges}`;
    if (percentEl) percentEl.textContent = `${completionPercent}%`;
    if (barEl) barEl.style.width = `${completionPercent}%`;

    // Dynamic Programming Skills levels and progress update helper
    const updateLanguageProgressUI = (solvedObj) => {
        let cleanSolved = solvedObj;
        if (Array.isArray(cleanSolved) || !cleanSolved) {
            cleanSolved = {};
        }
        
        const langMap = {
            "C": "C",
            "C++": "Cpp",
            "Java": "Java",
            "Python": "Python",
            "HTML": "HTML",
            "PHP": "PHP"
        };
        
        Object.keys(langMap).forEach(lang => {
            const solvedList = cleanSolved[lang] || [];
            const solvedCount = solvedList.length;
            
            // Total 30 problems per language (10 easy, 10 medium, 10 hard)
            const pct = Math.round((solvedCount / 30) * 100);
            const activeLevel = solvedCount;
            
            const fillEl = document.getElementById("progress-fill-" + langMap[lang]);
            const textEl = document.getElementById("progress-text-" + langMap[lang]);
            
            if (fillEl) fillEl.style.width = pct + "%";
            if (textEl) textEl.textContent = `Level ${activeLevel} (${pct}%)`;
        });
    };

    // Reusable helper to update Recent Challenges list dynamically
    const updateRecentChallengesUI = (solvedObj) => {
        const listContainer = document.getElementById("recent-challenges-list");
        if (!listContainer) return;

        listContainer.innerHTML = "";

        let cleanSolved = solvedObj;
        if (Array.isArray(cleanSolved) || !cleanSolved) {
            cleanSolved = {};
        }

        const solvedList = [];
        const db = window.challengesDatabase || {};

        Object.keys(cleanSolved).forEach(lang => {
            const solvedIds = cleanSolved[lang] || [];
            solvedIds.forEach(id => {
                let title = `${lang} Challenge #${id}`;
                if (db[lang]) {
                    ["easy", "medium", "hard"].forEach(diff => {
                        if (db[lang][diff]) {
                            const found = db[lang][diff].find(item => item.id === id);
                            if (found && found.title) {
                                title = found.title;
                            }
                        }
                    });
                }
                
                solvedList.push({
                    lang: lang,
                    title: title,
                    id: id
                });
            });
        });

        if (solvedList.length === 0) {
            listContainer.innerHTML = `
                <li style="justify-content: center; padding: 25px; color: var(--text-muted); font-size: 0.85rem; border-bottom: none;">
                    No challenges solved yet. <a href="challenges.php" style="color: var(--primary); margin-left: 5px; font-weight: 600; text-decoration: none;">Start Coding!</a>
                </li>
            `;
            return;
        }

        const recentSolved = solvedList.slice(-5).reverse();

        recentSolved.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="rc-info">
                    <i class="fa-solid fa-circle-check rc-success" style="color: #10b981; margin-right: 8px;"></i>
                    <span style="font-weight: 600; color: #fff;">${item.title}</span>
                </div>
                <span class="rc-status-badge" style="background: rgba(16, 185, 129, 0.15); color: #10b981; padding: 4px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 700;">Completed</span>
            `;
            listContainer.appendChild(li);
        });
    };

    // Update individual language levels dynamically on page load from local state
    let safeSolvedChallenges = solvedChallenges;
    if (Array.isArray(safeSolvedChallenges) || !safeSolvedChallenges) {
        safeSolvedChallenges = {};
    }
    updateLanguageProgressUI(safeSolvedChallenges);
    updateRecentChallengesUI(safeSolvedChallenges);

    // ==========================================
    // 3. EDIT PROFILE MODAL LOGIC
    // ==========================================
    const editModal = document.getElementById("edit-profile-modal");
    const btnEditProfile = document.getElementById("btn-edit-profile");
    const btnCloseEdit = document.getElementById("btn-close-edit");
    const formEditProfile = document.getElementById("form-edit-profile");
    
    const inputName = document.getElementById("input-edit-name");
    const inputUsername = document.getElementById("input-edit-username");
    const inputBio = document.getElementById("input-edit-bio");

    if (btnEditProfile && editModal) {
        btnEditProfile.addEventListener("click", () => {
            // Pre-fill inputs with current values
            inputName.value = localStorage.getItem("username") || "Riya Sharma";
            inputUsername.value = localStorage.getItem("userusername") || "@riya_coder";
            inputBio.value = localStorage.getItem("userbio") || "Code Debugger | Problem Solver | Logic Master";
            
            editModal.classList.add("show");
        });
    }

    if (btnCloseEdit && editModal) {
        btnCloseEdit.addEventListener("click", () => {
            editModal.classList.remove("show");
        });
    }

    // Close Modal by clicking outside
    if (editModal) {
        editModal.addEventListener("click", (e) => {
            if (e.target === editModal) {
                editModal.classList.remove("show");
            }
        });
    }

    // Save changes
    if (formEditProfile) {
        formEditProfile.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const newName = inputName.value.trim();
            let newUsername = inputUsername.value.trim();
            const newBio = inputBio.value.trim();

            if (!newUsername.startsWith("@")) {
                newUsername = "@" + newUsername;
            }

            // Save to LocalStorage
            localStorage.setItem("username", newName);
            localStorage.setItem("userusername", newUsername);
            localStorage.setItem("userbio", newBio);

            // Update UI elements
            document.getElementById("profile-name").textContent = newName;
            document.getElementById("profile-username").textContent = newUsername;
            document.getElementById("profile-bio").textContent = newBio;
            document.getElementById("header-user-greeting").innerHTML = `Hello, ${newName} <i class="fa-solid fa-chevron-down"></i>`;

            // Add Profile Update Notification
            const profileNotif = {
                id: "notif_profile_" + Date.now(),
                type: "goal",
                icon: "👤",
                message: `<strong>Profile Update:</strong> Your profile has been updated successfully.`,
                time: "Just now"
            };
            let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
            notifs.unshift(profileNotif);
            localStorage.setItem("gameState_notificationsList", JSON.stringify(notifs));
            localStorage.setItem("gameState_notificationsRead", "false");

            // Close Modal
            editModal.classList.remove("show");
            
            // Sync updated profile metadata to MySQL database
            const userEmail = localStorage.getItem("useremail");
            if (userEmail) {
                fetch("sync_profile.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: userEmail,
                        action: "save",
                        username: newName,
                        handle: newUsername,
                        bio: newBio
                    })
                })
                .then(res => res.json())
                .then(data => {
                    if (data.status === "success") {
                        alert("Profile successfully updated and synced with database!");
                    } else {
                        alert("Profile updated locally, but database sync warning: " + data.message);
                    }
                })
                .catch(err => {
                    console.error("DB Sync error:", err);
                    alert("Profile updated locally. Ensure database server is active to sync.");
                });
            } else {
                alert("Profile successfully updated!");
            }
        });
    }

    // ==========================================
    // 4. SIDEBAR ACTIONS
    // ==========================================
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
                localStorage.removeItem("userusername");
                localStorage.removeItem("userbio");
                alert("Successfully logged out. See you soon, Champion!");
                window.location.href = "index.php";
            }
        });
    }

    // Header dropdown logout
    const userDropdown = document.querySelector(".user-dropdown");
    if (userDropdown) {
        userDropdown.addEventListener("click", (e) => {
            e.stopPropagation();
            const confirmLogout = confirm("Would you like to logout from Code Editing Clone?");
            if (confirmLogout) {
                localStorage.removeItem("userLoggedIn");
                localStorage.removeItem("username");
                localStorage.removeItem("useremail");
                localStorage.removeItem("userusername");
                localStorage.removeItem("userbio");
                alert("Successfully logged out. See you soon, Champion!");
                window.location.href = "index.php";
            }
        });
    }
    // ==========================================
    // 5. AVATAR UPLOAD & IMAGE VIEWER MODAL
    // ==========================================
    const btnEditAvatar = document.querySelector(".btn-edit-avatar");
    const avatarInput = document.getElementById("avatar-file-input");
    const profileImg = document.getElementById("profile-avatar-img");
    
    if (btnEditAvatar && avatarInput) {
        btnEditAvatar.addEventListener("click", (e) => {
            e.stopPropagation();
            avatarInput.click();
        });
    }

    if (avatarInput) {
        avatarInput.addEventListener("change", () => {
            if (avatarInput.files.length === 0) return;
            
            const file = avatarInput.files[0];
            const formData = new FormData();
            formData.append("avatar", file);
            formData.append("email", email);

            fetch("upload_avatar.php", {
                method: "POST",
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    const newPath = data.avatarPath;
                    localStorage.setItem("useravatar", newPath);
                    if (profileImg) profileImg.src = newPath;
                    
                    const headerAvatarEl = document.getElementById("header-avatar-img");
                    if (headerAvatarEl) headerAvatarEl.src = newPath;
                    
                    alert("Profile picture updated successfully!");
                } else {
                    alert("Error updating profile picture: " + data.message);
                }
            })
            .catch(err => {
                console.error("Avatar upload failed:", err);
                alert("Upload failed. Make sure your local server is running.");
            });
        });
    }

    const avatarViewerModal = document.getElementById("avatar-viewer-modal");
    const viewerPreviewImg = document.getElementById("viewer-preview-img");
    const btnCloseViewer = document.getElementById("btn-close-viewer");

    if (profileImg && avatarViewerModal && viewerPreviewImg) {
        profileImg.style.cursor = "pointer";
        profileImg.addEventListener("click", () => {
            viewerPreviewImg.src = profileImg.src;
            avatarViewerModal.classList.add("show");
        });
    }

    if (btnCloseViewer && avatarViewerModal) {
        btnCloseViewer.addEventListener("click", () => {
            avatarViewerModal.classList.remove("show");
        });
    }

    if (avatarViewerModal) {
        avatarViewerModal.addEventListener("click", (e) => {
            if (e.target === avatarViewerModal) {
                avatarViewerModal.classList.remove("show");
            }
        });
    }
});
