import { useState, useEffect, useMemo } from 'react';
import { jobs } from '../data/jobs';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import FilterBar from '../components/FilterBar';
import { calculateMatchScore } from '../utils/scoring';
import { getStatusData, saveStatus } from '../utils/statuses';

const Dashboard = () => {
    const [filters, setFilters] = useState({
        keyword: '',
        location: 'All Locations',
        mode: 'All Modes',
        experience: 'All Experience',
        status: 'All Statuses',
        source: 'All Sources',
        sort: 'Latest',
        showOnlyMatches: false
    });

    const [selectedJob, setSelectedJob] = useState(null);
    const [savedJobIds, setSavedJobIds] = useState([]);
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
        let updated;
        if (savedJobIds.includes(id)) {
            updated = savedJobIds.filter(jobId => jobId !== id);
        } else {
            updated = [...savedJobIds, id];
        }
        setSavedJobIds(updated);
        localStorage.setItem('savedJobs', JSON.stringify(updated));
    };

    const handleStatusChange = (jobId, status) => {
        const updated = saveStatus(jobId, status);
        setStatusMap(updated);
        setToast(`Status updated: ${status}`);
        setTimeout(() => setToast(''), 3000);
    };

    const processedJobs = useMemo(() => {
        // 1. Calculate scores
        const jobsWithScores = jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, userPrefs),
            status: statusMap[job.id]?.status || 'Not Applied'
        }));

        // 2. Extract salary for sorting
        const getSalaryValue = (salaryStr) => {
            if (salaryStr.includes('LPA')) {
                const parts = salaryStr.split('–')[1] || salaryStr.split('–')[0];
                return parseFloat(parts) || 0;
            }
            if (salaryStr.includes('k/month')) {
                const parts = salaryStr.split('–')[1] || salaryStr.split('–')[0];
                const val = parseFloat(parts.replace('₹', '').replace('k', '')) || 0;
                return (val * 12) / 100; // rough convert to LPA for comparison
            }
            return 0;
        };

        // 3. Filter
        return jobsWithScores.filter(job => {
            const matchesKeyword = job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
                job.company.toLowerCase().includes(filters.keyword.toLowerCase());
            const matchesLocation = filters.location === 'All Locations' || job.location === filters.location;
            const matchesMode = filters.mode === 'All Modes' || job.mode === filters.mode;
            const matchesExperience = filters.experience === 'All Experience' || job.experience === filters.experience;
            const matchesSource = filters.source === 'All Sources' || job.source === filters.source;
            const matchesStatus = filters.status === 'All Statuses' || job.status === filters.status;
            const matchesThreshold = !filters.showOnlyMatches || (job.matchScore >= (userPrefs?.minMatchScore || 0));

            return matchesKeyword && matchesLocation && matchesMode && matchesExperience && matchesSource && matchesStatus && matchesThreshold;
        }).sort((a, b) => {
            // 4. Sort
            if (filters.sort === 'Latest') return a.postedDaysAgo - b.postedDaysAgo;
            if (filters.sort === 'Oldest') return b.postedDaysAgo - a.postedDaysAgo;
            if (filters.sort === 'Score') return b.matchScore - a.matchScore;
            if (filters.sort === 'Salary') return getSalaryValue(b.salaryRange) - getSalaryValue(a.salaryRange);
            return 0;
        });
    }, [userPrefs, filters, statusMap]);

    const hasPrefs = userPrefs && userPrefs.roleKeywords;

    return (
        <div className="section">
            <div style={{ marginBottom: 'var(--space-l)' }}>
                <h1 style={{ fontSize: '40px', marginBottom: 'var(--space-xs)' }}>Dashboard</h1>
                <p>Browse precision-matched opportunities.</p>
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

            {!hasPrefs && (
                <div style={{
                    backgroundColor: '#FEF2F2',
                    border: '1px solid #FCA5A5',
                    padding: '16px',
                    borderRadius: '4px',
                    marginBottom: 'var(--space-m)',
                    color: '#991B1B',
                    fontSize: '14px',
                    fontWeight: '500'
                }}>
                    Set your preferences in <a href="#/settings" style={{ textDecoration: 'underline', color: 'inherit' }}>Settings</a> to activate intelligent matching.
                </div>
            )}

            <FilterBar filters={filters} setFilters={setFilters} hasPrefs={hasPrefs} />

            {processedJobs.length > 0 ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: 'var(--space-m)'
                }}>
                    {processedJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onView={setSelectedJob}
                            onSave={handleSave}
                            isSaved={savedJobIds.includes(job.id)}
                            score={hasPrefs ? job.matchScore : undefined}
                            status={statusMap[job.id]?.status}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state" style={{ border: '1px dashed var(--border-color)', borderRadius: '8px' }}>
                    <h2>No roles match your criteria.</h2>
                    <p>Adjust filters or lower your threshold.</p>
                </div>
            )}

            <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
        </div>
    );
};

export default Dashboard;
