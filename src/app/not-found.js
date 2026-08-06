import Link from 'next/link';

export default function NotFound() {
    return (
        <section className="section-padding" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
            <div className="container text-center">
                <div className="glass-card p-5" style={{ maxWidth: 600, margin: '0 auto' }}>
                    <i className="fas fa-music fa-4x mb-4" style={{ color: 'var(--gold)' }}></i>
                    <h1 className="display-3 fw-bold mb-3">
                        <span className="gold">404</span>
                    </h1>
                    <h3 className="mb-3">Cette note n&apos;existe pas encore</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        La page que vous cherchez est introuvable. Peut-être n&apos;a-t-elle pas encore été écrite ?
                    </p>
                    <div className="d-flex gap-3 justify-content-center flex-wrap">
                        <Link href="/" className="btn btn-gold">
                            <i className="fas fa-home me-2"></i>Retour à l&apos;accueil
                        </Link>
                        <Link href="/contact" className="btn btn-outline-gold">
                            <i className="fas fa-paper-plane me-2"></i>Nous contacter
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}