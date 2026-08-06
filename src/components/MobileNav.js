'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
    { href: '/', icon: 'fa-home' },
    { href: '/vision', icon: 'fa-eye' },
    { href: '/studio', icon: 'fa-microphone' },
    { href: '/orchestre', icon: 'fa-users' },
    { href: '/compositions', icon: 'fa-music' },
    { href: '/contact', icon: 'fa-paper-plane' },
];

export default function MobileNav() {
    const pathname = usePathname();

    return (
        <nav className="mobile-nav d-md-none glass">
            {links.map(({ href, icon }) => (
                <Link
                    key={href}
                    href={href}
                    className={`mobile-nav-link ${pathname === href ? 'active' : ''}`}
                >
                    <i className={`fas ${icon}`}></i>
                </Link>
            ))}
        </nav>
    );
}