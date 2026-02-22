import { useState, useEffect } from 'react';

const Settings = () => {
    const [prefs, setPrefs] = useState({
        roleKeywords: '',
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: 'Fresher',
        skills: '',
        minMatchScore: 40
    });

    const [message, setMessage] = useState('');

    const locations = ["Bangalore", "Hyderabad", "Mumbai", "Gurgaon", "Chennai", "Pune", "Noida", "Delhi"];
    const modes = ["Remote", "Hybrid", "Onsite"];

    useEffect(() => {
        const saved = localStorage.getItem('jobTrackerPreferences');
        if (saved) {
            setPrefs(JSON.parse(saved));
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(prefs));
        setMessage('Preferences saved successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    const toggleMultiSelect = (key, val) => {
        setPrefs(prev => {
            const current = prev[key];
            const updated = current.includes(val)
                ? current.filter(item => item !== val)
                : [...current, val];
            return { ...prev, [key]: updated };
        });
    };

    return (
        <div className="section" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ marginBottom: 'var(--space-l)' }}>
                <h1 style={{ fontSize: '40px', marginBottom: 'var(--space-xs)' }}>Preferences</h1>
                <p>Set your criteria to enable intelligent matching.</p>
            </div>

            <div style={{ display: 'grid', gap: 'var(--space-m)' }}>
                {/* Role Keywords */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                    <label style={{ fontSize: '14px', fontWeight: '600' }}>Role Keywords</label>
                    <input
                        type="text"
                        placeholder="e.g. Frontend, Backend, Intern (comma separated)"
                        value={prefs.roleKeywords}
                        onChange={(e) => setPrefs({ ...prefs, roleKeywords: e.target.value })}
                        style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '4px', fontFamily: 'var(--font-sans)' }}
                    />
                </div>

                {/* Locations */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                    <label style={{ fontSize: '14px', fontWeight: '600' }}>Preferred Locations</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {locations.map(loc => (
                            <button
                                key={loc}
                                onClick={() => toggleMultiSelect('preferredLocations', loc)}
                                style={{
                                    padding: '6px 14px',
                                    borderRadius: '20px',
                                    border: '1px solid var(--border-color)',
                                    background: prefs.preferredLocations.includes(loc) ? 'var(--text-primary)' : 'var(--white)',
                                    color: prefs.preferredLocations.includes(loc) ? 'var(--white)' : 'var(--text-primary)',
                                    fontSize: '12px'
                                }}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mode */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                    <label style={{ fontSize: '14px', fontWeight: '600' }}>Preferred Mode</label>
                    <div style={{ display: 'flex', gap: 'var(--space-m)' }}>
                        {modes.map(mode => (
                            <label key={mode} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                                <input
                                    type="checkbox"
                                    checked={prefs.preferredMode.includes(mode)}
                                    onChange={() => toggleMultiSelect('preferredMode', mode)}
                                />
                                {mode}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Experience & Skills */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-m)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                        <label style={{ fontSize: '14px', fontWeight: '600' }}>Experience Level</label>
                        <select
                            value={prefs.experienceLevel}
                            onChange={(e) => setPrefs({ ...prefs, experienceLevel: e.target.value })}
                            style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '4px' }}
                        >
                            <option value="Fresher">Fresher</option>
                            <option value="0-1">0-1 years</option>
                            <option value="1-3">1-3 years</option>
                            <option value="3-5">3-5 years</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                        <label style={{ fontSize: '14px', fontWeight: '600' }}>Your Skills</label>
                        <input
                            type="text"
                            placeholder="e.g. React, Python, SQL"
                            value={prefs.skills}
                            onChange={(e) => setPrefs({ ...prefs, skills: e.target.value })}
                            style={{ padding: '12px', border: '1px solid var(--border-color)', borderRadius: '4px', fontFamily: 'var(--font-sans)' }}
                        />
                    </div>
                </div>

                {/* Match Score Threshold */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <label style={{ fontSize: '14px', fontWeight: '600' }}>Minimum Match Threshold</label>
                        <span style={{ fontWeight: '700', color: 'var(--accent-color)' }}>{prefs.minMatchScore}%</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={prefs.minMatchScore}
                        onChange={(e) => setPrefs({ ...prefs, minMatchScore: parseInt(e.target.value) })}
                        style={{ cursor: 'pointer', accentColor: 'var(--accent-color)' }}
                    />
                </div>

                {message && <p style={{ color: 'green', fontSize: '14px', textAlign: 'center' }}>{message}</p>}

                <button
                    onClick={handleSave}
                    style={{
                        backgroundColor: 'var(--accent-color)',
                        color: 'var(--white)',
                        padding: '16px',
                        fontSize: '16px',
                        fontWeight: '600',
                        marginTop: 'var(--space-s)',
                        borderRadius: '4px'
                    }}
                >
                    Save Preferences
                </button>
            </div>
        </div>
    );
};

export default Settings;
