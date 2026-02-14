import React, { useState, useEffect } from 'react';
import ContextHeader from '../components/layout/ContextHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { CheckSquare, AlertTriangle, ShieldCheck, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './TestChecklist.module.css';

const TEST_ITEMS = [
    { id: 'prefs_persist', label: 'Preferences persist after refresh', tip: 'Reload Settings page and check values.' },
    { id: 'match_score', label: 'Match score calculates correctly', tip: 'Check if badges appear on Dashboard.' },
    { id: 'matches_toggle', label: '"Show only matches" toggle works', tip: 'Verify filtering logic.' },
    { id: 'save_persist', label: 'Save job persists after refresh', tip: 'Bookmark a job and reload.' },
    { id: 'apply_link', label: 'Apply opens in new tab', tip: 'Click apply and check browser tabs.' },
    { id: 'status_persist', label: 'Status update persists after refresh', tip: 'Change status to Applied and reload.' },
    { id: 'status_filter', label: 'Status filter works correctly', tip: 'Filter by "Applied" on Dashboard.' },
    { id: 'digest_gen', label: 'Digest generates top 10 by score', tip: 'Generate and count items.' },
    { id: 'digest_persist', label: 'Digest persists for the day', tip: 'Reload Digest page.' },
    { id: 'no_errors', label: 'No console errors on main pages', tip: 'Check Developer Tools console.' },
];

export default function TestChecklist() {
    const navigate = useNavigate();
    const [checklist, setChecklist] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem('jobTrackerTestStatus');
        if (saved) {
            setChecklist(JSON.parse(saved));
        }
    }, []);

    const toggleCheck = (id) => {
        const updated = { ...checklist, [id]: !checklist[id] };
        setChecklist(updated);
        localStorage.setItem('jobTrackerTestStatus', JSON.stringify(updated));
    };

    const resetChecks = () => {
        if (window.confirm('Reset all test progress?')) {
            setChecklist({});
            localStorage.removeItem('jobTrackerTestStatus');
        }
    };

    const checkedCount = TEST_ITEMS.filter(item => checklist[item.id]).length;
    const isComplete = checkedCount === TEST_ITEMS.length;

    return (
        <div className={styles.page}>
            <ContextHeader
                title="System Verification"
                description="Mandatory quality assurance checklist before shipping."
            />

            <div className={styles.content}>
                <div className={styles.summaryBar}>
                    <div className={styles.progressInfo}>
                        <span className={styles.count}>{checkedCount} / {TEST_ITEMS.length}</span>
                        <span className={styles.label}>Tests Passed</span>
                    </div>
                    {isComplete ? (
                        <div className={styles.statusSuccess}>
                            <ShieldCheck size={20} /> Ready to Ship
                        </div>
                    ) : (
                        <div className={styles.statusWarning}>
                            <AlertTriangle size={20} /> Resolve all issues
                        </div>
                    )}
                </div>

                <Card className={styles.listCard}>
                    {TEST_ITEMS.map(item => (
                        <div key={item.id} className={styles.itemRow}>
                            <label className={styles.checkboxLabel}>
                                <input
                                    type="checkbox"
                                    checked={!!checklist[item.id]}
                                    onChange={() => toggleCheck(item.id)}
                                    className={styles.checkbox}
                                />
                                <span className={styles.itemText}>{item.label}</span>
                            </label>
                            {item.tip && (
                                <div className={styles.tooltip}>{item.tip}</div>
                            )}
                        </div>
                    ))}
                </Card>

                <div className={styles.actions}>
                    <Button variant="secondary" onClick={resetChecks}>
                        <RotateCcw size={16} /> Reset Test Status
                    </Button>
                    <Button
                        variant="primary"
                        disabled={!isComplete}
                        onClick={() => navigate('/jt/08-ship')}
                    >
                        Proceed to Ship
                    </Button>
                </div>
            </div>
        </div>
    );
}
