import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navigation.module.css';

const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Saved', path: '/saved' },
    { name: 'Digest', path: '/digest' },
    { name: 'Settings', path: '/settings' },
    { name: 'Test', path: '/jt/07-test' },
    { name: 'Ship', path: '/jt/08-ship' },
    { name: 'Proof', path: '/proof' },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className={styles.nav}>
            {/* Desktop Navigation */}
            <div className={styles.desktopNav}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `${styles.link} ${isActive ? styles.active : ''}`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </div>

            {/* Mobile Menu Button */}
            <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Navigation Dropdown */}
            {isOpen && (
                <div className={styles.mobileNav}>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`
                            }
                            onClick={() => setIsOpen(false)}
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>
            )}
        </nav>
    );
}
