import Link from 'next/link';

export default function Home() {
  const services = [
    { icon: 'fa-microphone-alt', title: 'Studio', desc: 'Enregistrement, mixage et mastering professionnel' },
    { icon: 'fa-music', title: 'Production', desc: 'Arrangements, composition et harmonisation' },
    { icon: 'fa-video', title: 'Clips', desc: 'Réalisation complète, du scénario au montage' },
    { icon: 'fa-broadcast-tower', title: 'Live', desc: 'Captation et sonorisation d\'événements' },
  ];

  const members = [
    {
      name: 'Jansen TANGULIA',
      role: 'Fondateur, Auteur-Compositeur, Chantre',
      image: '/img/members/founder.png',
      socials: {
        instagram: '#',
        youtube: '#',
        spotify: '#',
      },
    },
    {
      name: 'Jansen TANGULIA',
      role: 'Pianiste, Arrangeur',
      image: '/img/members/founder.png',
      socials: {
        instagram: '#',
        youtube: '#',
      },
    },
    {
      name: 'Jansen TANGULIA',
      role: 'Chantre Lead',
      image: '/img/members/founder.png',
      socials: {
        instagram: '#',
        tiktok: '#',
      },
    },
  ];

  const albums = [
    {
      title: 'Lumière du matin',
      year: '2026',
      type: 'Single',
      cover: '/img/albums/album1.jpg',
      platforms: {
        spotify: '#',
        apple: '#',
        youtube: '#',
        deezer: '#',
      },
    },
    {
      title: 'Alléluia sans fin',
      year: '2026',
      type: 'Single',
      cover: '/img/albums/album2.jpg',
      platforms: {
        spotify: '#',
        apple: '#',
        youtube: '#',
        deezer: '#',
      },
    },
    {
      title: 'Debout',
      year: '2026',
      type: 'EP',
      cover: '/img/albums/album3.jpg',
      platforms: {
        spotify: '#',
        apple: '#',
        youtube: '#',
        deezer: '#',
      },
    },
    {
      title: 'Saint est ton nom',
      year: '2026',
      type: 'Album',
      cover: '/img/albums/album4.jpg',
      platforms: {
        spotify: '#',
        apple: '#',
        youtube: '#',
      },
    },
  ];

  return (
      <>
        {/* ===== HERO ===== */}
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
              <span className="badge mb-3 px-3 py-2" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
                Nouveau single en préparation
              </span>
                <h1 className="hero-title">
                  <span className="gold">Infinite</span><br />Sound
                </h1>
                <p className="lead mb-4" style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>
                  « Connecter la terre au ciel par la musique. »
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <a href="/compositions" className="btn btn-gold">Découvrir l&apos;univers</a>
                  <a href="/orchestre" className="btn btn-outline-gold">Rejoindre l&apos;orchestre</a>
                </div>
              </div>
              <div className="col-lg-5 text-center mt-5 mt-lg-0">
                <div className="glass-card p-5">
                  <i className="fas fa-play-circle fa-3x mb-3" style={{ color: 'var(--gold)' }}></i>
                  <h5>Lumière du matin</h5>
                  <p style={{ color: 'var(--text-muted)' }}>Écouter un extrait</p>
                  <audio controls className="w-100 mt-3">
                    <source src="/audio/extrait1.mp3" type="audio/mpeg" />
                  </audio>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PRÉSENTATION ===== */}
        <section className="section-padding">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <h2 className="section-title">L&apos;<span className="gold">âme</span> avant l&apos;orchestre</h2>
                <p className="lead">
                  Auteur-compositeur, chantre, Infinite Sound porte déjà <strong>50 titres harmonisés</strong>.
                  Chaque note est une prière, chaque silence une écoute.
                </p>
                <Link href="/vision" className="btn btn-outline-gold mt-3">Notre vision</Link>
              </div>
              <div className="col-lg-6">
                <div className="glass-card p-5 text-center">
                  <i className="fas fa-compact-disc fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                  <h5>50 compositions originales</h5>
                  <p style={{ color: 'var(--text-muted)' }}>Un répertoire prêt à prendre vie</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== MEMBRES ===== */}
        <section className="section-padding" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <h2 className="section-title text-center mb-2">
              L&apos;<span className="gold">équipe</span>
            </h2>
            <p className="text-center mb-5" style={{ color: 'var(--text-muted)' }}>
              Les talents qui donnent vie à Infinite Sound
            </p>
            <div className="row g-4">
              {members.map((member, index) => (
                  <div className="col-md-6 col-lg-4" key={index}>
                    <div className="glass-card p-4 text-center h-100">
                      <div className="mb-4 position-relative d-inline-block">
                        <img
                            src={member.image}
                            alt={member.name}
                            className="rounded-circle"
                            width="120"
                            height="120"
                            style={{ objectFit: 'cover', border: '3px solid var(--gold)' }}
                        />
                      </div>
                      <h5 className="mb-1">{member.name}</h5>
                      <p className="mb-3" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {member.role}
                      </p>
                      <div className="d-flex justify-content-center gap-2">
                        {member.socials.instagram && (
                            <a
                                href={member.socials.instagram}
                                className="d-flex align-items-center justify-content-center rounded-circle"
                                style={{
                                  width: 36,
                                  height: 36,
                                  background: 'var(--glass-bg)',
                                  border: '1px solid var(--glass-border)',
                                  color: 'var(--text-muted)',
                                  textDecoration: 'none',
                                  fontSize: '0.9rem',
                                  transition: 'all 0.3s ease',
                                }}
                                title="Instagram"
                            >
                              <i className="fab fa-instagram"></i>
                            </a>
                        )}
                        {member.socials.youtube && (
                            <a
                                href={member.socials.youtube}
                                className="d-flex align-items-center justify-content-center rounded-circle"
                                style={{
                                  width: 36,
                                  height: 36,
                                  background: 'var(--glass-bg)',
                                  border: '1px solid var(--glass-border)',
                                  color: 'var(--text-muted)',
                                  textDecoration: 'none',
                                  fontSize: '0.9rem',
                                  transition: 'all 0.3s ease',
                                }}
                                title="YouTube"
                            >
                              <i className="fab fa-youtube"></i>
                            </a>
                        )}
                        {member.socials.spotify && (
                            <a
                                href={member.socials.spotify}
                                className="d-flex align-items-center justify-content-center rounded-circle"
                                style={{
                                  width: 36,
                                  height: 36,
                                  background: 'var(--glass-bg)',
                                  border: '1px solid var(--glass-border)',
                                  color: 'var(--text-muted)',
                                  textDecoration: 'none',
                                  fontSize: '0.9rem',
                                  transition: 'all 0.3s ease',
                                }}
                                title="Spotify"
                            >
                              <i className="fab fa-spotify"></i>
                            </a>
                        )}
                        {member.socials.tiktok && (
                            <a
                                href={member.socials.tiktok}
                                className="d-flex align-items-center justify-content-center rounded-circle"
                                style={{
                                  width: 36,
                                  height: 36,
                                  background: 'var(--glass-bg)',
                                  border: '1px solid var(--glass-border)',
                                  color: 'var(--text-muted)',
                                  textDecoration: 'none',
                                  fontSize: '0.9rem',
                                  transition: 'all 0.3s ease',
                                }}
                                title="TikTok"
                            >
                              <i className="fab fa-tiktok"></i>
                            </a>
                        )}
                      </div>
                    </div>
                  </div>
              ))}
            </div>
            <div className="text-center mt-5">
              <Link href="/orchestre" className="btn btn-outline-gold">
                <i className="fas fa-users me-2"></i>Rejoindre l&apos;équipe
              </Link>
            </div>
          </div>
        </section>

        {/* ===== STUDIO ===== */}
        <section className="section-padding">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 order-lg-2">
                <h2 className="section-title">Notre <span className="gold">Studio</span></h2>
                <p className="lead mb-4">
                  Un espace professionnel dédié à la création musicale, équipé pour l&apos;enregistrement,
                  le mixage et le mastering.
                </p>
                <div className="row g-3 mb-4">
                  {[
                    { icon: 'fa-microphone-alt', text: 'Cabine d\'enregistrement traitée acoustiquement' },
                    { icon: 'fa-sliders-h', text: 'Table de mixage & préamplis haut de gamme' },
                    { icon: 'fa-laptop', text: 'Station de travail numérique (DAW)' },
                    { icon: 'fa-headphones', text: 'Monitoring de précision' },
                  ].map((item, i) => (
                      <div className="col-sm-6" key={i}>
                        <div className="d-flex align-items-center gap-3">
                          <i className={`fas ${item.icon}`} style={{ color: 'var(--gold)' }}></i>
                          <span style={{ fontSize: '0.9rem' }}>{item.text}</span>
                        </div>
                      </div>
                  ))}
                </div>
                <Link href="/studio" className="btn btn-gold">Découvrir le studio</Link>
              </div>
              <div className="col-lg-6">
                <div className="glass-card p-3">
                  <img
                      src="/img/studio/studio-preview.jpg"
                      alt="Studio Infinite Sound"
                      className="w-100 rounded-3"
                      style={{ objectFit: 'cover', height: 350 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section className="section-padding" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <h2 className="section-title text-center mb-5">Ce que <span className="gold">nous créons</span></h2>
            <div className="row g-4">
              {services.map((service, index) => (
                  <div className="col-md-6 col-lg-3" key={index}>
                    <div className="service-card">
                      <i className={`fas ${service.icon} service-icon`}></i>
                      <h5 className="mb-3">{service.title}</h5>
                      <p style={{ color: 'var(--text-muted)' }}>{service.desc}</p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ALBUMS / DISCOGRAPHIE ===== */}
        <section className="section-padding">
          <div className="container">
            <h2 className="section-title text-center mb-2">
              Notre <span className="gold">musique</span>
            </h2>
            <p className="text-center mb-5" style={{ color: 'var(--text-muted)' }}>
              Découvrez nos productions disponibles en streaming
            </p>
            <div className="row g-4">
              {albums.map((album, index) => (
                  <div className="col-md-6 col-lg-3" key={index}>
                    <div className="glass-card overflow-hidden h-100">
                      <img
                          src={album.cover}
                          alt={album.title}
                          className="w-100"
                          style={{ height: 200, objectFit: 'cover' }}
                      />
                      <div className="p-3">
                    <span className="badge mb-2" style={{ background: 'var(--gold)', color: '#0a0a0f', fontSize: '0.75rem' }}>
                      {album.type}
                    </span>
                        <h6 className="mb-1">{album.title}</h6>
                        <p className="mb-3" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          {album.year}
                        </p>
                        <div className="d-flex gap-2 flex-wrap">
                          {album.platforms.spotify && (
                              <a
                                  href={album.platforms.spotify}
                                  className="btn btn-sm d-flex align-items-center gap-1"
                                  style={{
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    textDecoration: 'none',
                                  }}
                              >
                                <i className="fab fa-spotify" style={{ color: '#1DB954' }}></i> Spotify
                              </a>
                          )}
                          {album.platforms.apple && (
                              <a
                                  href={album.platforms.apple}
                                  className="btn btn-sm d-flex align-items-center gap-1"
                                  style={{
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    textDecoration: 'none',
                                  }}
                              >
                                <i className="fab fa-apple"></i> Apple
                              </a>
                          )}
                          {album.platforms.youtube && (
                              <a
                                  href={album.platforms.youtube}
                                  className="btn btn-sm d-flex align-items-center gap-1"
                                  style={{
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    textDecoration: 'none',
                                  }}
                              >
                                <i className="fab fa-youtube" style={{ color: '#FF0000' }}></i> YouTube
                              </a>
                          )}
                          {album.platforms.deezer && (
                              <a
                                  href={album.platforms.deezer}
                                  className="btn btn-sm d-flex align-items-center gap-1"
                                  style={{
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    textDecoration: 'none',
                                  }}
                              >
                                <i className="fas fa-music" style={{ color: '#A238FF' }}></i> Deezer
                              </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
              ))}
            </div>
            <div className="text-center mt-5">
              <Link href="/compositions" className="btn btn-outline-gold">
                <i className="fas fa-list me-2"></i>Voir tout le catalogue
              </Link>
            </div>
          </div>
        </section>

        {/* ===== CTA ORCHESTRE ===== */}
        <section className="section-padding text-center" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <div className="glass-card p-5">
              <h2 className="section-title">L&apos;orchestre <span className="gold">s&apos;éveille</span></h2>
              <p className="lead mb-4">Chantres, musiciens, votre voix est la clé.</p>
              <Link href="/orchestre" className="btn btn-gold">
                <i className="fas fa-hand-sparkles me-2"></i>Candidater maintenant
              </Link>
            </div>
          </div>
        </section>
      </>
  );
}