"use client";
import React, { useState } from 'react';
import WebcamCapture from '@/components/WebcamCapture';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { Camera, CheckCircle, XCircle, Info, Zap, Sun, User, LogIn, LogOut, Clock, Briefcase, IndianRupee } from 'lucide-react';

export default function LiveAttendance() {
    const { user } = useAuth();
    const [result, setResult] = useState(null);
    const [scans, setScans] = useState([]);
    const [mode, setMode] = useState('entry');
    const [autoCapture, setAutoCapture] = useState(true);

    const handleCapture = async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('attendance_type', mode);

        // If user is logged in and has an empId, send it for 1:1 verification
        if (user && user.empId) {
            formData.append('emp_id', user.empId);
        }

        try {
            const res = await api.post('/attendance/mark', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

            let message = res.data.message;
            const isSuccess = res.data.type === 'Success';

            const scan = {
                type: res.data.type === 'Info' ? 'info' : (isSuccess ? 'success' : 'error'),
                message: message,
                time: new Date().toLocaleTimeString(),
                mode: mode,
                name: res.data.name,
                empId: res.data.emp_id,
                department: res.data.department,
                otRate: res.data.ot_rate,
                ot: res.data.ot,
                dailySalary: res.data.daily_salary
            };

            setResult(scan);
            setScans(prev => [scan, ...prev].slice(0, 10));
        } catch (err) {
            const scan = { type: 'error', message: err.response?.data?.detail || 'Face not recognized', time: new Date().toLocaleTimeString(), mode: mode };
            setResult(scan);
            setScans(prev => [scan, ...prev].slice(0, 10));
        }
    };

    const isEntry = mode === 'entry';
    const modeColor = isEntry ? '#3b82f6' : '#ef4444';
    const modeGradient = isEntry
        ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
        : 'linear-gradient(135deg, #ef4444, #dc2626)';

    const getStatusColors = (type) => {
        if (type === 'success') return { bg: '#f0fdf4', border: '#bbf7d0', text: '#15803d' };
        if (type === 'info') return { bg: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' };
        return { bg: '#fef2f2', border: '#fecaca', text: '#dc2626' };
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: modeColor, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
                        {isEntry ? '🟢 Entry Mode' : '🔴 Exit Mode'}
                    </p>
                    <h1 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', fontFamily: "'Outfit', sans-serif" }}>Live Attendance</h1>
                    <p style={{ color: '#64748b', marginTop: 6, fontSize: 15 }}>Select mode and scan employee face for attendance</p>
                </div>

                {/* Live Clock */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'white', padding: '10px 18px', borderRadius: 14,
                    border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
                }}>
                    <Clock size={16} color="#64748b" />
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#334155', fontFamily: 'monospace' }}>
                        {new Date().toLocaleTimeString()} — {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                </div>
            </div>

            {/* Mode Switcher - Premium Pill */}
            <div style={{
                display: 'flex', gap: 0,
                background: '#f1f5f9', padding: 5, borderRadius: 16,
                width: 'fit-content', border: '1px solid #e2e8f0',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.04)',
            }}>
                <button
                    onClick={() => setMode('entry')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '14px 32px', borderRadius: 12,
                        fontSize: 14, fontWeight: 700, letterSpacing: '0.02em',
                        border: 'none', cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        background: isEntry ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'transparent',
                        color: isEntry ? 'white' : '#64748b',
                        boxShadow: isEntry ? '0 4px 12px rgba(37, 99, 235, 0.35)' : 'none',
                        transform: isEntry ? 'scale(1.02)' : 'scale(1)',
                    }}
                >
                    <LogIn size={18} />
                    <span>ENTRY ATTENDANCE</span>
                    {isEntry && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#86efac', boxShadow: '0 0 8px #86efac' }} />}
                </button>
                <button
                    onClick={() => setMode('exit')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '14px 32px', borderRadius: 12,
                        fontSize: 14, fontWeight: 700, letterSpacing: '0.02em',
                        border: 'none', cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        background: !isEntry ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'transparent',
                        color: !isEntry ? 'white' : '#64748b',
                        boxShadow: !isEntry ? '0 4px 12px rgba(220, 38, 38, 0.35)' : 'none',
                        transform: !isEntry ? 'scale(1.02)' : 'scale(1)',
                    }}
                >
                    <LogOut size={18} />
                    <span>EXIT ATTENDANCE</span>
                    {!isEntry && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fca5a5', boxShadow: '0 0 8px #fca5a5' }} />}
                </button>
            </div>

            {/* Auto-Capture Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button
                    onClick={() => setAutoCapture(!autoCapture)}
                    style={{
                        padding: '8px 16px',
                        borderRadius: 10,
                        fontSize: 12,
                        fontWeight: 700,
                        background: autoCapture ? '#3b82f6' : 'white',
                        color: autoCapture ? 'white' : '#64748b',
                        border: `1px solid ${autoCapture ? '#3b82f6' : '#e2e8f0'}`,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                    }}
                >
                    <Zap size={14} />
                    {autoCapture ? 'Auto-Capture Active' : 'Enable Auto-Capture'}
                </button>
                <p style={{ fontSize: 13, color: '#64748b' }}>
                    {autoCapture ? 'System will mark attendance automatically when face is stable.' : 'Manual capture mode enabled.'}
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
                {/* Camera Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <WebcamCapture
                        onCapture={handleCapture}
                        label={`Mark ${isEntry ? 'Entry' : 'Exit'}`}
                        mode={mode}
                        autoCaptureEnabled={autoCapture}
                    />
                </div>

                {/* Status Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    {/* Last Scan Result - Employee Profile Card */}
                    {result && (() => {
                        const sc = getStatusColors(result.type);
                        return (
                            <div className="animate-fade-in-up" style={{
                                background: 'white', borderRadius: 20,
                                border: '1px solid #e2e8f0', overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                            }}>
                                {/* Gradient Header Bar */}
                                <div style={{
                                    height: 6,
                                    background: result.type === 'success'
                                        ? 'linear-gradient(90deg, #22c55e, #16a34a)'
                                        : result.type === 'info'
                                            ? 'linear-gradient(90deg, #3b82f6, #2563eb)'
                                            : 'linear-gradient(90deg, #ef4444, #dc2626)',
                                }} />

                                <div style={{ padding: 24 }}>
                                    {/* Employee Info Row */}
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                                        <div style={{ display: 'flex', gap: 16 }}>
                                            {/* Avatar */}
                                            <div style={{
                                                width: 60, height: 60, borderRadius: '50%',
                                                background: `linear-gradient(135deg, ${modeColor}15, ${modeColor}25)`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                border: `2px solid ${modeColor}30`,
                                            }}>
                                                <User size={28} color={modeColor} />
                                            </div>
                                            <div>
                                                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', lineHeight: 1.2, fontFamily: "'Outfit', sans-serif" }}>
                                                    {result.name || 'Unknown'}
                                                </h2>
                                                <p style={{ fontSize: 13, color: '#64748b', fontWeight: 500, marginTop: 2 }}>
                                                    {result.empId ? `ID: ${result.empId}` : 'No ID'}
                                                </p>
                                                {result.department && (
                                                    <span style={{
                                                        display: 'inline-flex', alignItems: 'center', gap: 4,
                                                        marginTop: 6, padding: '3px 10px',
                                                        background: '#f1f5f9', borderRadius: 8,
                                                        fontSize: 11, fontWeight: 700, color: '#475569',
                                                        textTransform: 'uppercase', letterSpacing: '0.05em',
                                                    }}>
                                                        <Briefcase size={10} />
                                                        {result.department}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Time */}
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', fontFamily: 'monospace', letterSpacing: '-0.02em' }}>
                                                {result.time}
                                            </p>
                                            <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                                {new Date().toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Status Box */}
                                    <div style={{
                                        background: sc.bg, borderRadius: 14, padding: 16,
                                        border: `1px solid ${sc.border}`,
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <div style={{
                                                width: 36, height: 36, borderRadius: '50%',
                                                background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                                            }}>
                                                {result.type === 'success' ? <CheckCircle size={20} color="#16a34a" /> :
                                                    result.type === 'info' ? <Info size={20} color="#2563eb" /> :
                                                        <XCircle size={20} color="#dc2626" />}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <p style={{ fontWeight: 700, fontSize: 14, color: sc.text }}>
                                                    {result.mode === 'entry' ? '✅ Checked In' : '👋 Checked Out'}
                                                    {result.ot && (
                                                        <span style={{ marginLeft: 8, color: '#d97706', fontWeight: 800 }}>{result.ot}</span>
                                                    )}
                                                </p>
                                                <p style={{ fontSize: 12, marginTop: 2, color: sc.text, opacity: 0.8 }}>
                                                    {result.message}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Daily Salary */}
                                        {result.dailySalary && (
                                            <div style={{
                                                marginTop: 16, paddingTop: 14,
                                                borderTop: `1px dashed ${sc.border}`,
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                            }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#64748b' }}>
                                                    <IndianRupee size={14} />
                                                    Today's Earnings
                                                </span>
                                                <span style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>
                                                    ₹{result.dailySalary.toLocaleString()}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {/* Empty State */}
                    {!result && (
                        <div style={{
                            background: 'white', borderRadius: 20, padding: 40,
                            border: '1px solid #e2e8f0', textAlign: 'center',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                        }}>
                            <div style={{
                                width: 64, height: 64, borderRadius: '50%',
                                background: `${modeColor}10`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Camera size={28} color={modeColor} />
                            </div>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#334155', fontFamily: "'Outfit', sans-serif" }}>
                                Ready to Scan
                            </h3>
                            <p style={{ fontSize: 13, color: '#94a3b8', maxWidth: 240, lineHeight: 1.5 }}>
                                Capture a photo and submit to mark {isEntry ? 'entry' : 'exit'} attendance
                            </p>
                        </div>
                    )}

                    {/* Scan History */}
                    {scans.length > 0 && (
                        <div style={{ background: 'white', borderRadius: 20, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                            <div style={{ padding: '16px 22px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>Recent Scans</h3>
                                <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>{scans.length} records</span>
                            </div>
                            <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                                {scans.map((scan, i) => (
                                    <div key={i} style={{
                                        display: 'flex', alignItems: 'center', gap: 12,
                                        padding: '12px 22px', borderBottom: '1px solid #f8fafc',
                                        transition: 'background 0.15s ease',
                                    }}>
                                        {scan.type === 'success' ? <CheckCircle size={15} color="#16a34a" /> :
                                            scan.type === 'info' ? <Info size={15} color="#3b82f6" /> :
                                                <XCircle size={15} color="#dc2626" />}
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                                                <span style={{
                                                    fontSize: 10, textTransform: 'uppercase', fontWeight: 700,
                                                    padding: '2px 6px', borderRadius: 4,
                                                    background: scan.mode === 'entry' ? '#dbeafe' : '#fee2e2',
                                                    color: scan.mode === 'entry' ? '#1d4ed8' : '#dc2626',
                                                }}>
                                                    {scan.mode}
                                                </span>
                                                <span style={{ fontSize: 12, color: '#334155', fontWeight: 500 }}>{scan.name || scan.message}</span>
                                            </div>
                                        </div>
                                        <span style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'monospace' }}>{scan.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tips */}
                    <div style={{
                        background: 'linear-gradient(135deg, #fefce8, #fef9c3)',
                        borderRadius: 16, border: '1px solid #fef08a', padding: 22,
                    }}>
                        <h3 style={{ fontSize: 13, fontWeight: 700, color: '#854d0e', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Zap size={14} /> AI-Powered Recognition Guide
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {[
                                { icon: User, text: 'Keep face centered in the circular guide' },
                                { icon: Zap, text: 'Auto-capture triggers when stability reaches 100%' },
                                { icon: Sun, text: 'Strong, even lighting significantly reduces errors' },
                                { icon: Clock, text: 'Wait 3s between scans if marking multiple people' },
                            ].map((tip, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div style={{ width: 28, height: 28, borderRadius: 8, background: '#fef08a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <tip.icon size={14} color="#a16207" />
                                    </div>
                                    <span style={{ fontSize: 13, color: '#713f12', fontWeight: 500 }}>{tip.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
