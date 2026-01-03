import React from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';
import { DateRangePicker } from 'react-bootstrap-daterangepicker';
import 'bootstrap-daterangepicker/daterangepicker.css';

const ExpenseFilter = ({
    filters,
    onFilterChange,
    onSearch,
    onExport,
    categories
}) => {
    const handleDateRangeChange = (event, picker) => {
        onFilterChange({
            startDate: picker.startDate.format('YYYY-MM-DD'),
            endDate: picker.endDate.format('YYYY-MM-DD'),
            filterType: 'custom'
        });
    };

    const quickFilters = [
        { label: 'Today', value: 'today' },
        { label: 'Yesterday', value: 'yesterday' },
        { label: 'This Week', value: 'week' },
        { label: 'Last Week', value: 'last_week' },
        { label: 'This Month', value: 'month' },
        { label: 'Last Month', value: 'last_month' }
    ];

    return (
        <div className="card">
            <div className="card-body">
                <Row className="g-3">
                    <Col md={3}>
                        <Form.Group>
                            <Form.Label>Search</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Search by title or description"
                                value={filters.search}
                                onChange={(e) => onFilterChange({ search: e.target.value })}
                            />
                        </Form.Group>
                    </Col>

                    <Col md={2}>
                        <Form.Group>
                            <Form.Label>Category</Form.Label>
                            <Form.Select
                                value={filters.category}
                                onChange={(e) => onFilterChange({ category: e.target.value })}
                            >
                                <option value="all">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>

                    <Col md={2}>
                        <Form.Group>
                            <Form.Label>Sort By</Form.Label>
                            <Form.Select
                                value={filters.sortBy}
                                onChange={(e) => onFilterChange({ sortBy: e.target.value })}
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                                <option value="highest">Highest Amount</option>
                                <option value="lowest">Lowest Amount</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>

                    <Col md={3}>
                        <Form.Group>
                            <Form.Label>Date Range</Form.Label>
                            <DateRangePicker
                                initialSettings={{
                                    startDate: filters.startDate || new Date(),
                                    endDate: filters.endDate || new Date(),
                                    ranges: {
                                        'Today': [new Date(), new Date()],
                                        'Yesterday': [new Date(new Date().setDate(new Date().getDate() - 1)), new Date(new Date().setDate(new Date().getDate() - 1))],
                                        'Last 7 Days': [new Date(new Date().setDate(new Date().getDate() - 6)), new Date()],
                                        'Last 30 Days': [new Date(new Date().setDate(new Date().getDate() - 29)), new Date()],
                                        'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
                                        'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1), new Date(new Date().getFullYear(), new Date().getMonth(), 0)]
                                    }
                                }}
                                onCallback={handleDateRangeChange}
                            >
                                <Form.Control
                                    type="text"
                                    value={filters.startDate && filters.endDate
                                        ? `₹{filters.startDate} to ₹{filters.endDate}`
                                        : 'Select date range'
                                    }
                                    readOnly
                                />
                            </DateRangePicker>
                        </Form.Group>
                    </Col>

                    <Col md={2} className="d-flex align-items-end">
                        <Button
                            variant="primary"
                            onClick={onSearch}
                            className="w-100"
                        >
                            Apply Filters
                        </Button>
                    </Col>
                </Row>

                <div className="mt-3">
                    <div className="d-flex flex-wrap gap-2">
                        <strong className="me-2">Quick Filters:</strong>
                        {quickFilters.map(filter => (
                            <Button
                                key={filter.value}
                                variant={filters.filterType === filter.value ? 'primary' : 'outline-primary'}
                                size="sm"
                                onClick={() => onFilterChange({ filterType: filter.value })}
                            >
                                {filter.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="mt-3 d-flex justify-content-between">
                    <div>
                        <Button
                            variant="success"
                            size="sm"
                            onClick={() => onExport('csv')}
                            className="me-2"
                        >
                            📥 Export CSV
                        </Button>
                        {/* <Button
                            variant="danger"
                            size="sm"
                            onClick={() => onExport('pdf')}
                        >
                            📥 Export PDF
                        </Button> */}
                    </div>
                    <div>
                        <Form.Select
                            size="sm"
                            style={{ width: 'auto' }}
                            value={filters.limit}
                            onChange={(e) => onFilterChange({ limit: e.target.value })}
                        >
                            <option value="10">10 per page</option>
                            <option value="25">25 per page</option>
                            <option value="50">50 per page</option>
                            <option value="100">100 per page</option>
                        </Form.Select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpenseFilter;