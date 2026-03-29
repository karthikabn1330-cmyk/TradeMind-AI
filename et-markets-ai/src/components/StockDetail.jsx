import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, TrendingUp, TrendingDown, Cpu, Activity, 
  BarChart2, FileText, Database, ShieldAlert, Clock, AlertTriangle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { generateChartData } from '../data';

export default function StockDetail() {
  const { symbol } = useParams();
  const [data, setData] = useState([]);
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Connect to Python Backend API for real-time yfinance analysis
    fetch("https://trademind-backend-om1n.onrender.com/analyze?symbol=${symbol}")
      .then(res => {
        if (!res.ok) throw new Error("Backend could not analyze this symbol. Make sure the backend server is running on Port 8000.");
        return res.json();
      })
      .then(backendData => {
        setStock(backendData);
        // Generate a visual mock historical chart based on current price to keep the beautiful UI intact
        setData(generateChartData(backendData.currentPrice, backendData.currentPrice * 0.02, backendData.changePct > 0 ? 1 : -1));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [symbol]);

  if (loading) {
    return (
        <div style={{padding: '5rem', textAlign: 'center', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <Cpu className="ai-icon" size={48} color="var(--accent-glow)" style={{marginBottom: '1rem'}} />
            <h2 style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>TradeMind AI is running predictive models...</h2>
            <p style={{color: 'var(--text-secondary)'}}>Fetching real-time data from NSE for {symbol}. Calculating 200DMA, RSI, and running ML Regression models.</p>
        </div>
    );
  }

  if (error) {
     return (
        <div style={{padding: '5rem', textAlign: 'center'}}>
            <AlertTriangle size={48} color="var(--loss-red)" style={{margin: '0 auto 1rem'}} />
            <h2>Backend Connection Failed</h2>
            <p style={{color: 'var(--text-secondary)', marginTop: '1rem'}}>{error}</p>
            <p style={{fontSize: '0.9rem', marginTop: '2rem'}}>Did you run <code style={{background: 'rgba(255,255,255,0.1)', padding: '0.2rem'}}>uvicorn main:app --reload</code> inside the backend folder?</p>
            <Link to="/" className="btn btn-primary" style={{marginTop: '2rem', display: 'inline-flex'}}>Back to Dashboard</Link>
        </div>
     );
  }

  // Custom tooltips
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel" style={{ padding: '0.8rem', background: 'rgba(15, 23, 42, 0.9)' }}>
          <p className="label" style={{ color: 'var(--text-secondary)', marginBottom: '0.3rem', fontSize: '0.8rem' }}>
            {`${payload[0].payload.date}`}
          </p>
          <p className="intro" style={{ fontWeight: 600, color: '#fff' }}>
            {`₹${payload[0].value.toFixed(2)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="animate-slide-up">
      <Link to="/" className="back-btn"><ArrowLeft size={16} /> Back to Radar</Link>

      {/* SECTION 1: CURRENT PRICE AND REAL-TIME SIGNAL */}
      <h2 style={{borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--accent-glow)'}}>
        1. Real-Time Price & Technical Action
      </h2>
      <div className="stock-header">
        <div>
          <h1 style={{ fontSize: '2.5rem' }}>{stock.symbol}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginTop: '0.2rem' }}>{stock.companyName}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="stock-price-huge">
            ₹{stock.currentPrice.toFixed(2)}
          </div>
          <div className={`badge ${stock.changePct >= 0 ? 'badge-green' : 'badge-red'}`} style={{ marginTop: '0.5rem', fontSize: '1rem', padding: '0.5rem 1rem' }}>
             {stock.changePct >= 0 ? '+' : ''}{stock.changePct}% (Current)
          </div>
        </div>
      </div>

      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '2rem' }}>
        <div className="stat-card glass-panel" style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.02)' }}>
          <div className="stat-title"><BarChart2 size={16} /> Current Volume</div>
          <div className="stat-value" style={{ fontSize: '1.5rem' }}>{stock.volume}</div>
        </div>
        <div className="stat-card glass-panel" style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.02)' }}>
          <div className="stat-title"><Activity size={16} /> RSI (14)</div>
          <div className="stat-value" style={{ fontSize: '1.5rem', color: stock.technicals.rsi > 70 ? 'var(--loss-red)' : (stock.technicals.rsi < 30 ? 'var(--profit-green)' : 'var(--text-primary)') }}>
            {stock.technicals.rsi} {stock.technicals.rsi > 70 ? '(Overbought)' : ''}
          </div>
        </div>
        <div className="stat-card glass-panel" style={{ padding: '1.2rem', background: stock.confidence > 75 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', border: stock.confidence > 75 ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)' }}>
          <div className="stat-title"><Database size={16} /> ML Confidence</div>
          <div className="stat-value" style={{ fontSize: '1.5rem' }}>{stock.confidence}% {stock.confidence < 60 ? <span style={{fontSize: '0.9rem', marginLeft: '0.5rem', opacity: 0.8}}>Low Certainty</span> : null}</div>
        </div>
        <div className="stat-card glass-panel" style={{ padding: '1.2rem', background: stock.risk === 'High' ? 'rgba(251, 146, 60, 0.15)' : 'rgba(255,255,255,0.02)', border: stock.risk === 'High' ? '1px solid rgba(251, 146, 60, 0.5)' : '' }}>
          <div className="stat-title"><ShieldAlert size={16} color={stock.risk === 'High' ? '#fb923c' : 'inherit'} /> Risk Level</div>
          <div className="stat-value" style={{ fontSize: '1.5rem', color: stock.risk === 'High' ? '#fb923c' : (stock.risk === 'Low' ? 'var(--profit-green)' : 'inherit') }}>
            {stock.risk} {stock.risk === 'High' ? '⚠️' : ''}
          </div>
        </div>
      </div>

      <div className="ai-analysis-card glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <div className="ai-header">
          <Cpu className="ai-icon" size={24} />
          <h2 style={{ margin: 0 }}>Enriched Agentic Analysis</h2>
        </div>
        <p className="ai-content" style={{fontSize: '1.1rem', marginBottom: '1rem'}}>
          <strong style={{color: stock.signal === 'BUY' ? 'var(--profit-green)' : (stock.signal === 'SELL' ? 'var(--loss-red)' : 'var(--accent-blue)')}}>Machine Signal: {stock.signal}</strong>
        </p>
        <p className="ai-content">
          {stock.explanation}
        </p>
        
        <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', borderLeft: '4px solid var(--accent-glow)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--accent-glow)' }}>
            <Activity size={16} /> Technical Context
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Our autonomous python pipeline connected directly to Yahoo Finance to pull real-time ticks. 
            Currently, the 50-day moving average is <strong>₹{stock.technicals.sma50}</strong> and the 200-day rolling average is <strong>₹{stock.technicals.sma200}</strong>.
          </p>
        </div>
      </div>

      {/* SECTION 2: AI PREDICTION TIMELINE */}
      <h2 style={{borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--accent-purple)'}}>
        2. ML Prediction Range Timeline (1W, 1M, 1Y)
      </h2>
      
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '2rem' }}>
        <div className="stat-card glass-panel" style={{ padding: '1.5rem', background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
          <div className="stat-title" style={{color: 'var(--accent-purple)'}}><Clock size={16} /> 1 Week Forecast</div>
          <div style={{ marginTop: '1rem' }}>
            <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Predicted Target:</div>
            <div className="stat-value" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>₹{stock.predictions['1_week'].target}</div>
            
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px'}}>
              <span>Low Range: <br/><strong style={{color: 'var(--loss-red)'}}>₹{stock.predictions['1_week'].low}</strong></span>
              <span style={{textAlign: 'right'}}>High Range: <br/><strong style={{color: 'var(--profit-green)'}}>₹{stock.predictions['1_week'].high}</strong></span>
            </div>
          </div>
        </div>

        <div className="stat-card glass-panel" style={{ padding: '1.5rem', background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
          <div className="stat-title" style={{color: 'var(--accent-purple)'}}><Clock size={16} /> 1 Month Forecast</div>
          <div style={{ marginTop: '1rem' }}>
            <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Predicted Target:</div>
            <div className="stat-value" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>₹{stock.predictions['1_month'].target}</div>
            
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px'}}>
              <span>Low Range: <br/><strong style={{color: 'var(--loss-red)'}}>₹{stock.predictions['1_month'].low}</strong></span>
              <span style={{textAlign: 'right'}}>High Range: <br/><strong style={{color: 'var(--profit-green)'}}>₹{stock.predictions['1_month'].high}</strong></span>
            </div>
          </div>
        </div>

        <div className="stat-card glass-panel" style={{ padding: '1.5rem', background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
          <div className="stat-title" style={{color: 'var(--accent-purple)'}}><Clock size={16} /> 1 Year Forecast</div>
          <div style={{ marginTop: '1rem' }}>
            <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Predicted Target:</div>
            <div className="stat-value" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>₹{stock.predictions['1_year'].target}</div>
            
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px'}}>
              <span>Low Range: <br/><strong style={{color: 'var(--loss-red)'}}>₹{stock.predictions['1_year'].low}</strong></span>
              <span style={{textAlign: 'right'}}>High Range: <br/><strong style={{color: 'var(--profit-green)'}}>₹{stock.predictions['1_year'].high}</strong></span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
