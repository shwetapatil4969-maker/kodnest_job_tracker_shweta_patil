import React, { useState, useEffect } from 'react';
import ContextHeader from '../components/layout/ContextHeader';
import EmptyState from '../components/ui/EmptyState';
import JobCard from '../components/jobs/JobCard';
import { jobs } from '../data/jobs';
import { Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css'; // Reusing dashboard grid styles

export default function Saved() {
    const navigate = useNavigate();
    const [savedJobs, setSavedJobs] = useState([]);
    const [savedJobIds, setSavedJobIds] = useState([]);

    useEffect(() => {
        const savedIds = JSON.parse(localStorage.getItem('savedJobs') || '[]');
        setSavedJobIds(savedIds);
        const saved = jobs.filter(job => savedIds.includes(job.id));
        setSavedJobs(saved);
    }, []);

    const toggleSave = (id) => {
        // Determine new state
        const newSavedIds = savedJobIds.filter(savedId => savedId !== id);

        // Update local state and storage
        setSavedJobIds(newSavedIds);
        localStorage.setItem('savedJobs', JSON.stringify(newSavedIds));

        // Update displayed list
        setSavedJobs(savedJobs.filter(job => job.id !== id));
    };

    return (
        <div>
            <ContextHeader
                title="Saved Jobs"
                description={`You have ${savedJobs.length} saved opportunities.`}
            />

            <div className={styles.content}>
                {savedJobs.length > 0 ? (
                    <div className={styles.grid}>
                        {savedJobs.map(job => (
                            <JobCard
                                key={job.id}
                                job={job}
                                isSaved={true}
                                onToggleSave={toggleSave}
                            />
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        title="Your Collection is Empty"
                        description="Jobs you bookmark will appear here for focused follow-up."
                        actionLabel="Find Jobs"
                        onAction={() => navigate('/dashboard')}
                        icon={Bookmark}
                    />
                )}
            </div>
        </div>
    );
}
