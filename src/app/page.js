"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import LiveAttendance from '@/components/LiveAttendance';
import {
    AttendanceBarChart,
    SalaryDoughnutChart,
    AttendancePulseChart,
    PeakTimesBarChart,
    EmpDistributionChart
} from '@/components/Charts';
import { Users, UserCheck, UserX, DollarSign, ArrowUpRight, ArrowDownRight, CalendarCheck, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, accentColor, subtitle, trend, trendValue }) => (
    <div style={{
        background: 'white',
        borderRadius: 16,
        padding: '28px 24px',
        border: '1px solid #e2e8f0',
        borderLeft: `4px solid ${accentColor}`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        transition: 'all 0.2s ease',
    }} className="card-lift">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: `${accentColor}12`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <Icon size={22} color={accentColor} />
            </div>
            {trend && (
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: trend === 'up' ? '#ecfdf5' : '#fef2f2',
                    color: trend === 'up' ? '#059669' : '#ef4444',
                }}>
                    {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {trendValue}
                </div>
            )}
        </div>
        <h3 style={{ fontSize: 32, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1, fontFamily: "'Outfit', sans-serif" }}>{value}</h3>
        <p style={{ fontSize: 14, fontWeight: 500, color: '#64748b', marginTop: 8 }}>{title}</p>
        {subtitle && <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{subtitle}</p>}
    </div>
);

