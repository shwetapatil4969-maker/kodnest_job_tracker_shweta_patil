import React from 'react';
import { PackageOpen } from 'lucide-react';
import Button from './Button';
import styles from './EmptyState.module.css';

export default function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
    icon: Icon = PackageOpen
}) {
    return (
        <div className={styles.container}>
            <div className={styles.iconWrapper}>
                <Icon size={48} strokeWidth={1} />
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            {actionLabel && (
                <Button variant="primary" onClick={onAction}>
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}
