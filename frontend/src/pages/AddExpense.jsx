import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import ExpenseForm from '../components/ExpenseForm';

const AddExpense = () => {
    const navigate = useNavigate();

    const handleSubmit = async (formData) => {
        try {
            const response = await api.post('/expenses/add', formData);

            if (response.data.success) {
                toast.success('Expense added successfully!');
                navigate('/expenses');
            }
        } catch (error) {
            console.error('Error adding expense:', error);
            const message = error.response?.data?.message || 'Failed to add expense';
            toast.error(message);
            throw error;
        }
    };

    return (
        <Container fluid="md">
            <Card>
                <Card.Body>
                    <Card.Title className="mb-4">Add New Expense</Card.Title>
                    <ExpenseForm onSubmit={handleSubmit} />
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AddExpense;