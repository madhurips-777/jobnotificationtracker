import { useState, useEffect } from 'react';

const Ship = () => {
    const [checklist, setChecklist] = useState({});
    const [isLocked, setIsLocked] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('jt_test_checklist');
        if (saved) {
            const data = JSON.parse(saved);
            setChecklist(data);
            const passedCount = Object.values(data).filter(Boolean).length;
            setIsLocked(passedCount < 10);
        } else {
            setIsLocked(true);
        }
    }, []);

    if (isLocked) {
        return (
            <div className="section" style={{ textAlign: 'center', padding: '100px 0' }}>
                <div style={{
                    maxWidth: '500px',
                    margin: '0 auto',
                    padding: '40px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    backgroundColor: '#fff'
                }}>
                    <div style={{ fontSize: '48px', marginBottom: '20px' }}>🔒</div>
                    <h1 style={{ marginBottom: '16px' }}>Deployment Locked</h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
                        You must pass all 10 integrity tests before you can ship this application.
                    </p>
                    <a href="#/jt/07-test" style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--text-primary)',
                        color: 'white',
                        borderRadius: '2px',
                        textDecoration: 'none',
                        fontWeight: '600'
                    }}>
                        Complete Checklist
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="section" style={{ textAlign: 'center', padding: '100px 0' }}>
            <div style={{
                maxWidth: '600px',
                margin: '0 auto',
                padding: '60px',
                border: '1px solid #166534',
                borderRadius: '8px',
                backgroundColor: '#DCFCE7'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>🚢</div>
                <h1 style={{ color: '#166534', marginBottom: '16px' }}>Ready for Launch</h1>
                <p style={{ color: '#166534', marginBottom: '32px', fontWeight: '500' }}>
                    All integrity tests passed. Your build is compliant with the premium quality standards.
                </p>
                <button
                    onClick={() => alert('Build exported successfully!')}
                    style={{
                        padding: '16px 32px',
                        backgroundColor: '#166534',
                        color: 'white',
                        borderRadius: '2px',
                        border: 'none',
                        fontSize: '18px',
                        fontWeight: '700',
                        cursor: 'pointer'
                    }}>
                    Ship Final Build
                </button>
            </div>
        </div>
    );
};

export default Ship;
