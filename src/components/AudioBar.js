'use client';
import { useState, useRef } from 'react';

export default function AudioBar() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    const togglePlay = () => {
        if (audioRef.current.paused) {
            audioRef.current.play();
            setPlaying(true);
        } else {
            audioRef.current.pause();
            setPlaying(false);
        }
    };

    return (
        <div className="audio-bar glass">
            <button className="btn-gold rounded-circle" onClick={togglePlay} style={{ width: 40, height: 40 }}>
                <i className={`fas ${playing ? 'fa-pause' : 'fa-play'}`}></i>
            </button>
            <span className="text-muted small">Extrait : Lumière du matin</span>
            <audio ref={audioRef} src="/audio/extrait1.mp3" onEnded={() => setPlaying(false)} />
        </div>
    );
}