import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const checkAuth = async () => {
        try {
            setLoading(true);
            const response = await api.get('/user/view-user');
            if (response.data) {
                setUser(response.data);
                setIsAuthenticated(true);
                console.log('User authenticated:', response.data.name);
            } else {
                setUser(null);
                setIsAuthenticated(false);
            }
        } catch (error) {
            setUser(null);
            setIsAuthenticated(false);
            console.log('User not authenticated:', error.response?.status);

            // If we get a 401 or 403, user needs to login
            if (error.response?.status === 401 || error.response?.status === 403) {
                console.log('Authentication required');
            }
        } finally {
            setLoading(false);
        }
    };

    const login = () => {
        console.log('Login function called - redirecting to Google OAuth');
        // Add timestamp to force fresh login and show consent screen
        const timestamp = new Date().getTime();
        window.location.href = `http://localhost:8080/oauth2/authorization/google?prompt=select_account&t=${timestamp}`;
    };

    const logout = async () => {
        console.log('Logout function called');
        try {
            // Clear local state first
            setUser(null);
            setIsAuthenticated(false);

            // Call backend logout endpoint to clear session and JSESSIONID
            await fetch('http://localhost:8080/logout', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            console.log('Backend logout successful');

            // Clear all cookies to ensure complete logout
            document.cookie.split(";").forEach(function(c) {
                document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
            });

            // Clear localStorage and sessionStorage
            localStorage.clear();
            sessionStorage.clear();

            // Force a complete page reload to clear any cached state
            window.location.href = '/';
        } catch (error) {
            console.error('Logout error:', error);
            // Even if backend logout fails, clear local state and redirect
            setUser(null);
            setIsAuthenticated(false);

            // Clear all cookies and storage even on error
            document.cookie.split(";").forEach(function(c) {
                document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
            });
            localStorage.clear();
            sessionStorage.clear();

            window.location.href = '/';
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        logout,
        checkAuth
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
