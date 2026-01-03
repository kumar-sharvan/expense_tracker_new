const Expense = require('../models/expenseModel');

const summaryController = {
    getDashboardSummary: async (req, res) => {
        try {
            const today = await Expense.getSummary(req.userId, 'today');
            const week = await Expense.getSummary(req.userId, 'week');
            const month = await Expense.getSummary(req.userId, 'month');
            const year = await Expense.getSummary(req.userId, 'year');

            const totals = {
                today: today.reduce((sum, item) => sum + parseFloat(item.total || 0), 0),
                week: week.reduce((sum, item) => sum + parseFloat(item.total || 0), 0),
                month: month.reduce((sum, item) => sum + parseFloat(item.total || 0), 0),
                year: year.reduce((sum, item) => sum + parseFloat(item.total || 0), 0)
            };

            res.json({
                success: true,
                totals,
                breakdown: {
                    today,
                    week,
                    month,
                    year
                }
            });

        } catch (error) {
            console.error('Get dashboard summary error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    getMonthlySpending: async (req, res) => {
        try {
            const monthlyData = await Expense.getMonthlySpending(req.userId);
            
            // Format for chart
            const chartData = monthlyData.map(item => ({
                month: `${item.year}-${String(item.month).padStart(2, '0')}`,
                total: parseFloat(item.total || 0)
            })).reverse(); // Reverse to show oldest to newest

            res.json({
                success: true,
                data: chartData
            });

        } catch (error) {
            console.error('Get monthly spending error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    },

    getCategorySummary: async (req, res) => {
        try {
            const categoryData = await Expense.getCategorySummary(req.userId);

            res.json({
                success: true,
                data: categoryData
            });

        } catch (error) {
            console.error('Get category summary error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }
};

module.exports = summaryController;