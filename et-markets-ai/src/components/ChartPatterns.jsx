import React, { useState } from 'react';
import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Target, Zap, ArrowRight, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PATTERNS = [
  {
    name: "Cup and Handle",
    asset: "ZOMATO.NS",
    type: "Bullish Continuation",
    successRate: "78%",
    target: "+12.5%",
    description: "A period of consolidation followed by a breakout. Indicates strong underlying institutional accumulation.",
    data: [
      { day: 1, price: 100 }, { day: 5, price: 80 }, { day: 10, price: 82 },
      { day: 15, price: 95 }, { day: 20, price: 90 }, { day: 25, price: 105 }
    ]
  },
  {
    name: "Double Bottom (W)",
    asset: "HDFCBANK.NS",
    type: "Bullish Reversal",
    successRate: "65%",
    target: "+8.0%",
    description: "Asset price has dropped twice to a similar support level. Shows strong demand zone and exhaustion of sellers.",
    data: [
      { day: 1, price: 1500 }, { day: 5, price: 1400 }, { day: 10, price: 1460 },
      { day: 15, price: 1405 }, { day: 20, price: 1480 }, { day: 25, price: 1600 }
    ]
  },
  {
    name: "Head and Shoulders",
    asset: "TCS.NS",
    type: "Bearish Reversal",
    successRate: "81%",
    target: "-10.0%",
    description: "A baseline with three peaks, the outside two are close in height and the middle is highest. Indicates end of an uptrend.",
    data: [
      { day: 1, price: 3800 }, { day: 5, price: 3950 }, { day: 10, price: 3850 },
      { day: 15, price: 4100 }, { day: 20, price: 3820 }, { day: 25, price: 3900 }, { day: 30, price: 3700 }
    ]
  }
];

export default function ChartPatterns() {
  const navigate = useNavigate();

  return (
    <div className="animate-slide-up" style={{ padding: '0 1rem' }}>
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem', letterSpacing: '-0.5px' }}>Pattern Intelligence Engine</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Live algorithmic screening of the NSE500 universe for definitive geometric setups.</p>
        </div>
        <button className="btn btn-primary" style={{ height: 'fit-content' }}>
          <Zap size={16} /> Run Fresh Scan
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {PATTERNS.map((pattern, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(180deg, rgba(28,36,56,0.5) 0%, rgba(10,15,25,0.8) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={18} color="var(--accent-glow)" /> {pattern.name}
                </h3>
                <span className="badge" style={{ background: pattern.type.includes('Bullish') ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: pattern.type.includes('Bullish') ? '#6ee7b7' : '#fca5a5' }}>
                  {pattern.type}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Found on</div>
                <div style={{ fontWeight: 'bold' }}>{pattern.asset}</div>
              </div>
            </div>

            <div style={{ height: '200px', margin: '1.5rem 0' }}>
              <ResponsiveContainer width="100%" height="100%">
                <ReLineChart data={pattern.data}>
                  <XAxis dataKey="day" hide />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                  <Tooltip contentStyle={{ background: '#121826', border: 'none', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="price" stroke={pattern.type.includes('Bullish') ? 'var(--profit-green)' : 'var(--loss-red)'} strokeWidth={3} dot={false} />
                </ReLineChart>
              </ResponsiveContainer>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              {pattern.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}><Target size={12} style={{display: 'inline'}}/> Implied Target</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: pattern.type.includes('Bullish') ? 'var(--profit-green)' : 'var(--loss-red)' }}>{pattern.target}</div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}><Activity size={12} style={{display: 'inline'}}/> Historical Win Rate</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{pattern.successRate}</div>
              </div>
            </div>

            <button 
                className="btn btn-outline" 
                style={{ width: '100%', border: '1px solid rgba(255,255,255,0.1)' }}
                onClick={() => navigate(`/stock/${pattern.asset}`)}
            >
              Analyze {pattern.asset} Deeply <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
