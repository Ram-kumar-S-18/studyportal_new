const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const fs = require('fs');

const app = express();
const PORT = 3000;
const USERS_FILE = path.join(__dirname, 'users.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from current dir

// --- HELPER FUNCTIONS ---
function getUsers() {
    try {
        const data = fs.readFileSync(USERS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 4));
}

// --- API ENDPOINTS ---

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password required' });
    }

    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        console.log(`Login success: ${username}`);
        res.json({
            success: true,
            user: {
                username: user.username,
                role: 'Student',
                token: 'mock-jwt-token-' + Date.now()
            }
        });
    } else {
        console.log(`Login failed: ${username}`);
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// Signup Endpoint
app.post('/api/signup', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password required' });
    }

    const users = getUsers();

    if (users.find(u => u.username === username)) {
        return res.status(409).json({ success: false, message: 'Username already exists' });
    }

    // Limit to 10 users as requested
    if (users.length >= 10) {
        return res.status(403).json({ success: false, message: 'User limit reached (Max 10)' });
    }

    const newUser = { username, password };
    users.push(newUser);
    saveUsers(users);

    console.log(`New user registered: ${username}`);
    res.json({ success: true, message: 'Registration successful' });
});

// Fallback for SPA (though we are single page, this is good practice)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n--------------------------------------------------`);
    console.log(`🚀 Study Portal Server running at http://localhost:${PORT}`);
    console.log(`--------------------------------------------------\n`);
});
