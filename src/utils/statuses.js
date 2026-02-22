export const STYLES = {
    'Not Applied': { color: '#525252', bg: '#F5F5F5' }, // Neutral
    'Applied': { color: '#1E40AF', bg: '#DBEAFE' },     // Blue
    'Rejected': { color: '#991B1B', bg: '#FEE2E2' },    // Red
    'Selected': { color: '#166534', bg: '#DCFCE7' }     // Green
};

export const getStatusData = () => {
    const data = localStorage.getItem('jobTrackerStatus');
    return data ? JSON.parse(data) : {};
};

export const saveStatus = (jobId, status) => {
    const current = getStatusData();
    const updated = {
        ...current,
        [jobId]: {
            status,
            timestamp: new Date().toISOString()
        }
    };
    localStorage.setItem('jobTrackerStatus', JSON.stringify(updated));
    return updated;
};
