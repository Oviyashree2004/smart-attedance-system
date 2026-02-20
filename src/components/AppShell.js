"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
    LayoutDashboard, Users, Camera, CalendarCheck, 
    DollarSign, FileSpreadsheet, ChevronRight, LogOut 
} from 'lucide-react';

export default function AppShell({ children }) {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const isLoginPage = pathname === '/login';

    // If on login page, render children without sidebar structure
    if (isLoginPage) {
        return (
            <main style={{ minHeight: '100vh', background: '#0f172a' }}>
                {children}
            </main>
        );
    }

    const allItems = [
        { href: '/', label: 'Overview', icon: LayoutDashboard, roles: ['admin'] },
        { href: '/employees', label: 'Employees', icon: Users, roles: ['admin'] },
        { href: '/', label: 'Live Cam', icon: Camera, roles: ['user'] }, 
        { href: '/attendance/live', label: 'Live Camera', icon: Camera, roles: ['admin'] },
        { href: '/attendance', label: 'Attendance Log', icon: CalendarCheck, roles: ['admin'] },
        { href: '/salary', label: 'Payroll', icon: DollarSign, roles: ['admin'] },
        { href: '/reports', label: 'Reports', icon: FileSpreadsheet, roles: ['admin'] },
    ];

    const navItems = allItems.filter(item => user && item.roles.includes(user.role));

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside style={{
                width: 260,
                background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
                color: 'white',
                position: 'fixed',
                left: 0,
                top: 0,
                height: '100vh',
                zIndex: 50,
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1px solid rgba(255,255,255,0.05)',
            }}>
                
                {/* Brand */}
                <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                            width: 42,
                            height: 42,
                            borderRadius: 12,
                            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
                        }}>
                            <Camera size={20} color="white" />
                        </div>
                        <div>
                            <h1 style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, fontFamily: "'Outfit', sans-serif" }}>
                                Smart<span style={{ color: '#60a5fa' }}>Face</span>
                            </h1>
                            <p style={{ fontSize: 10, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 3 }}>Enterprise v1.0</p>
                        </div>
                    </div>
                </div>

                {/* Nav Links */}
                <nav style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <p style={{ padding: '0 12px', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.16em', marginBottom: 8 }}>Menu</p>
                    
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href || 
                            (item.href !== '/' && pathname.startsWith(item.href) && item.href !== '/attendance/live');
                        
                        return (
                            <Link 
                                key={item.label} // Use label keys are unique since hrefs are duplicated
                                href={item.href}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 14,
                                    padding: '14px 16px',
                                    borderRadius: 12,
                                    transition: 'all 0.2s ease',
                                    textDecoration: 'none',
                                    background: isActive ? 'linear-gradient(135deg, rgba(59,130,246,0.9), rgba(79,70,229,0.85))' : 'transparent',
                                    color: isActive ? 'white' : '#94a3b8',
                                    boxShadow: isActive ? '0 4px 12px rgba(59,130,246,0.25)' : 'none',
                                    fontWeight: isActive ? 600 : 500,
                                }}
                            >
                                <Icon size={20} />
                                <span style={{ fontSize: 14, letterSpacing: '-0.01em' }}>{item.label}</span>
                                {isActive && <ChevronRight size={14} style={{ marginLeft: 'auto', opacity: 0.7 }} />}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                <div style={{ padding: '20px 20px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                        <div style={{
                            width: 38,
                            height: 38,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #475569, #334155)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 13,
                            fontWeight: 700,
                            color: 'white',
                        }}>
                             {user?.username?.substring(0, 2).toUpperCase() || 'US'}
                        </div>
                        <div>
                             <p style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{user?.username || 'User'}</p>
                            <p style={{ fontSize: 10, color: '#64748b' }}>EVAI Technologies</p>
                        </div>
                    </div>
                     <button 
                        onClick={logout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            width: '100%',
                            padding: '10px 12px',
                            background: 'rgba(255,255,255,0.03)',
                            border: 'none',
                            borderRadius: 8,
                            color: '#cbd5e1',
                            fontSize: 13,
                            fontWeight: 500,
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    >
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{
                flex: 1,
                marginLeft: 260,
                minHeight: '100vh',
                background: '#f8fafc',
            }}>
                <div style={{
                    maxWidth: 1320,
                    margin: '0 auto',
                    padding: '40px 48px',
                }}>
                    {children}
                </div>
            </main>
        </div>
    );
}
