"use client";
import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Download, Calendar, DollarSign } from 'lucide-react';

export default function ReportsPage() {
    const [employees, setEmployees] = useState([]);
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
    const [downloading, setDownloading] = useState(null);

    useEffect(() => { api.get('/employees/').then(res => setEmployees(res.data)).catch(() => {}); }, []);

    const downloadReport = async (url, defaultFilename, key) => {
        setDownloading(key);
        try {
            const response = await api.get(url, { responseType: 'blob' });
            
            // Try to get filename from content-disposition
            let filename = defaultFilename;
            const contentDisposition = response.headers['content-disposition'];
            if (contentDisposition) {
                const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
                if (filenameMatch && filenameMatch.length === 2) {
                    filename = filenameMatch[1];
                }
            }
            
            const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = filename;
            link.click();
        } catch (err) { alert("Failed to download report."); }
        finally { setDownloading(null); }
    };

    const ReportCard = ({ title, subtitle, gradientFrom, gradientTo, icon: Icon, children }) => (
        <div style={{ background: 'white', borderRadius: 20, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
            <div style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`, padding: '28px 28px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                        <Icon size={22} color="white" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: 18, fontWeight: 700, color: 'white', fontFamily: "'Outfit', sans-serif" }}>{title}</h2>
                        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{subtitle}</p>
                    </div>
                </div>
            </div>
            <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
                {children}
            </div>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Header */}
            <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Export</p>
                <h1 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', fontFamily: "'Outfit', sans-serif" }}>Data & Reports</h1>
                <p style={{ color: '#64748b', marginTop: 6, fontSize: 15 }}>Download detailed Excel reports for analysis</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {/* Attendance Reports */}
                <ReportCard title="Attendance Reports" subtitle="Download logs, summaries, and timesheets" gradientFrom="#2563eb" gradientTo="#3b82f6" icon={Calendar}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', background: '#f8fafc', borderRadius: 14, border: '1px solid #f1f5f9' }}>
                        <div>
                            <h3 style={{ fontWeight: 600, fontSize: 14, color: '#0f172a' }}>Company Summary</h3>
                            <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>All employees overview</p>
                        </div>
                        <button onClick={() => downloadReport('/reports/attendance/all', 'attendance_summary.xlsx', 'att-all')} disabled={downloading === 'att-all'} className="btn-primary" style={{ padding: '10px 20px', fontSize: 12 }}>
                            <Download size={14} /> {downloading === 'att-all' ? 'Downloading...' : 'Export'}
                        </button>
                    </div>
                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 16 }}>
                        <label style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block', marginBottom: 10 }}>Individual Employee</label>
                        <select className="input-field" style={{ fontSize: 14 }}
                            onChange={(e) => { if (e.target.value) downloadReport(`/reports/attendance/single/${e.target.value}`, `attendance_${e.target.value}.xlsx`, 'att-single'); e.target.value = ''; }}>
                            <option value="">Select employee to export...</option>
                            {employees.map(e => <option key={e.emp_id} value={e.emp_id}>{e.name} — {e.department}</option>)}
                        </select>
                    </div>
                </ReportCard>

                {/* Salary Reports */}
                <ReportCard title="Payroll Reports" subtitle="Export salary slips and cost breakdowns" gradientFrom="#059669" gradientTo="#10b981" icon={DollarSign}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', background: '#f8fafc', borderRadius: 14, border: '1px solid #f1f5f9' }}>
                        <div>
                            <h3 style={{ fontWeight: 600, fontSize: 14, color: '#0f172a' }}>Company Overview</h3>
                            <div style={{ marginTop: 8 }}>
                                <input type="month" value={month} onChange={e => setMonth(e.target.value)}
                                    style={{ padding: '6px 12px', border: '1px solid #e2e8f0', borderRadius: 10, background: 'white', fontSize: 12 }} />
                            </div>
                        </div>
                        <button onClick={() => downloadReport(`/reports/salary/company?month=${month}`, `company_salary_${month}.xlsx`, 'sal-co')} disabled={downloading === 'sal-co'}
                            className="btn-primary" style={{ padding: '10px 20px', fontSize: 12, background: 'linear-gradient(135deg, #059669, #0d9488)' }}>
                            <Download size={14} /> {downloading === 'sal-co' ? 'Downloading...' : 'Export'}
                        </button>
                    </div>
                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 16 }}>
                        <label style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block', marginBottom: 10 }}>Individual History</label>
                        <select className="input-field" style={{ fontSize: 14 }}
                            onChange={(e) => { if (e.target.value) downloadReport(`/reports/salary/single/${e.target.value}`, `salary_${e.target.value}.xlsx`, 'sal-single'); e.target.value = ''; }}>
                            <option value="">Select employee to export...</option>
                            {employees.map(e => <option key={e.emp_id} value={e.emp_id}>{e.name} — {e.department}</option>)}
                        </select>
                    </div>
                </ReportCard>
            </div>
        </div>
    );
}
