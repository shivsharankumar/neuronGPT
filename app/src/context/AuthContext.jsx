import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    const API_URL = 'http://localhost:8000';

    useEffect(() => {
        if (token) {
            // Validate token or just decode client-side if we trust it mostly
            // For now, we'll assume validity if present, but in real app verify with /me endpoint
            // We can decode payload to get role/email if we used a JWT decoder lib
            // For MVP: We will store user info in localStorage alongside token
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        }
        setLoading(false);
    }, [token]);

    const login = async (email, password) => {
        try {
            const formData = new FormData();
            formData.append('username', email);
            formData.append('password', password);

            const res = await fetch(`${API_URL}/token`, {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) throw new Error('Login failed');

            const data = await res.json();
            const accessToken = data.access_token;

            // Mock decoding or fetch user details
            // For MVP, we'll determine role based on email (client-side only for UI, server verifies real role)
            const role = email === "admin@neuron.com" ? "admin" : "user";
            const userData = { email, role };

            setToken(accessToken);
            setUser(userData);

            localStorage.setItem('token', accessToken);
            localStorage.setItem('user', JSON.stringify(userData));

            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    const register = async (email, password) => {
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) throw new Error('Registration failed');

            // Auto login after register
            return await login(email, password);
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
