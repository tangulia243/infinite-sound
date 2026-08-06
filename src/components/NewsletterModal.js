'use client';
import { useState, useEffect } from 'react';

export default function NewsletterModal() {
    const [show, setShow] = useState(false);
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const closed = sessionStorage.getItem('newsletter-closed');
            if (!closed) setShow(true);
        }, 10000);
        return () => clearTimeout(timer);
    }, []);

    const close = () => {
        setShow(false);
        sessionStorage.setItem('newsletter-closed', 'true');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(close, 2000);
    };

    if (!show) return null;

    return (
        <div className="modal-overlay" onClick={close}>
            <div className="glass-card p-4 p-md-5 text-center" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 500, margin: '20px' }}>
                <button className="btn-close-custom" onClick={close}>
                    <i className="fas fa-times"></i>
                </button>
                {submitted ? (
                    <>
                        <i className="fas fa-check-circle fa-3x mb-3" style={{ color: 'var(--gold)' }}></i>
                        <h5>Merci !</h5>
                        <p style={{ color: 'var(--text-muted)' }}>Vous recevrez nos actualités très bientôt.</p>
                    </>
                ) : (
                    <>
                        <i className="fas fa-paper-plane fa-3x mb-3" style={{ color: 'var(--gold)' }}></i>
                        <h5>Restez connecté</h5>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                            Inscrivez-vous à notre newsletter pour suivre nos actualités, sorties et événements.
                        </p>
                        <form onSubmit={handleSubmit} className="d-flex gap-2 mt-3">
                            <input
                                type="email"
                                className="form-control glass-input"
                                placeholder="Votre email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn btn-gold" style={{ whiteSpace: 'nowrap' }}>
                                S&apos;inscrire
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}