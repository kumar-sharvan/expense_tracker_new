import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';

const ExpenseForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
    const [formData, setFormData] = useState({
        title: initialData.title || '',
        amount: initialData.amount || '',
        category: initialData.category || 'Food',
        description: initialData.description || '',
        date: initialData.date || new Date().toISOString().split('T')[0]
    });

    const [loading, setLoading] = useState(false);

    const categories = [
        'Food', 'Transport', 'Bills', 'Shopping',
        'Entertainment', 'Healthcare', 'Education', 'Other'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            toast.error('Title is required');
            return;
        }

        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            toast.error('Amount must be greater than 0');
            return;
        }

        setLoading(true);
        try {
            await onSubmit(formData);
        } catch (error) {
            console.error('Form submission error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
                <Form.Group as={Col} md={6}>
                    <Form.Label>Title *</Form.Label>
                    <Form.Control
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter expense title"
                        required
                    />
                </Form.Group>

                <Form.Group as={Col} md={3}>
                    <Form.Label>Amount (₹) *</Form.Label>
                    <Form.Control
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="0.00"
                        min="0.01"
                        step="0.01"
                        required
                    />
                </Form.Group>

                <Form.Group as={Col} md={3}>
                    <Form.Label>Category *</Form.Label>
                    <Form.Select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </Form.Select>
                </Form.Group>
            </Row>

            <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                    as="textarea"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Optional description"
                    rows={3}
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
            </Form.Group>

            <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="w-100"
            >
                {loading ? 'Saving...' : isEditing ? 'Update Expense' : 'Add Expense'}
            </Button>
        </Form>
    );
};

export default ExpenseForm;