import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, TrendingUp, TrendingDown, Eye, Activity, Database, AlertCircle, Filter, Star, IndianRupee, Search } from 'lucide-react';
import { STOCKS } from '../data';

export default function Dashboard({ user }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'recommended'
  
  // Filters
  const [maxPrice, setMaxPrice] = useState(5000);
  const [minDividend, setMinDividend] = useState(0);

  const filteredStocks = STOCKS.filter(s => {
    const matchesSearch = s.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || s.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' ? true : s.recommended === true;
    const matchesPrice = s.price <= maxPrice;
    const matchesDiv = s.dividend >= minDividend;
    return matchesSearch && matchesTab && matchesPrice && matchesDiv;
  });

  return (
    <div className="animate-slide-up">
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem', letterSpacing: '-0.5px' }}>Opportunity Radar</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back, <strong style={{color: 'var(--text-primary)'}}>{user?.name}</strong>. Let's find some alpha.</p>
        </div>
        <div style={{ position: 'relative', width: '320px', display: 'flex', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Search NSE listings (e.g. RELIANCE)..." 
            className="input-field"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && searchTerm) navigate(`/stock/${searchTerm.toUpperCase()}`) }}
            style={{ borderRadius: '12px', paddingRight: '2.5rem' }}
          />
          <Search 
             size={18} 
             color="var(--text-muted)" 
             style={{ position: 'absolute', right: '12px', cursor: 'pointer' }} 
             onClick={() => { if(searchTerm) navigate(`/stock/${searchTerm.toUpperCase()}`) }}
          />
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card glass-panel" style={{ background: 'linear-gradient(145deg, rgba(28, 36, 56, 0.9), transparent)' }}>
          <div className="stat-title"><Database size={16} color="var(--accent-blue)" /> Data Points Analyzed</div>
          <div className="stat-value">12.4M <span className="trend-up"><TrendingUp size={14}/> +2.1%</span></div>
        </div>
        <div className="stat-card glass-panel" style={{ background: 'linear-gradient(145deg, rgba(28, 36, 56, 0.9), transparent)' }}>
          <div className="stat-title"><Bot size={16} color="var(--accent-purple)" /> AI Signals Detected</div>
          <div className="stat-value">47 <span className="trend-down" style={{color: 'var(--text-muted)'}}>vs 64 yesterday</span></div>
        </div>
        <div className="stat-card glass-panel" style={{ background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.15), transparent)'}}>
          <div className="stat-title"><Activity size={16} color="var(--profit-green)" /> Market Sentiment</div>
          <div className="stat-value" style={{ color: 'var(--profit-green)' }}>Bullish <span style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>72% Confidence</span></div>
        </div>
      </div>

      {/* Advanced Filtering Area */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', background: 'rgba(10, 15, 25, 0.8)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.3rem', borderRadius: '10px' }}>
            <button 
                className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-outline'}`} 
                style={{ padding: '0.5rem 1rem', border: 'none', borderRadius: '8px' }}
                onClick={() => setActiveTab('all')}
            >
                <Activity size={16} /> All Signals
            </button>
            <button 
                className={`btn ${activeTab === 'recommended' ? 'btn-primary' : 'btn-outline'}`} 
                style={{ padding: '0.5rem 1rem', border: 'none', borderRadius: '8px', background: activeTab === 'recommended' ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent', color: activeTab === 'recommended' ? '#fff' : 'var(--text-primary)', boxShadow: activeTab === 'recommended' ? '0 4px 14px 0 rgba(16, 185, 129, 0.39)' : 'none' }}
                onClick={() => setActiveTab('recommended')}
            >
                <Star size={16} /> Recommended Buys
            </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
                <Filter size={16} /> Filters:
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', width: '200px' }}>
                <label style={{fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between'}}>
                    <span>Max Price</span>
                    <span><IndianRupee size={10} style={{display: 'inline'}} /> {maxPrice}</span>
                </label>
                <input 
                    type="range" 
                    min="100" max="5000" step="100"
                    value={maxPrice} 
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="slider" 
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', width: '200px' }}>
                <label style={{fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between'}}>
                    <span>Min Dividend Yield</span>
                    <span>{minDividend}% +</span>
                </label>
                <input 
                    type="range" 
                    min="0" max="5" step="0.5"
                    value={minDividend} 
                    onChange={e => setMinDividend(Number(e.target.value))}
                    className="slider-green" 
                />
            </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <h2 style={{ fontSize: '1.25rem', padding: '1.5rem 1.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <AlertCircle size={18} color="var(--accent-glow)" /> Agentic Opportunities
        </h2>
        
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr style={{ background: 'rgba(255, 255, 255, 0.02)' }}>
                <th>Stock</th>
                <th>Price & Yield</th>
                <th>24h Volatility</th>
                <th>AI Signal</th>
                <th>Agent Confidence & Risk</th>
                <th style={{textAlign: 'right'}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStocks.map((stock) => (
                <tr key={stock.symbol} onClick={() => navigate(`/stock/${stock.symbol}`)} style={{ transition: 'all 0.2s ease' }}>
                  <td>
                    <div className="stock-name">
                      {stock.recommended ? <Star size={16} color="var(--profit-green)" fill="var(--profit-green)" /> : <div style={{width: 16}}></div>}
                      <div>
                        <span className="stock-symbol">{stock.symbol}</span>
                        <span className="stock-company">{stock.company}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: '#fff' }}><IndianRupee size={12} style={{display: 'inline'}} /> {stock.price.toFixed(2)}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Div: {stock.dividend}% | P/E: {stock.peRatio}</div>
                  </td>
                  <td>
                    <span className={stock.change >= 0 ? 'trend-up' : 'trend-down'} style={{ background: stock.change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', padding: '0.3rem 0.5rem', borderRadius: '6px' }}>
                      {stock.change >= 0 ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
                      {Math.abs(stock.change)}%
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-ai" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-glow)', border: '1px solid rgba(0, 210, 255, 0.2)', padding: '0.4rem 0.8rem' }}>
                      {stock.signal}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.2rem' }}>
                      <span style={{ fontWeight: 600, width: '35px', color: stock.confidence < 60 ? 'var(--loss-red)' : 'inherit' }}>{stock.confidence}%</span>
                      <div className="confidence-meter" style={{ width: '80px', marginTop: 0, height: '8px', background: 'rgba(255,255,255,0.05)' }}>
                        <div className="confidence-fill" style={{ width: `${stock.confidence}%`, background: stock.confidence > 80 ? 'linear-gradient(90deg, #10b981, #34d399)' : (stock.confidence < 60 ? 'linear-gradient(90deg, #ef4444, #f87171)' : 'linear-gradient(90deg, var(--accent-blue), var(--accent-glow))') }}></div>
                      </div>
                    </div>
                    {stock.risk === 'High' ? (
                        <div style={{fontSize: '0.75rem', color: '#fb923c', fontWeight: 600}}>⚠️ High Risk / Uncertainty</div>
                    ) : (
                        <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Risk: {stock.risk}</div>
                    )}
                  </td>
                  <td style={{textAlign: 'right'}}>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <Eye size={14} /> View Idea
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStocks.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
              <Bot size={48} style={{ opacity: 0.2, margin: '0 auto 1rem' }} />
              <h3 style={{color: '#fff', marginBottom: '0.5rem'}}>No offline matches found</h3>
              <p style={{marginBottom: '1.5rem'}}>Do you want the AI to query the backend dynamically for <strong>"{searchTerm}"</strong>?</p>
              <button 
                className="btn btn-primary" 
                style={{ background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))' }}
                onClick={() => navigate(`/stock/${searchTerm}`)}
              >
                <Database size={16} /> Force Deep Analysis on Backend
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
