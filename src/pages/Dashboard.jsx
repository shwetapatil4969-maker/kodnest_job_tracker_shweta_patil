import React, { useState, useEffect, useMemo } from 'react';
import ContextHeader from '../components/layout/ContextHeader';
import EmptyState from '../components/ui/EmptyState';
import JobCard from '../components/jobs/JobCard';
import FilterBar from '../components/jobs/FilterBar';
import { jobs } from '../data/jobs';
import { Database, Zap, CheckCircle } from 'lucide-react';
import { calculateMatchScore } from '../utils/scoring';
import { getJobStatuses, updateJobStatus, JOB_STATUS } from '../utils/status';
import styles from './Dashboard.module.css';

export default function Dashboard() {
    const [preferences, setPreferences] = useState(null);
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [jobStatuses, setJobStatuses] = useState({});
    const [notification, setNotification] = useState(null);

    const [filters, setFilters] = useState({
        search: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        status: '',
        showMatchesOnly: false,
        sortBy: 'latest' // latest, score, salary
    });

    // Load data on mount
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        setSavedJobIds(saved);

        const prefs = localStorage.getItem('jobTrackerPreferences');
        if (prefs) {
            setPreferences(JSON.parse(prefs));
        }

        setJobStatuses(getJobStatuses());
    }, []);

    // Compute processed jobs
    const processedJobs = useMemo(() => {
        let result = jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, preferences),
            status: jobStatuses[job.id] || JOB_STATUS.NOT_APPLIED
        }));

        // Filter Logic
        if (filters.search) {
            const q = filters.search.toLowerCase();
            result = result.filter(job =>
                job.title.toLowerCase().includes(q) ||
                job.company.toLowerCase().includes(q) ||
                job.skills.some(skill => skill.toLowerCase().includes(q))
            );
        }

        if (filters.location) {
            result = result.filter(job => job.location.includes(filters.location));
        }

        if (filters.mode) {
            result = result.filter(job => job.mode === filters.mode);
        }

        if (filters.experience) {
            result = result.filter(job => job.experience === filters.experience);
        }

        if (filters.source) {
            result = result.filter(job => job.source === filters.source);
        }

        if (filters.status) {
            result = result.filter(job => job.status === filters.status);
        }

        // Smart Match Toggle
        if (filters.showMatchesOnly && preferences) {
            result = result.filter(job => job.matchScore >= (preferences.minMatchScore || 40));
        }

        // Sort Logic
        result.sort((a, b) => {
            if (filters.sortBy === 'score') {
                return b.matchScore - a.matchScore;
            }
            if (filters.sortBy === 'salary') {
                const getSalary = (str) => {
                    const match = str.match(/\d+(\.\d+)?/);
                    return match ? parseFloat(match[0]) : 0;
                };
                return getSalary(b.salaryRange) - getSalary(a.salaryRange);
            }
            return a.postedDaysAgo - b.postedDaysAgo;
        });

        return result;
    }, [filters, preferences, jobStatuses]);

    const toggleSave = (id) => {
        let newSaved;
        if (savedJobIds.includes(id)) {
            newSaved = savedJobIds.filter(savedId => savedId !== id);
        } else {
            newSaved = [...savedJobIds, id];
        }
        setSavedJobIds(newSaved);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
    };

    const handleStatusChange = (id, newStatus, title, company) => {
        const updated = updateJobStatus(id, newStatus, title, company);
        setJobStatuses({ ...updated });

        // Show toast
        if (newStatus !== JOB_STATUS.NOT_APPLIED) {
            setNotification(`Status updated: ${newStatus}`);
            setTimeout(() => setNotification(null), 3000);
        }
    };

    const handleToggleSmartMatch = () => {
        setFilters(prev => ({ ...prev, showMatchesOnly: !prev.showMatchesOnly }));
    };

    const handleSortChange = (e) => {
        setFilters(prev => ({ ...prev, sortBy: e.target.value }));
    };

    return (
        <div className={styles.dashboard}>
            <ContextHeader
                title="Dashboard"
                description={`Showing ${processedJobs.length} opportunities matching your criteria.`}
            />

            {!preferences && (
                <div className={styles.noticeBanner}>
                    <Zap size={16} fill="currentColor" />
                    <span>Set your preferences in Settings to activate intelligent matching.</span>
                </div>
            )}

            {notification && (
                <div className={styles.toast}>
                    <CheckCircle size={16} /> {notification}
                </div>
            )}

            <div className={styles.content}>
                <div className={styles.controls}>
                    <FilterBar filters={filters} setFilters={setFilters} />

                    <div className={styles.controlRow}>
                        {preferences && (
                            <label className={styles.toggleLabel}>
                                <input
                                    type="checkbox"
                                    checked={filters.showMatchesOnly}
                                    onChange={handleToggleSmartMatch}
                                />
                                Show only matches (&ge; {preferences.minMatchScore}%)
                            </label>
                        )}

                        <div className={styles.sortWrapper}>
                            <span className={styles.sortLabel}>Sort by:</span>
                            <select
                                value={filters.sortBy}
                                onChange={handleSortChange}
                                className={styles.sortSelect}
                            >
                                <option value="latest">Latest</option>
                                <option value="score">Match Score</option>
                                <option value="salary">Salary (High to Low)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {processedJobs.length > 0 ? (
                    <div className={styles.grid}>
                        {processedJobs.map(job => (
                            <JobCard
                                key={job.id}
                                job={job}
                                isSaved={savedJobIds.includes(job.id)}
                                onToggleSave={toggleSave}
                                matchScore={preferences ? job.matchScore : undefined}
                                status={job.status}
                                onStatusChange={handleStatusChange}
                            />
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        title="No Jobs Found"
                        description={filters.showMatchesOnly || filters.status
                            ? "No roles match your strict criteria. Try relaxing your filters."
                            : "Try adjusting your filters to see more results."}
                        icon={Database}
                    />
                )}
            </div>
        </div>
    );
}
