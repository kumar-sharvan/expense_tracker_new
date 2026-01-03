const db = require('../config/db');

const Expense = {
    create: async (expenseData) => {
        const [result] = await db.execute(
            'INSERT INTO expenses (user_id, title, amount, category, description, date) VALUES (?, ?, ?, ?, ?, ?)',
            [
                expenseData.user_id,
                expenseData.title,
                expenseData.amount,
                expenseData.category,
                expenseData.description || null,
                expenseData.date || new Date().toISOString().split('T')[0]
            ]
        );
        return result.insertId;
    },

    findAllByUser: async (userId, filters = {}) => {
        let query = 'SELECT * FROM expenses WHERE user_id = ?';
        const params = [userId];
        
        if (filters.startDate && filters.endDate) {
            query += ' AND date BETWEEN ? AND ?';
            params.push(filters.startDate, filters.endDate);
        } else if (filters.startDate) {
            query += ' AND date >= ?';
            params.push(filters.startDate);
        } else if (filters.endDate) {
            query += ' AND date <= ?';
            params.push(filters.endDate);
        }
        
        if (filters.category && filters.category !== 'all') {
            query += ' AND category = ?';
            params.push(filters.category);
        }
        
        if (filters.search) {
            query += ' AND (title LIKE ? OR description LIKE ? OR category LIKE ?)';
            const searchTerm = `%${filters.search}%`;
            params.push(searchTerm, searchTerm, searchTerm);
        }
        
        // Sorting
        const sortOptions = {
            'newest': 'date DESC, created_at DESC',
            'oldest': 'date ASC, created_at ASC',
            'highest': 'amount DESC',
            'lowest': 'amount ASC'
        };
        
        query += ` ORDER BY ${sortOptions[filters.sortBy] || 'date DESC, created_at DESC'}`;
        
        // Pagination
        if (filters.page && filters.limit) {
            const offset = (filters.page - 1) * filters.limit;
            query += ' LIMIT ? OFFSET ?';
            params.push(parseInt(filters.limit), offset);
        }
        
        const [rows] = await db.execute(query, params);
        return rows;
    },

    findById: async (id, userId) => {
        const [rows] = await db.execute(
            'SELECT * FROM expenses WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return rows[0];
    },

    update: async (id, userId, expenseData) => {
        const [result] = await db.execute(
            `UPDATE expenses 
             SET title = ?, amount = ?, category = ?, description = ?, date = ?
             WHERE id = ? AND user_id = ?`,
            [
                expenseData.title,
                expenseData.amount,
                expenseData.category,
                expenseData.description || null,
                expenseData.date,
                id,
                userId
            ]
        );
        return result.affectedRows > 0;
    },

    delete: async (id, userId) => {
        const [result] = await db.execute(
            'DELETE FROM expenses WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return result.affectedRows > 0;
    },

    getSummary: async (userId, period) => {
        let dateCondition = '';
        switch(period) {
            case 'today':
                dateCondition = 'DATE(date) = CURDATE()';
                break;
            case 'yesterday':
                dateCondition = 'DATE(date) = DATE_SUB(CURDATE(), INTERVAL 1 DAY)';
                break;
            case 'week':
                dateCondition = 'YEARWEEK(date, 1) = YEARWEEK(CURDATE(), 1)';
                break;
            case 'last_week':
                dateCondition = 'YEARWEEK(date, 1) = YEARWEEK(DATE_SUB(CURDATE(), INTERVAL 1 WEEK), 1)';
                break;
            case 'month':
                dateCondition = 'YEAR(date) = YEAR(CURDATE()) AND MONTH(date) = MONTH(CURDATE())';
                break;
            case 'last_month':
                dateCondition = 'YEAR(date) = YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)) AND MONTH(date) = MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))';
                break;
            case 'year':
                dateCondition = 'YEAR(date) = YEAR(CURDATE())';
                break;
            default:
                dateCondition = '1=1';
        }
        
        const [rows] = await db.execute(
            `SELECT 
                SUM(amount) as total,
                COUNT(*) as count,
                category
             FROM expenses 
             WHERE user_id = ? AND ${dateCondition}
             GROUP BY category`,
            [userId]
        );
        
        return rows;
    },

    getMonthlySpending: async (userId) => {
        const [rows] = await db.execute(
            `SELECT 
                YEAR(date) as year,
                MONTH(date) as month,
                SUM(amount) as total
             FROM expenses 
             WHERE user_id = ?
             GROUP BY YEAR(date), MONTH(date)
             ORDER BY year DESC, month DESC
             LIMIT 12`,
            [userId]
        );
        return rows;
    },

    getCategorySummary: async (userId) => {
        const [rows] = await db.execute(
            `SELECT 
                category,
                SUM(amount) as total,
                COUNT(*) as count,
                ROUND((SUM(amount) / (SELECT SUM(amount) FROM expenses WHERE user_id = ?)) * 100, 2) as percentage
             FROM expenses 
             WHERE user_id = ?
             GROUP BY category
             ORDER BY total DESC`,
            [userId, userId]
        );
        return rows;
    }
};

module.exports = Expense;