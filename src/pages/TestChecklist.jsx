import { useState, useEffect } from 'react';

const TestChecklist = () => {
    const testItems = [
        { id: 'prefs', label: 'Preferences persist after refresh', how: 'Change settings, refresh browser, and check if they remain.' },
        { id: 'match', label: 'Match score calculates correctly', how: 'Add skills in settings and verify score updates on dashboard.' },
        { id: 'toggle', label: '"Show only matches" toggle works', how: 'Toggle it on dashboard and ensure low scores are hidden.' },
        { id: 'save', label: 'Save job persists after refresh', how: 'Save a job, refresh, and check the Saved page.' },
        { id: 'apply', label: 'Apply opens in new tab', how: 'Click apply and ensure it doesn\'t close the current app.' },
        { id: 'statusPersist', label: 'Status update persists after refresh', how: 'Update status, refresh, and verify badge color.' },
        { id: 'statusFilter', label: 'Status filter works correctly', how: 'Filter by "Applied" and ensure only applied jobs show.' },
        { id: 'digestTop', label: 'Digest generates top 10 by score', how: 'Generate digest and verify jobs are sorted by match score.' },
        { id: 'digestPersist', label: 'Digest persists for the day', how: 'Generate digest, refresh, and check if it\'s still there.' },
        { id: 'console', label: 'No console errors on main pages', how: 'Open DevTools (F12) and check the Console tab for red errors.' }
    ];

    const [checkedItems, setCheckedItems] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem('jt_test_checklist');
        if (saved) {
            setCheckedItems(JSON.parse(saved));
        }
    }, []);

    const handleToggle = (id) => {
        const updated = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(updated);
        localStorage.setItem('jt_test_checklist', JSON.stringify(updated));
    };

    const resetTests = () => {
        setCheckedItems({});
        localStorage.removeItem('jt_test_checklist');
    };

    const passedCount = Object.values(checkedItems).filter(Boolean).length;
    const allPassed = passedCount === 10;

    return (
        <div className="section" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: 'var(--space-l)', textAlign: 'center' }}>
                <h1 style={{ fontSize: '40px', marginBottom: 'var(--space-xs)' }}>Test Checklist</h1>
                <p>Verify system integrity before final deployment.</p>

                <div style={{
                    marginTop: '20px',
                    padding: '20px',
                    backgroundColor: allPassed ? '#DCFCE7' : '#FEF2F2',
                    border: `1px solid ${allPassed ? '#166534' : '#FCA5A5'}`,
                    borderRadius: '4px'
                }}>
                    <h2 style={{ color: allPassed ? '#166534' : '#991B1B', fontSize: '24px' }}>
                        Tests Passed: {passedCount} / 10
                    </h2>
                    {!allPassed && (
                        <p style={{ color: '#991B1B', fontWeight: '500', marginTop: '8px' }}>
                            Resolve all issues before shipping.
                        </p>
                    )}
                </div>
            </div>

            <div style={{ backgroundColor: 'var(--white)', border: '1px solid var(--border-color)', borderRadius: '4px', padding: 'var(--space-l)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {testItems.map((item) => (
                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #eee' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <input
                                    type="checkbox"
                                    id={item.id}
                                    checked={!!checkedItems[item.id]}
                                    onChange={() => handleToggle(item.id)}
                                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                />
                                <label htmlFor={item.id} style={{ fontSize: '16px', cursor: 'pointer', fontWeight: checkedItems[item.id] ? '600' : '400' }}>
                                    {item.label}
                                </label>
                            </div>
                            <div style={{ position: 'relative' }} className="group">
                                <span style={{
                                    cursor: 'help',
                                    fontSize: '12px',
                                    color: 'var(--text-secondary)',
                                    border: '1px solid #ccc',
                                    borderRadius: '50%',
                                    width: '18px',
                                    height: '18px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>?</span>
                                <div style={{
                                    position: 'absolute',
                                    zIndex: 10,
                                    bottom: '125%',
                                    left: '50%',
                                    marginLeft: '-100px',
                                }} className="tooltip">
                                    {item.how}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={resetTests}
                        style={{
                            padding: '10px 20px',
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'transparent',
                            color: 'var(--text-secondary)',
                            fontSize: '13px',
                            cursor: 'pointer'
                        }}
                    >
                        Reset Test Status
                    </button>
                </div>
            </div>

            <style>{`
        .tooltip {
          visibility: hidden;
          opacity: 0;
          width: 200px;
          backgroundColor: #333;
          color: #fff;
          text-align: center;
          border-radius: 4px;
          padding: 8px;
          transition: opacity 0.3s;
          font-size: 11px;
          line-height: 1.4;
          pointer-events: none;
        }
        .group:hover .tooltip {
          visibility: visible;
          opacity: 1;
        }
      `}</style>
        </div>
    );
};

export default TestChecklist;
