import React, { useState, useEffect } from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import Loader from '../components/Loader';
import ExpenseFilter from '../components/ExpenseFilter';
import ExpenseTable from '../components/ExpenseTable';
import { exportToCSV } from '../utils/exportUtils';

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        page: 1,
        limit: 10,
        sortBy: 'newest',
        search: '',
        category: 'all',
        startDate: '',
        endDate: '',
        filterType: ''
    });
    const [pagination, setPagination] = useState({});

    const categories = [
        'Food', 'Transport', 'Bills', 'Shopping',
        'Entertainment', 'Healthcare', 'Education', 'Other'
    ];

    useEffect(() => {
        fetchExpenses();
    }, [filters.page, filters.limit]);

    const fetchExpenses = async () => {
        try {
            setLoading(true);

            const params = new URLSearchParams();
            Object.keys(filters).forEach(key => {
                if (filters[key]) {
                    params.append(key, filters[key]);
                }
            });

            // Handle quick filters
            if (filters.filterType && filters.filterType !== 'custom') {
                const response = await api.get(`/expenses/filter?type=${filters.filterType}`);
                if (response.data.success) {
                    setExpenses(response.data.expenses);
                    setPagination({
                        totalExpenses: response.data.expenses.length,
                        currentPage: 1,
                        totalPages: 1
                    });
                    return;
                }
            }

            // Handle regular filtered expenses
            const response = await api.get(`/expenses/all?${params}`);

            if (response.data.success) {
                setExpenses(response.data.expenses);
                setPagination(response.data.pagination);
            }
        } catch (error) {
            console.error('Error fetching expenses:', error);
            toast.error('Failed to load expenses');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({
            ...prev,
            ...newFilters,
            page: newFilters.page || 1 // Reset to page 1 when filters change
        }));
    };

    const handleSearch = () => {
        fetchExpenses();
    };

    const handlePageChange = (page) => {
        setFilters(prev => ({ ...prev, page }));
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this expense?')) {
            return;
        }

        try {
            const response = await api.delete(`/expenses/delete/${id}`);

            if (response.data.success) {
                toast.success('Expense deleted successfully');
                fetchExpenses(); // Refresh the list
            }
        } catch (error) {
            console.error('Error deleting expense:', error);
            toast.error('Failed to delete expense');
        }
    };

    const handleExport = async (format) => {
        try {
            const response = await api.get('/expenses/export/data');

            if (response.data.success) {
                if (format === 'csv') {
                    exportToCSV(response.data.data, `expenses-${new Date().toISOString().split('T')[0]}.csv`);
                    toast.success('CSV exported successfully');
                } 
            }
        } catch (error) {
            console.error('Error exporting expenses:', error);
            toast.error('Failed to export expenses');
        }
    };

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Expense Management</h2>
                <Button as={Link} to="/expenses/add" variant="primary">
                    + Add New Expense
                </Button>
            </div>

            <ExpenseFilter
                filters={filters}
                onFilterChange={handleFilterChange}
                onSearch={handleSearch}
                onExport={handleExport}
                categories={categories}
            />

            <div className="mt-4">
                <ExpenseTable
                    expenses={expenses}
                    pagination={pagination}
                    onPageChange={handlePageChange}
                    onDelete={handleDelete}
                    isLoading={loading}
                />
            </div>
        </Container>
    );
};

export default Expenses;