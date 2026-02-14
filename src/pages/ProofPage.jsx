import React, { useState, useEffect } from 'react';
import ContextHeader from '../components/layout/ContextHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { CheckCircle, Circle, Copy, ExternalLink, ShieldCheck, Clock } from 'lucide-react';
import styles from './ProofPage.module.css';

const STEPS = [
    { id: '1', label: 'Project Setup & Design System' },
    { id: '2', label: 'Core Navigation & Routing' },
    { id: '3', label: 'Realistic Data Integration' },
    { id: '4', label: 'Match Scoring Engine' },
    { id: '5', label: 'Daily Digest Engine' },
    { id: '6', label: 'Status Tracking System' },
    { id: '7', label: 'Test Checklist Verification' },
    { id: '8', label: 'Final Polish & Assembly' },
];

export default function ProofPage() {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [isTestPassed, setIsTestPassed] = useState(false);
    const [copyStatus, setCopyStatus] = useState('Copy Final Submission');

    useEffect(() => {
        // Load links
        const savedLinks = localStorage.getItem('jobTrackerSubmission');
        if (savedLinks) {
            setLinks(JSON.parse(savedLinks));
        }

        // Check Test Status
        const testStatus = localStorage.getItem('jobTrackerTestStatus');
        if (testStatus) {
            const checks = JSON.parse(testStatus);
            const requiredIds = [
                'prefs_persist', 'match_score', 'matches_toggle', 'save_persist',
                'apply_link', 'status_persist', 'status_filter', 'digest_gen',
                'digest_persist', 'no_errors'
            ];
            setIsTestPassed(requiredIds.every(id => checks[id]));
        }
    }, []);

    const handleLinkChange = (e) => {
        const { name, value } = e.target;
        const newLinks = { ...links, [name]: value };
        setLinks(newLinks);
        localStorage.setItem('jobTrackerSubmission', JSON.stringify(newLinks));
    };

    const isShippable = links.lovable && links.github && links.deployed && isTestPassed;

    const handleCopy = () => {
        const text = `Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deployed}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`;

        navigator.clipboard.writeText(text);
        setCopyStatus('Copied!');
        setTimeout(() => setCopyStatus('Copy Final Submission'), 2000);
    };

    return (
        <div className={styles.page}>
            <ContextHeader
                title="Proof of Work"
                description="Final verification and submission status for Project 1."
            />

            <div className={styles.content}>
                {/* Status Banner */}
                <div className={`${styles.statusBanner} ${isShippable ? styles.shipped : styles.pending}`}>
                    {isShippable ? (
                        <>
                            <ShieldCheck size={24} />
                            <div>
                                <h3 className={styles.statusTitle}>Project Shipped Successfully</h3>
                                <p className={styles.statusDesc}>All systems go. Ready for evaluation.</p>
                            </div>
                        </>
                    ) : (
                        <>
                            <Clock size={24} />
                            <div>
                                <h3 className={styles.statusTitle}>Submission In Progress</h3>
                                <p className={styles.statusDesc}>Complete all steps and fields to finalize.</p>
                            </div>
                        </>
                    )}
                </div>

                <div className={styles.grid}>
                    {/* Left Column: Input Forms */}
                    <div className={styles.leftCol}>
                        <Card className={styles.card}>
                            <h3 className={styles.cardTitle}>Artifact Collection</h3>
                            <p className={styles.cardDesc}>Provide the required links for your submission.</p>

                            <div className={styles.inputGroup}>
                                <label>Lovable Project Link</label>
                                <input
                                    type="url"
                                    name="lovable"
                                    placeholder="https://lovable.dev/..."
                                    value={links.lovable}
                                    onChange={handleLinkChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label>GitHub Repository Link</label>
                                <input
                                    type="url"
                                    name="github"
                                    placeholder="https://github.com/..."
                                    value={links.github}
                                    onChange={handleLinkChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label>Deployed URL</label>
                                <input
                                    type="url"
                                    name="deployed"
                                    placeholder="https://vercel.app/..."
                                    value={links.deployed}
                                    onChange={handleLinkChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.exportAction}>
                                <Button
                                    variant="primary"
                                    disabled={!isShippable}
                                    onClick={handleCopy}
                                    style={{ width: '100%' }}
                                >
                                    <Copy size={16} /> {copyStatus}
                                </Button>
                            </div>
                        </Card>
                    </div>

                    {/* Right Column: Step Summary */}
                    <div className={styles.rightCol}>
                        <Card className={styles.card}>
                            <h3 className={styles.cardTitle}>Step Completion Summary</h3>
                            <div className={styles.stepList}>
                                {STEPS.map((step, index) => (
                                    <div key={step.id} className={styles.stepItem}>
                                        <div className={styles.stepIcon}>
                                            <CheckCircle size={18} fill="#16A34A" color="white" />
                                        </div>
                                        <span className={styles.stepLabel}>{step.label}</span>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.testStatus}>
                                <div className={styles.stepItem}>
                                    <div className={styles.stepIcon}>
                                        {isTestPassed ? (
                                            <CheckCircle size={18} fill="#16A34A" color="white" />
                                        ) : (
                                            <Circle size={18} color="#ccc" />
                                        )}
                                    </div>
                                    <span className={isTestPassed ? styles.stepLabel : styles.stepLabelPending}>
                                        System Verification (10/10)
                                    </span>
                                </div>
                                {!isTestPassed && (
                                    <a href="/jt/07-test" className={styles.fixLink}>Complete Checklist →</a>
                                )}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
