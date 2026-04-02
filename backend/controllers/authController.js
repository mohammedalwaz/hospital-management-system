const { readDatabase } = require('../data/store');

function login(req, res) {
    const { username, password } = req.body;
    const { users } = readDatabase();

    const user = users.find(
        (entry) => entry.username === username && entry.password === password
    );

    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    return res.json({
        success: true,
        message: 'Login successful',
        user: { username: user.username, role: user.role }
    });
}

module.exports = { login };
