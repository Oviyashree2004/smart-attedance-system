"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, Users, Camera, CalendarCheck, DollarSign, FileText, LogOut, Settings } from 'lucide-react';

const Sidebar = () => {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    // If on login page, don't show sidebar
    if (pathname === '/login') return null;

    const allLinks = [
        { href: '/', label: 'Overview', icon: LayoutDashboard, roles: ['admin'] },
        { href: '/employees', label: 'Employees', icon: Users, roles: ['admin'] },
        { href: '/', label: 'Live Cam', icon: Camera, roles: ['user'] }, // User goes to home for Live Cam
        { href: '/attendance/live', label: 'Live Camera', icon: Camera, roles: ['admin'] }, // Admin keeps original link
        { href: '/attendance', label: 'History', icon: CalendarCheck, roles: ['admin'] },
        { href: '/salary', label: 'Payroll', icon: DollarSign, roles: ['admin'] },
        { href: '/reports', label: 'Reports', icon: FileText, roles: ['admin'] },
    ];

    const links = allLinks.filter(link => user && link.roles.includes(user.role));

    return (
        <aside className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0 z-50 shadow-2xl">
            {/* Header */}
            <div className="p-8 border-b border-slate-800 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30"></div>
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-white">
                        Smart<span className="text-blue-400">Face</span>
                    </h1>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Enterprise</p>
                </div>
            </div>
            
            {/* Nav */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
                <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4">Main Menu</p>
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/' && link.href !== '/attendance/live');
                    
                    return (
                        <Link 
                            key={link.href} 
                            href={link.href}
                            className={`group flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                isActive 
                                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-900/40 translate-x-1' 
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1'
                            }`}
                        >
                            <Icon size={20} className={isActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-400 transition-colors'} />
                            <span className="font-medium">{link.label}</span>
                        </Link>
                    );
                })}
            </nav>
            
            {/* User Profile / Footer */}
            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center space-x-3 w-full p-2 rounded-lg hover:bg-slate-800 transition-colors group mb-2">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 group-hover:bg-slate-600 group-hover:text-white">    
                        {user?.username?.substring(0, 2).toUpperCase() || 'US'}
                    </div>
                    <div className="text-left flex-1">
                        <p className="text-sm font-medium text-white group-hover:text-blue-200">{user?.username || 'User'}</p>
                        <p className="text-xs text-slate-500 capitalize">{user?.role || 'Guest'}</p>
                    </div>
                </div>
                <button 
                    onClick={logout}
                    className="flex items-center space-x-3 w-full p-2 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-colors"
                >
                    <LogOut size={16} />
                    <span className="text-sm font-medium">Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
