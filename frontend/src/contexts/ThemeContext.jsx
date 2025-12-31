import { createContext, useState, useContext, useEffect, useCallback } from 'react';

const ThemeContext = createContext(null);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    // Initialize theme from localStorage or default to dark
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== 'undefined') {
            const savedTheme = localStorage.getItem('portfolio-theme');
            return savedTheme ? savedTheme === 'dark' : true; // Default to dark
        }
        return true;
    });

    // Apply theme class immediately
    const applyTheme = useCallback((dark) => {
        const root = document.documentElement;
        if (dark) {
            root.classList.remove('light');
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
            root.classList.add('light');
        }
    }, []);

    // Apply theme on mount and when isDark changes
    useEffect(() => {
        applyTheme(isDark);
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    }, [isDark, applyTheme]);

    // Apply theme immediately on first render
    useEffect(() => {
        applyTheme(isDark);
    }, []);

    const toggleTheme = useCallback(() => {
        setIsDark(prev => !prev);
    }, []);

    const value = {
        isDark,
        toggleTheme,
        setTheme: (dark) => setIsDark(dark),
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;
