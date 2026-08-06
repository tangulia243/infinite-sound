'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
    useEffect(() => {
        console.error('Erreur:', error);
    }, [error]);

    return (
        <section className="section-padding" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
            <div className="container text-center">
                <div className="glass-card p-5" style={{ maxWidth: 600, margin: '0 auto' }}>
                    <i className="fas fa-exclamation-triangle fa-4x mb-4" style={{ color: 'var(--gold)' }}></i>
                    <h1 className="display-4 fw-bold mb-3">Oups !</h1>
                    <h3 className="mb-3">Quelque chose s&apos;est mal passé</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Une erreur inattendue est survenue. Veuillez réessayer.
                    </p>
                    <div className="d-flex gap-3 justify-content-center flex-wrap">
                        <button onClick={reset} className="btn btn-gold">
                            <i className="fas fa-redo me-2"></i>Réessayer
                        </button>
                        <Link href="/" className="btn btn-outline-gold">
                            <i className="fas fa-home me-2"></i>Accueil
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}