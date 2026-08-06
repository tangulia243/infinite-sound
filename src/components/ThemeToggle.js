'use client';
import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle() {
    const { lightMode, toggleTheme } = useTheme();
    return (
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Changer le thème">
            <i className={`fas ${lightMode ? 'fa-moon' : 'fa-sun'}`}></i>
        </button>
    );
}