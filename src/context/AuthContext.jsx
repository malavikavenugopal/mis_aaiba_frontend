import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

// Role-based permissions configuration
export const ROLE_PERMISSIONS = {
    'Super Admin': ['admin', 'finance', 'operations', 'hr', 'marketing'],
    'Finance Manager': ['finance'],
    'HR Manager': ['hr'],
    'Operations Manager': ['operations'],
    'Marketing Manager': ['marketing'],
    'Admin': ['admin'],
    'User': [] // View only
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Mock login - In production, this would call your API
        // Simulate different roles based on email
        let role = 'User';
        if (email.includes('admin')) role = 'Super Admin';
        else if (email.includes('finance')) role = 'Finance Manager';
        else if (email.includes('hr')) role = 'HR Manager';
        else if (email.includes('operations')) role = 'Operations Manager';
        else if (email.includes('marketing')) role = 'Marketing Manager';

        const userData = {
            email,
            role,
            permissions: ROLE_PERMISSIONS[role] || []
        };

        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const hasPermission = (module) => {
        if (!user) return false;
        if (user.role === 'Super Admin') return true;
        return user.permissions?.includes(module) || false;
    };

    const value = {
        user,
        loading,
        login,
        logout,
        hasPermission
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
