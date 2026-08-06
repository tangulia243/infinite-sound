'use client';
import { useState } from 'react';

export default function CompositionsList() {
    const allTracks = [
        { title: 'Lumière du matin', type: 'slow', key: 'Sol Majeur', theme: 'Espérance', duration: '4:32', audio: '/audio/extrait1.mp3' },
        { title: 'Alléluia sans fin', type: 'worship', key: 'Do Majeur', theme: 'Louange', duration: '5:15', audio: '/audio/extrait1.mp3' },
        { title: 'Debout', type: 'fast', key: 'Ré Mineur', theme: 'Force', duration: '3:48', audio: '/audio/extrait1.mp3' },
        { title: 'Saint est ton nom', type: 'worship', key: 'Mi Majeur', theme: 'Adoration', duration: '6:02', audio: '/audio/extrait1.mp3' },
        { title: 'Vers l\'horizon', type: 'slow', key: 'La Majeur', theme: 'Voyage', duration: '4:55', audio: '/audio/extrait1.mp3' },
        { title: 'Feu sacré', type: 'fast', key: 'Si Mineur', theme: 'Passion', duration: '3:30', audio: '/audio/extrait1.mp3' },
        { title: 'Grâce infinie', type: 'worship', key: 'Fa Majeur', theme: 'Reconnaissance', duration: '5:40', audio: '/audio/extrait1.mp3' },
        { title: 'Renaissance', type: 'slow', key: 'Ré Majeur', theme: 'Renouveau', duration: '4:20', audio: '/audio/extrait1.mp3' },
        { title: 'Dans tes bras', type: 'worship', key: 'Sol Mineur', theme: 'Confiance', duration: '5:05', audio: '/audio/extrait1.mp3' },
        { title: 'Victoire', type: 'fast', key: 'Do Mineur', theme: 'Triomphe', duration: '3:55', audio: '/audio/extrait1.mp3' },
        { title: 'Paix', type: 'slow', key: 'Mi Mineur', theme: 'Sérénité', duration: '4:10', audio: '/audio/extrait1.mp3' },
        { title: 'Joie éternelle', type: 'fast', key: 'La Mineur', theme: 'Allégresse', duration: '3:40', audio: '/audio/extrait1.mp3' },
    ];

    const [filter, setFilter] = useState('all');
    const [playingTrack, setPlayingTrack] = useState(null);
    const [audioElement, setAudioElement] = useState(null);

    const filteredTracks = filter === 'all' ? allTracks : allTracks.filter(t => t.type === filter);

    const filters = [
        { key: 'all', label: 'Tous', icon: 'fa-list' },
        { key: 'slow', label: 'Lents', icon: 'fa-moon' },
        { key: 'fast', label: 'Rythmés', icon: 'fa-bolt' },
        { key: 'worship', label: 'Adoration', icon: 'fa-pray' },
    ];

    const playAudio = (track) => {
        if (audioElement) {
            audioElement.pause();
        }
        if (playingTrack?.title === track.title) {
            setPlayingTrack(null);
            setAudioElement(null);
        } else {
            const audio = new Audio(track.audio);
            audio.play();
            setPlayingTrack(track);
            setAudioElement(audio);
            audio.onended = () => {
                setPlayingTrack(null);
                setAudioElement(null);
            };
        }
    };

    return (
        <>
            {/* Filtres */}
            <div className="d-flex justify-content-center gap-2 flex-wrap mb-5">
                {filters.map(({ key, label, icon }) => (
                    <button
                        key={key}
                        className={`btn d-flex align-items-center gap-2 ${filter === key ? 'btn-gold' : ''}`}
                        style={
                            filter !== key
                                ? {
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    borderRadius: '50px',
                                }
                                : { borderRadius: '50px' }
                        }
                        onClick={() => setFilter(key)}
                    >
                        <i className={`fas ${icon}`}></i>
                        {label}
                    </button>
                ))}
            </div>

            {/* Compteur */}
            <p className="text-center mb-4" style={{ color: 'var(--text-muted)' }}>
                {filteredTracks.length} titre{filteredTracks.length > 1 ? 's' : ''} trouvé{filteredTracks.length > 1 ? 's' : ''}
            </p>

            {/* Grille */}
            <div className="row g-4">
                {filteredTracks.map((track, index) => (
                    <div className="col-md-6 col-lg-4" key={index}>
                        <div className="glass-card p-4 h-100">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div>
                                    <h6 className="mb-1">{track.title}</h6>
                                    <div className="d-flex gap-2">
                    <span className="badge" style={{ background: 'var(--gold)', color: '#0a0a0f', fontSize: '0.7rem' }}>
                      {track.type === 'slow' ? 'Lent' : track.type === 'fast' ? 'Rythmé' : 'Adoration'}
                    </span>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{track.key}</span>
                                    </div>
                                </div>
                                <button
                                    className="btn btn-sm d-flex align-items-center justify-content-center rounded-circle"
                                    style={{
                                        width: 40,
                                        height: 40,
                                        background: playingTrack?.title === track.title ? 'var(--gold)' : 'var(--glass-bg)',
                                        border: '1px solid var(--glass-border)',
                                        color: playingTrack?.title === track.title ? '#0a0a0f' : 'var(--gold)',
                                        transition: 'all 0.3s ease',
                                    }}
                                    onClick={() => playAudio(track)}
                                >
                                    <i className={`fas ${playingTrack?.title === track.title ? 'fa-pause' : 'fa-play'}`}></i>
                                </button>
                            </div>
                            <div className="d-flex justify-content-between">
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <i className="fas fa-tag me-1"></i>{track.theme}
                </span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <i className="fas fa-clock me-1"></i>{track.duration}
                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}