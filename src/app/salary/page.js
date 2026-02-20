"use client";
import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { DollarSign, Calculator, Save, AlertCircle, CheckCircle } from 'lucide-react';

export default function SalaryPage() {
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
    const [salaries, setSalaries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingOt, setEditingOt] = useState(null);
    const [otValue, setOtValue] = useState('');
    const [status, setStatus] = useState(null);

    const fetchSalaries = async () => { try { const res = await api.get(`/salary/dashboard?month=${month}`); setSalaries(res.data); } catch (err) { console.error(err); } };
    useEffect(() => { fetchSalaries(); }, [month]);

    const handleCalculate = async () => {
        setLoading(true); setStatus(null);
        try { await api.post(`/salary/calculate?month=${month}`); await fetchSalaries(); setStatus({ type: 'success', message: 'Payroll calculated successfully!' }); }
        catch (err) { setStatus({ type: 'error', message: 'Calculation failed. Please try again.' }); }
        finally { setLoading(false); setTimeout(() => setStatus(null), 4000); }
    };

    const handleSaveOt = async (empId) => {
        try { await api.put(`/salary/ot/${empId}`, { month, ot_hours: parseFloat(otValue) }); setEditingOt(null); fetchSalaries(); setStatus({ type: 'success', message: 'OT Hours updated' }); }
        catch (err) { setStatus({ type: 'error', message: 'Failed to update OT' }); }
        setTimeout(() => setStatus(null), 3000);
    };

    const totalPayout = salaries.reduce((sum, s) => sum + (s.final_salary || 0), 0);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Payroll</p>
                    <h1 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', fontFamily: "'Outfit', sans-serif" }}>Salary Management</h1>
                    <p style={{ color: '#64748b', marginTop: 6, fontSize: 15 }}>Calculate and manage payroll for {month}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="input-field" style={{ width: 'auto', padding: '12px 18px', fontSize: 14 }} />
                    <button onClick={handleCalculate} disabled={loading} className="btn-primary" style={{ padding: '12px 24px' }}>
                        {loading ? <div style={{ width: 16, height: 16, border: '2px solid white', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div> : <Calculator size={16} />}
                        <span>{loading ? 'Calculating...' : 'Run Payroll'}</span>
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {[
                    { label: 'Employees', value: salaries.length, color: '#3b82f6' },
                    { label: 'Total Payout', value: `₹${totalPayout.toLocaleString()}`, color: '#10b981' },
                    { label: 'Avg Salary', value: `₹${salaries.length ? (totalPayout / salaries.length).toLocaleString(undefined, {maximumFractionDigits: 0}) : 0}`, color: '#8b5cf6' },
                ].map((item, i) => (
                    <div key={i} style={{ background: 'white', borderRadius: 16, padding: '24px 22px', border: '1px solid #e2e8f0', borderLeft: `4px solid ${item.color}` }}>
                        <p style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{item.label}</p>
                        <p style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', fontFamily: "'Outfit', sans-serif", marginTop: 6 }}>{item.value}</p>
                    </div>
                ))}
            </div>

            {/* Status Toast */}
            {status && (
                <div className={status.type === 'success' ? 'toast-success' : 'toast-error'} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px' }}>
                    {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{status.message}</span>
                </div>
            )}

            {/* Salary Table */}
            <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <table className="table-premium">
                    <thead><tr><th>Employee</th><th>Present Days</th><th>Base Pay</th><th>OT Hours</th><th>OT Amount</th><th style={{ textAlign: 'right' }}>Net Salary</th></tr></thead>
                    <tbody>
                        {salaries.map((s) => (
                            <tr key={s.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                        <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, #ede9fe, #e0e7ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#7c3aed' }}>
                                            {s.name?.charAt(0) || '?'}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: 14, color: '#0f172a' }}>{s.name}</div>
                                            <div style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace', marginTop: 2 }}>{s.emp_id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td><span className={`badge ${s.present_days > 20 ? 'badge-success' : 'badge-warning'}`} style={{ padding: '6px 12px' }}>{s.present_days} days</span></td>
                                <td style={{ fontFamily: 'monospace', fontSize: 14, color: '#475569' }}>₹{s.base_salary?.toLocaleString()}</td>
                                <td>
                                    {editingOt === s.emp_id ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <input type="number" value={otValue} onChange={(e) => setOtValue(e.target.value)} autoFocus
                                                style={{ width: 80, padding: '8px 10px', border: '2px solid #3b82f6', borderRadius: 10, fontSize: 14, outline: 'none' }} />
                                            <button onClick={() => handleSaveOt(s.emp_id)} style={{ padding: 8, background: '#ecfdf5', color: '#059669', border: 'none', borderRadius: 10, cursor: 'pointer' }}>
                                                <Save size={14} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div onClick={() => { setEditingOt(s.emp_id); setOtValue(s.ot_hours); }}
                                            style={{ cursor: 'pointer', padding: '8px 12px', borderRadius: 10, transition: 'background 0.15s', fontWeight: 500, fontSize: 14, color: '#475569', display: 'inline-block' }}
                                            onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
                                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                                            {s.ot_hours} hrs
                                        </div>
                                    )}
                                </td>
                                <td style={{ color: '#059669', fontWeight: 500, fontFamily: 'monospace', fontSize: 14 }}>+₹{s.ot_pay?.toLocaleString()}</td>
                                <td style={{ textAlign: 'right' }}>
                                    <span style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>₹{s.final_salary?.toLocaleString()}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {salaries.length === 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 32px', textAlign: 'center' }}>
                        <div style={{ width: 64, height: 64, background: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                            <DollarSign size={24} color="#cbd5e1" />
                        </div>
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#0f172a' }}>No Payroll Data</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 360, marginTop: 8 }}>Click "Run Payroll" to generate salary records.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
