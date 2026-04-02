const fs = require('fs');
const path = require('path');
const seedData = require('../utils/seedData');

const databaseDir = path.join(__dirname, '../../database');
const databasePath = path.join(databaseDir, 'hospital.json');

function ensureDatabase() {
    if (!fs.existsSync(databaseDir)) {
        fs.mkdirSync(databaseDir, { recursive: true });
    }

    if (!fs.existsSync(databasePath)) {
        fs.writeFileSync(databasePath, JSON.stringify(seedData, null, 2));
        return;
    }

    try {
        const raw = fs.readFileSync(databasePath, 'utf8');
        const parsed = JSON.parse(raw);

        if (!parsed || typeof parsed !== 'object') {
            throw new Error('Invalid database payload');
        }
    } catch (error) {
        fs.writeFileSync(databasePath, JSON.stringify(seedData, null, 2));
    }
}

function readDatabase() {
    ensureDatabase();
    return JSON.parse(fs.readFileSync(databasePath, 'utf8'));
}

function writeDatabase(data) {
    fs.writeFileSync(databasePath, JSON.stringify(data, null, 2));
}

module.exports = { ensureDatabase, readDatabase, writeDatabase };
