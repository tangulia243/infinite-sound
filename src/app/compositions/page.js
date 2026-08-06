import Link from 'next/link';
import CompositionsList from '@/components/CompositionsList';
import DiscographySection from '@/components/DiscographySection';

export const metadata = {
    title: 'Notre Catalogue',
    description: '50 titres harmonisés prêts à prendre vie. Découvrez notre répertoire complet et notre discographie.',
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
                                Notre <span className="gold">Musique</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Un répertoire riche et varié, des singles aux albums, chaque titre est une pièce unique
                                de notre univers musical. Cliquez sur un album pour découvrir son histoire.
                            </p>
                            <div className="d-flex gap-3 mt-4">
                                <a href="#catalogue" className="btn btn-gold">
                                    <i className="fas fa-list me-2"></i>Catalogue complet
                                </a>
                                <a href="#discography" className="btn btn-outline-gold">
                                    <i className="fas fa-compact-disc me-2"></i>Discographie
                                </a>
                            </div>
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

            {/* ===== CATALOGUE (Titres filtrés) ===== */}
            <section className="section-padding" style={{ background: 'var(--surface)' }} id="catalogue">
                <div className="container">
                    <h2 className="section-title text-center mb-5">
                        Catalogue <span className="gold">complet</span>
                    </h2>
                    <CompositionsList />
                </div>
            </section>

            {/* ===== DISCOGRAPHIE ===== */}
            <section className="section-padding" id="discography">
                <div className="container">
                    <h2 className="section-title text-center mb-2">
                        Notre <span className="gold">Discographie</span>
                    </h2>
                    <p className="text-center mb-5" style={{ color: 'var(--text-muted)' }}>
                        Singles, EPs et Albums : cliquez sur une pochette pour découvrir l&apos;histoire derrière chaque projet
                    </p>
                    <DiscographySection />
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding text-center" style={{ background: 'var(--surface)' }}>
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