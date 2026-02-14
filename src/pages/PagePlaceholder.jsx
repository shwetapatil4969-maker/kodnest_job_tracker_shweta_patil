import React from 'react';
import styles from '../components/layout/ContextHeader.module.css'; // Reusing ContextHeader styles for consistency

export default function PagePlaceholder({ title }) {
    return (
        <div style={{ padding: '40px 64px' }}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>This section will be built in the next step.</p>
        </div>
    );
}
