import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import {
    CurrencyDollar,
    CalendarWeek,
    CalendarMonth,
    Calendar
} from 'react-bootstrap-icons';

const SummaryCards = ({ summary }) => {
    const cards = [
        {
            title: 'Today',
            amount: summary?.today || 0,
            icon: <CurrencyDollar size={24} />,
            color: 'primary',
            change: null
        },
        {
            title: 'This Week',
            amount: summary?.week || 0,
            icon: <CalendarWeek size={24} />,
            color: 'success',
            change: null
        },
        {
            title: 'This Month',
            amount: summary?.month || 0,
            icon: <CalendarMonth size={24} />,
            color: 'warning',
            change: null
        },
        {
            title: 'This Year',
            amount: summary?.year || 0,
            icon: <Calendar size={24} />,
            color: 'info',
            change: null
        }
    ];

    return (
        <Row>
            {cards.map((card, index) => (
                <Col key={index} xs={12} sm={6} lg={3} className="mb-3">
                    <Card className={`border-₹{card.color} h-100`}>
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <Card.Title className="text-muted mb-1">
                                        {card.title}
                                    </Card.Title>
                                    <h2 className="mb-0">
                                        ₹{parseFloat(card.amount).toFixed(2)}
                                    </h2>
                                    {card.change !== null && (
                                        <small className={`text-₹{card.change >= 0 ? 'success' : 'danger'}`}>
                                            {card.change >= 0 ? '+' : ''}{card.change}% from last period
                                        </small>
                                    )}
                                </div>
                                <div className={`text-₹{card.color}`}>
                                    {card.icon}
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default SummaryCards;