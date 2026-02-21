"use client";
import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { CalendarCheck, Clock, UserCheck, UserX, Search } from 'lucide-react';

export default function AttendancePage() {
    const [records, setRecords] = useState([]);
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                setLoading(true);
                const [attRes, empRes] = await Promise.all([
                    api.get(`/attendance/daily?date_str=${date}`),
                    api.get('/employees')
                ]);
                setRecords(attRes.data);
                setTotalEmployees(empRes.data.length);
            }
            catch (err) { console.error(err); }
            finally { setLoading(false); }
        };
        fetchAttendance();
    }, [date]);

    const presentCount = records.filter(r => r.status === 'Present').length;
    const absentCount = Math.max(0, totalEmployees - presentCount);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Attendance</p>
                    <h1 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', fontFamily: "'Outfit', sans-serif" }}>Attendance Log</h1>
                    <p style={{ color: '#64748b', marginTop: 6, fontSize: 15 }}>Daily check-in records and history</p>
                </div>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-field" style={{ width: 'auto', padding: '12px 18px', fontSize: 14 }} />
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {[
                    { label: 'Total Records', value: records.length, icon: CalendarCheck, color: '#3b82f6', bg: '#eff6ff' },
                    { label: 'Present', value: presentCount, icon: UserCheck, color: '#10b981', bg: '#ecfdf5' },
                    { label: 'Absent', value: absentCount, icon: UserX, color: '#ef4444', bg: '#fef2f2' },
                ].map((item, i) => (
                    <div key={i} style={{ background: 'white', borderRadius: 16, padding: '24px 22px', border: '1px solid #e2e8f0', borderLeft: `4px solid ${item.color}`, display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ width: 48, height: 48, borderRadius: 14, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <item.icon size={22} color={item.color} />
                        </div>
                        <div>
                            <p style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{item.label}</p>
                            <p style={{ fontSize: 28, fontWeight: 800, color: item.color, fontFamily: "'Outfit', sans-serif", marginTop: 2 }}>{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {[1,2,3,4,5].map(i => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div className="skeleton" style={{ width: 44, height: 44, borderRadius: '50%' }}></div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    <div className="skeleton" style={{ width: 160, height: 16 }}></div>
                                    <div className="skeleton" style={{ width: 100, height: 12 }}></div>
                                </div>
                                <div className="skeleton" style={{ width: 70, height: 24, borderRadius: 999 }}></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <table className="table-premium">
                        <thead><tr><th>Employee</th><th>Entry Time</th><th>Exit Time</th><th>Status</th></tr></thead>
                        <tbody>
                            {records.map((r) => (
                                <tr key={r.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                            <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, #dbeafe, #e0e7ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#3b82f6' }}>
                                                {(r.name || r.emp_id)?.charAt(0) || '?'}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: 14, color: '#0f172a' }}>{r.name || r.emp_id}</div>
                                                <div style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace', marginTop: 2 }}>{r.emp_id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#475569' }}>
                                            <Clock size={14} color="#94a3b8" />
                                            <span style={{ fontFamily: 'monospace' }}>{r.entry_time ? r.entry_time.split('.')[0] : '—'}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#475569' }}>
                                            <Clock size={14} color="#94a3b8" />
                                            <span style={{ fontFamily: 'monospace' }}>{r.exit_time ? r.exit_time.split('.')[0] : '—'}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge ${r.status === 'Present' ? 'badge-success' : 'badge-warning'}`} style={{ padding: '6px 12px' }}>
                                            {r.status === 'Present' ? <UserCheck size={12} /> : <UserX size={12} />}
                                            {r.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {!loading && records.length === 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 32px', textAlign: 'center' }}>
                        <div style={{ width: 64, height: 64, background: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                            <Search size={24} color="#cbd5e1" />
                        </div>
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#0f172a' }}>No records for this date</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 360, marginTop: 8 }}>Try selecting a different date or mark attendance via the Live Camera.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
