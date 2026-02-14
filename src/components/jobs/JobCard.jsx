import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import styles from './JobCard.module.css';
import { MapPin, Briefcase, Bookmark, ExternalLink, Building2, ChevronDown } from 'lucide-react';
import { getScoreColor } from '../../utils/scoring';
import { JOB_STATUS, STATUS_COLORS } from '../../utils/status';

export default function JobCard({ job, isSaved, onToggleSave, matchScore, status = JOB_STATUS.NOT_APPLIED, onStatusChange }) {
    const [showDetails, setShowDetails] = useState(false);

    const scoreColor = getScoreColor(matchScore);
    const statusColor = STATUS_COLORS[status];

    return (
        <Card className={styles.jobCard}>
            <div className={styles.header}>
                <div>
                    <h3 className={styles.title}>{job.title}</h3>
                    <div className={styles.companyRow}>
                        <Building2 size={14} className={styles.icon} />
                        <span className={styles.company}>{job.company}</span>
                        <span className={styles.badge}>{job.source}</span>
                    </div>
                </div>
                <div className={styles.metaRight}>
                    {matchScore !== undefined && (
                        <div
                            className={styles.scoreBadge}
                            style={{ backgroundColor: scoreColor }}
                            title="Match Score based on your preferences"
                        >
                            {matchScore}% Match
                        </div>
                    )}
                    <span className={styles.posted}>{job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo}d ago`}</span>
                </div>
            </div>

            <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                    <MapPin size={14} className={styles.icon} />
                    <span>{job.location} ({job.mode})</span>
                </div>
                <div className={styles.infoItem}>
                    <Briefcase size={14} className={styles.icon} />
                    <span>{job.experience}</span>
                </div>
                <div className={styles.infoItem}>
                    <span className={styles.salary}>{job.salaryRange}</span>
                </div>
            </div>

            <div className={styles.statusRow}>
                <span className={styles.statusLabel}>Status:</span>
                <select
                    value={status}
                    onChange={(e) => onStatusChange(job.id, e.target.value, job.title, job.company)}
                    className={styles.statusSelect}
                    style={{ borderColor: statusColor, color: statusColor, fontWeight: 500 }}
                >
                    {Object.values(JOB_STATUS).map(s => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>

            {showDetails && (
                <div className={styles.details}>
                    <div className={styles.skills}>
                        {job.skills.slice(0, 3).map(skill => (
                            <span key={skill} className={styles.skillTag}>{skill}</span>
                        ))}
                        {job.skills.length > 3 && <span className={styles.skillTag}>+{job.skills.length - 3}</span>}
                    </div>
                    <p className={styles.description}>{job.description}</p>
                </div>
            )}

            <div className={styles.actions}>
                <Button
                    variant="secondary"
                    onClick={() => setShowDetails(!showDetails)}
                    style={{ fontSize: '13px', padding: '8px 16px' }}
                >
                    {showDetails ? 'Hide' : 'View'}
                </Button>

                <div className={styles.rightActions}>
                    <button
                        className={`${styles.saveBtn} ${isSaved ? styles.saved : ''}`}
                        onClick={() => onToggleSave(job.id)}
                        aria-label={isSaved ? "Unsave" : "Save"}
                    >
                        <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
                    </button>

                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className={styles.applyLink}>
                        <Button variant="primary" style={{ fontSize: '13px', padding: '8px 16px' }}>
                            Apply <ExternalLink size={14} style={{ marginLeft: 4 }} />
                        </Button>
                    </a>
                </div>
            </div>
        </Card>
    );
}
