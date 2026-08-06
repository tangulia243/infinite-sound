import Link from 'next/link';
import OrchestreForm from '@/components/OrchestreForm';

export const metadata = {
    title: "Rejoindre l'Orchestre",
    description: 'Chantres, musiciens, techniciens : candidatez pour rejoindre l\'orchestre Infinite Sound.',
};

export default function Orchestre() {
    const roles = [
        {
            icon: 'fa-microphone-alt',
            title: 'Chantres',
            desc: 'Soprano, Alto, Ténor, Baryton. Vous avez une voix et un cœur pour la louange ? Rejoignez-nous.',
            requirements: ['Expérience en chant choral souhaitée', 'Capacité à suivre une partition', 'Présence scénique'],
        },
        {
            icon: 'fa-guitar',
            title: 'Instrumentistes',
            desc: 'Piano, guitare, basse, batterie, cuivres, cordes. Tous les instruments sont les bienvenus.',
            requirements: ['Maîtrise de votre instrument', 'Lecture de partitions ou grilles d\'accords', 'Esprit d\'équipe'],
        },
        {
            icon: 'fa-sliders-h',
            title: 'Techniciens',
            desc: 'Son, lumière, vidéo. Les coulisses sont aussi importantes que la scène.',
            requirements: ['Connaissances techniques audio/vidéo', 'Disponibilité pour les événements', 'Rigueur et réactivité'],
        },
        {
            icon: 'fa-video',
            title: 'Réalisateurs',
            desc: 'Cadreurs, monteurs, motion designers pour nos clips et captations.',
            requirements: ['Maîtrise des logiciels de montage', 'Créativité visuelle', 'Portfolio à présenter'],
        },
    ];

    const steps = [
        { step: '1', icon: 'fa-file-alt', title: 'Remplissez le formulaire', desc: 'Partagez vos informations et votre motivation.' },
        { step: '2', icon: 'fa-envelope', title: 'Nous vous contactons', desc: 'Un échange téléphonique ou visio pour faire connaissance.' },
        { step: '3', icon: 'fa-music', title: 'Audition', desc: 'Une rencontre musicale pour entendre votre talent.' },
        { step: '4', icon: 'fa-handshake', title: 'Intégration', desc: 'Bienvenue dans l\'orchestre Infinite Sound !' },
    ];

    // ===== ÉQUIPE ORCHESTRE =====
    const orchestreTeam = [
        {
            name: 'Votre Nom',
            role: 'Chef d\'Orchestre, Fondateur',
            image: '/img/members/founder.jpg',
            voice: 'Ténor',
            socials: { instagram: '#', youtube: '#', spotify: '#' },
        },
        {
            name: 'Voix Céleste',
            role: 'Chantre Lead',
            image: '/img/members/singer.jpg',
            voice: 'Soprano',
            socials: { instagram: '#', tiktok: '#' },
        },
        {
            name: 'Musicien Talent',
            role: 'Pianiste Principal',
            image: '/img/members/musician.jpg',
            voice: 'Piano / Clavier',
            socials: { instagram: '#', youtube: '#' },
        },
        {
            name: 'Voix d\'Or',
            role: 'Chantre',
            image: '/img/members/singer.jpg',
            voice: 'Alto',
            socials: { instagram: '#' },
        },
        {
            name: 'Rythme Sacré',
            role: 'Batteur',
            image: '/img/members/musician.jpg',
            voice: 'Batterie / Percussions',
            socials: { instagram: '#', youtube: '#' },
        },
        {
            name: 'Cordes Célestes',
            role: 'Guitariste',
            image: '/img/members/musician.jpg',
            voice: 'Guitare Lead',
            socials: { instagram: '#', tiktok: '#' },
        },
    ];

    const postesOuverts = [
        { poste: 'Chantre (Basse)', urgent: true },
        { poste: 'Chantre (Ténor)', urgent: true },
        { poste: 'Bassiste', urgent: false },
        { poste: 'Claviériste', urgent: false },
        { poste: 'Choriste (Soprano)', urgent: false },
        { poste: 'Technicien Son', urgent: true },
    ];

    return (
        <>
            {/* Hero */}
            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Recrutement ouvert
              </span>
                            <h1 className="hero-title mb-3">
                                L&apos;<span className="gold">Orchestre</span> s&apos;éveille
                            </h1>
                            <p className="lead" style={{ color: 'var(--text-muted)' }}>
                                Nous recherchons des talents passionnés pour former un collectif unique,
                                porté par la foi et l&apos;excellence musicale.
                            </p>
                            <a href="#equipe" className="btn btn-gold mt-3 me-3">
                                <i className="fas fa-users me-2"></i>Voir l&apos;équipe
                            </a>
                            <a href="#candidature" className="btn btn-outline-gold mt-3">
                                <i className="fas fa-paper-plane me-2"></i>Candidater
                            </a>
                        </div>
                        <div className="col-lg-5">
                            <div className="glass-card p-5 text-center">
                                <i className="fas fa-users fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                                <h5>Rejoignez l&apos;aventure</h5>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    Chantres, musiciens, techniciens : votre place est ici.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== ÉQUIPE DE L'ORCHESTRE ===== */}
            <section className="section-padding" style={{ background: 'var(--surface)' }} id="equipe">
                <div className="container">
                    <h2 className="section-title text-center mb-2">
                        L&apos;<span className="gold">Équipe</span> Orchestre
                    </h2>
                    <p className="text-center mb-5" style={{ color: 'var(--text-muted)' }}>
                        Les voix et instruments qui donnent vie à Infinite Sound
                    </p>

                    {/* Membres actuels */}
                    <div className="row g-4 mb-5">
                        {orchestreTeam.map((member, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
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
                                        {member.voice}
                                    </p>
                                    <div className="d-flex justify-content-center gap-2">
                                        {member.socials.instagram && (
                                            <a href={member.socials.instagram} className="social-icon-mini" title="Instagram">
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                        )}
                                        {member.socials.youtube && (
                                            <a href={member.socials.youtube} className="social-icon-mini" title="YouTube">
                                                <i className="fab fa-youtube"></i>
                                            </a>
                                        )}
                                        {member.socials.spotify && (
                                            <a href={member.socials.spotify} className="social-icon-mini" title="Spotify">
                                                <i className="fab fa-spotify"></i>
                                            </a>
                                        )}
                                        {member.socials.tiktok && (
                                            <a href={member.socials.tiktok} className="social-icon-mini" title="TikTok">
                                                <i className="fab fa-tiktok"></i>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Postes ouverts */}
                    <h3 className="text-center mb-4">
                        Postes <span className="gold">ouverts</span>
                    </h3>
                    <div className="row g-3">
                        {postesOuverts.map((item, index) => (
                            <div className="col-md-4 col-lg-3" key={index}>
                                <div className="glass-card p-3 d-flex align-items-center gap-3">
                                    {item.urgent && (
                                        <span className="badge" style={{ background: '#dc3545', color: '#fff', fontSize: '0.7rem' }}>
                      Urgent
                    </span>
                                    )}
                                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{item.poste}</span>
                                    <i className="fas fa-user-plus ms-auto" style={{ color: 'var(--gold)' }}></i>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <a href="#candidature" className="btn btn-gold">
                            <i className="fas fa-paper-plane me-2"></i>Postuler maintenant
                        </a>
                    </div>
                </div>
            </section>

            {/* Rôles */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Profils <span className="gold">recherchés</span></h2>
                    <div className="row g-4">
                        {roles.map((role, index) => (
                            <div className="col-md-6 col-lg-3" key={index}>
                                <div className="glass-card p-4 h-100">
                                    <i className={`fas ${role.icon} fa-2x mb-3`} style={{ color: 'var(--gold)' }}></i>
                                    <h5 className="mb-2">{role.title}</h5>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                        {role.desc}
                                    </p>
                                    <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                                        <small style={{ color: 'var(--gold)', fontWeight: 600 }}>Prérequis :</small>
                                        <ul className="list-unstyled mt-1 mb-0">
                                            {role.requirements.map((req, i) => (
                                                <li key={i} className="mb-1 d-flex align-items-center gap-2">
                                                    <i className="fas fa-circle" style={{ color: 'var(--gold)', fontSize: '0.3rem' }}></i>
                                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{req}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Processus */}
            <section className="section-padding" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 className="section-title text-center mb-5">Comment <span className="gold">postuler</span></h2>
                    <div className="row g-4">
                        {steps.map((item, index) => (
                            <div className="col-6 col-lg-3" key={index}>
                                <div className="text-center">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3"
                                        style={{
                                            width: 80,
                                            height: 80,
                                            background: 'var(--glass-bg)',
                                            border: '2px solid var(--gold)',
                                        }}
                                    >
                                        <i className={`fas ${item.icon} fa-2x`} style={{ color: 'var(--gold)' }}></i>
                                    </div>
                                    <h6 className="mb-1">{item.title}</h6>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Formulaire */}
            <section className="section-padding" id="candidature">
                <div className="container">
                    <h2 className="section-title text-center mb-5">Formulaire de <span className="gold">candidature</span></h2>
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <OrchestreForm />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}