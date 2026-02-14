import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TopBar from './components/layout/TopBar';
import Navigation from './components/layout/Navigation';
import ProofFooter from './components/layout/ProofFooter';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Saved from './pages/Saved';
import Digest from './pages/Digest';
import Settings from './pages/Settings';
import ProofPage from './pages/ProofPage';
import TestChecklist from './pages/TestChecklist';
import ShipPage from './pages/ShipPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-shell">
        {/* TopBar with Navigation passed as children */}
        <TopBar status="Live">
          <Navigation />
        </TopBar>

        <div className="main-layout">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/digest" element={<Digest />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/proof" element={<ProofPage />} />
            <Route path="/jt/07-test" element={<TestChecklist />} />
            <Route path="/jt/08-ship" element={<ShipPage />} />
          </Routes>
        </div>

        <ProofFooter />
      </div>
    </Router>
  );
}

export default App;
