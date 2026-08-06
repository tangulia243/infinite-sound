import Link from 'next/link';

export const metadata = {
    title: 'Notre Studio',
    description: 'Studio d\'enregistrement professionnel : prise de son, mixage, mastering, réalisation de clips.',
};

export default function Studio() {
    const equipment = [
        { category: 'Enregistrement', items: ['Microphones professionnels', 'Préamplis haut de gamme', 'Interface audio numérique', 'Câblerie blindée'] },
        { category: 'Mixage & Mastering', items: ['Table de mixage numérique', 'Moniteurs de précision', 'Traitement acoustique', 'Plugins professionnels'] },
        { category: 'Instruments', items: ['Piano à queue', 'Guitares acoustiques', 'Batterie complète', 'Claviers MIDI'] },
        { category: 'Vidéo', items: ['Caméras 4K', 'Éclairage studio', 'Fond vert', 'Logiciels de montage'] },
    ];

    const services = [
        {
            icon: 'fa-microphone-alt',
            title: 'Enregistrement',
            desc: 'Prise de son professionnelle pour voix et instruments dans une cabine traitée acoustiquement.',
        },
        {
            icon: 'fa-sliders-h',
            title: 'Mixage',
            desc: 'Équilibrage, égalisation, compression et effets pour un rendu sonore optimal.',
        },
        {
            icon: 'fa-compact-disc',
            title: 'Mastering',
            desc: 'Finalisation du son pour une diffusion sur toutes les plateformes (streaming, CD, vinyle).',
        },
        {
            icon: 'fa-video',
            title: 'Réalisation de clips',
            desc: 'Production complète : scénario, tournage, montage et étalonnage professionnel.',
        },
        {
            icon: 'fa-broadcast-tower',
            title: 'Captation live',
            desc: 'Enregistrement multicanal de vos concerts et événements avec matériel mobile.',
        },
        {
            icon: 'fa-music',
            title: 'Production musicale',
            desc: 'Arrangements, composition, programmation et direction artistique de votre projet.',
        },
    ];

    const gallery = [
        '/img/studio/gallery1.jpg',
        '/img/studio/gallery2.jpg',
        '/img/studio/gallery3.jpg',
        '/img/studio/gallery4.jpg',
        '/img/studio/gallery5.jpg',
        '/img/studio/gallery6.jpg',
    ];

    // ===== ÉQUIPE STUDIO =====
    const studioTeam = [
        {
            name: 'Votre Nom',
            role: 'Ingénieur du Son Principal',
            image: '/img/members/founder.jpg',
            specialite: 'Mixage & Mastering',
            socials: { instagram: '#', linkedin: '#' },
        },
        {
            name: 'Tech Pro',
            role: 'Ingénieur du Son',
            image: '/img/members/musician.jpg',
            specialite: 'Enregistrement & Prise de son',
            socials: { instagram: '#' },
        },
        {
            name: 'Réalisateur Vision',
            role: 'Réalisateur Vidéo',
            image: '/img/members/singer.jpg',
            specialite: 'Clips & Captation live',
            socials: { instagram: '#', youtube: '#', vimeo: '#' },
        },
        {
            name: 'Assistant Studio',
            role: 'Assistant Ingénieur',
            image: '/img/members/musician.jpg',
            specialite: 'Édition & Post-production',
            socials: { instagram: '#' },
        },
    ];

    const techStack = [
        { name: 'Pro Tools', icon: 'fa-headphones' },
        { name: 'Logic Pro X', icon: 'fa-laptop' },
        { name: 'Ableton Live', icon: 'fa-wave-square' },
        { name: 'FL Studio', icon: 'fa-music' },
        { name: 'DaVinci Resolve', icon: 'fa-video' },
        { name: 'Adobe Premiere', icon: 'fa-film' },
    ];

    return (
        <>
            {/* Hero */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Espace professionnel
              </span>
                            <h1 className="hero-title mb-3">
                                Notre <span className="gold">Studio</span>
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Un espace entièrement dédié à la création musicale, équipé pour l&apos;enregistrement,
                                le mixage, le mastering et la production audiovisuelle.
                            </p>
                            <div className="d-flex gap-3 mt-4 flex-wrap">
                                <a href="#equipe" className="btn btn-gold">Voir l&apos;équipe</a>
                                <a href="#services" className="btn btn-outline-gold">Services</a>
                                <a href="#gallery" className="btn btn-outline-gold">Galerie</a>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-2">
                                <img
                                    src="/img/studio/studio-hero.jpg"
                                    alt="Studio Infinite Sound"
                                    className="w-100 rounded-3"
                                    style={{ height: 350, objectFit: 'cover' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== ÉQUIPE STUDIO ===== */}
            <section className="section-padding" style={{ background: 'var(--surface)' }} id="equipe">
                <div className="container">
                    <h2 className="section-title text-center mb-2">
                        L&apos;<span className="gold">Équipe</span> Technique
                    </h2>
                    <p className="text-center mb-5" style={{ color: 'var(--text-muted)' }}>
                        Les professionnels derrière la console et les caméras
                    </p>

                    {/* Membres */}
                    <div className="row g-4 mb-5">
                        {studioTeam.map((member, index) => (
                            <div className="col-md-6 col-lg-3" key={index}>
                                <div className="glass-card p-4 text-center h-100">
                                    <div className="mb-3">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="rounded-circle"
                                            width="100"
                                            height="100"
                                            style={{ objectFit: 'cover', border: '3px solid var(--gold)' }}
                                        />
                                    </div>
                                    <h6 className="mb-1">{member.name}</h6>
                                    <p className="mb-1" style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 600 }}>
                                        {member.role}
                                    </p>
                                    <p className="mb-3" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        {member.specialite}
                                    </p>
                                    <div className="d-flex justify-content-center gap-2">
                                        {member.socials.instagram && (
                                            <a href={member.socials.instagram} rel="noopener noreferrer" className="social-icon-mini" title="Instagram">
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                        )}
                                        {member.socials.youtube && (
                                            <a href={member.socials.youtube} rel="noopener noreferrer" className="social-icon-mini" title="YouTube">
                                                <i className="fab fa-youtube"></i>
                                            </a>
                                        )}
                                        {member.socials.linkedin && (
                                            <a href={member.socials.linkedin} rel="noopener noreferrer" className="social-icon-mini" title="LinkedIn">
                                                <i className="fab fa-linkedin-in"></i>
                                            </a>
                                        )}
                                        {member.socials.vimeo && (
                                            <a href={member.socials.vimeo} rel="noopener noreferrer" className="social-icon-mini" title="Vimeo">
                                                <i className="fab fa-vimeo-v"></i>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Technologies utilisées */}
                    <h3 className="text-center mb-4">
                        Technologies <span className="gold">utilisées</span>
                    </h3>
                    <div className="row g-3 justify-content-center">
                        {techStack.map((tech, index) => (
                            <div className="col-6 col-md-4 col-lg-2" key={index}>
                                <div className="glass-card p-3 text-center">
                                    <i className={`fas ${tech.icon} fa-2x mb-2`} style={{ color: 'var(--gold)' }}></i>
                                    <p className="mb-0" style={{ fontSize: '0.85rem', fontWeight: 500 }}>{tech.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Équipement */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Notre <span className="gold">équipement</span></h2>
                    <div className="row g-4">
                        {equipment.map((cat, index) => (
                            <div className="col-md-6 col-lg-3" key={index}>
                                <div className="glass-card p-4 h-100">
                                    <h5 className="mb-3" style={{ color: 'var(--gold)' }}>{cat.category}</h5>
                                    <ul className="list-unstyled mb-0">
                                        {cat.items.map((item, i) => (
                                            <li key={i} className="mb-2 d-flex align-items-center gap-2">
                                                <i className="fas fa-check-circle" style={{ color: 'var(--gold)', fontSize: '0.8rem' }}></i>
                                                <span style={{ fontSize: '0.9rem' }}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section-padding" style={{ background: 'var(--surface)' }} id="services">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Nos <span className="gold">prestations</span></h2>
                    <div className="row g-4">
                        {services.map((service, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <div className="glass-card p-4 h-100">
                                    <div className="d-flex align-items-start gap-3 mb-3">
                                        <i className={`fas ${service.icon} fa-2x`} style={{ color: 'var(--gold)' }}></i>
                                        <div>
                                            <h5 className="mb-1">{service.title}</h5>
                                            <span className="badge" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                        Sur devis
                      </span>
                                        </div>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{service.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Galerie */}
            <section className="section-padding" id="gallery">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Galerie <span className="gold">photos</span></h2>
                    <div className="row g-3">
                        {gallery.map((img, index) => (
                            <div className="col-6 col-md-4" key={index}>
                                <div className="glass-card overflow-hidden">
                                    <img
                                        src={img}
                                        alt={`Studio ${index + 1}`}
                                        className="w-100"
                                        style={{ height: 200, objectFit: 'cover', transition: 'transform 0.3s ease' }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding text-center" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="glass-card p-5">
                        <h2 className="section-title">Prêt à <span className="gold">créer</span> ?</h2>
                        <p className="lead mb-4" style={{ color: 'var(--text-muted)' }}>
                            Contactez-nous pour discuter de votre projet musical ou audiovisuel.
                        </p>
                        <Link href="/contact" className="btn btn-gold btn-lg">
                            <i className="fas fa-paper-plane me-2"></i>Demander un devis
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}