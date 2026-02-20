"use client";
import React from 'react';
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
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const AttendanceBarChart = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        cornerRadius: 8,
        titleFont: { family: 'Inter', size: 14 },
        bodyFont: { family: 'Inter', size: 14 },
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#f1f5f9' },
        ticks: { font: { family: 'Inter' } }
      },
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Inter' } }
      }
    },
    borderRadius: 8,
    barThickness: 40,
  };

  const chartData = {
    labels: data?.labels || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Present',
        data: data?.present || [],
        backgroundColor: '#3b82f6', // Blue 500
        hoverBackgroundColor: '#2563eb',
      },
      {
        label: 'Absent',
        data: data?.absent || [],
        backgroundColor: '#cbd5e1', // Slate 300
        hoverBackgroundColor: '#94a3b8',
      },
    ],
  };

  return <Bar options={options} data={chartData} />;
}

export const SalaryDoughnutChart = ({ data }) => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right', labels: { font: { family: 'Inter' }, usePointStyle: true } },
        },
        cutout: '70%',
    };

    const chartData = {
        labels: data?.labels || ['IT', 'HR', 'Sales', 'Admin'],
        datasets: [
          {
            data: data?.values || [],
            backgroundColor: [
              '#3b82f6', // Blue
              '#10b981', // Emerald
              '#f59e0b', // Amber
              '#6366f1', // Indigo
              '#ec4899', // Pink
            ],
            borderWidth: 0,
            hoverOffset: 4,
          },
        ],
    };
    return <Doughnut data={chartData} options={options} />;
}
