import React from 'react';
import { Table, Button, Badge, Pagination } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const ExpenseTable = ({
    expenses,
    pagination,
    onPageChange,
    onDelete,
    isLoading
}) => {
    const getCategoryBadgeClass = (category) => {
        const categoryMap = {
            'Food': 'category-food',
            'Transport': 'category-transport',
            'Bills': 'category-bills',
            'Shopping': 'category-shopping',
            'Entertainment': 'category-entertainment',
            'Healthcare': 'category-other',
            'Education': 'category-other',
            'Other': 'category-other'
        };
        return categoryMap[category] || 'category-other';
    };

    if (isLoading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!expenses || expenses.length === 0) {
        return (
            <div className="text-center py-5">
                <h5>No expenses found</h5>
                <p>Start by adding your first expense!</p>
                <Button as={Link} to="/expenses/add" variant="primary">
                    Add Expense
                </Button>
            </div>
        );
    }

    const totalPages = pagination.totalPages || 1;
    const currentPage = pagination.currentPage || 1;

    return (
        <>
            <div className="table-responsive">
                <Table striped hover className="align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>Date</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense.id}>
                                <td>
                                    <small>{format(new Date(expense.date), 'MMM dd, yyyy')}</small>
                                </td>
                                <td>{expense.title}</td>
                                <td>
                                    <Badge className={`category-badge ₹{getCategoryBadgeClass(expense.category)}`}>
                                        {expense.category}
                                    </Badge>
                                </td>
                                <td className="fw-bold">
                                    ₹{parseFloat(expense.amount).toFixed(2)}
                                </td>
                                <td>
                                    <small className="text-muted">
                                        {expense.description || '-'}
                                    </small>
                                </td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Button
                                            as={Link}
                                            to={`/expenses/edit/₹{expense.id}`}
                                            variant="outline-primary"
                                            size="sm"
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => {
                                                if (window.confirm('Are you sure you want to delete this expense?')) {
                                                    onDelete(expense.id);
                                                }
                                            }}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                    <Pagination>
                        <Pagination.First
                            onClick={() => onPageChange(1)}
                            disabled={currentPage === 1}
                        />
                        <Pagination.Prev
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        />

                        {[...Array(totalPages)].map((_, index) => {
                            const pageNum = index + 1;
                            // Show first page, last page, and pages around current page
                            if (
                                pageNum === 1 ||
                                pageNum === totalPages ||
                                (pageNum >= currentPage - 2 && pageNum <= currentPage + 2)
                            ) {
                                return (
                                    <Pagination.Item
                                        key={pageNum}
                                        active={pageNum === currentPage}
                                        onClick={() => onPageChange(pageNum)}
                                    >
                                        {pageNum}
                                    </Pagination.Item>
                                );
                            }
                            return null;
                        })}

                        <Pagination.Next
                            onClick={() => onPageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        />
                        <Pagination.Last
                            onClick={() => onPageChange(totalPages)}
                            disabled={currentPage === totalPages}
                        />
                    </Pagination>
                </div>
            )}

            <div className="text-muted text-center mt-2">
                Showing {expenses.length} of {pagination.totalExpenses || 0} expenses
            </div>
        </>
    );
};

export default ExpenseTable;