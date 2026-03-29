import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Bot, 
  LayoutDashboard, 
  LineChart, 
  Video, 
  Target, 
  LogOut,
  FolderLock
} from 'lucide-react';

export default function Sidebar({ onLogout }) {
  return (
    <div className="sidebar">
      <div className="brand" style={{flexDirection: 'column', alignItems: 'flex-start', gap: '0.2rem'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
          <img src="/trademind_logo.png" alt="TradeMind AI" style={{width: 36, height: 36, borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)'}} />
          <div className="brand-text" style={{letterSpacing: '-1px', fontWeight: 700}}>TradeMind <span className="gradient-text">GPT</span></div>
        </div>
        <div style={{fontSize: '0.75rem', color: 'var(--accent-blue)', fontWeight: 600, paddingLeft: '3rem', marginTop: '-0.3rem'}}>
          Think Faster. Trade Smarter.
        </div>
      </div>

      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={18} />
          Opportunity Radar
        </NavLink>
        <NavLink to="/chart-patterns" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LineChart size={18} />
          Chart Patterns <span className="badge badge-ai" style={{marginLeft: 'auto', fontSize: '10px'}}>Beta</span>
        </NavLink>
        <NavLink to="/market-ai" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Target size={18} />
          Market AI 
        </NavLink>
        <NavLink to="/portfolio" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FolderLock size={18} />
          My Portfolio
        </NavLink>
      </div>

      <div style={{ marginTop: 'auto', padding: '0 1rem' }}>
        <button className="btn btn-outline" onClick={onLogout} style={{ width: '100%' }}>
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
}
