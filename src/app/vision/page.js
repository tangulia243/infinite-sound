import Link from 'next/link';

export const metadata = {
    title: 'Notre Vision',
    description: 'Découvrez l\'histoire, la mission et les valeurs d\'Infinite Sound.',
};

export default function Vision() {
    const values = [
        {
            icon: 'fa-pray',
            title: 'Spiritualité',
            desc: 'La musique comme passerelle entre la terre et le ciel, pour toucher les cœurs et élever les esprits.',
        },
        {
            icon: 'fa-star',
            title: 'Excellence',
            desc: 'Produire avec soin, dans le respect de l\'art et des artistes, pour offrir des œuvres intemporelles.',
        },
        {
            icon: 'fa-hand-holding-heart',
            title: 'Passion',
            desc: 'Chaque note est une prière, chaque harmonisation est un acte d\'amour pour la musique.',
        },
        {
            icon: 'fa-users',
            title: 'Communauté',
            desc: 'Rassembler chantres, musiciens et techniciens autour d\'un même élan créatif et spirituel.',
        },
        {
            icon: 'fa-lightbulb',
            title: 'Créativité',
            desc: 'Explorer de nouveaux sons, oser des arrangements audacieux pour un univers musical unique.',
        },
        {
            icon: 'fa-globe-africa',
            title: 'Impact',
            desc: 'Porter un message d\'espoir et de foi à travers le monde, bien au-delà de nos frontières.',
        },
    ];

    const timeline = [
        {
            year: '2024',
            title: 'La genèse',
            desc: 'Naissance de Infinite Sound. Écriture des 50 premiers titres et harmonisation complète du répertoire.',
        },
        {
            year: '2025',
            title: 'Le studio',
            desc: 'Mise en place du studio d\'enregistrement professionnel. Début des premières maquettes.',
        },
        {
            year: '2025',
            title: 'L\'orchestre',
            desc: 'Recrutement des chantres et musiciens. Premières répétitions et concerts.',
        },
        {
            year: '2026',
            title: 'Les sorties',
            desc: 'Lancement des premiers singles et clips. Distribution sur toutes les plateformes.',
        },
        {
            year: '2026',
            title: 'L\'album',
            desc: 'Production du premier album complet. Tournée de lancement.',
        },
    ];

    return (
        <>
            {/* Hero Vision */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Notre mission
              </span>
                            <h1 className="hero-title mb-3">
                                Notre <span className="gold">Vision</span>
                            </h1>
                            <p className="lead mb-4" style={{ color: 'var(--text-muted)', fontSize: '1.25rem', fontStyle: 'italic' }}>
                                « Connecter la terre au ciel par la musique. »
                            </p>
                            <p className="lead">
                                Infinite Sound est né d&apos;un cœur qui chante depuis l&apos;enfance. Chantre dans notre église,
                                auteur et compositeur de <strong>50 titres harmonisés</strong>, j&apos;ai ressenti l&apos;appel
                                à bâtir une maison de production qui ne se limite pas à la technique, mais qui élève les âmes.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-dove fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>De la terre au ciel</h5>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    Chaque note écrite est une prière, une connexion entre l&apos;humain et le divin.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Histoire */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 className="section-title text-center mb-5">L&apos;<span className="gold">histoire</span></h2>
                    <div className="row g-4">
                        {timeline.map((item, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <div className="glass-card p-4 h-100 position-relative">
                  <span
                      className="badge position-absolute top-0 start-50 translate-middle"
                      style={{ background: 'var(--gold)', color: '#0a0a0f' }}
                  >
                    {item.year}
                  </span>
                                    <div className="mt-3">
                                        <h5 className="mb-2">{item.title}</h5>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Valeurs */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Nos <span className="gold">valeurs</span></h2>
                    <div className="row g-4">
                        {values.map((value, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <div className="glass-card p-4 text-center h-100">
                                    <i className={`fas ${value.icon} fa-2x mb-3`} style={{ color: 'var(--gold)' }}></i>
                                    <h5 className="mb-2">{value.title}</h5>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{value.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Témoignage / Citation */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="glass-card p-5 text-center">
                        <i className="fas fa-quote-left fa-3x mb-3" style={{ color: 'var(--gold)' }}></i>
                        <blockquote className="lead mb-3" style={{ fontStyle: 'italic', fontSize: '1.3rem' }}>
                            La musique est le langage de l&apos;âme. Elle relie ce qui est visible à ce qui ne l&apos;est pas.
                        </blockquote>
                        <p className="mb-0" style={{ color: 'var(--gold)', fontWeight: 600 }}>
                            — Infinite Sound
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding text-center">
                <div className="container">
                    <h2 className="section-title mb-4">
                        Cette <span className="gold">vision</span> a besoin de vous
                    </h2>
                    <p className="lead mb-4" style={{ color: 'var(--text-muted)' }}>
                        Chanteurs, instrumentistes, techniciens : rejoignez Infinite Sound et participez à cette aventure.
                    </p>
                    <Link href="/orchestre" className="btn btn-gold btn-lg">
                        <i className="fas fa-handshake me-2"></i>Voir comment participer
                    </Link>
                </div>
            </section>
        </>
    );
}

