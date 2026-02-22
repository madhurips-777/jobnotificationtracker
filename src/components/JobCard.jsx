import { getScoreColor } from '../utils/scoring';
import { STYLES } from '../utils/statuses';

const JobCard = ({ job, onView, onSave, isSaved, score, status, onStatusChange }) => {
    const statusOptions = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

    return (
        <div style={{
            backgroundColor: 'var(--white)',
            border: '1px solid var(--border-color)',
            padding: 'var(--space-m)',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-s)',
            position: 'relative',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <h3 style={{ fontSize: '18px', color: 'var(--text-primary)' }}>{job.title}</h3>
                        {score !== undefined && (
                            <span style={{
                                fontSize: '11px',
                                fontWeight: '700',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                backgroundColor: getScoreColor(score),
                                color: 'white'
                            }}>
                                {score}% Match
                            </span>
                        )}
                    </div>
                    <p style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '14px' }}>{job.company}</p>
                </div>
                <span style={{
                    fontSize: '10px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    padding: '4px 8px',
                    backgroundColor: STYLES[status || 'Not Applied'].bg,
                    border: `1px solid ${STYLES[status || 'Not Applied'].color}`,
                    borderRadius: '2px',
                    color: STYLES[status || 'Not Applied'].color
                }}>
                    {status || 'Not Applied'}
                </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <span>{job.location} • {job.mode}</span>
                <span>|</span>
                <span>Exp: {job.experience}</span>
                <span>|</span>
                <span style={{ color: 'var(--accent-color)', fontWeight: '600' }}>{job.salaryRange}</span>
            </div>

            <div style={{ padding: '8px 0', borderTop: '1px solid #eee', borderBottom: '1px solid #eee' }}>
                <p style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '700' }}>Update Status</p>
                <div style={{ display: 'flex', gap: '4px' }}>
                    {statusOptions.map(opt => (
                        <button
                            key={opt}
                            onClick={() => onStatusChange(job.id, opt)}
                            style={{
                                fontSize: '10px',
                                padding: '4px 8px',
                                borderRadius: '2px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: status === opt || (!status && opt === 'Not Applied') ? STYLES[opt].color : 'transparent',
                                color: status === opt || (!status && opt === 'Not Applied') ? 'white' : 'var(--text-secondary)',
                                cursor: 'pointer'
                            }}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-s)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}
                </span>
                <div className="flex gap-s">
                    <button
                        onClick={() => onView(job)}
                        style={{ fontSize: '12px', padding: '6px 12px', background: 'transparent', border: '1px solid var(--border-color)' }}
                    >
                        View
                    </button>
                    <button
                        onClick={() => onSave(job.id)}
                        style={{
                            fontSize: '12px',
                            padding: '6px 12px',
                            background: isSaved ? 'var(--text-primary)' : 'transparent',
                            color: isSaved ? 'var(--white)' : 'var(--text-primary)',
                            border: '1px solid var(--text-primary)'
                        }}
                    >
                        {isSaved ? 'Saved' : 'Save'}
                    </button>
                    <a
                        href={job.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            fontSize: '12px',
                            padding: '6px 12px',
                            background: 'var(--accent-color)',
                            color: 'white',
                            borderRadius: '2px',
                            textAlign: 'center'
                        }}
                    >
                        Apply
                    </a>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
