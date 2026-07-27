// login.js - CodeClash-style single card form switcher and auth redirect logic

document.addEventListener("DOMContentLoaded", () => {
    
    // File Protocol Check & Auto-Redirect helper
    if (window.location.protocol === "file:") {
        const confirmRedirect = confirm("You are currently viewing this page as a local file (file://).\nPHP backend and database features require XAMPP local server to work.\n\nWould you like to redirect to http://localhost/CodeEditingClone/ ?");
        if (confirmRedirect) {
            const pathParts = window.location.pathname.split('/');
            const filename = pathParts[pathParts.length - 1] || "login.php";
            window.location.href = "http://localhost/CodeEditingClone/" + filename;
            return;
        }
    }

    // DOM Elements
    const loginContainer = document.getElementById("login-container");
    const authForm = document.getElementById("auth-form");
    const authTitle = document.getElementById("auth-title");
    const authSubtitle = document.getElementById("auth-subtitle");
    const btnAuthSubmit = document.getElementById("btn-auth-submit");
    const btnText = document.getElementById("btn-text");
    const toggleLbl = document.getElementById("toggle-lbl");
    const authToggleBtn = document.getElementById("auth-toggle-btn");

    // Form inputs
    const inputName = document.getElementById("name");
    const inputEmail = document.getElementById("email");
    const inputPassword = document.getElementById("password");
    const inputConfirmPass = document.getElementById("confirm-password");

    // Tracks if current form is sign-in mode
    let isSignInMode = false;

    // Helper to toggle active mode
    const setAuthMode = (signIn) => {
        isSignInMode = signIn;
        const submitIcon = btnAuthSubmit.querySelector("i");
        const forgotLink = document.getElementById("forgot-link-wrapper");

        if (isSignInMode) {
            // Switch to Sign In Mode
            loginContainer.classList.add("signin-active");
            authTitle.textContent = "Welcome Back";
            authSubtitle.textContent = "Login to access the arena";
            btnText.textContent = "Login";
            
            // Swap icon to login icon
            submitIcon.className = "fa-solid fa-right-to-bracket";
            
            toggleLbl.textContent = "Don't have an account?";
            authToggleBtn.textContent = "Register";

            if (forgotLink) forgotLink.style.display = "block";

            // Remove required constraint on signup inputs so submission is not blocked
            inputName.removeAttribute("required");
            inputConfirmPass.removeAttribute("required");
        } else {
            // Switch to Sign Up Mode (Default)
            loginContainer.classList.remove("signin-active");
            authTitle.textContent = "Create Your Account";
            authSubtitle.textContent = "Fill in the details to get started";
            btnText.textContent = "Register";
            
            // Swap icon to register icon
            submitIcon.className = "fa-solid fa-user-plus";
            
            toggleLbl.textContent = "Already have an account?";
            authToggleBtn.textContent = "Login";

            if (forgotLink) forgotLink.style.display = "none";

            // Restore required constraint
            inputName.setAttribute("required", "");
            inputConfirmPass.setAttribute("required", "");
        }
    };

    // Toggle click event trigger
    authToggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        setAuthMode(!isSignInMode);
    });

    // Check URL query parameters for initial load mode
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get("mode");
    if (mode === "signin") {
        setAuthMode(true);
    } else {
        setAuthMode(false);
    }

    // Handle Form Submit connected to PHP Backend APIs
    authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const email = inputEmail.value.trim();
        const password = inputPassword.value.trim();

        if (isSignInMode) {
            // ==========================================
            // LOGIN SUBMISSION HANDLER
            // ==========================================
            fetch("auth_login.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email, password: password })
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    localStorage.setItem("userLoggedIn", "true");
                    localStorage.setItem("username", data.data.username);
                    localStorage.setItem("useremail", data.data.email);
                    localStorage.setItem("userusername", data.data.handle);
                    localStorage.setItem("userbio", data.data.bio);

                    localStorage.setItem("gameState_coins", data.data.coins);
                    localStorage.setItem("gameState_xp", data.data.xp);
                    localStorage.setItem("gameState_currentLevel", data.data.level);
                    localStorage.setItem("gameState_solvedChallenges", data.data.solved_challenges || "{}");
                    localStorage.setItem("gameState_unlockedHints", data.data.unlocked_hints || "{}");
                    localStorage.setItem("gameState_attempts", data.data.attempts || "0");

                    // Push Welcome Notification to localStorage
                    const welcomeNotif = {
                        id: "notif_welcome_" + Date.now(),
                        type: "goal",
                        icon: "🎉",
                        message: `<strong>Welcome back, ${data.data.username}!</strong> Ready for today's coding challenge?`,
                        time: "Just now"
                    };
                    let notifs = JSON.parse(localStorage.getItem("gameState_notificationsList") || "[]");
                    notifs.unshift(welcomeNotif);
                    localStorage.setItem("gameState_notificationsList", JSON.stringify(notifs));
                    localStorage.setItem("gameState_notificationsRead", "false");
                    localStorage.setItem("justLoggedInFlag", "true");

                    alert(`Welcome back, ${data.data.username}! Preparing editor arena...`);
                    window.location.href = "dashboard.php";
                } else {
                    alert("Authentication Error: " + data.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Database server connection error! Please make sure to run setup_db.php to configure MySQL.");
            });
        } else {
            // ==========================================
            // REGISTRATION SUBMISSION HANDLER
            // ==========================================
            const name = inputName.value.trim();
            const confirmPass = inputConfirmPass.value.trim();

            if (password !== confirmPass) {
                alert("Error: Passwords do not match!");
                return;
            }

            fetch("auth_register.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: name, email: email, password: password })
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    alert("Account created successfully! Please log in with your new credentials.");
                    setAuthMode(true);
                    inputEmail.value = email;
                    inputPassword.value = "";
                    inputConfirmPass.value = "";
                } else {
                    alert("Registration Error: " + data.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Database server connection error! Please make sure to run setup_db.php to configure MySQL.");
            });
        }
    });

    // ==========================================
    // FORGOT PASSWORD MODAL LISTENERS
    // ==========================================
    const forgotTrigger = document.getElementById("forgot-password-trigger");
    const forgotModal = document.getElementById("forgot-modal");
    const btnCloseForgot = document.getElementById("btn-close-forgot");
    const formForgot = document.getElementById("form-forgot-password");

    if (forgotTrigger && forgotModal) {
        forgotTrigger.addEventListener("click", (e) => {
            e.preventDefault();
            forgotModal.classList.add("show");
        });
    }

    if (btnCloseForgot && forgotModal) {
        btnCloseForgot.addEventListener("click", () => {
            forgotModal.classList.remove("show");
        });
    }

    if (forgotModal) {
        forgotModal.addEventListener("click", (e) => {
            if (e.target === forgotModal) {
                forgotModal.classList.remove("show");
            }
        });
    }

    if (formForgot) {
        formForgot.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailVal = document.getElementById("forgot-email").value.trim();
            const passwordVal = document.getElementById("forgot-new-password").value.trim();

            fetch("auth_forgot.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: emailVal, password: passwordVal })
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    alert(data.message);
                    forgotModal.classList.remove("show");
                    formForgot.reset();
                } else {
                    alert(data.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Reset request failed. Make sure your local server is running.");
            });
        });
    }
});
