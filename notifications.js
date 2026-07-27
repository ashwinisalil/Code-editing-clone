// notifications.js - Dynamic notifications dropdown and manager for CodeClash

document.addEventListener("DOMContentLoaded", () => {
    
    // Define Global function to trigger phone style push notification toast
    window.showNotificationToast = (icon, message, type) => {
        const newNotif = {
            id: "notif_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
            type: type || "goal",
            icon: icon || "🔔",
            message: message,
            time: "Just now"
        };
        let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
        notifs.unshift(newNotif);
        localStorage.setItem("gameState_notificationsList", JSON.stringify(notifs));
        localStorage.setItem("gameState_notificationsRead", "false");

        const bellDot = document.querySelector(".bell-dot");
        if (bellDot) bellDot.style.display = "block";

        const banner = document.createElement("div");
        banner.className = `phone-notification-banner ${newNotif.type}`;
        banner.innerHTML = `
            <div class="pnb-icon">${newNotif.icon}</div>
            <div class="pnb-body">
                <div class="pnb-header">
                    <span class="pnb-app-name">CodeClash Arena</span>
                    <span class="pnb-time-badge">now</span>
                </div>
                <p class="pnb-message">${newNotif.message}</p>
            </div>
            <button class="pnb-close-btn">&times;</button>
        `;

        document.body.appendChild(banner);

        setTimeout(() => {
            banner.classList.add("show");
        }, 100);

        const dismissBanner = () => {
            banner.classList.remove("show");
            setTimeout(() => {
                banner.remove();
            }, 400);
        };

        const closeBtn = banner.querySelector(".pnb-close-btn");
        if (closeBtn) {
            closeBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                dismissBanner();
            });
        }

        setTimeout(dismissBanner, 4000);
        
        if (typeof renderNotifications === "function") {
            renderNotifications();
        }
    };

    const bell = document.querySelector(".bell-notification");
    if (!bell) return;

    // Inject Notifications CSS Stylesheet dynamically
    const injectStyles = () => {
        const styleId = "notifications-custom-styles";
        if (document.getElementById(styleId)) return;

        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
            .bell-notification {
                position: relative;
                cursor: pointer;
            }
            .notifications-dropdown {
                position: absolute;
                top: calc(100% + 12px);
                right: -10px;
                width: 330px;
                background: rgba(22, 22, 34, 0.98);
                border: 1px solid rgba(138, 92, 246, 0.2);
                border-radius: 16px;
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6);
                backdrop-filter: blur(15px);
                z-index: 99999;
                display: none;
                flex-direction: column;
                overflow: hidden;
                font-family: 'Outfit', sans-serif;
                animation: notificationsFadeIn 0.2s ease-out;
            }
            @keyframes notificationsFadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .notifications-dropdown.show {
                display: flex;
            }
            .notification-header {
                padding: 14px 18px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(138, 92, 246, 0.05);
            }
            .notification-header h4 {
                margin: 0;
                color: #fff;
                font-size: 0.95rem;
                font-weight: 700;
                letter-spacing: 0.5px;
            }
            .btn-clear-notifications {
                background: none;
                border: none;
                color: #a78bfa;
                font-size: 0.75rem;
                font-weight: 600;
                cursor: pointer;
                transition: color 0.2s;
            }
            .btn-clear-notifications:hover {
                color: #c084fc;
            }
            .notification-list {
                list-style: none;
                padding: 0;
                margin: 0;
                max-height: 290px;
                overflow-y: auto;
            }
            .notification-item {
                padding: 14px 18px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                display: flex;
                gap: 12px;
                transition: background 0.2s;
                align-items: flex-start;
            }
            .notification-item:hover {
                background: rgba(255, 255, 255, 0.02);
            }
            .notification-icon {
                font-size: 1.1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
                border-radius: 10px;
                flex-shrink: 0;
            }
            .notification-item.goal .notification-icon { background: rgba(138, 92, 246, 0.15); color: #a78bfa; }
            .notification-item.streak .notification-icon { background: rgba(249, 115, 22, 0.15); color: #fb923c; }
            .notification-item.hint .notification-icon { background: rgba(234, 179, 8, 0.15); color: #facc15; }
            
            .notification-content {
                flex: 1;
            }
            .notification-content p {
                margin: 0;
                font-size: 0.8rem;
                color: #cbd5e1;
                line-height: 1.4;
            }
            .notification-content strong {
                color: #fff;
                font-weight: 600;
            }
            .notification-time {
                display: block;
                font-size: 0.65rem;
                color: #64748b;
                margin-top: 5px;
            }
            .notification-empty {
                padding: 35px 20px;
                text-align: center;
                color: #64748b;
                font-size: 0.8rem;
            }
            .notification-empty i {
                font-size: 2rem;
                color: #334155;
                margin-bottom: 8px;
                display: block;
            }
            .phone-notification-banner {
                position: fixed;
                top: -120px;
                left: 50%;
                transform: translateX(-50%);
                width: 90%;
                max-width: 420px;
                background: rgba(22, 22, 34, 0.95);
                backdrop-filter: blur(15px);
                border: 1.5px solid rgba(138, 92, 246, 0.4);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(138, 92, 246, 0.25);
                border-radius: 18px;
                padding: 14px 18px;
                display: flex;
                align-items: center;
                gap: 14px;
                z-index: 1000000;
                transition: top 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s;
                opacity: 0;
                font-family: 'Outfit', sans-serif;
            }
            .phone-notification-banner.show {
                top: 20px;
                opacity: 1;
            }
            .pnb-icon {
                font-size: 1.5rem;
                background: rgba(138, 92, 246, 0.15);
                width: 44px;
                height: 44px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .phone-notification-banner.streak .pnb-icon { background: rgba(249, 115, 22, 0.15); }
            .phone-notification-banner.hint .pnb-icon { background: rgba(234, 179, 8, 0.15); }
            .pnb-body {
                flex: 1;
            }
            .pnb-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 3px;
            }
            .pnb-app-name {
                font-size: 0.75rem;
                color: #a78bfa;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.8px;
            }
            .pnb-time-badge {
                font-size: 0.65rem;
                color: #64748b;
            }
            .pnb-message {
                margin: 0;
                font-size: 0.85rem;
                color: #cbd5e1;
                line-height: 1.4;
                text-align: left;
            }
            .pnb-message strong {
                color: #fff;
                font-weight: 600;
            }
            .pnb-close-btn {
                background: none;
                border: none;
                color: #64748b;
                font-size: 1.4rem;
                cursor: pointer;
                padding: 0;
                line-height: 1;
                transition: color 0.2s;
            }
            .pnb-close-btn:hover {
                color: #fff;
            }
        `;
        document.head.appendChild(style);
    };

    injectStyles();

    // Default Notification Messages
    const defaultNotifications = [
        {
            id: "notif_goal",
            type: "goal",
            icon: "🏆",
            message: "<strong>Goal Awaits!</strong> Come and complete the next level and achieve your goal!",
            time: "Just now"
        },
        {
            id: "notif_streak",
            type: "streak",
            icon: "🔥",
            message: "<strong>Streak Fire!</strong> Practice daily to maintain your coding streak.",
            time: "1 hour ago"
        },
        {
            id: "notif_hint",
            type: "hint",
            icon: "💡",
            message: "<strong>Coins Hint:</strong> Need logic help? Spend 15 coins to unlock a challenge hint.",
            time: "2 hours ago"
        }
    ];

    // Load or Initialize notifications list
    let notifications = JSON.parse(localStorage.getItem("gameState_notificationsList") || "null");
    if (!notifications) {
        notifications = defaultNotifications;
        localStorage.setItem("gameState_notificationsList", JSON.stringify(notifications));
    }

    // Check read status to display bell-dot badge
    const bellDot = bell.querySelector(".bell-dot");
    const hasUnread = localStorage.getItem("gameState_notificationsRead") !== "true";
    if (bellDot) {
        bellDot.style.display = (hasUnread && notifications.length > 0) ? "block" : "none";
    }

    // Create and Inject Dropdown HTML
    const dropdown = document.createElement("div");
    dropdown.className = "notifications-dropdown";
    dropdown.id = "notifications-dropdown";

    const header = document.createElement("div");
    header.className = "notification-header";
    header.innerHTML = `
        <h4>Notifications</h4>
        <button class="btn-clear-notifications" id="btn-clear-all-notifs">Clear All</button>
    `;
    dropdown.appendChild(header);

    const list = document.createElement("ul");
    list.className = "notification-list";
    list.id = "notification-items-list";
    dropdown.appendChild(list);

    bell.appendChild(dropdown);

    // Populate dynamic notification items
    const renderNotifications = () => {
        list.innerHTML = "";
        if (notifications.length === 0) {
            list.innerHTML = `
                <div class="notification-empty">
                    <i class="fa-regular fa-bell-slash"></i>
                    No new notifications
                </div>
            `;
            return;
        }

        notifications.forEach(item => {
            const li = document.createElement("li");
            li.className = `notification-item ${item.type}`;
            li.innerHTML = `
                <div class="notification-icon">${item.icon}</div>
                <div class="notification-content">
                    <p>${item.message}</p>
                    <span class="notification-time">${item.time}</span>
                </div>
            `;
            list.appendChild(li);
        });
    };

    renderNotifications();

    // Toggle Dropdown Display on Click
    bell.addEventListener("click", (e) => {
        // Prevent toggle if clicking inside the list itself
        if (e.target.closest(".notifications-dropdown") && e.target.id !== "btn-clear-all-notifs") {
            return;
        }
        
        dropdown.classList.toggle("show");
        
        // Hide badge upon opening dropdown
        if (dropdown.classList.contains("show")) {
            localStorage.setItem("gameState_notificationsRead", "true");
            if (bellDot) bellDot.style.display = "none";
        }
    });

    // Close Dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!bell.contains(e.target)) {
            dropdown.classList.remove("show");
        }
    });

    // Clear All Action
    const btnClearAll = document.getElementById("btn-clear-all-notifs");
    if (btnClearAll) {
        btnClearAll.addEventListener("click", (e) => {
            e.stopPropagation();
            notifications = [];
            localStorage.setItem("gameState_notificationsList", JSON.stringify(notifications));
            renderNotifications();
            if (bellDot) bellDot.style.display = "none";
        });
    }
});
