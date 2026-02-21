"use client";
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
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

export const AttendancePulseChart = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        cornerRadius: 8,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: { color: '#f1f5f9' },
        ticks: { callback: (val) => `${val}%` }
      },
      x: { grid: { display: false } }
    },
    elements: {
      line: { tension: 0.4 },
      point: { radius: 4, hitRadius: 10, hoverRadius: 6 }
    }
  };

  const chartData = {
    labels: data?.labels || [],
    datasets: [{
      label: 'Attendance %',
      data: data?.values || [],
      fill: true,
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderColor: '#3b82f6',
      borderWidth: 3,
      pointBackgroundColor: '#fff',
      pointBorderColor: '#3b82f6',
      pointBorderWidth: 2,
    }]
  };

  return <Line options={options} data={chartData} />;
}

export const PeakTimesBarChart = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { stepSize: 1 } },
      x: { grid: { display: false } }
    },
    borderRadius: 4,
  };

  const chartData = {
    labels: data?.labels || [],
    datasets: [{
      label: 'Check-ins',
      data: data?.values || [],
      backgroundColor: '#8b5cf6', // Violet 500
      hoverBackgroundColor: '#7c3aed',
    }]
  };

  return <Bar options={options} data={chartData} />;
}

export const EmpDistributionChart = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 12, padding: 15, usePointStyle: true } },
    },
    cutout: '0%', // Full doughnut (pie style)
  };

  const chartData = {
    labels: data?.labels || [],
    datasets: [{
      data: data?.values || [],
      backgroundColor: [
        '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'
      ],
      borderWidth: 2,
      borderColor: '#fff',
    }]
  };

  return <Doughnut options={options} data={chartData} />;
}
