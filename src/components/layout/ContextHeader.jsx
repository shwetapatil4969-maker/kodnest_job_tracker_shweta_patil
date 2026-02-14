import React from 'react';
import styles from './ContextHeader.module.css';

export default function ContextHeader({ title, description }) {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>{description}</p>
        </header>
    );
}
