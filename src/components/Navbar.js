'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
    const pathname = usePathname();
    const { lightMode, toggleTheme } = useTheme();

    const links = [
        { href: '/', label: 'Accueil' },
        { href: '/vision', label: 'Vision' },
        { href: '/studio', label: 'Studio' },
        { href: '/orchestre', label: 'Orchestre' },
        { href: '/compositions', label: 'Œuvres' },
        { href: '/actualites', label: 'Actualités' },
        { href: '/evenements', label: 'Événements' },
        { href: '/contact', label: 'Contact' },
    ];

    return (
        <nav className="navbar navbar-expand-lg navbar-glass fixed-top">
            <div className="container">
                <Link className="navbar-brand" href="/">
                    <img
                        src={lightMode ? '/img/logo-light.png' : '/img/logo-dark.png'}
                        alt="Infinite Sound"
                        height="40"
                    />
                </Link>

                <div className="d-flex align-items-center gap-2 d-lg-none">
                    <button className="theme-toggle-btn" onClick={toggleTheme}>
                        <i className={`fas ${lightMode ? 'fa-moon' : 'fa-sun'}`}></i>
                    </button>
                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                </div>

                <div className="collapse navbar-collapse" id="mainNav">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        {links.map(({ href, label }) => (
                            <li className="nav-item" key={href}>
                                <Link className={`nav-link ${pathname === href ? 'active' : ''}`} href={href}>
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <button className="theme-toggle-btn d-none d-lg-flex" onClick={toggleTheme}>
                        <i className={`fas ${lightMode ? 'fa-moon' : 'fa-sun'}`}></i>
                    </button>
                </div>
            </div>
        </nav>
    );
}