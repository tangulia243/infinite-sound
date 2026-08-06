import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer pt-5 pb-3">
            <div className="container">
                <div className="row g-4">
                    {/* Colonne 1 - À propos */}
                    <div className="col-lg-4 col-md-6">
                        <h5 className="mb-3" style={{ color: 'var(--gold)' }}>Infinite Sound</h5>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textAlign: 'justify' }}>
                            Orchestre & Maison de Production, Studio Semi Professionnel d&apos;enregistrement, réalisation de clips
                            et captation live.
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textAlign: 'justify', fontStyle: "italic"}}>« Connecter la terre au ciel par la musique. »</p>
                    </div>

                    {/* Colonne 2 - Navigation */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="mb-3">Navigation</h6>
                        <ul className="list-unstyled">
                            {[
                                { href: '/', label: 'Accueil' },
                                { href: '/vision', label: 'Vision' },
                                { href: '/studio', label: 'Studio' },
                                { href: '/orchestre', label: 'Orchestre' },
                                { href: '/compositions', label: 'Œuvres' },
                                { href: '/contact', label: 'Contact' },
                                { href: '/actualites', label: 'Actualités' },
                                { href: '/evenements', label: 'Événements' },
                                { href: '/presse', label: 'Presse' },
                            ].map(({ href, label }) => (
                                <li key={href} className="mb-2">
                                    <Link href={href} style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s' }}>
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Colonne 3 - Services */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="mb-3">Services</h6>
                        <ul className="list-unstyled">
                            {['Studio', 'Production', 'Clips', 'Live'].map(service => (
                                <li key={service} className="mb-2">
                                    <Link href="/studio" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Colonne 4 - Contact & Réseaux */}
                    <div className="col-lg-4 col-md-6">
                        <h6 className="mb-3">Suivez-nous</h6>
                        <div className="d-flex gap-3 mb-4">
                            {[
                                { icon: 'fa-instagram', href: '#', label: 'Instagram' },
                                { icon: 'fa-youtube', href: '#', label: 'YouTube' },
                                { icon: 'fa-facebook', href: '#', label: 'Facebook' },
                                { icon: 'fa-tiktok', href: '#', label: 'TikTok' },
                                { icon: 'fa-spotify', href: '#', label: 'Spotify' },
                                { icon: 'fa-apple', href: '#', label: 'Apple Music' },
                            ].map(({ icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="d-flex align-items-center justify-content-center rounded-circle"
                                    style={{
                                        width: 40,
                                        height: 40,
                                        background: 'var(--glass-bg)',
                                        border: '1px solid var(--glass-border)',
                                        color: 'var(--text-muted)',
                                        textDecoration: 'none',
                                        transition: 'all 0.3s ease',
                                    }}
                                    title={label}
                                >
                                    <i className={`fab ${icon}`}></i>
                                </a>
                            ))}
                        </div>
                        <h6 className="mb-3">Newsletter</h6>
                        <div className="d-flex gap-2">
                            <input
                                type="email"
                                className="form-control glass-input"
                                placeholder="Votre email"
                                style={{ flex: 1 }}
                            />
                            <button className="btn btn-gold" style={{ whiteSpace: 'nowrap' }}>
                                S&apos;abonner
                            </button>
                        </div>
                    </div>
                    {/* LEGAL */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="mb-3">Légal</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link href="/mentions-legales" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                                    Mentions légales
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/presse" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                                    Presse
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Ligne de séparation */}
                <hr style={{ borderColor: 'var(--glass-border)', margin: '30px 0 20px' }} />

                {/* Copyright */}
                <div className="row">
                    <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                        <p className="mb-0" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            &copy; {currentYear} Infinite Sound. Tous droits réservés.
                        </p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <Link href="/contact" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: '0.9rem' }}>
                            Contactez-nous
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}