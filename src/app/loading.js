export default function Loading() {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                background: 'var(--bg)',
            }}
        >
            <div className="text-center">
                <div
                    className="spinner-border mb-3"
                    style={{ color: 'var(--gold)', width: '3rem', height: '3rem' }}
                    role="status"
                >
                    <span className="visually-hidden">Chargement...</span>
                </div>
                <p style={{ color: 'var(--text-muted)' }}>Chargement en cours...</p>
            </div>
        </div>
    );
}