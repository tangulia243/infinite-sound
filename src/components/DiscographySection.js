'use client';
import { useState } from 'react';

export default function DiscographySection() {
    const [selectedAlbum, setSelectedAlbum] = useState(null);

    const discography = [
        {
            title: 'Lumière du matin',
            type: 'Single',
            year: '2025',
            cover: '/img/albums/album1.jpg',
            duration: '4:32',
            tracks: 1,
            theme: 'Espérance',
            story: 'Ce premier single est né d\'un matin de prière. Alors que le soleil se levait sur la ville, les premières notes de "Lumière du matin" ont jailli comme une évidence. Ce titre parle de renouveau, de cette lumière divine qui perce même dans nos nuits les plus sombres. Enregistré dans notre studio, il pose les fondations de l\'univers sonore d\'Infinite Sound.',
            platforms: {
                spotify: '#',
                apple: '#',
                youtube: '#',
                deezer: '#',
                amazon: '#',
            },
        },
        {
            title: 'Alléluia sans fin',
            type: 'Single',
            year: '2025',
            cover: '/img/albums/album2.jpg',
            duration: '5:15',
            tracks: 1,
            theme: 'Louange',
            story: '"Alléluia sans fin" est une célébration pure. Écrit après un moment de gratitude intense, ce morceau capture l\'essence de la louange : simple, puissante, éternelle. Les harmonies vocales ont été pensées pour être reprises en chœur, créant un pont entre l\'artiste et l\'assemblée. Un titre qui élève l\'âme dès les premières mesures.',
            platforms: {
                spotify: '#',
                apple: '#',
                youtube: '#',
                deezer: '#',
            },
        },
        {
            title: 'Debout',
            type: 'EP',
            year: '2026',
            cover: '/img/albums/album3.jpg',
            duration: '18:45',
            tracks: 4,
            theme: 'Force & Résilience',
            story: 'L\'EP "Debout" raconte un parcours de résilience. Chaque titre est une étape : la chute, le doute, le secours divin, la victoire. Enregistré sur 3 mois avec des musiciens talentueux, cet EP marque un tournant dans la production d\'Infinite Sound. Les arrangements mêlent sonorités africaines et influences contemporaines pour un résultat unique et puissant.\n\nTitres :\n1. Dans l\'épreuve (4:10)\n2. Je crie vers Toi (4:55)\n3. Tu me relèves (5:02)\n4. Debout (4:38)',
            platforms: {
                spotify: '#',
                apple: '#',
                youtube: '#',
                deezer: '#',
                amazon: '#',
            },
        },
        {
            title: 'Saint est ton nom',
            type: 'Album',
            year: '2026',
            cover: '/img/albums/album4.jpg',
            duration: '52:30',
            tracks: 12,
            theme: 'Adoration',
            story: 'Le premier album complet d\'Infinite Sound. "Saint est ton nom" est le fruit de deux années d\'écriture, de prière et de production. 12 titres qui explorent les différentes facettes de l\'adoration : la majesté, l\'intimité, la reconnaissance, l\'abandon. Chaque morceau a été pensé comme une pièce d\'un puzzle spirituel, formant un voyage musical complet de l\'âme vers le divin.\n\nEnregistré avec un orchestre de 15 musiciens et 8 chantres, cet album représente l\'aboutissement de la vision Infinite Sound : connecter la terre au ciel par la musique.',
            platforms: {
                spotify: '#',
                apple: '#',
                youtube: '#',
                deezer: '#',
            },
        },
    ];

    return (
        <>
            <div className="row g-4">
                {discography.map((album, index) => (
                    <div className="col-md-6 col-lg-3" key={index}>
                        <div
                            className="glass-card overflow-hidden h-100"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedAlbum(album)}
                        >
                            {/* Cover */}
                            <div className="position-relative">
                                <img
                                    src={album.cover}
                                    alt={album.title}
                                    className="w-100"
                                    style={{ height: 220, objectFit: 'cover' }}
                                />
                                <div
                                    className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                                    style={{
                                        background: 'rgba(0,0,0,0.5)',
                                        opacity: 0,
                                        transition: 'opacity 0.3s ease',
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                                    onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
                                >
                                    <i className="fas fa-info-circle fa-3x" style={{ color: '#fff' }}></i>
                                </div>
                            </div>

                            {/* Infos */}
                            <div className="p-3">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                      className="badge"
                      style={{
                          background: album.type === 'Album' ? 'var(--gold)' : 'var(--glass-bg)',
                          color: album.type === 'Album' ? '#0a0a0f' : 'var(--text)',
                          border: '1px solid var(--glass-border)',
                      }}
                  >
                    {album.type}
                  </span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{album.year}</span>
                                </div>
                                <h6 className="mb-1">{album.title}</h6>
                                <div className="d-flex justify-content-between align-items-center">
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {album.tracks} titre{album.tracks > 1 ? 's' : ''} • {album.duration}
                  </span>
                                    <span className="badge" style={{ background: 'transparent', color: 'var(--gold)', fontSize: '0.7rem' }}>
                    {album.theme}
                  </span>
                                </div>

                                {/* Plateformes */}
                                <div className="d-flex gap-1 flex-wrap mt-3">
                                    {album.platforms.spotify && (
                                        <a
                                            href={album.platforms.spotify}
                                            className="platform-btn"
                                            title="Spotify"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <i className="fab fa-spotify"></i>
                                        </a>
                                    )}
                                    {album.platforms.apple && (
                                        <a
                                            href={album.platforms.apple}
                                            className="platform-btn"
                                            title="Apple Music"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <i className="fab fa-apple"></i>
                                        </a>
                                    )}
                                    {album.platforms.youtube && (
                                        <a
                                            href={album.platforms.youtube}
                                            className="platform-btn"
                                            title="YouTube"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <i className="fab fa-youtube"></i>
                                        </a>
                                    )}
                                    {album.platforms.deezer && (
                                        <a
                                            href={album.platforms.deezer}
                                            className="platform-btn"
                                            title="Deezer"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <i className="fas fa-music"></i>
                                        </a>
                                    )}
                                    {album.platforms.amazon && (
                                        <a
                                            href={album.platforms.amazon}
                                            className="platform-btn"
                                            title="Amazon Music"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <i className="fab fa-amazon"></i>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ===== MODALE HISTOIRE ===== */}
            {selectedAlbum && (
                <div className="modal-overlay" onClick={() => setSelectedAlbum(null)}>
                    <div
                        className="glass-card p-4 p-md-5"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            maxWidth: 700,
                            width: '90%',
                            maxHeight: '80vh',
                            overflowY: 'auto',
                            margin: '20px',
                        }}
                    >
                        {/* Bouton fermer */}
                        <div className="d-flex justify-content-between align-items-start mb-4">
                            <div>
                <span
                    className="badge mb-2"
                    style={{
                        background: selectedAlbum.type === 'Album' ? 'var(--gold)' : 'var(--glass-bg)',
                        color: selectedAlbum.type === 'Album' ? '#0a0a0f' : 'var(--text)',
                    }}
                >
                  {selectedAlbum.type}
                </span>
                                <h3 className="mb-1">{selectedAlbum.title}</h3>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    {selectedAlbum.year} • {selectedAlbum.tracks} titre{selectedAlbum.tracks > 1 ? 's' : ''} • {selectedAlbum.duration}
                                </p>
                            </div>
                            <button
                                className="btn-close-custom"
                                onClick={() => setSelectedAlbum(null)}
                                style={{ position: 'static' }}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        {/* Cover + histoire */}
                        <div className="row g-4">
                            <div className="col-md-5">
                                <img
                                    src={selectedAlbum.cover}
                                    alt={selectedAlbum.title}
                                    className="w-100 rounded-3"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className="col-md-7">
                                <h5 className="mb-3" style={{ color: 'var(--gold)' }}>
                                    <i className="fas fa-book-open me-2"></i>L&apos;histoire
                                </h5>
                                <div style={{ color: 'var(--text)', fontSize: '0.95rem', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                                    {selectedAlbum.story}
                                </div>

                                {/* Plateformes */}
                                <h6 className="mt-4 mb-3">Écouter sur :</h6>
                                <div className="d-flex gap-2 flex-wrap">
                                    {selectedAlbum.platforms.spotify && (
                                        <a href={selectedAlbum.platforms.spotify} className="btn btn-sm d-flex align-items-center gap-2" style={platformStyle}>
                                            <i className="fab fa-spotify" style={{ color: '#1DB954' }}></i> Spotify
                                        </a>
                                    )}
                                    {selectedAlbum.platforms.apple && (
                                        <a href={selectedAlbum.platforms.apple} className="btn btn-sm d-flex align-items-center gap-2" style={platformStyle}>
                                            <i className="fab fa-apple"></i> Apple Music
                                        </a>
                                    )}
                                    {selectedAlbum.platforms.youtube && (
                                        <a href={selectedAlbum.platforms.youtube} className="btn btn-sm d-flex align-items-center gap-2" style={platformStyle}>
                                            <i className="fab fa-youtube" style={{ color: '#FF0000' }}></i> YouTube
                                        </a>
                                    )}
                                    {selectedAlbum.platforms.deezer && (
                                        <a href={selectedAlbum.platforms.deezer} className="btn btn-sm d-flex align-items-center gap-2" style={platformStyle}>
                                            <i className="fas fa-music" style={{ color: '#A238FF' }}></i> Deezer
                                        </a>
                                    )}
                                    {selectedAlbum.platforms.amazon && (
                                        <a href={selectedAlbum.platforms.amazon} className="btn btn-sm d-flex align-items-center gap-2" style={platformStyle}>
                                            <i className="fab fa-amazon" style={{ color: '#FF9900' }}></i> Amazon
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

const platformStyle = {
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text)',
    borderRadius: '20px',
    textDecoration: 'none',
};