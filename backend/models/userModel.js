const db = require('../config/db');

const User = {
    create: async (userData) => {
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [userData.name, userData.email, userData.password]
        );
        return result.insertId;
    },

    findByEmail: async (email) => {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    },

    findById: async (id) => {
        const [rows] = await db.execute(
            'SELECT id, name, email, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    },

    updateLastLogin: async (id) => {
        await db.execute(
            'UPDATE users SET last_login = NOW() WHERE id = ?',
            [id]
        );
    }
};

module.exports = User;