'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function OrchestreForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: '',
        experience: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // À connecter à Formspree ou autre service
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="glass-card p-5 text-center">
                <i className="fas fa-check-circle fa-4x mb-3" style={{ color: 'var(--gold)' }}></i>
                <h3>Candidature envoyée !</h3>
                <p style={{ color: 'var(--text-muted)' }}>
                    Merci pour votre intérêt. Nous vous contacterons dans les plus brefs délais.
                </p>
                <Link href="/" className="btn btn-gold mt-3">Retour à l&apos;accueil</Link>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="glass-card p-5">
            <div className="row g-3">
                <div className="col-md-6">
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Nom complet *</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control glass-input"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Email *</label>
                    <input
                        type="email"
                        name="email"
                        className="form-control glass-input"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Téléphone</label>
                    <input
                        type="tel"
                        name="phone"
                        className="form-control glass-input"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Rôle souhaité *</label>
                    <select
                        name="role"
                        className="form-control glass-input"
                        value={formData.role}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Sélectionnez...</option>
                        <option value="chantre">Chantre</option>
                        <option value="instrumentiste">Instrumentiste</option>
                        <option value="technicien">Technicien</option>
                        <option value="realisateur">Réalisateur</option>
                        <option value="autre">Autre</option>
                    </select>
                </div>
                <div className="col-12">
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Expérience musicale</label>
                    <textarea
                        name="experience"
                        rows="3"
                        className="form-control glass-input"
                        value={formData.experience}
                        onChange={handleChange}
                        placeholder="Décrivez votre parcours musical, vos influences..."
                    ></textarea>
                </div>
                <div className="col-12">
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Message de motivation</label>
                    <textarea
                        name="message"
                        rows="4"
                        className="form-control glass-input"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Pourquoi souhaitez-vous rejoindre Infinite Sound ?"
                        required
                    ></textarea>
                </div>
                <div className="col-12">
                    <button type="submit" className="btn btn-gold w-100">
                        <i className="fas fa-paper-plane me-2"></i>Envoyer ma candidature
                    </button>
                </div>
            </div>
        </form>
    );
}