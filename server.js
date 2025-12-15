const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const nodemailer = require('nodemailer');

const app = express();

process.on('exit', (code) => console.log(`Inside process.on('exit') with code: ${code}`));
process.on('SIGINT', () => { console.log("Received SIGINT"); process.exit(); });
process.on('uncaughtException', (err) => console.error('Uncaught Exception:', err));
process.on('unhandledRejection', (reason, p) => console.error('Unhandled Rejection:', reason));

const PORT = 5001; // Changed to 5001 to avoid conflicts

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database File
const DB_FILE = './users.json';

// ==========================================
// 📧 EMAIL CONFIGURATION (PROFESSIONAL SETUP)
// ==========================================

// 1. FOR REAL GMAIL: Uncomment the 'service' part and add your credentials.
// 2. FOR TESTING: Leave as is. It will create a "Preview URL".

const EMAIL_CONFIG = {
    // service: 'gmail', // <--- UNCOMMENT THIS FOR REAL GMAIL
    auth: {
        // user: 'your-email@gmail.com',     // <--- REPLACE WITH YOUR GMAIL
        // pass: 'your-app-password'         // <--- REPLACE WITH GMAIL APP PASSWORD (NOT LOGIN PASSWORD)
    }
};

let transporter;

async function initEmailSystem() {
    if (EMAIL_CONFIG.service === 'gmail') {
        // Real Gmail Config
        transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: EMAIL_CONFIG.auth
        });
        console.log('✅ Real Email System: GMAIL Configured');
    } else {
        // Test Config (Ethereal)
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });
        console.log('⚠️ Development Mode: Emails will be generated as PREVIEW LINKS (Check Console/Response)');
    }
}

initEmailSystem();


// HTML Email Template Builder
const createEmailTemplate = (title, bodyContent) => `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
        <div style="background-color: #0d3d52; padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px; letter-spacing: 1px;">ALTITUDE</h1>
            <p style="color: #a8d4e9; margin: 5px 0 0; font-size: 14px;">Professional E-Commerce</p>
        </div>
        <div style="padding: 40px; color: #333333; line-height: 1.6;">
            <h2 style="color: #0d3d52; margin-top: 0;">${title}</h2>
            ${bodyContent}
        </div>
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; color: #888888; border-top: 1px solid #eeeeee;">
            <p>&copy; 2024 Altitude E-Commerce. All rights reserved.</p>
            <p>Automated Notification System</p>
        </div>
    </div>
`;

// Helper: Send Email
async function sendEmail(to, subject, html) {
    if (!transporter) return null;

    try {
        const info = await transporter.sendMail({
            from: '"Altitude Support" <no-reply@altitude.com>',
            to: to,
            subject: subject,
            html: html,
        });

        console.log(`📨 Email Sent to ${to}`);

        // If testing, return preview URL
        if (!EMAIL_CONFIG.service) {
            const url = nodemailer.getTestMessageUrl(info);
            console.log("🔗 Preview URL:", url);
            return url;
        }
        return "sent"; // Real email sent
    } catch (error) {
        console.error("❌ Email Error:", error);
        return null;
    }
}

// Helper: Read/Write DB
const getUsers = () => {
    try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch { return []; }
};
const saveUsers = (users) => fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));


// Routes

// Health Check
app.get('/', (req, res) => res.send('Altitude Backend is Running!'));

// 1. REGISTER
app.post('/register', async (req, res) => {
    console.log(`📝 Register Request: ${req.body.name} (${req.body.email})`);

    try {
        const { name, email } = req.body;
        if (!name || !email) return res.status(400).json({ success: false, message: "Missing fields." });

        const users = getUsers();
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ success: false, message: "Email already registered." });
        }

        const userId = "USER_" + Math.floor(10000 + Math.random() * 90000);
        const password = Math.random().toString(36).slice(-8).toUpperCase();

        users.push({ id: userId, password, name, email, createdAt: new Date() });
        saveUsers(users);

        const emailBody = `
            <p>Dear <strong>${name}</strong>,</p>
            <p>Welcome to Altitude! Your account has been successfully created.</p>
            <div style="background: #eef2f5; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 5px solid #ff2c3a;">
                <p style="margin: 0 0 10px;"><strong>User ID:</strong> <span style="font-family: monospace; font-size: 16px;">${userId}</span></p>
                <p style="margin: 0;"><strong>Password:</strong> <span style="font-family: monospace; font-size: 16px;">${password}</span></p>
            </div>
            <p>Use these credentials to log in to your account.</p>
        `;

        const emailResult = await sendEmail(email, "Welcome to Altitude - Your Credentials", createEmailTemplate("Account Created", emailBody));

        res.json({
            success: true,
            message: "Account created successfully.",
            credentials: { userId, password },
            previewUrl: emailResult !== "sent" ? emailResult : null
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
});

// 2. LOGIN
app.post('/login', async (req, res) => {
    console.log(`🔑 Login Request: ${req.body.userId}`);

    try {
        const { userId, password } = req.body;
        const users = getUsers();
        const user = users.find(u => u.id === userId && u.password === password);

        if (user) {
            const emailBody = `
                <p>Hello <strong>${user.name}</strong>,</p>
                <p>We detected a new login to your account.</p>
                <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
                <p style="color: #888;">If this was you, you can ignore this email.</p>
            `;

            const emailResult = await sendEmail(user.email, "Security Alert: New Login", createEmailTemplate("New Login Detected", emailBody));

            res.json({
                success: true,
                user: { name: user.name, email: user.email },
                previewUrl: emailResult !== "sent" ? emailResult : null
            });
        } else {
            res.status(401).json({ success: false, message: "Invalid credentials." });
        }
    } catch (e) {
        console.error(e);
        res.status(500).json({ success: false, message: "Login Error" });
    }
});



app.listen(PORT, () => {
    console.log(`\n🚀 SERVER RUNNING ON PORT ${PORT}`);
    console.log(`-----------------------------------------------`);
    console.log(`🌐 Backend URL: http://localhost:${PORT}`);
    console.log(`-----------------------------------------------`);

    // Keep-alive hack
    setInterval(() => { }, 1000 * 60 * 60);
});
