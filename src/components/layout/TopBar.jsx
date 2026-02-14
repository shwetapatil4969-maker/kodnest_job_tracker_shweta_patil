import React from 'react';
import styles from './TopBar.module.css';

export default function TopBar({ step = 1, totalSteps = 5, status = 'In Progress', children }) {
    return (
        <div className={styles.topbar}>
            <div className={styles.section}>
                <div className={styles.projectName}>KodNest Premium</div>
            </div>

            <div className={styles.center}>
                {children || <span className={styles.progress}>Step {step} / {totalSteps}</span>}
            </div>

            <div className={styles.section} style={{ justifyContent: 'flex-end' }}>
                <div className={styles.statusBadge}>
                    <span className={styles.statusDot}></span>
                    {status}
                </div>
            </div>
        </div>
    );
}
