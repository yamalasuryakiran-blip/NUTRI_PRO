import React, { createContext, useContext, useState } from 'react';
import { ROLE_PERMISSIONS } from '../utils/rolePermissions';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (userData) => {
        const permissions = ROLE_PERMISSIONS[userData.role] || [];
        const fullUser = { ...userData, permissions };
        setUser(fullUser);
        localStorage.setItem('user', JSON.stringify(fullUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
