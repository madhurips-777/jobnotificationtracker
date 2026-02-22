export const calculateMatchScore = (job, userPrefs) => {
    if (!userPrefs || !userPrefs.roleKeywords) return 0;

    let score = 0;

    const roleKeywords = userPrefs.roleKeywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k !== '');
    const userSkills = userPrefs.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s !== '');

    // 1. Role Keyword in Title (+25)
    const titleMatch = roleKeywords.some(keyword => job.title.toLowerCase().includes(keyword));
    if (titleMatch) score += 25;

    // 2. Role Keyword in Description (+15)
    const descMatch = roleKeywords.some(keyword => job.description.toLowerCase().includes(keyword));
    if (descMatch) score += 15;

    // 3. Location Match (+15)
    if (userPrefs.preferredLocations && userPrefs.preferredLocations.includes(job.location)) {
        score += 15;
    }

    // 4. Mode Match (+10)
    if (userPrefs.preferredMode && userPrefs.preferredMode.includes(job.mode)) {
        score += 10;
    }

    // 5. Experience Match (+10)
    if (userPrefs.experienceLevel === job.experience) {
        score += 10;
    }

    // 6. Skill Overlap (+15)
    const jobSkills = job.skills.map(s => s.toLowerCase());
    const skillOverlap = userSkills.some(skill => jobSkills.includes(skill));
    if (skillOverlap) score += 15;

    // 7. Recent Post (+5)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // 8. Source is LinkedIn (+5)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(score, 100);
};

export const getScoreColor = (score) => {
    if (score >= 80) return '#166534'; // Green
    if (score >= 60) return '#92400E'; // Amber
    if (score >= 40) return '#525252'; // Neutral
    return '#A3A3A3'; // Grey
};
