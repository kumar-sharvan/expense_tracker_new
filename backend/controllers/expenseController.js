const Expense = require('../models/expenseModel');

const expenseController = {
    addExpense: async (req, res) => {
        try {
            const { title, amount, category, description, date } = req.body;

            // Validation
            if (!title || !amount || !category) {
                return res.status(400).json({
                    success: false,
                    message: 'Title, amount, and category are required'
                });
            }

            if (amount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Amount must be greater than 0'
                });
            }

            const expenseId = await Expense.create({
                user_id: req.userId,
                title,
                amount: parseFloat(amount),
                category,
                description,
                date: date || new Date().toISOString().split('T')[0]
            });

            res.status(201).json({
                success: true,
                message: 'Expense added successfully',
                expenseId
            });

        } catch (error) {
            console.error('Add expense error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    getAllExpenses: async (req, res) => {
        try {
            const {
                page = 1,
                limit = 10,
                sortBy = 'newest',
                search = '',
                category = 'all',
                startDate,
                endDate
            } = req.query;

            const filters = {
                page: parseInt(page),
                limit: parseInt(limit),
                sortBy,
                search,
                category,
                startDate,
                endDate
            };

            const expenses = await Expense.findAllByUser(req.userId, filters);

            // Get total count for pagination
            const totalFilters = { ...filters };
            delete totalFilters.page;
            delete totalFilters.limit;
            const allExpenses = await Expense.findAllByUser(req.userId, totalFilters);
            const total = allExpenses.length;

            res.json({
                success: true,
                expenses,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(total / parseInt(limit)),
                    totalExpenses: total,
                    limit: parseInt(limit)
                }
            });

        } catch (error) {
            console.error('Get expenses error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    getExpenseById: async (req, res) => {
        try {
            const { id } = req.params;
            const expense = await Expense.findById(id, req.userId);

            if (!expense) {
                return res.status(404).json({
                    success: false,
                    message: 'Expense not found'
                });
            }

            res.json({
                success: true,
                expense
            });

        } catch (error) {
            console.error('Get expense by ID error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    updateExpense: async (req, res) => {
        try {
            const { id } = req.params;
            const { title, amount, category, description, date } = req.body;

            // Validation
            if (!title || !amount || !category) {
                return res.status(400).json({
                    success: false,
                    message: 'Title, amount, and category are required'
                });
            }

            if (amount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Amount must be greater than 0'
                });
            }

            const updated = await Expense.update(id, req.userId, {
                title,
                amount: parseFloat(amount),
                category,
                description,
                date: date || new Date().toISOString().split('T')[0]
            });

            if (!updated) {
                return res.status(404).json({
                    success: false,
                    message: 'Expense not found'
                });
            }

            res.json({
                success: true,
                message: 'Expense updated successfully'
            });

        } catch (error) {
            console.error('Update expense error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    deleteExpense: async (req, res) => {
        try {
            const { id } = req.params;
            const deleted = await Expense.delete(id, req.userId);

            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    message: 'Expense not found'
                });
            }

            res.json({
                success: true,
                message: 'Expense deleted successfully'
            });

        } catch (error) {
            console.error('Delete expense error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    getFilteredExpenses: async (req, res) => {
        try {
            const { type } = req.query;
            let startDate, endDate;

            const today = new Date();
            
            switch(type) {
                case 'today':
                    startDate = today.toISOString().split('T')[0];
                    endDate = startDate;
                    break;
                case 'yesterday':
                    const yesterday = new Date(today);
                    yesterday.setDate(yesterday.getDate() - 1);
                    startDate = yesterday.toISOString().split('T')[0];
                    endDate = startDate;
                    break;
                case 'week':
                    const weekStart = new Date(today);
                    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
                    startDate = weekStart.toISOString().split('T')[0];
                    endDate = today.toISOString().split('T')[0];
                    break;
                case 'last_week':
                    const lastWeekStart = new Date(today);
                    lastWeekStart.setDate(lastWeekStart.getDate() - lastWeekStart.getDay() - 7);
                    const lastWeekEnd = new Date(lastWeekStart);
                    lastWeekEnd.setDate(lastWeekEnd.getDate() + 6);
                    startDate = lastWeekStart.toISOString().split('T')[0];
                    endDate = lastWeekEnd.toISOString().split('T')[0];
                    break;
                case 'month':
                    startDate = new Date(today.getFullYear(), today.getMonth(), 1)
                        .toISOString().split('T')[0];
                    endDate = today.toISOString().split('T')[0];
                    break;
                case 'last_month':
                    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                    startDate = lastMonth.toISOString().split('T')[0];
                    endDate = new Date(today.getFullYear(), today.getMonth(), 0)
                        .toISOString().split('T')[0];
                    break;
                default:
                    return res.status(400).json({
                        success: false,
                        message: 'Invalid filter type'
                    });
            }

            const filters = { startDate, endDate };
            const expenses = await Expense.findAllByUser(req.userId, filters);

            const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

            res.json({
                success: true,
                expenses,
                total,
                filter: {
                    type,
                    startDate,
                    endDate
                }
            });

        } catch (error) {
            console.error('Filter expenses error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    exportExpenses: async (req, res) => {
        try {
            const expenses = await Expense.findAllByUser(req.userId, {});
            
            // Format for CSV
            const csvData = expenses.map(expense => ({
                Date: expense.date,
                Title: expense.title,
                Category: expense.category,
                Amount: expense.amount,
                Description: expense.description || ''
            }));

            res.json({
                success: true,
                data: csvData
            });

        } catch (error) {
            console.error('Export expenses error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }
};

module.exports = expenseController;