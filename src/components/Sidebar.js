'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const links = [
    { href: '/', icon: 'fa-home', label: 'Accueil' },
    { href: '/vision', icon: 'fa-eye', label: 'Vision' },
    { href: '/studio', icon: 'fa-microphone', label: 'Studio' },
    { href: '/orchestre', icon: 'fa-users', label: 'Orchestre' },
    { href: '/compositions', icon: 'fa-music', label: 'Œuvres' },
    { href: '/contact', icon: 'fa-paper-plane', label: 'Contact' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sidebar d-none d-md-flex flex-column align-items-center py-4 glass">
            <Link href="/" className="mb-5">
                <img src="/img/logo.png" alt="IS" width="40" height="40" style={{ objectFit: 'contain' }} />
            </Link>
            <nav className="d-flex flex-column gap-3 flex-grow-1">
                {links.map(({ href, icon, label }) => (
                    <Link
                        key={href}
                        href={href}
                        className={`sidebar-link ${pathname === href ? 'active' : ''}`}
                        title={label}
                    >
                        <i className={`fas ${icon}`}></i>
                    </Link>
                ))}
            </nav>
            <ThemeToggle />
        </aside>
    );
}