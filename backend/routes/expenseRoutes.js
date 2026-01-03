const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const authMiddleware = require('../middlewares/authMiddleware');

// All routes are protected
router.use(authMiddleware);

// CRUD operations
router.post('/add', expenseController.addExpense);
router.get('/all', expenseController.getAllExpenses);
router.get('/filter', expenseController.getFilteredExpenses);
router.get('/:id', expenseController.getExpenseById);
router.put('/update/:id', expenseController.updateExpense);
router.delete('/delete/:id', expenseController.deleteExpense);
router.get('/export/data', expenseController.exportExpenses);

module.exports = router;