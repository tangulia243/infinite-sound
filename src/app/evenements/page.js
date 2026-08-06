export const metadata = {
    title: 'Événements & Concerts',
    description: 'Retrouvez toutes les dates de concerts, événements et sorties d\'Infinite Sound.',
};

export default function Evenements() {
    const upcomingEvents = [
        {
            title: 'Concert de lancement - Album "Saint est ton nom"',
            date: '30 Juin 2026',
            heure: '18:00',
            lieu: 'Grand Théâtre, Kinshasa',
            type: 'Concert',
            description: 'Rejoignez-nous pour une soirée exceptionnelle de louange et de célébration avec l\'orchestre au complet.',
            billetterie: '#',
            image: '/img/albums/album4.jpg',
        },
        {
            title: 'Soirée Louange & Adoration',
            date: '15 Juillet 2026',
            heure: '19:00',
            lieu: 'Église La Compassion, Lubumbashi',
            type: 'Louange',
            description: 'Une soirée intime de louange avec le chœur Infinite Sound.',
            billetterie: '#',
            image: '/img/albums/album1.jpg',
        },
    ];

    const pastEvents = [
        {
            title: 'Concert de lancement EP "Debout"',
            date: '15 Février 2026',
            lieu: 'Centre Culturel, Kinshasa',
            type: 'Concert',
            image: '/img/albums/album3.jpg',
        },
        {
            title: 'Atelier d\'écriture musicale',
            date: '20 Novembre 2025',
            lieu: 'Studio Infinite Sound',
            type: 'Atelier',
            image: '/img/studio/studio-hero.jpg',
        },
    ];

    return (
        <>
            {/* Hero */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Live & Événements
              </span>
                            <h1 className="hero-title mb-3">
                                Nos <span className="gold">Événements</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Retrouvez toutes les dates de concerts, soirées de louange et événements spéciaux.
                                Venez vivre l&apos;expérience Infinite Sound en live !
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-calendar-alt fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>Prochain événement</h5>
                                <p className="fw-bold" style={{ color: 'var(--gold)' }}>30 Juin 2026</p>
                                <p style={{ color: 'var(--text-muted)' }}>Concert de lancement - Album</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Événements à venir */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 className="section-title text-center mb-5">
                        Événements <span className="gold">à venir</span>
                    </h2>
                    {upcomingEvents.length === 0 ? (
                        <div className="glass-card p-5 text-center">
                            <i className="fas fa-calendar-times fa-3x mb-3" style={{ color: 'var(--text-muted)' }}></i>
                            <h5>Aucun événement prévu pour le moment</h5>
                            <p style={{ color: 'var(--text-muted)' }}>Revenez bientôt ou abonnez-vous à notre newsletter.</p>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {upcomingEvents.map((event, index) => (
                                <div className="col-md-6" key={index}>
                                    <div className="glass-card overflow-hidden h-100">
                                        <div className="row g-0">
                                            <div className="col-md-5">
                                                <img
                                                    src={event.image}
                                                    alt={event.title}
                                                    className="w-100 h-100"
                                                    style={{ objectFit: 'cover', minHeight: 200 }}
                                                />
                                            </div>
                                            <div className="col-md-7 p-4">
                        <span className="badge mb-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                          {event.type}
                        </span>
                                                <h5 className="mb-2">{event.title}</h5>
                                                <p className="mb-1" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                    <i className="far fa-calendar me-2"></i>{event.date}
                                                </p>
                                                <p className="mb-1" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                    <i className="far fa-clock me-2"></i>{event.heure}
                                                </p>
                                                <p className="mb-3" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                    <i className="fas fa-map-marker-alt me-2"></i>{event.lieu}
                                                </p>
                                                <p style={{ color: 'var(--text)', fontSize: '0.9rem' }}>{event.description}</p>
                                                <a href={event.billetterie} className="btn btn-gold btn-sm mt-2">
                                                    <i className="fas fa-ticket-alt me-2"></i>Réserver
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Événements passés */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">
                        Événements <span className="gold">passés</span>
                    </h2>
                    <div className="row g-4">
                        {pastEvents.map((event, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <div className="glass-card overflow-hidden h-100">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-100"
                                        style={{ height: 180, objectFit: 'cover', filter: 'grayscale(50%)' }}
                                    />
                                    <div className="p-3">
                    <span className="badge mb-2" style={{ background: 'var(--glass-bg)', color: 'var(--text)' }}>
                      {event.type}
                    </span>
                                        <h6 className="mb-1">{event.title}</h6>
                                        <p className="mb-0" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                            <i className="far fa-calendar me-2"></i>{event.date}
                                        </p>
                                        <p className="mb-0" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                            <i className="fas fa-map-marker-alt me-2"></i>{event.lieu}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}