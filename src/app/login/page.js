"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Lock, User, ArrowRight, ScanFace, ShieldCheck, Sparkles, Eye, EyeOff, Fingerprint, Clock } from 'lucide-react';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        setTimeout(() => {
            const result = login(username, password);
            if (!result.success) {
                setError(result.message);
                setLoading(false);
            }
        }, 800);
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen flex bg-slate-50">
            {/* Left Side - Visual / Brand */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center p-12">
                {/* Dynamic Background */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-slate-900 to-slate-900" />
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl" />
                    {/* Grid pattern */}
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
                        backgroundSize: '40px 40px',
                    }} />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 max-w-lg text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-500 to-indigo-600 shadow-2xl mb-8 transform -rotate-6 transition-transform hover:rotate-0 duration-500">
                        <ScanFace size={48} className="text-white" />
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Secure Access for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Future Workforce</span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed mb-10">
                        Experience the next generation of attendance and workforce management — seamless, secure, and smart.
                    </p>
                    
                    {/* Feature Cards - Enhanced */}
                    <div className="flex flex-wrap justify-center gap-5">
                        {[
                            { icon: ShieldCheck, label: 'Enterprise Grade', desc: 'Bank-level security', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)', border: 'rgba(96,165,250,0.2)' },
                            { icon: Sparkles, label: 'AI Powered', desc: 'Smart recognition', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.2)' },
                            { icon: Fingerprint, label: 'Face ID', desc: 'Biometric auth', color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.2)' },
                        ].map((item, i) => (
                            <div key={i} style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                                padding: '20px 24px', borderRadius: 16,
                                background: item.bg,
                                border: `1px solid ${item.border}`,
                                backdropFilter: 'blur(12px)',
                                minWidth: 130,
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${item.bg}`; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <div style={{
                                    width: 40, height: 40, borderRadius: 12,
                                    background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    border: `1px solid ${item.border}`,
                                }}>
                                    <item.icon size={20} color={item.color} />
                                </div>
                                <span style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>{item.label}</span>
                                <span style={{ color: '#94a3b8', fontSize: 11 }}>{item.desc}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' }}>
                <div style={{ width: '100%', maxWidth: 440 }}>
                    {/* Mobile Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center', marginBottom: 40 }} className="lg:hidden">
                        <div style={{
                            width: 42, height: 42, borderRadius: 14,
                            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 4px 16px rgba(59,130,246,0.35)',
                        }}>
                            <ScanFace size={22} color="white" />
                        </div>
                        <span style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>
                            Smart<span style={{ color: '#3b82f6' }}>Face</span>
                        </span>
                    </div>

                    {/* Heading */}
                    <div style={{ marginBottom: 36 }}>
                        <h2 style={{
                            fontSize: 32, fontWeight: 800, color: '#0f172a',
                            fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.03em',
                            marginBottom: 8,
                        }}>
                            Welcome Back 👋
                        </h2>
                        <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.6 }}>
                            Sign in to access the attendance dashboard
                        </p>
                    </div>

                    {/* Form Card */}
                    <div style={{
                        background: 'white', borderRadius: 20, padding: 32,
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 4px 24px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
                    }}>
                        <form onSubmit={handleSubmit}>
                            {/* Error Message */}
                            {error && (
                                <div className="animate-fade-in-up" style={{
                                    background: '#fef2f2', border: '1px solid #fecaca',
                                    color: '#dc2626', padding: '12px 16px', borderRadius: 12,
                                    fontSize: 13, fontWeight: 600, marginBottom: 24,
                                    display: 'flex', alignItems: 'center', gap: 10,
                                }}>
                                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#dc2626', flexShrink: 0 }} />
                                    {error}
                                </div>
                            )}

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                                {/* Username */}
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334155', marginBottom: 8, letterSpacing: '0.01em' }}>
                                        Username
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <div style={{
                                            position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                            width: 36, height: 36, borderRadius: 10,
                                            background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <User size={16} color="#64748b" />
                                        </div>
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            placeholder="Enter your username"
                                            required
                                            style={{
                                                width: '100%', padding: '16px 16px 16px 60px',
                                                background: '#f8fafc', border: '2px solid #e2e8f0',
                                                borderRadius: 14, fontSize: 14, color: '#0f172a',
                                                outline: 'none', transition: 'all 0.2s ease',
                                                fontWeight: 500,
                                            }}
                                            onFocus={(e) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 4px rgba(59,130,246,0.08)'; e.target.style.background = 'white'; }}
                                            onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; e.target.style.background = '#f8fafc'; }}
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334155', marginBottom: 8, letterSpacing: '0.01em' }}>
                                        Password
                                    </label>
                                    <div style={{ position: 'relative' }}>
                                        <div style={{
                                            position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                                            width: 36, height: 36, borderRadius: 10,
                                            background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <Lock size={16} color="#64748b" />
                                        </div>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            required
                                            style={{
                                                width: '100%', padding: '16px 50px 16px 60px',
                                                background: '#f8fafc', border: '2px solid #e2e8f0',
                                                borderRadius: 14, fontSize: 14, color: '#0f172a',
                                                outline: 'none', transition: 'all 0.2s ease',
                                                fontWeight: 500,
                                            }}
                                            onFocus={(e) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 4px rgba(59,130,246,0.08)'; e.target.style.background = 'white'; }}
                                            onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; e.target.style.background = '#f8fafc'; }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{
                                                position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                                                background: 'none', border: 'none', cursor: 'pointer',
                                                padding: 6, color: '#94a3b8', borderRadius: 8,
                                                transition: 'color 0.2s ease',
                                            }}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    width: '100%', marginTop: 28,
                                    padding: '16px 24px', borderRadius: 14,
                                    background: loading ? '#94a3b8' : 'linear-gradient(135deg, #3b82f6, #2563eb)',
                                    color: 'white', border: 'none',
                                    fontSize: 15, fontWeight: 700,
                                    cursor: loading ? 'wait' : 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                                    boxShadow: loading ? 'none' : '0 8px 24px rgba(37, 99, 235, 0.3)',
                                    transition: 'all 0.25s ease',
                                    letterSpacing: '0.01em',
                                }}
                                onMouseEnter={(e) => { if (!loading) { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 12px 32px rgba(37,99,235,0.4)'; }}}
                                onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 8px 24px rgba(37,99,235,0.3)'; }}
                            >
                                {loading ? (
                                    <div style={{
                                        width: 20, height: 20, borderRadius: '50%',
                                        border: '2.5px solid rgba(255,255,255,0.3)',
                                        borderTopColor: 'white',
                                        animation: 'spin 0.8s linear infinite',
                                    }} />
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Footer */}
                    <div style={{ textAlign: 'center', marginTop: 28 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#94a3b8', fontSize: 12 }}>
                            <ShieldCheck size={13} />
                            <span>Protected by SmartFace Enterprise Security</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Spin animation */}
            <style jsx>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
