"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        // Hardcoded credentials as requested
        if (username === 'admin' && password === 'admin123') {
            const userData = { username: 'Admin', role: 'admin' };
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            router.push('/');
            return { success: true };
        } else if (username === 'user' && password === 'user123') {
            // 1:1 verification - use the actual emp_id from the database
            const userData = {
                username: 'User',
                role: 'user',
                empId: '66a09681' // oviyashree's actual emp_id in MySQL
            };
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            router.push('/attendance/live');
            return { success: true };
        } else {
            return { success: false, message: 'Invalid credentials' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        router.push('/login');
    };

    // Protect routes
    useEffect(() => {
        if (!loading) {
            if (!user && pathname !== '/login') {
                router.push('/login');
            } else if (user) {
                // Prevent user from accessing restricted pages
                if (user.role === 'user' && pathname !== '/attendance/live' && pathname !== '/login') {
                    // Start checking if it is a sub-route if needed, but for now strict check
                    router.push('/attendance/live');
                }
                // Prevent logged-in user from accessing login
                if (pathname === '/login') {
                    if (user.role === 'admin') router.push('/');
                    if (user.role === 'user') router.push('/attendance/live');
                }
            }
        }
    }, [user, loading, pathname, router]);

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
