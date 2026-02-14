import React, { useState } from 'react';
import styles from './ProofFooter.module.css';
import Button from '../ui/Button';

export default function ProofFooter() {
    const [checks, setChecks] = useState({
        ui: false,
        logic: false,
        test: false,
        deploy: false
    });

    const toggle = (key) => setChecks(prev => ({ ...prev, [key]: !prev[key] }));

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.label}>Proof of Work:</div>

                <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={checks.ui} onChange={() => toggle('ui')} />
                    <span>UI Built</span>
                </label>

                <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={checks.logic} onChange={() => toggle('logic')} />
                    <span>Logic Working</span>
                </label>

                <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={checks.test} onChange={() => toggle('test')} />
                    <span>Test Passed</span>
                </label>

                <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={checks.deploy} onChange={() => toggle('deploy')} />
                    <span>Deployed</span>
                </label>
            </div>
        </footer>
    );
}
