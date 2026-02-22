import { useState, useEffect, useMemo } from 'react';

const Proof = () => {
    const steps = [
        { id: 1, name: 'Project Setup & Design System', key: 'setup' },
        { id: 2, name: 'Realistic Job Data Integration', key: 'data' },
        { id: 3, name: 'Preference Logic & Match Scoring', key: 'scoring' },
        { id: 4, name: 'Daily Digest Engine', key: 'digest' },
        { id: 5, name: 'Job Status Tracking & Notifications', key: 'status' },
        { id: 6, name: 'Built-In Test Checklist', key: 'test' },
        { id: 7, name: 'Proof & Submission System', key: 'proof' },
        { id: 8, name: 'Ship Validation', key: 'ship' }
    ];

    const [artifacts, setArtifacts] = useState({
        lovable: '',
        github: '',
        deployment: ''
    });

    const [testChecklist, setTestChecklist] = useState({});
    const [isShipped, setIsShipped] = useState(false);
    const [toast, setToast] = useState('');

    useEffect(() => {
        // Load artifacts
        const savedArtifacts = localStorage.getItem('jt_artifacts');
        if (savedArtifacts) {
            setArtifacts(JSON.parse(savedArtifacts));
        }

        // Load test checklist for status logic
        const savedTests = localStorage.getItem('jt_test_checklist');
        if (savedTests) {
            setTestChecklist(JSON.parse(savedTests));
        }

        // Load ship status
        const shipped = localStorage.getItem('jt_shipped');
        if (shipped === 'true') {
            setIsShipped(true);
        }
    }, []);

    const isValidUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    const handleInputChange = (field, value) => {
        const updated = { ...artifacts, [field]: value };
        setArtifacts(updated);
        localStorage.setItem('jt_artifacts', JSON.stringify(updated));
    };

    const testsPassed = Object.values(testChecklist).filter(Boolean).length === 10;
    const linksProvided = artifacts.lovable && artifacts.github && artifacts.deployment &&
        isValidUrl(artifacts.lovable) && isValidUrl(artifacts.github) && isValidUrl(artifacts.deployment);

    const canShip = testsPassed && linksProvided;

    const currentStatus = useMemo(() => {
        if (isShipped) return 'Shipped';
        if (linksProvided || Object.values(testChecklist).some(Boolean)) return 'In Progress';
        return 'Not Started';
    }, [isShipped, linksProvided, testChecklist]);

    useEffect(() => {
        if (canShip && !isShipped) {
            setIsShipped(true);
            localStorage.setItem('jt_shipped', 'true');
        } else if (!canShip && isShipped) {
            setIsShipped(false);
            localStorage.setItem('jt_shipped', 'false');
        }
    }, [canShip, isShipped]);

    const copySubmission = () => {
        const text = `
Job Notification Tracker — Final Submission

Lovable Project:
${artifacts.lovable}

GitHub Repository:
${artifacts.github}

Live Deployment:
${artifacts.deployment}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
`.trim();

        navigator.clipboard.writeText(text);
        setToast('Submission text copied to clipboard.');
        setTimeout(() => setToast(''), 3000);
    };

    return (
        <div className="section" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ marginBottom: 'var(--space-l)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '40px', marginBottom: 'var(--space-xs)' }}>Project Proof</h1>
                    <p>Project 1 — Job Notification Tracker</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '700',
                        backgroundColor: currentStatus === 'Shipped' ? '#DCFCE7' : currentStatus === 'In Progress' ? '#DBEAFE' : '#F5F5F5',
                        color: currentStatus === 'Shipped' ? '#166534' : currentStatus === 'In Progress' ? '#1E40AF' : '#525252',
                        border: `1px solid ${currentStatus === 'Shipped' ? '#166534' : currentStatus === 'In Progress' ? '#1E40AF' : '#D1D5DB'}`
                    }}>
                        {currentStatus}
                    </div>
                    {isShipped && (
                        <p style={{ fontSize: '11px', color: '#166534', marginTop: '8px', fontWeight: '500' }}>
                            Project 1 Shipped Successfully.
                        </p>
                    )}
                </div>
            </div>

            {toast && (
                <div style={{
                    position: 'fixed',
                    bottom: '24px',
                    right: '24px',
                    backgroundColor: 'var(--text-primary)',
                    color: 'white',
                    padding: '12px 24px',
                    borderRadius: '4px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    zIndex: 1000,
                    fontSize: '14px'
                }}>
                    {toast}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-l)' }}>
                {/* Step Summary */}
                <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', borderRadius: '4px', padding: 'var(--space-m)' }}>
                    <h2 style={{ fontSize: '18px', marginBottom: 'var(--space-m)', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Step Completion Summary</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {steps.map(step => {
                            const completed = (step.id < 6) || (step.id === 6 && testsPassed) || (step.id === 7 && linksProvided) || (step.id === 8 && isShipped);
                            return (
                                <div key={step.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
                                    <span style={{ color: completed ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{step.id}. {step.name}</span>
                                    <span style={{ fontSize: '11px', fontWeight: '700', color: completed ? '#166534' : '#991B1B' }}>
                                        {completed ? 'COMPLETED' : 'PENDING'}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Artifacts */}
                <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', borderRadius: '4px', padding: 'var(--space-m)' }}>
                    <h2 style={{ fontSize: '18px', marginBottom: 'var(--space-m)', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Artifact Collection</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '8px' }}>LOVABLE PROJECT LINK</label>
                            <input
                                type="text"
                                value={artifacts.lovable}
                                onChange={(e) => handleInputChange('lovable', e.target.value)}
                                placeholder="https://lovable.dev/projects/..."
                                style={{ width: '100%', padding: '10px', border: `1px solid ${artifacts.lovable && !isValidUrl(artifacts.lovable) ? '#FCA5A5' : 'var(--border-color)'}`, fontSize: '13px' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '8px' }}>GITHUB REPOSITORY LINK</label>
                            <input
                                type="text"
                                value={artifacts.github}
                                onChange={(e) => handleInputChange('github', e.target.value)}
                                placeholder="https://github.com/..."
                                style={{ width: '100%', padding: '10px', border: `1px solid ${artifacts.github && !isValidUrl(artifacts.github) ? '#FCA5A5' : 'var(--border-color)'}`, fontSize: '13px' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '8px' }}>DEPLOYED URL</label>
                            <input
                                type="text"
                                value={artifacts.deployment}
                                onChange={(e) => handleInputChange('deployment', e.target.value)}
                                placeholder="https://..."
                                style={{ width: '100%', padding: '10px', border: `1px solid ${artifacts.deployment && !isValidUrl(artifacts.deployment) ? '#FCA5A5' : 'var(--border-color)'}`, fontSize: '13px' }}
                            />
                        </div>

                        <button
                            onClick={copySubmission}
                            disabled={!linksProvided}
                            style={{
                                marginTop: '10px',
                                padding: '12px',
                                backgroundColor: linksProvided ? 'var(--text-primary)' : '#eee',
                                color: linksProvided ? 'white' : '#999',
                                border: 'none',
                                fontWeight: '600',
                                cursor: linksProvided ? 'pointer' : 'not-allowed',
                                fontSize: '14px'
                            }}
                        >
                            Copy Final Submission
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Proof;
