// ============================================
// ACCOUNT MANAGEMENT SYSTEM (PROFESSIONAL BACKEND)
// ============================================

const API_URL = "http://127.0.0.1:5001";

// 1. Toggle Logic (Login / Register Switch)
const loginForm = document.getElementById("loginForm");
const regForm = document.getElementById("regForm");
const indicator = document.getElementById("btn");

function register() {
    loginForm.style.left = "-400px";
    regForm.style.left = "50px";
    indicator.style.left = "110px";
}

function login() {
    loginForm.style.left = "50px";
    regForm.style.left = "450px";
    indicator.style.left = "0px";
}

window.register = register;
window.login = login;


// 2. Server Status Check
async function checkServerStatus() {
    try {
        // Append timestamp to prevent caching
        await fetch(`${API_URL}?t=${Date.now()}`);
        console.log("✅ Backend Connected Successfully");
        return true;
    } catch (e) {
        console.error("❌ Backend Connection Failed:", e);
        return false;
    }
}
// Check on load
checkServerStatus();


// 3. Registration Logic
const regBtn = document.getElementById("regBtn");

if (regBtn) {
    regBtn.addEventListener("click", async function (e) {
        e.preventDefault();

        const name = document.getElementById("regName").value;
        const email = document.getElementById("regEmail").value;

        if (name === "" || email === "") {
            alert("⚠️ Please fill in all details.");
            return;
        }

        const isConnected = await checkServerStatus();
        if (!isConnected) {
            alert("❌ Server Connection Error\n\nThe backend server is not running or not reachable.\nPlease ensure 'node server.js' is running.");
            return;
        }

        const originalText = regBtn.innerText;
        regBtn.innerText = "Creating Account...";
        regBtn.disabled = true;

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email })
            });

            const data = await response.json();

            if (data.success) {
                let msg = `🎉 Account Created Successfully!`;

                // Demo Mode handling
                if (data.previewUrl) {
                    msg += `\n\nℹ️ [DEV MODE]: Preview Email Opened.`;
                    try { window.open(data.previewUrl, '_blank'); } catch (e) { console.warn("Popup blocked", e); }
                } else {
                    msg += `\n\n📨 An email with your credentials has been sent to ${email}.`;
                }

                if (data.credentials) {
                    msg += `\n\n[Your Credentials]\nID: ${data.credentials.userId}\nPass: ${data.credentials.password}`;
                }

                alert(msg);

                document.getElementById("regName").value = "";
                document.getElementById("regEmail").value = "";
                login();
            } else {
                alert(`Error: ${data.message}`);
            }

        } catch (error) {
            console.error("Registration Error:", error);
            alert("Error: " + error.message);
        } finally {
            regBtn.innerText = originalText;
            regBtn.disabled = false;
        }
    });
}


// 4. Login Logic
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", async function (e) {
        e.preventDefault();

        // Check Server Status first
        const isConnected = await checkServerStatus();
        if (!isConnected) {
            alert("❌ Server Connection Error\n\nThe backend server is not running or not reachable.\nPlease ensure 'node server.js' is running.");
            return;
        }

        const inputUser = document.getElementById("loginUser").value;
        const inputPass = document.getElementById("loginPass").value;

        if (inputUser === "" || inputPass === "") {
            alert("⚠️ Please enter User ID and Password.");
            return;
        }

        const originalText = loginBtn.innerText;
        loginBtn.innerText = "Verifying...";
        loginBtn.disabled = true;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: inputUser, password: inputPass })
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem("currentUser", JSON.stringify(data.user));

                let msg = `Welcome back, ${data.user.name}!`;
                if (data.previewUrl) {
                    try { window.open(data.previewUrl, '_blank'); } catch (e) { console.warn("Popup blocked", e); }
                    msg += ` (Security Alert Preview Opened)`;
                }
                showNotification(msg);

                setTimeout(() => window.location.href = "Home.html", 1500);
            } else {
                alert("❌ " + data.message);
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Unexpected Error: " + error.message);
        } finally {
            loginBtn.innerText = originalText;
            loginBtn.disabled = false;
        }
    });
}

function showNotification(message) {
    // Simple alert to avoid recursion and ensure visibility
    alert(message);
}
