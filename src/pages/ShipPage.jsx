import React, { useEffect, useState } from 'react';
import ContextHeader from '../components/layout/ContextHeader';
import EmptyState from '../components/ui/EmptyState';
import { Lock, Rocket, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './ShipPage.module.css';

export default function ShipPage() {
    const navigate = useNavigate();
    const [locked, setLocked] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('jobTrackerTestStatus');
        if (stored) {
            const checks = JSON.parse(stored);
            // Hardcoded ID check to ensure 10 specific items
            const requiredIds = [
                'prefs_persist', 'match_score', 'matches_toggle', 'save_persist',
                'apply_link', 'status_persist', 'status_filter', 'digest_gen',
                'digest_persist', 'no_errors'
            ];
            const allPassed = requiredIds.every(id => checks[id]);
            setLocked(!allPassed);
        } else {
            setLocked(true);
        }
    }, []);

    if (locked) {
        return (
            <div className={styles.page}>
                <ContextHeader
                    title="Deployment Locked"
                    description="Quality assurance protocol not met."
                />
                <EmptyState
                    title="Access Denied"
                    description="You cannot proceed to shipping until all system verification tests have passed."
                    icon={Lock}
                    actionLabel="Go to Test Checklist"
                    onAction={() => navigate('/jt/07-test')}
                />
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <ContextHeader
                title="Ready for Deployment"
                description="All systems go. The application is verified and ready to ship."
            />

            <div className={styles.successContainer}>
                <div className={styles.heroIcon}>
                    <Rocket size={64} strokeWidth={1} />
                </div>
                <h2 className={styles.heroTitle}>Job Notification Tracker is Ready</h2>
                <p className={styles.heroText}>
                    You have successfully built a premium, coherent SaaS application with:
                </p>
                <ul className={styles.featureList}>
                    <li><CheckCircle size={16} /> Intelligent Match Scoring</li>
                    <li><CheckCircle size={16} /> Daily Digest Engine</li>
                    <li><CheckCircle size={16} /> Application Status Tracking</li>
                    <li><CheckCircle size={16} /> Persistent User Preferences</li>
                </ul>
                <p className={styles.heroFooter}>
                    Great work. This build meets the KodNest Premium Standard.
                </p>
            </div>
        </div>
    );
}
