'use client';
import { useForm, ValidationError } from '@formspree/react';

export default function ContactForm() {
    const [state, handleSubmit] = useForm('mwleezjy');

    if (state.succeeded) {
        return (
            <div className="glass-card p-5 text-center">
                <i className="fas fa-check-circle fa-3x mb-3" style={{ color: 'var(--gold)' }}></i>
                <h4>Message envoyé !</h4>
                <p style={{ color: 'var(--text-muted)' }}>Nous vous répondrons rapidement.</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="glass-card p-4">
            <div className="mb-3">
                <label className="form-label" style={{ color: 'var(--text-muted)' }}>Nom</label>
                <input type="text" name="name" className="form-control glass-input" required />
                <ValidationError prefix="Nom" field="name" errors={state.errors} />
            </div>
            <div className="mb-3">
                <label className="form-label" style={{ color: 'var(--text-muted)' }}>Email</label>
                <input type="email" name="email" className="form-control glass-input" required />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
            </div>
            <div className="mb-3">
                <label className="form-label" style={{ color: 'var(--text-muted)' }}>Message</label>
                <textarea name="message" rows="5" className="form-control glass-input" required></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} />
            </div>
            <button type="submit" className="btn btn-gold w-100" disabled={state.submitting}>
                {state.submitting ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
        </form>
    );
}