import { useEffect } from 'react';

const JobModal = ({ job, onClose }) => {
    if (!job) return null;

    // Prevent scrolling on body when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(26, 26, 26, 0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 'var(--space-m)'
        }} onClick={onClose}>
            <div
                style={{
                    backgroundColor: 'var(--white)',
                    padding: 'var(--space-l)',
                    maxWidth: '600px',
                    width: '100%',
                    maxHeight: '80vh',
                    overflowY: 'auto',
                    borderRadius: '4px',
                    position: 'relative'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', fontSize: '24px', color: 'var(--text-secondary)' }}
                >
                    &times;
                </button>

                <h2 style={{ fontSize: '24px', marginBottom: 'var(--space-xs)' }}>{job.title}</h2>
                <p style={{ fontSize: '18px', fontWeight: '500', marginBottom: 'var(--space-m)' }}>{job.company}</p>

                <div style={{ display: 'flex', gap: 'var(--space-s)', flexWrap: 'wrap', marginBottom: 'var(--space-m)' }}>
                    {job.skills.map(skill => (
                        <span key={skill} style={{
                            backgroundColor: 'var(--bg-color)',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-color)'
                        }}>
                            {skill}
                        </span>
                    ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 'var(--space-m)' }}>
                    <h4 style={{ marginBottom: 'var(--space-xs)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>About the role</h4>
                    <p style={{ color: 'var(--text-primary)', lineHeight: '1.8' }}>{job.description}</p>
                </div>

                <div style={{ marginTop: 'var(--space-l)', display: 'flex', gap: 'var(--space-s)' }}>
                    <a
                        href={job.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            flex: 1,
                            padding: '12px',
                            background: 'var(--accent-color)',
                            color: 'var(--white)',
                            textAlign: 'center',
                            fontWeight: '600'
                        }}
                    >
                        Apply Now
                    </a>
                </div>
            </div>
        </div>
    );
};

export default JobModal;
