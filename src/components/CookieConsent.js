'use client';
import { useState, useEffect } from 'react';

export default function CookieConsent() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const consented = localStorage.getItem('cookie-consent');
        if (!consented) setShow(true);
    }, []);

    const accept = () => {
        localStorage.setItem('cookie-consent', 'true');
        setShow(false);
    };

    if (!show) return null;

    return (
        <div className="cookie-banner glass-card p-3">
            <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                <p className="mb-0" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Ce site utilise des cookies pour améliorer votre expérience.
                    <a href="#" style={{ color: 'var(--gold)', marginLeft: '4px' }}>En savoir plus</a>
                </p>
                <button className="btn btn-gold btn-sm" onClick={accept}>
                    Accepter
                </button>
            </div>
        </div>
    );
}