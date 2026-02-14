import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import styles from './LandingPage.module.css';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <h1 className={styles.headline}>Stop Missing The Right Jobs.</h1>
                <p className={styles.subtext}>
                    Precision-matched job discovery delivered daily at 9AM.
                </p>
                <div className={styles.actions}>
                    <Button
                        variant="primary"
                        onClick={() => navigate('/settings')}
                        style={{ padding: '12px 32px', fontSize: '16px' }}
                    >
                        Start Tracking
                    </Button>
                </div>
            </div>
        </div>
    );
}
