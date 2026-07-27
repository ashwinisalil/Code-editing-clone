// settings.js - Dynamic session updates, settings lists, and interactive detail modals

document.addEventListener("DOMContentLoaded", () => {
    
    // File Protocol Check & Auto-Redirect helper
    if (window.location.protocol === "file:") {
        const confirmRedirect = confirm("You are currently viewing this page as a local file (file://).\nPHP backend and database features require XAMPP local server to work.\n\nWould you like to redirect to http://localhost/CodeEditingClone/ ?");
        if (confirmRedirect) {
            const pathParts = window.location.pathname.split('/');
            const filename = pathParts[pathParts.length - 1] || "settings.php";
            window.location.href = "http://localhost/CodeEditingClone/" + filename;
            return;
        }
    }

    // ==========================================
    // 1. SESSION VERIFICATION
    // ==========================================
    const userLoggedIn = localStorage.getItem("userLoggedIn");
    const username = localStorage.getItem("username");
    
    if (userLoggedIn !== "true" || !username) {
        alert("Please log in to access settings!");
        window.location.href = "login.php";
        return;
    }

    document.getElementById("header-user-greeting").innerHTML = `Hello, ${username} <i class="fa-solid fa-chevron-down"></i>`;

    // ==========================================
    // 2. MODAL CORE ELEMENTS
    // ==========================================
    const detailModal = document.getElementById("settings-detail-modal");
    const btnCloseDetail = document.getElementById("btn-close-detail");
    const modalTitle = document.getElementById("detail-modal-title");
    const modalContent = document.getElementById("detail-modal-content");

    const openDetailModal = (title, htmlContent) => {
        if (!detailModal || !modalTitle || !modalContent) return;
        modalTitle.innerHTML = title;
        modalContent.innerHTML = htmlContent;
        detailModal.classList.add("show");
        
        // Re-bind listeners for any interactive controls inside modal
        bindModalControls();
    };

    if (btnCloseDetail && detailModal) {
        btnCloseDetail.addEventListener("click", () => {
            detailModal.classList.remove("show");
        });
    }

    if (detailModal) {
        detailModal.addEventListener("click", (e) => {
            if (e.target === detailModal) {
                detailModal.classList.remove("show");
            }
        });
    }

    // ==========================================
    // 3. SETTINGS ITEMS HOOKS
    // ==========================================
    
    // Account Management
    const setAccount = document.getElementById("set-account");
    if (setAccount) {
        setAccount.addEventListener("click", () => {
            const email = localStorage.getItem("useremail") || "riya.sharma@example.com";
            const handle = localStorage.getItem("userusername") || "@riya_coder";
            const secState = localStorage.getItem("pref_account_secure") === "true";

            const title = `<i class="fa-solid fa-user-shield"></i> Account Management`;
            const content = `
                <div class="info-row">
                    <span class="info-label">Display Name</span>
                    <span class="info-value">${username}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Username</span>
                    <span class="info-value">${handle}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Email</span>
                    <span class="info-value">${email}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Security level</span>
                    <span class="info-value ${secState ? 'secure' : 'warning'}" id="modal-sec-status">
                        ${secState ? 'SECURE (100%)' : 'LOW SECURITY (40%)'}
                    </span>
                </div>
                ${!secState ? `
                <button class="btn-submit-profile-edit" id="btn-upgrade-security" style="margin-top: 15px;">
                    <i class="fa-solid fa-shield-halved"></i> Enable 2-Factor Auth (2FA)
                </button>` : ''}
            `;
            openDetailModal(title, content);
        });
    }

    // Message Notification
    const setNotifications = document.getElementById("set-notifications");
    if (setNotifications) {
        setNotifications.addEventListener("click", () => {
            const soundEnabled = localStorage.getItem("pref_sound") !== "false";
            const compileAlerts = localStorage.getItem("pref_compile_alerts") !== "false";
            const reminders = localStorage.getItem("pref_reminders") !== "false";

            // Load notifications from local storage
            let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
            let notifsHtml = '';
            if (notifs.length === 0) {
                notifsHtml = `
                    <div style="text-align: center; padding: 25px; color: var(--text-muted); font-size: 0.85rem;">
                        <i class="fa-regular fa-bell-slash" style="font-size: 1.8rem; display: block; margin-bottom: 8px; opacity: 0.5;"></i>
                        No notifications received yet.
                    </div>
                `;
            } else {
                notifs.forEach(n => {
                    notifsHtml += `
                        <div style="display: flex; gap: 12px; padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.05); align-items: flex-start; text-align: left;">
                            <span style="font-size: 1.2rem; background: rgba(138, 92, 246, 0.15); border-radius: 8px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${n.icon}</span>
                            <div style="flex: 1;">
                                <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1; line-height: 1.4;">${n.message}</p>
                                <span style="font-size: 0.7rem; color: #64748b; margin-top: 4px; display: block;">${n.time || 'Just now'}</span>
                            </div>
                        </div>
                    `;
                });
            }

            const title = `<i class="fa-solid fa-bell"></i> Message Notifications`;
            const content = `
                <div class="toggle-row" style="margin-bottom: 10px;">
                    <div class="toggle-info">
                        <span class="toggle-label">Challenge Sounds</span>
                        <span class="toggle-desc">Play audio chimes on success/error</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-sound" ${soundEnabled ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="toggle-row" style="margin-bottom: 10px;">
                    <div class="toggle-info">
                        <span class="toggle-label">Compile Alerts</span>
                        <span class="toggle-desc">Show compiler overlay banners</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-compile" ${compileAlerts ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="toggle-row" style="margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 15px;">
                    <div class="toggle-info">
                        <span class="toggle-label">Daily Reminder</span>
                        <span class="toggle-desc">Notify to maintain daily streak logs</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-reminders" ${reminders ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                
                <!-- Chat / List History of Notifications -->
                <h4 style="color: #fff; font-size: 0.95rem; margin-bottom: 12px; text-align: left; display: flex; justify-content: space-between; align-items: center; font-family: 'Outfit';">
                    <span><i class="fa-solid fa-clock-rotate-left" style="color: #a78bfa; margin-right: 6px;"></i> Notifications History</span>
                    <button id="btn-clear-settings-notifs" style="background: none; border: none; color: #ef4444; font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: opacity 0.2s;">Clear All</button>
                </h4>
                
                <div class="settings-notifications-list" id="settings-notifications-list" style="max-height: 200px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; background: rgba(0,0,0,0.2); padding: 5px; margin-bottom: 10px;">
                    ${notifsHtml}
                </div>
            `;
            openDetailModal(title, content);
        });
    }

    // Privacy Settings
    const setPrivacy = document.getElementById("set-privacy");
    if (setPrivacy) {
        setPrivacy.addEventListener("click", () => {
            const publicProfile = localStorage.getItem("pref_public_profile") !== "false";
            const showLeaderboard = localStorage.getItem("pref_leaderboard_show") !== "false";

            const title = `<i class="fa-solid fa-lock"></i> Privacy Settings`;
            const content = `
                <div class="toggle-row">
                    <div class="toggle-info">
                        <span class="toggle-label">Public Profile</span>
                        <span class="toggle-desc">Allow others to see your badges</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-privacy-public" ${publicProfile ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="toggle-row">
                    <div class="toggle-info">
                        <span class="toggle-label">Leaderboard Presence</span>
                        <span class="toggle-desc">Show your name on global rankings</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-privacy-leaderboard" ${showLeaderboard ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
            `;
            openDetailModal(title, content);
        });
    }

    // General Preferences
    const setGeneral = document.getElementById("set-general");
    if (setGeneral) {
        setGeneral.addEventListener("click", () => {
            const fontSize = localStorage.getItem("pref_font_size") || "medium";
            const volumeLow = localStorage.getItem("pref_volume_low") === "true";

            const title = `<i class="fa-solid fa-sliders"></i> General Preferences`;
            const content = `
                <div class="toggle-row">
                    <div class="toggle-info">
                        <span class="toggle-label">High-Contrast Borders</span>
                        <span class="toggle-desc">Use premium thick outline borders</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-contrast" checked disabled>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="toggle-row">
                    <div class="toggle-info">
                        <span class="toggle-label">Low Volume Audio</span>
                        <span class="toggle-desc">Reduce chimes volume level</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-volume" ${volumeLow ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="info-row" style="margin-top: 10px;">
                    <span class="info-label">Editor Font Size</span>
                    <select id="select-font-size" style="background:#12102e; border:2px solid #000; color:#fff; font-family:inherit; padding:4px 8px; border-radius:8px; font-weight:800;">
                        <option value="small" ${fontSize === 'small' ? 'selected' : ''}>Small</option>
                        <option value="medium" ${fontSize === 'medium' ? 'selected' : ''}>Medium</option>
                        <option value="large" ${fontSize === 'large' ? 'selected' : ''}>Large</option>
                    </select>
                </div>
            `;
            openDetailModal(title, content);
        });
    }

    // Clear Cache
    const setClearCache = document.getElementById("set-clear-cache");
    if (setClearCache) {
        setClearCache.addEventListener("click", () => {
            const title = `<i class="fa-solid fa-trash-can"></i> Clear Cache`;
            const content = `
                <p style="color:#ef4444; font-weight:800; font-size:0.95rem; text-transform:none; margin: 5px 0 15px 0; line-height:1.4;">
                    WARNING: This action will completely erase your coins, points, solved challenge metrics, and unlocked hints. This reset is permanent.
                </p>
                <button class="btn-submit-profile-edit" id="btn-confirm-clear" style="background: #ef4444; border-color:#000;">
                    Reset Game Data
                </button>
            `;
            openDetailModal(title, content);
        });
    }

    // Quick Repair
    const setQuickRepair = document.getElementById("set-quick-repair");
    if (setQuickRepair) {
        setQuickRepair.addEventListener("click", () => {
            const title = `<i class="fa-solid fa-screwdriver-wrench"></i> Quick Repair`;
            const content = `
                <div class="diag-progress-panel">
                    <span class="toggle-label" id="diag-label">Scanning local challenge assets...</span>
                    <div class="diag-bar-track">
                        <div class="diag-bar-fill" id="diag-fill"></div>
                    </div>
                    <span class="diag-status-text" id="diag-status" style="display:none;">Repair Completed Successfully!</span>
                </div>
            `;
            openDetailModal(title, content);
            runDiagnosticsSimulation("Diagnosing editor syntax parser...", "Compiler and code models re-aligned. 0 errors found!");
        });
    }

    // Test Network
    const setTestNetwork = document.getElementById("set-test-network");
    if (setTestNetwork) {
        setTestNetwork.addEventListener("click", () => {
            const title = `<i class="fa-solid fa-network-wired"></i> Test Network`;
            const content = `
                <div class="diag-progress-panel">
                    <span class="toggle-label" id="diag-label">Pinging local compilation server...</span>
                    <div class="diag-bar-track">
                        <div class="diag-bar-fill" id="diag-fill"></div>
                    </div>
                    <span class="diag-status-text" id="diag-status" style="display:none;">Test Complete! Latency: 32ms. Stable connection.</span>
                </div>
            `;
            openDetailModal(title, content);
            runDiagnosticsSimulation("Pinging server cluster: AP-South...", "Connection stable. Ping: 32ms. Package Loss: 0%");
        });
    }

    // Upload Log
    const setUploadLog = document.getElementById("set-upload-log");
    if (setUploadLog) {
        setUploadLog.addEventListener("click", () => {
            const title = `<i class="fa-solid fa-cloud-arrow-up"></i> Upload Log`;
            const content = `
                <div class="diag-progress-panel">
                    <span class="toggle-label" id="diag-label">Packaging terminal compile logs...</span>
                    <div class="diag-bar-track">
                        <div class="diag-bar-fill" id="diag-fill"></div>
                    </div>
                    <span class="diag-status-text" id="diag-status" style="display:none;">Upload Complete! Log ID: CLASH-928A</span>
                </div>
            `;
            openDetailModal(title, content);
            runDiagnosticsSimulation("Uploading package to secure portal...", "Logs uploaded successfully. Session ID: CLASH-928A");
        });
    }

    // About Us
    const setAbout = document.getElementById("set-about");
    if (setAbout) {
        setAbout.addEventListener("click", () => {
            const title = `<i class="fa-solid fa-circle-info"></i> About CodeClash`;
            const content = `
                <div class="info-row">
                    <span class="info-label">Version</span>
                    <span class="info-value">V 6.3.5 (Stable)</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Engine</span>
                    <span class="info-value">Antigravity 2.0 Web Compiler</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Developer</span>
                    <span class="info-value">Google Deepmind Coding Team</span>
                </div>
                <div class="info-row" style="border-bottom:none;">
                    <span class="info-label">Status</span>
                    <span class="info-value secure">All Services Operational</span>
                </div>
                <p style="font-size:0.78rem; color:var(--text-muted); text-align:center; margin-top:15px; font-weight:700; line-height:1.3; text-transform:none;">
                    © 2026 Code Editing Clone. Built as a premium gamified playground to study C, C++, Java, and Python debugging.
                </p>
            `;
            openDetailModal(title, content);
        });
    }

    // Centered Log Out card
    const setLogout = document.getElementById("set-logout");
    if (setLogout) {
        setLogout.addEventListener("click", () => {
            triggerLogout();
        });
    }

    // Sidebar Log Out Link
    const btnLogoutSidebar = document.getElementById("btn-logout-sidebar");
    if (btnLogoutSidebar) {
        btnLogoutSidebar.addEventListener("click", (e) => {
            e.preventDefault();
            triggerLogout();
        });
    }

    // Header dropdown logout click handler
    const userDropdown = document.querySelector(".user-dropdown");
    if (userDropdown) {
        userDropdown.addEventListener("click", (e) => {
            e.stopPropagation();
            triggerLogout();
        });
    }

    // ==========================================
    // 4. UTILITY CONTROLS BINDING (MODAL INNER)
    // ==========================================
    function bindModalControls() {
        // A. Account Upgrade Security (2FA Enable)
        const btnUpgradeSec = document.getElementById("btn-upgrade-security");
        if (btnUpgradeSec) {
            btnUpgradeSec.addEventListener("click", () => {
                localStorage.setItem("pref_account_secure", "true");
                
                const statusEl = document.getElementById("modal-sec-status");
                if (statusEl) {
                    statusEl.textContent = "SECURE (100%)";
                    statusEl.className = "info-value secure";
                }
                
                // Update outer list status label if exists
                const outerWarningBadge = document.querySelector(".badge-status-warning");
                if (outerWarningBadge) {
                    outerWarningBadge.textContent = "Secure 2FA Enabled";
                    outerWarningBadge.className = "badge-status-normal";
                }

                btnUpgradeSec.style.display = "none";
                alert("2-Factor Authentication (2FA) configured successfully! Account security upgraded.");
            });
        }

        // B. Sound Toggle
        const toggleSound = document.getElementById("toggle-sound");
        if (toggleSound) {
            toggleSound.addEventListener("change", (e) => {
                localStorage.setItem("pref_sound", e.target.checked ? "true" : "false");
            });
        }

        // C. Compile Alerts Toggle
        const toggleCompile = document.getElementById("toggle-compile");
        if (toggleCompile) {
            toggleCompile.addEventListener("change", (e) => {
                localStorage.setItem("pref_compile_alerts", e.target.checked ? "true" : "false");
            });
        }

        // D. Streak Reminders Toggle
        const toggleReminders = document.getElementById("toggle-reminders");
        if (toggleReminders) {
            toggleReminders.addEventListener("change", (e) => {
                localStorage.setItem("pref_reminders", e.target.checked ? "true" : "false");
            });
        }

        // E. Privacy Profile Toggle
        const togglePrivacyPublic = document.getElementById("toggle-privacy-public");
        if (togglePrivacyPublic) {
            togglePrivacyPublic.addEventListener("change", (e) => {
                localStorage.setItem("pref_public_profile", e.target.checked ? "true" : "false");
            });
        }

        // F. Privacy Leaderboard Presence Toggle
        const togglePrivacyLeaderboard = document.getElementById("toggle-privacy-leaderboard");
        if (togglePrivacyLeaderboard) {
            togglePrivacyLeaderboard.addEventListener("change", (e) => {
                localStorage.setItem("pref_leaderboard_show", e.target.checked ? "true" : "false");
            });
        }

        // G. General Low Volume Audio Toggle
        const toggleVolume = document.getElementById("toggle-volume");
        if (toggleVolume) {
            toggleVolume.addEventListener("change", (e) => {
                localStorage.setItem("pref_volume_low", e.target.checked ? "true" : "false");
            });
        }

        // H. General Editor Font Size Selection dropdown
        const selectFontSize = document.getElementById("select-font-size");
        if (selectFontSize) {
            selectFontSize.addEventListener("change", (e) => {
                localStorage.setItem("pref_font_size", e.target.value);
            });
        }

        // J. Clear Settings Notifications History button click
        const btnClearSettingsNotifs = document.getElementById("btn-clear-settings-notifs");
        if (btnClearSettingsNotifs) {
            btnClearSettingsNotifs.addEventListener("click", () => {
                localStorage.setItem("gameState_notificationsList", "[]");
                
                // Clear the list element visual HTML
                const listEl = document.getElementById("settings-notifications-list");
                if (listEl) {
                    listEl.innerHTML = `
                        <div style="text-align: center; padding: 25px; color: var(--text-muted); font-size: 0.85rem;">
                            <i class="fa-regular fa-bell-slash" style="font-size: 1.8rem; display: block; margin-bottom: 8px; opacity: 0.5;"></i>
                            No notifications received yet.
                        </div>
                    `;
                }
                
                // Hide header bell dot if exists
                const bellDot = document.querySelector(".bell-dot");
                if (bellDot) bellDot.style.display = "none";
                
                alert("Notifications history successfully cleared!");
            });
        }

        // I. Confirm Cache Reset button click
        const btnConfirmClear = document.getElementById("btn-confirm-clear");
        if (btnConfirmClear) {
            btnConfirmClear.addEventListener("click", () => {
                localStorage.setItem("gameState_coins", "50");
                localStorage.setItem("gameState_xp", "0");
                localStorage.setItem("gameState_currentLevel", "1");
                localStorage.setItem("gameState_solvedChallenges", "{}");
                localStorage.setItem("gameState_unlockedHints", "{}");
                
                // Sync cleared state to MySQL Database
                const email = localStorage.getItem("useremail");
                if (email) {
                    fetch("sync_profile.php", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            email: email,
                            action: "save",
                            coins: 50,
                            xp: 0,
                            level: 1,
                            solved_challenges: "{}",
                            unlocked_hints: "{}"
                        })
                    })
                    .then(() => {
                        alert("Game cache and database history cleared successfully!");
                        detailModal.classList.remove("show");
                        window.location.reload();
                    })
                    .catch(err => {
                        console.error("Cache reset sync failed:", err);
                        alert("Cache cleared locally. Database sync failed.");
                        detailModal.classList.remove("show");
                        window.location.reload();
                    });
                } else {
                    alert("Game cache cleared successfully!");
                    detailModal.classList.remove("show");
                    window.location.reload();
                }
            });
        }
    }

    // ==========================================
    // 5. PROGRESS SIMULATIONS (Diagnostics)
    // ==========================================
    function runDiagnosticsSimulation(labelStep2, textFinished) {
        const fillBar = document.getElementById("diag-fill");
        const label = document.getElementById("diag-label");
        const status = document.getElementById("diag-status");
        
        if (!fillBar || !label || !status) return;

        let width = 0;
        
        // Disable close button and overlays while scanning
        if (btnCloseDetail) btnCloseDetail.style.display = "none";
        
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                fillBar.style.width = "100%";
                label.textContent = textFinished;
                status.style.display = "block";
                
                // Re-enable close button
                if (btnCloseDetail) btnCloseDetail.style.display = "block";
            } else {
                width += 4;
                fillBar.style.width = width + "%";
                if (width === 48) {
                    label.textContent = labelStep2;
                }
            }
        }, 80);
    }

    // ==========================================
    // 6. LOGOUT TRIGGER
    // ==========================================
    function triggerLogout() {
        const confirmLogout = confirm("Would you like to logout from Code Editing Clone?");
        if (confirmLogout) {
            localStorage.clear(); // Clear all state completely on logout
            alert("Successfully logged out. See you soon, Champion!");
                window.location.href = "index.php";
        }
    }
});
