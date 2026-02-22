import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="section" style={{ textAlign: 'center', paddingTop: 'var(--space-xl)' }}>
            <h1 style={{ fontSize: '64px', marginBottom: 'var(--space-m)', maxWidth: '800px', margin: '0 auto var(--space-m)' }}>
                Stop Missing The Right Jobs.
            </h1>
            <p style={{ fontSize: '20px', marginBottom: 'var(--space-l)', maxWidth: '600px', margin: '0 auto var(--space-l)' }}>
                Precision-matched job discovery delivered daily at 9AM.
            </p>
            <button
                onClick={() => navigate('/settings')}
                style={{
                    backgroundColor: 'var(--accent-color)',
                    color: 'var(--white)',
                    padding: 'var(--space-s) var(--space-l)',
                    fontSize: '16px',
                    fontWeight: '500',
                    letterSpacing: '0.05em'
                }}
            >
                Start Tracking
            </button>
        </div>
    );
};

export default Landing;
