import Link from 'next/link';
import CompositionsList from '@/components/CompositionsList';

export const metadata = {
    title: 'Notre Catalogue',
    description: '50 titres harmonisés prêts à prendre vie. Découvrez notre répertoire complet.',
    openGraph: {
        title: 'Notre Catalogue | Infinite Sound',
        description: '50 titres harmonisés prêts à prendre vie. Découvrez notre répertoire complet.',
    },
};

export default function Compositions() {
    return (
        <>
            {/* Hero */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                50 titres harmonisés
              </span>
                            <h1 className="hero-title mb-3">
                                Notre <span className="gold">Catalogue</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Un répertoire riche et varié, prêt à être enregistré et partagé avec le monde.
                                Chaque titre est une pièce unique de notre univers musical.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-book-open fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>Répertoire complet</h5>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    50 compositions originales entièrement harmonisées
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Liste interactive */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <CompositionsList />
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding text-center">
                <div className="container">
                    <div className="glass-card p-5">
                        <h2 className="section-title">
                            Vous voulez <span className="gold">enregistrer</span> ?
                        </h2>
                        <p className="lead mb-4" style={{ color: 'var(--text-muted)' }}>
                            Contactez-nous pour donner vie à ces compositions avec votre voix ou vos instruments.
                        </p>
                        <Link href="/contact" className="btn btn-gold btn-lg">
                            <i className="fas fa-paper-plane me-2"></i>Nous contacter
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}