import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import StockDetail from './components/StockDetail';
import MarketAI from './components/MarketAI';
import ChartPatterns from './components/ChartPatterns';

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      {user ? (
        <div className="app-container">
          <Sidebar onLogout={() => setUser(null)} />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard user={user} />} />
              <Route path="/stock/:symbol" element={<StockDetail />} />
              <Route path="/market-ai" element={<MarketAI />} />
              <Route path="/chart-patterns" element={<ChartPatterns />} />
              <Route path="/portfolio" element={<div style={{padding: '2rem'}}><h1>My Portfolio</h1><p style={{color: 'var(--text-secondary)'}}>Your linked Demat holdings will appear here.</p></div>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Auth onLogin={setUser} />
      )}
    </BrowserRouter>
  );
}

export default App;