const ChartCard = ({ title, subtitle, children }) => (
    <div style={{
        background: 'white',
        borderRadius: 16,
        padding: 28,
        border: '1px solid #e2e8f0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
        <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>{title}</h3>
            {subtitle && <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{subtitle}</p>}
        </div>
        <div style={{ height: 280 }}>
            {children}
        </div>
    </div>
);

const SkeletonCard = () => (
    <div style={{ background: 'white', borderRadius: 16, padding: '28px 24px', border: '1px solid #e2e8f0' }}>
        <div className="skeleton" style={{ width: 48, height: 48, borderRadius: 14, marginBottom: 20 }}></div>
        <div className="skeleton" style={{ width: 100, height: 32, marginBottom: 10 }}></div>
        <div className="skeleton" style={{ width: 140, height: 16 }}></div>
    </div>
);

export default function DashboardPage() {
    const [stats, setStats] = useState(null);
    const [chartData, setChartData] = useState(null);
    const [salaryData, setSalaryData] = useState(null);
    const [pulseData, setPulseData] = useState(null);
    const [peakData, setPeakData] = useState(null);
    const [distributionData, setDistributionData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user, loading: authLoading } = useAuth();
    const router = useRouter();

    // No longer redirecting users to /attendance/live
    // Instead, we will conditionally render the content below

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const today = new Date().toISOString().split('T')[0];
                const currentMonth = new Date().toISOString().slice(0, 7);

                const [empRes, attRes, salaryRes, pulseRes, peakRes, distRes] = await Promise.allSettled([
                    api.get('/employees/'),
                    api.get(`/attendance/daily?date_str=${today}`),
                    api.get(`/salary/company-summary?month=${currentMonth}`),
                    api.get('/attendance/stats/pulse'),
                    api.get('/attendance/stats/peak-times'),
                    api.get('/employees/stats/distribution')
                ]);

                const employees = empRes.status === 'fulfilled' ? empRes.value.data : [];
                const attendance = attRes.status === 'fulfilled' ? attRes.value.data : [];
                const salary = salaryRes.status === 'fulfilled' ? salaryRes.value.data : null;

                const present = attendance.filter(a => a.status === 'Present').length;

                setStats({
                    totalEmployees: employees.length,
                    presentToday: present,
                    absentToday: employees.length - present,
                    totalPayout: salary?.total_payout || 0,
                });

                setChartData({
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                    present: [present, Math.max(0, present - 2), present + 1, present, Math.max(0, present - 1), Math.floor(present / 2)],
                    absent: [employees.length - present, 2, 1, employees.length - present, 3, Math.floor(employees.length / 3)],
                });

                if (salary?.department_breakdown) {
                    setSalaryData({
                        labels: Object.keys(salary.department_breakdown),
                        values: Object.values(salary.department_breakdown),
                    });
                }

                if (pulseRes.status === 'fulfilled') setPulseData(pulseRes.value.data);
                if (peakRes.status === 'fulfilled') setPeakData(peakRes.value.data);
                if (distRes.status === 'fulfilled') {
                    setDistributionData({
                        labels: Object.keys(distRes.value.data),
                        values: Object.values(distRes.value.data)
                    });
                }

                setError(null);
            } catch (err) {
                console.error(err);
                setError("Unable to connect to backend. Make sure the API server is running on port 8000.");
            } finally {
                setLoading(false);
            }
        };

        // Only fetch dashboard data if admin
        if (user?.role === 'admin') {
            fetchData();
        }
    }, [user]);

    if (authLoading) return null;

    // If user is not admin, show Live Attendance (on the home page)
    if (user && user.role !== 'admin') {
        return <LiveAttendance />;
    }

    if (error) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
                <div style={{ width: 80, height: 80, background: '#fef2f2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                    <Activity size={32} color="#f87171" />
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Connection Error</h2>
                <p style={{ color: '#64748b', maxWidth: 400, marginBottom: 24, lineHeight: 1.6 }}>{error}</p>
                <button onClick={() => window.location.reload()} className="btn-primary">Retry Connection</button>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {/* Page Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Dashboard</p>
                    <h1 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', fontFamily: "'Outfit', sans-serif" }}>Welcome Admin 👋</h1>
                    <p style={{ color: '#64748b', marginTop: 6, fontSize: 15 }}>Here's your workforce overview for today</p>
                </div>
                <div className="badge badge-info" style={{ padding: '8px 16px', fontSize: 13 }}>
                    <CalendarCheck size={15} />
                    <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                </div>
            </div>

            {/* Stats Grid */}
            {loading ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
                    <SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard />
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }} className="stagger-children">
                    <StatCard title="Total Employees" value={stats?.totalEmployees || 0} icon={Users} accentColor="#3b82f6" subtitle="Active workforce" trend="up" trendValue="4.3%" />
                    <StatCard title="Present Today" value={stats?.presentToday || 0} icon={UserCheck} accentColor="#10b981" subtitle={`${((stats?.presentToday / Math.max(stats?.totalEmployees, 1)) * 100).toFixed(0)}% attendance`} trend="up" trendValue="2.1%" />
                    <StatCard title="Absent Today" value={stats?.absentToday || 0} icon={UserX} accentColor="#ef4444" subtitle="Not checked in" />
                    <StatCard title="Salary Cost" value={`₹${(stats?.totalPayout || 0).toLocaleString()}`} icon={DollarSign} accentColor="#8b5cf6" subtitle="This month" trend="up" trendValue="1.8%" />
                </div>
            )}

            {/* Charts Grid */}
            {!loading && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 20 }} className="stagger-children">
                    {/* Main Row */}
                    <div style={{ gridColumn: 'span 8' }}>
                        <ChartCard title="Weekly Attendance" subtitle="Present vs Absent trends">
                            <AttendanceBarChart data={chartData} />
                        </ChartCard>
                    </div>
                    <div style={{ gridColumn: 'span 4' }}>
                        <ChartCard title="Salary by Department" subtitle="Cost distribution">
                            <SalaryDoughnutChart data={salaryData} />
                        </ChartCard>
                    </div>

                    {/* Secondary Row */}
                    <div style={{ gridColumn: 'span 4' }}>
                        <ChartCard title="Attendance Pulse" subtitle="14-day percentage trend">
                            <AttendancePulseChart data={pulseData} />
                        </ChartCard>
                    </div>
                    <div style={{ gridColumn: 'span 4' }}>
                        <ChartCard title="Peak Entry Times" subtitle="Hourly check-in distribution">
                            <PeakTimesBarChart data={peakData} />
                        </ChartCard>
                    </div>
                    <div style={{ gridColumn: 'span 4' }}>
                        <ChartCard title="Staff Distribution" subtitle="Headcount by department">
                            <EmpDistributionChart data={distributionData} />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
}
