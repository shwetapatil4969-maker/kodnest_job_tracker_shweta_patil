import React, { useState, useEffect } from 'react';
import ContextHeader from '../components/layout/ContextHeader';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import styles from './Settings.module.css';
import { Save, Check } from 'lucide-react';

export default function Settings() {
    const [preferences, setPreferences] = useState({
        roleKeywords: '',
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: '',
        skills: '',
        minMatchScore: 40
    });

    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const savedPrefs = localStorage.getItem('jobTrackerPreferences');
        if (savedPrefs) {
            setPreferences(JSON.parse(savedPrefs));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPreferences(prev => ({ ...prev, [name]: value }));
    };

    const handleModeChange = (mode) => {
        setPreferences(prev => {
            const current = prev.preferredMode;
            if (current.includes(mode)) {
                return { ...prev, preferredMode: current.filter(m => m !== mode) };
            } else {
                return { ...prev, preferredMode: [...current, mode] };
            }
        });
    };

    const handleLocationChange = (e) => {
        // Simple multi-select simulation using native select with multiple attribute
        // handling it manually for better UX might be hard without library, sticking to array toggle logic if simple UI
        // BUT user asked for Multi-select dropdown. Native select multiple is ugly.
        // Let's settle for a simplified UI: Buttons for common locations? Or just text splitting?
        // User Prompt: "preferredLocations (multi-select dropdown)"
        // Allow selecting from a fixed list.
        const options = Array.from(e.target.selectedOptions, option => option.value);
        setPreferences(prev => ({ ...prev, preferredLocations: options }));
    };

    const handleSave = () => {
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(preferences));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className={styles.page}>
            <ContextHeader
                title="Preferences"
                description="Configure your tracking parameters for precision matching."
            />

            <main className={styles.content}>
                <Card className={styles.formCard}>
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Role Definition</h3>
                        <Input
                            label="Role Keywords (comma separated)"
                            placeholder="e.g. Frontend, React, SDE"
                            name="roleKeywords"
                            value={preferences.roleKeywords}
                            onChange={handleChange}
                        />

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Experience Level</label>
                            <select
                                name="experienceLevel"
                                value={preferences.experienceLevel}
                                onChange={handleChange}
                                className={styles.select}
                            >
                                <option value="">Select Level</option>
                                <option value="Fresher">Fresher</option>
                                <option value="0-1">0-1 Years</option>
                                <option value="1-3">1-3 Years</option>
                                <option value="3-5">3-5 Years</option>
                            </select>
                        </div>

                        <Input
                            label="Key Skills (comma separated)"
                            placeholder="e.g. JavaScript, Python, AWS"
                            name="skills"
                            value={preferences.skills}
                            onChange={handleChange}
                        />
                    </section>

                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Location & Mode</h3>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Preferred Locations (Hold Ctrl to select multiple)</label>
                            <select
                                multiple
                                name="preferredLocations"
                                value={preferences.preferredLocations}
                                onChange={handleLocationChange}
                                className={styles.multiSelect}
                            >
                                <option value="Bangalore">Bangalore</option>
                                <option value="Pune">Pune</option>
                                <option value="Hyderabad">Hyderabad</option>
                                <option value="Gurgaon">Gurgaon</option>
                                <option value="Noida">Noida</option>
                                <option value="Chennai">Chennai</option>
                                <option value="Mumbai">Mumbai</option>
                                <option value="Remote">Remote</option>
                            </select>
                            <p className={styles.hint}>{preferences.preferredLocations.join(', ')}</p>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Work Mode</label>
                            <div className={styles.checkboxGroup}>
                                {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                                    <label key={mode} className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={preferences.preferredMode.includes(mode)}
                                            onChange={() => handleModeChange(mode)}
                                        />
                                        {mode}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Match Threshold</h3>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Minimum Score: {preferences.minMatchScore}</label>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                name="minMatchScore"
                                value={preferences.minMatchScore}
                                onChange={handleChange}
                                className={styles.range}
                            />
                        </div>
                    </section>

                    <div className={styles.actions}>
                        <Button variant="primary" onClick={handleSave}>
                            {saved ? <Check size={16} /> : <Save size={16} />}
                            {saved ? 'Saved!' : 'Save Preferences'}
                        </Button>
                    </div>
                </Card>
            </main>
        </div>
    );
}
