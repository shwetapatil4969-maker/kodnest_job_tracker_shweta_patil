export function calculateMatchScore(job, preferences) {
    if (!preferences) return 0;

    let score = 0;
    const {
        roleKeywords = '',
        preferredLocations = [],
        preferredMode = [],
        experienceLevel = '',
        skills = ''
    } = preferences;

    // Normalize inputs
    const keywords = roleKeywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k);
    const userSkills = skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s);

    // Rule 1: Role Keyword in Title (+25)
    // If ANY keyword matches, add points (max once)
    const titleLower = job.title.toLowerCase();
    const hasTitleMatch = keywords.some(k => titleLower.includes(k));
    if (hasTitleMatch) score += 25;

    // Rule 2: Role Keyword in Description (+15)
    const descLower = job.description.toLowerCase();
    const hasDescMatch = keywords.some(k => descLower.includes(k));
    if (hasDescMatch) score += 15;

    // Rule 3: Location Match (+15)
    // preferredLocations is array from multi-select
    // Check if job.location matches ANY preferred location
    if (preferredLocations.some(loc => job.location.includes(loc))) {
        score += 15;
    }

    // Rule 4: Mode Match (+10)
    // preferredMode is array of selected modes (Remote, Hybrid, Onsite)
    if (preferredMode.includes(job.mode)) {
        score += 10;
    }

    // Rule 5: Experience Match (+10)
    // Exact match string
    if (experienceLevel && job.experience === experienceLevel) {
        score += 10;
    }

    // Rule 6: Skill Overlap (+15)
    // If ANY job skill matches ANY user skill
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const hasSkillOverlap = userSkills.some(us => jobSkillsLower.some(js => js.includes(us) || us.includes(js)));
    if (hasSkillOverlap) score += 15;

    // Rule 7: Recency (+5)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // Rule 8: Source LinkedIn (+5)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    // Cap at 100
    return Math.min(score, 100);
}

export function getScoreColor(score) {
    if (score >= 80) return '#2E7D32'; // Green
    if (score >= 60) return '#B45309'; // Amber
    if (score >= 40) return '#555555'; // Neutral
    return '#999999'; // Grey
}
