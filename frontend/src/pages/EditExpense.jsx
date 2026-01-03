import React, { useState, useEffect } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import Loader from '../components/Loader';
import ExpenseForm from '../components/ExpenseForm';

const EditExpense = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [expense, setExpense] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchExpense();
    }, [id]);

    const fetchExpense = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/expenses/₹{id}`);

            if (response.data.success) {
                setExpense(response.data.expense);
            } else {
                toast.error('Expense not found');
                navigate('/expenses');
            }
        } catch (error) {
            console.error('Error fetching expense:', error);
            toast.error('Failed to load expense');
            navigate('/expenses');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (formData) => {
        try {
            const response = await api.put(`/expenses/update/₹{id}`, formData);

            if (response.data.success) {
                toast.success('Expense updated successfully!');
                navigate('/expenses');
            }
        } catch (error) {
            console.error('Error updating expense:', error);
            const message = error.response?.data?.message || 'Failed to update expense';
            toast.error(message);
            throw error;
        }
    };

    if (loading) {
        return <Loader />;
    }

    if (!expense) {
        return (
            <Container>
                <div className="text-center py-5">
                    <h4>Expense not found</h4>
                    <Button as={Link} to="/expenses" variant="primary" className="mt-3">
                        Back to Expenses
                    </Button>
                </div>
            </Container>
        );
    }

    return (
        <Container fluid="md">
            <Card>
                <Card.Body>
                    <Card.Title className="mb-4">Edit Expense</Card.Title>
                    <ExpenseForm
                        onSubmit={handleSubmit}
                        initialData={expense}
                        isEditing={true}
                    />
                </Card.Body>
            </Card>
        </Container>
    );
};

export default EditExpense;