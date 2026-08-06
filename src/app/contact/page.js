import ContactForm from '@/components/ContactForm';

export const metadata = {
    title: 'Contactez-nous',
    description: 'Contactez Infinite Sound pour vos projets musicaux, devis studio ou collaborations.',
};

export default function Contact() {
    const infos = [
        {
            icon: 'fa-envelope',
            title: 'Email',
            value: 'infinitesound243@gmail.com',
            link: 'mailto:infinitesound@gmail.com',
        },
        {
            icon: 'fa-phone',
            title: 'Téléphone',
            value: '+243 838 755 731',
            link: 'tel:+243838755731',
        },
        {
            icon: 'fa-map-marker-alt',
            title: 'Studio',
            value: 'Kisangani, République Démocratique du Congo.',
            link: 'Kisangani, RDC',
        },
        {
            icon: 'fa-clock',
            title: 'Disponibilité',
            value: 'Lun - Sam : 9h - 18h',
            link: '#',
        },
    ];

    return (
        <>
            {/* Hero Contact */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Parlons ensemble
              </span>
                            <h1 className="hero-title mb-3">
                                Contactez-<span className="gold">nous</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Vous avez un projet musical, une question ou souhaitez collaborer avec Infinite Sound ?
                                Remplissez le formulaire ci-dessous et nous vous répondrons rapidement.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-paper-plane fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>À votre écoute</h5>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    Nous répondons sous 24 à 48 heures
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Infos + Formulaire */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="row g-5">
                        {/* Informations de contact */}
                        <div className="col-lg-4">
                            <h3 className="mb-4">Nos <span className="gold">coordonnées</span></h3>
                            <div className="d-flex flex-column gap-3 mb-4">
                                {infos.map((info, index) => (
                                    <a
                                        key={index}
                                        href={info.link}
                                        className="glass-card p-3 d-flex align-items-center gap-3 text-decoration-none"
                                        style={{ color: 'var(--text)' }}
                                    >
                                        <div
                                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                            style={{
                                                width: 48,
                                                height: 48,
                                                background: 'var(--gold)',
                                                color: '#0a0a0f',
                                            }}
                                        >
                                            <i className={`fas ${info.icon}`}></i>
                                        </div>
                                        <div>
                                            <small style={{ color: 'var(--text-muted)' }}>{info.title}</small>
                                            <p className="mb-0 fw-semibold">{info.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* Réseaux sociaux */}
                            <h5 className="mb-3">Suivez-nous</h5>
                            <div className="d-flex gap-2 flex-wrap">
                                {[
                                    { icon: 'fa-instagram', label: 'Instagram', href: '#', rel: "noopener noreferrer" },
                                    { icon: 'fa-youtube', label: 'YouTube', href: '#', rel: "noopener noreferrer" },
                                    { icon: 'fa-facebook', label: 'Facebook', href: '#', rel: "noopener noreferrer" },
                                    { icon: 'fa-tiktok', label: 'TikTok', href: '#', rel: "noopener noreferrer"},
                                    { icon: 'fa-spotify', label: 'Spotify', href: '#', rel: "noopener noreferrer" },
                                    { icon: 'fa-apple', label: 'Apple Music', href: '#', rel: "noopener noreferrer" },
                                ].map(({ icon, label, href }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{
                                            width: 44,
                                            height: 44,
                                            background: 'var(--glass-bg)',
                                            border: '1px solid var(--glass-border)',
                                            color: 'var(--text-muted)',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease',
                                        }}
                                        title={label}
                                    >
                                        <i className={`fab ${icon}`}></i>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Formulaire */}
                        <div className="col-lg-8">
                            <h3 className="mb-4">Envoyez-nous un <span className="gold">message</span></h3>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ rapide */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Questions <span className="gold">fréquentes</span></h2>
                    <div className="row g-4">
                        {[
                            { q: 'Quels sont vos tarifs ?', r: 'Nos tarifs varient selon le projet. Contactez-nous pour un devis personnalisé.' },
                            { q: 'Puis-je visiter le studio ?', r: 'Bien sûr ! Prenez rendez-vous et nous vous ferons visiter avec plaisir.' },
                            { q: 'Travaillez-vous avec des artistes débutants ?', r: 'Absolument. Nous accompagnons les talents à chaque étape de leur développement.' },
                            { q: 'Quel est le délai pour un enregistrement ?', r: 'Cela dépend du projet, mais comptez en moyenne 2 à 4 semaines pour un single.' },
                        ].map((faq, index) => (
                            <div className="col-md-6" key={index}>
                                <div className="glass-card p-4 h-100">
                                    <h6 className="mb-2" style={{ color: 'var(--gold)' }}>
                                        <i className="fas fa-question-circle me-2"></i>{faq.q}
                                    </h6>
                                    <p className="mb-0" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                        {faq.r}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}