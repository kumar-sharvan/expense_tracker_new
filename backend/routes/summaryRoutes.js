const express = require('express');
const router = express.Router();
const summaryController = require('../controllers/summaryController');
const authMiddleware = require('../middlewares/authMiddleware');

// All routes are protected
router.use(authMiddleware);

// Summary routes
router.get('/dashboard', summaryController.getDashboardSummary);
router.get('/monthly', summaryController.getMonthlySpending);
router.get('/category', summaryController.getCategorySummary);

module.exports = router;