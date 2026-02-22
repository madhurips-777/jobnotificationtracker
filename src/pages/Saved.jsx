import { useState, useEffect, useMemo } from 'react';
import { jobs } from '../data/jobs';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import { calculateMatchScore } from '../utils/scoring';
import { getStatusData, saveStatus } from '../utils/statuses';

const Saved = () => {
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [userPrefs, setUserPrefs] = useState(null);
    const [statusMap, setStatusMap] = useState({});
    const [toast, setToast] = useState('');

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        setSavedJobIds(saved);

        const prefs = localStorage.getItem('jobTrackerPreferences');
        if (prefs) {
            setUserPrefs(JSON.parse(prefs));
        }

        setStatusMap(getStatusData());
    }, []);

    const handleSave = (id) => {
        const updated = savedJobIds.filter(jobId => jobId !== id);
        setSavedJobIds(updated);
        localStorage.setItem('savedJobs', JSON.stringify(updated));
    };

    const handleStatusChange = (jobId, status) => {
        const updated = saveStatus(jobId, status);
        setStatusMap(updated);
        setToast(`Status updated: ${status}`);
        setTimeout(() => setToast(''), 3000);
    };

    const savedJobsList = useMemo(() => {
        const filtered = jobs.filter(job => savedJobIds.includes(job.id));
        return filtered.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, userPrefs)
        }));
    }, [savedJobIds, userPrefs]);

    const hasPrefs = userPrefs && userPrefs.roleKeywords;

    return (
        <div className="section">
            <div style={{ marginBottom: 'var(--space-l)' }}>
                <h1 style={{ fontSize: '40px', marginBottom: 'var(--space-xs)' }}>Saved Jobs</h1>
                <p>Manage your shortlisted opportunities.</p>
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

            {savedJobsList.length > 0 ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: 'var(--space-m)'
                }}>
                    {savedJobsList.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onView={setSelectedJob}
                            onSave={handleSave}
                            isSaved={true}
                            score={hasPrefs ? job.matchScore : undefined}
                            status={statusMap[job.id]?.status}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h2>No saved jobs yet.</h2>
                    <p>Go to the Dashboard to find and save opportunities.</p>
                    <a href="#/dashboard" style={{ marginTop: '20px', padding: '12px 24px', backgroundColor: 'var(--text-primary)', color: 'white' }}>
                        Browse Jobs
                    </a>
                </div>
            )}

            <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
        </div>
    );
};

export default Saved;
