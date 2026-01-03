import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { toast } from 'react-toastify';
import api from '../utils/api';
import Loader from '../components/Loader';
import SummaryCards from '../components/SummaryCards';
import ChartComponent from '../components/ChartComponent';

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState({});
    const [monthlyData, setMonthlyData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            const [summaryRes, monthlyRes, categoryRes] = await Promise.all([
                api.get('/summary/dashboard'),
                api.get('/summary/monthly'),
                api.get('/summary/category')
            ]);

            if (summaryRes.data.success) {
                setSummary(summaryRes.data.totals);
            }

            if (monthlyRes.data.success) {
                setMonthlyData(monthlyRes.data.data);
            }

            if (categoryRes.data.success) {
                setCategoryData(categoryRes.data.data);
            }

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            toast.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <Container fluid>
            <h2 className="mb-4">Dashboard Overview</h2>

            <SummaryCards summary={summary} />

            <Row className="mt-4">
                <Col lg={8} className="mb-4">
                    <Card>
                        <Card.Body>
                            <ChartComponent
                                monthlyData={monthlyData}
                                type="bar"
                            />
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4} className="mb-4">
                    <Card>
                        <Card.Body>
                            <ChartComponent
                                categoryData={categoryData}
                                type="pie"
                            />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="mt-4">
                <Col lg={6}>
                    <Card>
                        <Card.Body>
                            <h5>Recent Activity</h5>
                            <div className="table-responsive">
                                <table className="table table-sm">
                                    <thead>
                                        <tr>
                                            <th>Category</th>
                                            <th>Amount</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categoryData.slice(0, 5).map((item, index) => (
                                            <tr key={index}>
                                                <td>{item.category}</td>
                                                <td className="fw-bold">
                                                    ₹{parseFloat(item.total).toFixed(2)}
                                                </td>
                                                <td>
                                                    <small className="text-muted">
                                                        {item.percentage}% of total
                                                    </small>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={6}>
                    <Card>
                        <Card.Body>
                            <h5>Quick Stats</h5>
                            <div className="d-flex flex-wrap gap-3">
                                <div className="text-center p-3 bg-light rounded" style={{ minWidth: '120px' }}>
                                    <div className="text-primary fw-bold fs-4">
                                        {categoryData.length}
                                    </div>
                                    <div className="text-muted">Categories</div>
                                </div>
                                <div className="text-center p-3 bg-light rounded" style={{ minWidth: '120px' }}>
                                    <div className="text-success fw-bold fs-4">
                                        {categoryData.reduce((sum, item) => sum + (item.count || 0), 0)}
                                    </div>
                                    <div className="text-muted">Total Expenses</div>
                                </div>
                                <div className="text-center p-3 bg-light rounded" style={{ minWidth: '120px' }}>
                                    <div className="text-warning fw-bold fs-4">
                                        ₹{summary.monthly ? (summary.monthly / 30).toFixed(2) : '0.00'}
                                    </div>
                                    <div className="text-muted">Daily Avg</div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;