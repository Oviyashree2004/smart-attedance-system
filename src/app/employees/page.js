"use client";
import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { UserPlus, Trash2, ScanFace, CheckCircle, Search, X, Users } from 'lucide-react';

const DEPARTMENTS = ['Engineering', 'Marketing', 'HR', 'Finance', 'Operations', 'Design', 'Sales', 'Support'];

export default function EmployeesPage() {
    const [employees, setEmployees] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', department: '', monthly_salary: '', ot_rate: '', working_days: 30 });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const fetchEmployees = async () => {
        try { setLoading(true); const res = await api.get('/employees/'); setEmployees(res.data); setFiltered(res.data); }
        catch (err) { console.error(err); }
        finally { setLoading(false); }
    };
    useEffect(() => { fetchEmployees(); }, []);
    useEffect(() => {
        const lower = search.toLowerCase();
        setFiltered(employees.filter(e => e.name.toLowerCase().includes(lower) || e.emp_id.toLowerCase().includes(lower) || e.department.toLowerCase().includes(lower)));
    }, [search, employees]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleSubmit = async (e) => {
        e.preventDefault(); setSaving(true);
        // Sanitize data: convert empty strings to null or undefined for optional numbers
        const payload = {
            ...formData,
            ot_rate: formData.ot_rate === '' ? 0 : formData.ot_rate,
            working_days: formData.working_days === '' ? 30 : formData.working_days
        };
        try { await api.post('/employees/', payload); setShowForm(false); setFormData({ name: '', department: '', monthly_salary: '', ot_rate: '', working_days: 30 }); await fetchEmployees(); }
        catch (err) {
            console.error(err);
            const msg = err.response?.data?.detail || "Error creating employee";
            alert(JSON.stringify(msg));
        }
        finally { setSaving(false); }
    };
    const handleDelete = async (id) => {
        try { await api.delete(`/employees/${id}`); setDeleteConfirm(null); fetchEmployees(); } catch (err) { alert("Error deleting"); }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Staff</p>
                    <h1 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', fontFamily: "'Outfit', sans-serif" }}>Employee Directory</h1>
                    <p style={{ color: '#64748b', marginTop: 6, fontSize: 15 }}>Manage employee records and face registration</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary" style={{ padding: '12px 28px', fontSize: 14 }}>
                    {showForm ? <X size={16} /> : <UserPlus size={16} />}
                    <span>{showForm ? 'Cancel' : 'New Employee'}</span>
                </button>
            </div>

            {/* Search Bar */}
            <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e2e8f0', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <Search size={18} color="#94a3b8" />
                <input type="text" placeholder="Search by name, ID, or department..." value={search} onChange={(e) => setSearch(e.target.value)}
                    style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#334155', background: 'transparent' }} />
                <span className="badge badge-info" style={{ padding: '6px 14px' }}>{filtered.length} records</span>
            </div>

            {/* Add Form */}
            {showForm && (
                <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', padding: 32, position: 'relative', overflow: 'hidden' }} className="animate-fade-in-up">
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #3b82f6, #6366f1, #8b5cf6)' }}></div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 28, fontFamily: "'Outfit', sans-serif" }}>New Staff Member</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Full Name</label>
                            <input name="name" placeholder="e.g. John Doe" value={formData.name} onChange={handleChange} className="input-field" required />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Department</label>
                            <select name="department" value={formData.department} onChange={handleChange} className="input-field" required
                                style={{ cursor: 'pointer', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}>
                                <option value="" disabled>Select department...</option>
                                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Monthly Salary (₹)</label>
                            <input name="monthly_salary" type="number" placeholder="0" value={formData.monthly_salary} onChange={handleChange} className="input-field" required />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>OT Rate (₹/hr)</label>
                            <input name="ot_rate" type="number" placeholder="0" value={formData.ot_rate} onChange={handleChange} className="input-field" />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Working Days</label>
                            <input name="working_days" type="number" placeholder="30" value={formData.working_days} onChange={handleChange} className="input-field" />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <button type="submit" disabled={saving} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px 24px' }}>
                                {saving ? 'Saving...' : 'Register Employee'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}
                    onClick={() => setDeleteConfirm(null)}>
                    <div style={{ background: 'white', borderRadius: 20, padding: 32, width: 420, boxShadow: '0 25px 50px rgba(0,0,0,0.15)', animation: 'fadeInUp 0.2s ease-out' }} onClick={(e) => e.stopPropagation()}>
                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                            <Trash2 size={24} color="#ef4444" />
                        </div>
                        <h3 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>Remove Employee</h3>
                        <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: 14, marginBottom: 24 }}>
                            Are you sure you want to remove <strong style={{ color: '#0f172a' }}>{deleteConfirm.name}</strong> ({deleteConfirm.department}) from the system?
                            This will delete all their attendance and salary records. This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, padding: '12px 20px', borderRadius: 12, border: '1px solid #e2e8f0', background: 'white', fontSize: 14, fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
                                Cancel
                            </button>
                            <button onClick={() => handleDelete(deleteConfirm.emp_id)} style={{ flex: 1, padding: '12px 20px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(239,68,68,0.3)' }}>
                                Yes, Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <div className="skeleton" style={{ width: 44, height: 44, borderRadius: '50%' }}></div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    <div className="skeleton" style={{ width: 160, height: 16 }}></div>
                                    <div className="skeleton" style={{ width: 100, height: 12 }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <table className="table-premium">
                        <thead><tr><th>Employee</th><th>Department & Salary</th><th>Face ID Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
                        <tbody>
                            {filtered.map((emp) => (
                                <tr key={emp.emp_id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #dbeafe, #e0e7ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, color: '#3b82f6' }}>
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, color: '#0f172a', fontSize: 14 }}>{emp.name}</div>
                                                <div style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace', marginTop: 2 }}>ID: {emp.emp_id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ fontSize: 14, fontWeight: 500, color: '#0f172a' }}>{emp.department}</div>
                                        <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>₹{emp.monthly_salary?.toLocaleString()} / mo</div>
                                    </td>
                                    <td>
                                        {emp.encoding_path ? (
                                            <span className="badge badge-success" style={{ padding: '6px 12px' }}><CheckCircle size={12} /> Registered</span>
                                        ) : (
                                            <Link href={`/register-face?id=${emp.emp_id}&name=${encodeURIComponent(emp.name)}`} className="badge badge-warning" style={{ padding: '6px 12px', textDecoration: 'none', cursor: 'pointer' }}>
                                                <ScanFace size={12} /> Register Face
                                            </Link>
                                        )}
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <button onClick={() => setDeleteConfirm(emp)} title="Remove employee"
                                            style={{ padding: 10, borderRadius: 10, border: 'none', background: 'transparent', cursor: 'pointer', color: '#94a3b8', transition: 'all 0.15s' }}
                                            onMouseOver={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = '#fef2f2'; }}
                                            onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'transparent'; }}>
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {!loading && filtered.length === 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 32px', textAlign: 'center' }}>
                        <div style={{ width: 64, height: 64, background: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                            <Users size={24} color="#cbd5e1" />
                        </div>
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#0f172a' }}>No employees found</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 360, marginTop: 8 }}>Try adjusting your search or add a new employee.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
