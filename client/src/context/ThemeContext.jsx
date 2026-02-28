import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within ThemeProvider');
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Listen for system theme changes when set to 'system'
    useEffect(() => {
        if (theme === 'system') {
            const mql = window.matchMedia('(prefers-color-scheme: dark)');
            const handler = (e) => {
                if (e.matches) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            };
            mql.addEventListener('change', handler);
            // Apply initial
            handler(mql);
            return () => mql.removeEventListener('change', handler);
        }
    }, [theme]);

    const setThemeMode = (mode) => {
        if (mode === 'system') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setTheme('system');
            if (prefersDark) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        } else {
            setTheme(mode);
        }
        localStorage.setItem('theme', mode);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme: setThemeMode }}>
            {children}
        </ThemeContext.Provider>
    );
};
