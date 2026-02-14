import React from 'react';
import styles from './FilterBar.module.css';
import { Search } from 'lucide-react';
import { JOB_STATUS } from '../../utils/status';

export default function FilterBar({ filters, setFilters }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className={styles.bar}>
            <div className={styles.searchWrapper}>
                <Search size={18} className={styles.searchIcon} />
                <input
                    type="text"
                    name="search"
                    placeholder="Search jobs, companies, skills..."
                    value={filters.search}
                    onChange={handleChange}
                    className={styles.searchInput}
                />
            </div>

            <div className={styles.filters}>
                <select name="status" value={filters.status} onChange={handleChange} className={styles.select}>
                    <option value="">All Statuses</option>
                    {Object.values(JOB_STATUS).map(s => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>

                <select name="location" value={filters.location} onChange={handleChange} className={styles.select}>
                    <option value="">All Locations</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Pune">Pune</option>
                    <option value="Remote">Remote</option>
                    <option value="Gurgaon">Gurgaon</option>
                    <option value="Chennai">Chennai</option>
                </select>

                <select name="mode" value={filters.mode} onChange={handleChange} className={styles.select}>
                    <option value="">All Modes</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Onsite">Onsite</option>
                </select>

                <select name="experience" value={filters.experience} onChange={handleChange} className={styles.select}>
                    <option value="">Experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="0-1">0-1 Years</option>
                    <option value="1-3">1-3 Years</option>
                </select>

                <select name="source" value={filters.source} onChange={handleChange} className={styles.select}>
                    <option value="">All Sources</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Naukri">Naukri</option>
                    <option value="Indeed">Indeed</option>
                </select>
            </div>
        </div>
    );
}
