export const metadata = {
    title: 'Presse & Media Kit',
    description: 'Ressources presse, photos HD, biographie et logos d\'Infinite Sound.',
};

export default function Presse() {
    const pressReleases = [
        {
            title: 'Infinite Sound annonce son premier album',
            date: '15 Janvier 2026',
            type: 'Communiqué de presse',
            download: '#',
        },
        {
            title: 'Lancement du studio d\'enregistrement Infinite Sound',
            date: '10 Avril 2025',
            type: 'Communiqué de presse',
            download: '#',
        },
    ];

    const pressMentions = [
        {
            media: 'Gospel Magazine',
            title: '"Un nouveau souffle dans la musique gospel congolaise"',
            date: 'Mars 2026',
            link: '#',
        },
        {
            media: 'Radio Okapi',
            title: 'Interview : Infinite Sound, entre terre et ciel',
            date: 'Février 2026',
            link: '#',
        },
        {
            media: 'Music In Africa',
            title: 'Les 10 artistes gospel à suivre en 2026',
            date: 'Janvier 2026',
            link: '#',
        },
    ];

    const downloads = [
        { name: 'Logo - Version claire (PNG)', file: '/img/logo-dark.png', size: '250 KB' },
        { name: 'Logo - Version sombre (PNG)', file: '/img/logo-light.png', size: '250 KB' },
        { name: 'Photo du fondateur (HD)', file: '/img/members/founder.jpg', size: '2.5 MB' },
        { name: 'Photo du studio (HD)', file: '/img/studio/studio-hero.jpg', size: '3.1 MB' },
        { name: 'Photo de l\'orchestre (HD)', file: '/img/albums/album4.jpg', size: '4.2 MB' },
        { name: 'Pochette - Single "Lumière du matin"', file: '/img/albums/album1.jpg', size: '1.8 MB' },
        { name: 'Pochette - EP "Debout"', file: '/img/albums/album3.jpg', size: '2.0 MB' },
        { name: 'Biographie officielle (PDF)', file: '#', size: '500 KB' },
        { name: 'Fiche technique (PDF)', file: '#', size: '300 KB' },
    ];

    return (
        <>
            {/* Hero */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Ressources
              </span>
                            <h1 className="hero-title mb-3">
                                Presse & <span className="gold">Media Kit</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Retrouvez tous les éléments nécessaires pour parler d&apos;Infinite Sound :
                                logos, photos HD, biographie et contacts presse.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-camera-retro fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>Contact Presse</h5>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                    <i className="fas fa-envelope me-2"></i>presse@infinitesound.com
                                </p>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    <i className="fas fa-phone me-2"></i>+243 XX XXX XX XX
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Téléchargements */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 className="section-title text-center mb-5">
                        <span className="gold">Téléchargements</span>
                    </h2>
                    <div className="row g-4">
                        {downloads.map((item, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <a href={item.file} download className="text-decoration-none">
                                    <div className="glass-card p-4 d-flex align-items-center gap-3">
                                        <div
                                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                            style={{
                                                width: 48,
                                                height: 48,
                                                background: 'var(--gold)',
                                                color: '#0a0a0f',
                                            }}
                                        >
                                            <i className="fas fa-download"></i>
                                        </div>
                                        <div className="flex-grow-1">
                                            <h6 className="mb-1" style={{ color: 'var(--text)' }}>{item.name}</h6>
                                            <small style={{ color: 'var(--text-muted)' }}>{item.size}</small>
                                        </div>
                                        <i className="fas fa-chevron-right" style={{ color: 'var(--text-muted)' }}></i>
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Communiqués de presse */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">
                        Communiqués de <span className="gold">presse</span>
                    </h2>
                    <div className="row g-4">
                        {pressReleases.map((item, index) => (
                            <div className="col-md-6" key={index}>
                                <div className="glass-card p-4">
                  <span className="badge mb-2" style={{ background: 'var(--gold)', color: '#0a0a0f', fontSize: '0.75rem' }}>
                    {item.type}
                  </span>
                                    <h5 className="mb-2">{item.title}</h5>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{item.date}</p>
                                    <a href={item.download} className="btn btn-outline-gold btn-sm">
                                        <i className="fas fa-download me-2"></i>Télécharger le PDF
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ils parlent de nous */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 className="section-title text-center mb-5">
                        Ils <span className="gold">parlent</span> de nous
                    </h2>
                    <div className="row g-4">
                        {pressMentions.map((item, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                                    <div className="glass-card p-4 h-100">
                                        <div className="d-flex align-items-center gap-2 mb-3">
                                            <i className="fas fa-newspaper" style={{ color: 'var(--gold)' }}></i>
                                            <span style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem' }}>
                        {item.media}
                      </span>
                                        </div>
                                        <p className="mb-2 fst-italic" style={{ color: 'var(--text)' }}>
                                            &ldquo;{item.title}&rdquo;
                                        </p>
                                        <small style={{ color: 'var(--text-muted)' }}>{item.date}</small>
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Biographie */}
            <section className="section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <h2 className="section-title mb-4">Biographie <span className="gold">officielle</span></h2>
                            <div style={{ lineHeight: 1.8, color: 'var(--text)' }}>
                                <p>
                                    <strong>Infinite Sound</strong> est un orchestre et une maison de production fondé en 2024,
                                    porté par la vision de « connecter la terre au ciel par la musique ».
                                </p>
                                <p>
                                    Né du cœur d&apos;un chantre, auteur et compositeur passionné, Infinite Sound rassemble
                                    aujourd&apos;hui des talents vocaux et instrumentaux autour d&apos;un répertoire de
                                    <strong> 50 titres harmonisés</strong>.
                                </p>
                                <p>
                                    Avec son studio d&apos;enregistrement professionnel, Infinite Sound produit de la musique
                                    gospel contemporaine aux influences africaines et internationales. L&apos;orchestre se produit
                                    lors de concerts et événements, portant un message d&apos;espoir et de foi.
                                </p>
                            </div>
                            <a href="#" className="btn btn-outline-gold mt-3" download>
                                <i className="fas fa-download me-2"></i>Télécharger la biographie complète (PDF)
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}