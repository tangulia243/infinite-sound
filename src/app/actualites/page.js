import Link from 'next/link';

export const metadata = {
    title: 'Actualités',
    description: 'Les dernières nouvelles, sorties et événements d\'Infinite Sound.',
};

export default function Actualites() {
    const articles = [
        {
            slug: 'lancement-single-lumiere-du-matin',
            title: 'Sortie du single "Lumière du matin"',
            date: '15 Mars 2025',
            category: 'Sortie',
            image: '/img/albums/album1.jpg',
            excerpt: 'Notre premier single est enfin disponible sur toutes les plateformes. Découvrez l\'histoire derrière ce titre qui marque le début de l\'aventure Infinite Sound.',
            author: 'Infinite Sound',
            tags: ['single', 'sortie', 'spotify', 'apple music'],
        },
        {
            slug: 'ouverture-studio-enregistrement',
            title: 'Notre studio d\'enregistrement ouvre ses portes',
            date: '10 Avril 2025',
            category: 'Studio',
            image: '/img/studio/studio-hero.jpg',
            excerpt: 'Après des mois de travaux, notre studio professionnel est prêt à accueillir vos projets musicaux. Visite guidée de nos installations.',
            author: 'Infinite Sound',
            tags: ['studio', 'enregistrement', 'équipement'],
        },
        {
            slug: 'recrutement-orchestre-2025',
            title: 'L\'orchestre Infinite Sound recrute !',
            date: '1 Mai 2025',
            category: 'Orchestre',
            image: '/img/albums/album4.jpg',
            excerpt: 'Nous recherchons des chantres, musiciens et techniciens pour rejoindre notre collectif. Auditions ouvertes ce mois-ci.',
            author: 'Infinite Sound',
            tags: ['orchestre', 'recrutement', 'auditions'],
        },
        {
            slug: 'concert-lancement-juin-2025',
            title: 'Concert de lancement le 30 Juin 2025',
            date: '20 Mai 2025',
            category: 'Événement',
            image: '/img/albums/album3.jpg',
            excerpt: 'Rejoignez-nous pour notre premier concert officiel ! Une soirée de louange et de célébration avec l\'orchestre au complet.',
            author: 'Infinite Sound',
            tags: ['concert', 'événement', 'live'],
        },
        {
            slug: 'ep-debout-disponible',
            title: 'L\'EP "Debout" est disponible',
            date: '10 Janvier 2026',
            category: 'Sortie',
            image: '/img/albums/album3.jpg',
            excerpt: '4 titres puissants sur le thème de la résilience. Un an de travail pour aboutir à cet EP qui marque un tournant dans notre production.',
            author: 'Infinite Sound',
            tags: ['ep', 'sortie', 'spotify'],
        },
        {
            slug: 'collaboration-artiste-international',
            title: 'Une collaboration internationale en préparation',
            date: '5 Février 2026',
            category: 'Annonce',
            image: '/img/albums/album4.jpg',
            excerpt: 'Infinite Sound prépare une collaboration avec un artiste gospel international. Plus de détails très bientôt...',
            author: 'Infinite Sound',
            tags: ['collaboration', 'annonce', 'international'],
        },
    ];

    const categories = ['Tous', 'Sortie', 'Studio', 'Orchestre', 'Événement', 'Annonce'];

    return (
        <>
            {/* Hero */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Restez informé
              </span>
                            <h1 className="hero-title mb-3">
                                Nos <span className="gold">Actualités</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Les dernières nouvelles, sorties musicales, événements et annonces d&apos;Infinite Sound.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-newspaper fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>Newsletter</h5>
                                <p style={{ color: 'var(--text-muted)' }}>Recevez nos actualités directement par email</p>
                                <div className="d-flex gap-2 mt-3">
                                    <input type="email" className="form-control glass-input" placeholder="Votre email" />
                                    <button className="btn btn-gold" style={{ whiteSpace: 'nowrap' }}>S&apos;abonner</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grille d'articles */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    {/* Filtres catégories */}
                    <div className="d-flex justify-content-center gap-2 flex-wrap mb-5">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className="btn btn-sm"
                                style={{
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    borderRadius: '50px',
                                    padding: '8px 20px',
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Articles */}
                    <div className="row g-4">
                        {articles.map((article, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <Link href={`/actualites/${article.slug}`} className="text-decoration-none">
                                    <div className="glass-card overflow-hidden h-100" style={{ transition: 'transform 0.3s ease' }}>
                                        {/* Image */}
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="w-100"
                                            style={{ height: 200, objectFit: 'cover' }}
                                        />
                                        {/* Contenu */}
                                        <div className="p-4">
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="badge" style={{ background: 'var(--gold)', color: '#0a0a0f', fontSize: '0.75rem' }}>
                          {article.category}
                        </span>
                                                <small style={{ color: 'var(--text-muted)' }}>{article.date}</small>
                                            </div>
                                            <h5 className="mb-2" style={{ color: 'var(--text)' }}>{article.title}</h5>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                                {article.excerpt}
                                            </p>
                                            <div className="d-flex justify-content-between align-items-center mt-3">
                                                <div className="d-flex gap-1">
                                                    {article.tags.slice(0, 3).map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="badge"
                                                            style={{
                                                                background: 'var(--glass-bg)',
                                                                color: 'var(--text-muted)',
                                                                fontSize: '0.7rem',
                                                            }}
                                                        >
                              #{tag}
                            </span>
                                                    ))}
                                                </div>
                                                <span style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 600 }}>
                          Lire plus <i className="fas fa-arrow-right ms-1"></i>
                        </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="d-flex justify-content-center gap-2 mt-5">
                        <button className="btn btn-gold" disabled>1</button>
                        <button className="btn" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--text)' }}>2</button>
                        <button className="btn" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--text)' }}>
                            <i className="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}