const FilterBar = ({ filters, setFilters, hasPrefs }) => {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const locations = ["All Locations", "Bangalore", "Hyderabad", "Mumbai", "Gurgaon", "Chennai", "Pune", "Noida", "Delhi"];
    const modes = ["All Modes", "Remote", "Hybrid", "Onsite"];
    const experiences = ["All Experience", "Fresher", "0-1", "1-3", "3-5"];
    const sources = ["All Sources", "LinkedIn", "Naukri", "Indeed"];
    const statuses = ["All Statuses", "Not Applied", "Applied", "Rejected", "Selected"];

    return (
        <div style={{
            backgroundColor: 'var(--white)',
            border: '1px solid var(--border-color)',
            padding: 'var(--space-m)',
            marginBottom: 'var(--space-l)',
            borderRadius: '4px'
        }}>
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '16px'
            }}>
                <input
                    name="keyword"
                    value={filters.keyword}
                    onChange={handleChange}
                    placeholder="Keyword search (title/company)"
                    style={{
                        flex: '1 1 250px',
                        padding: '8px 12px',
                        border: '1px solid var(--border-color)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px'
                    }}
                />

                <select
                    name="location"
                    value={filters.location}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', border: '1px solid var(--border-color)', fontSize: '14px' }}
                >
                    {locations.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>

                <select
                    name="mode"
                    value={filters.mode}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', border: '1px solid var(--border-color)', fontSize: '14px' }}
                >
                    {modes.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>

                <select
                    name="experience"
                    value={filters.experience}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', border: '1px solid var(--border-color)', fontSize: '14px' }}
                >
                    {experiences.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>

                <select
                    name="status"
                    value={filters.status}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', border: '1px solid var(--border-color)', fontSize: '14px', backgroundColor: '#f9f9f9', fontWeight: '600' }}
                >
                    {statuses.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>

                <select
                    name="source"
                    value={filters.source}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', border: '1px solid var(--border-color)', fontSize: '14px' }}
                >
                    {sources.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>

                <select
                    name="sort"
                    value={filters.sort}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', border: '1px solid var(--border-color)', fontSize: '14px' }}
                >
                    <option value="Latest">Latest</option>
                    <option value="Score">Match Score</option>
                    <option value="Salary">Salary (High-Low)</option>
                    <option value="Oldest">Oldest</option>
                </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                    type="checkbox"
                    name="showOnlyMatches"
                    id="showOnlyMatches"
                    checked={filters.showOnlyMatches}
                    onChange={handleChange}
                    disabled={!hasPrefs}
                    style={{ cursor: hasPrefs ? 'pointer' : 'not-allowed' }}
                />
                <label
                    htmlFor="showOnlyMatches"
                    style={{
                        fontSize: '14px',
                        cursor: hasPrefs ? 'pointer' : 'not-allowed',
                        color: hasPrefs ? 'var(--text-primary)' : 'var(--text-secondary)'
                    }}
                >
                    Show only jobs above my threshold
                </label>
            </div>
        </div>
    );
};

export default FilterBar;
