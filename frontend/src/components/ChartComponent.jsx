import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const ChartComponent = ({ monthlyData, categoryData, type = 'bar' }) => {
    // Bar Chart Configuration
    const barChartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Monthly Spending Overview',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function (value) {
                        return '₹' + value;
                    }
                }
            }
        }
    };

    const barChartData = {
        labels: monthlyData?.map(item => item.month) || [],
        datasets: [
            {
                label: 'Amount Spent',
                data: monthlyData?.map(item => item.total) || [],
                backgroundColor: 'rgba(53, 162, 235, 0.5)',
                borderColor: 'rgba(53, 162, 235, 1)',
                borderWidth: 1,
            },
        ],
    };

    // Pie Chart Configuration
    const pieChartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'right',
            },
            title: {
                display: true,
                text: 'Spending by Category',
            },
        },
    };

    const categoryColors = [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
        '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
    ];

    const pieChartData = {
        labels: categoryData?.map(item => item.category) || [],
        datasets: [
            {
                data: categoryData?.map(item => item.total) || [],
                backgroundColor: categoryColors,
                borderColor: categoryColors.map(color => color.replace('0.6', '1')),
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="chart-container">
            {type === 'bar' ? (
                <Bar options={barChartOptions} data={barChartData} />
            ) : (
                <Pie options={pieChartOptions} data={pieChartData} />
            )}
        </div>
    );
};

export default ChartComponent;