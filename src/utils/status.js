export const JOB_STATUS = {
    NOT_APPLIED: 'Not Applied',
    APPLIED: 'Applied',
    REJECTED: 'Rejected',
    SELECTED: 'Selected'
};

export const STATUS_COLORS = {
    [JOB_STATUS.NOT_APPLIED]: '#666666',
    [JOB_STATUS.APPLIED]: '#2563EB', // Blue
    [JOB_STATUS.REJECTED]: '#DC2626', // Red
    [JOB_STATUS.SELECTED]: '#16A34A', // Green
};

export function getJobStatuses() {
    const stored = localStorage.getItem('jobTrackerStatus');
    return stored ? JSON.parse(stored) : {};
}

export function getStatusHistory() {
    const stored = localStorage.getItem('jobTrackerStatusHistory');
    return stored ? JSON.parse(stored) : [];
}

export function updateJobStatus(jobId, newStatus, jobTitle, company) {
    // Update Current Status Map
    const statuses = getJobStatuses();
    if (statuses[jobId] === newStatus) return; // No change

    statuses[jobId] = newStatus;
    localStorage.setItem('jobTrackerStatus', JSON.stringify(statuses));

    // Update History Log for Digest
    if (newStatus !== JOB_STATUS.NOT_APPLIED) {
        const history = getStatusHistory();
        const entry = {
            id: Date.now(), // simple unique id
            jobId,
            jobTitle,
            company,
            status: newStatus,
            timestamp: new Date().toISOString()
        };

        // Keep last 50 updates
        const updatedHistory = [entry, ...history].slice(0, 50);
        localStorage.setItem('jobTrackerStatusHistory', JSON.stringify(updatedHistory));
    }

    return statuses;
}
