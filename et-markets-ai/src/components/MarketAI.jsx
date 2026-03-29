import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, ChevronRight, Activity, TrendingUp, AlertTriangle, ShieldCheck, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MarketAI() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Welcome to TradeMind AI. I am your autonomous investment Copilot.",
      context: "I have access to real-time NSE data, pattern recognition algorithms, and macroeconomic filings. What would you like to analyze today?"
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add User Message
    const userMsg = { id: Date.now(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    
    // Simulate AI thinking and extracting keywords
    setTimeout(() => {
      let aiResponse = "";
      let actionTicker = null;
      let contextBox = "No specific technical setups found in query.";
      const query = userMsg.content.toUpperCase();
      
      if (query.includes('RELIANCE')) {
          actionTicker = 'RELIANCE.NS';
          aiResponse = "I've analyzed Reliance Industries' current volume structure. Our models show a 'Divergence Breakout' on the 4H timeframe. Institutional accumulation is highly probable.";
          contextBox = "Would you like me to run the full predictive ML pipeline on RELIANCE?";
      } else if (query.includes('BUY') && query.includes('PORTFOLIO')) {
          aiResponse = "Based on your current risk tolerance (Aggressive), adding high-beta exposure makes sense. However, the NIFTY 50 is currently approaching upper resistance bands. I suggest waiting for a 2% pullback or utilizing SIPs in mid-cap IT.";
          contextBox = "Current NIFTY VIX suggests high volatility for the next 2 weeks.";
      } else if (query.includes('ITC')) {
          actionTicker = 'ITC.NS';
          aiResponse = "ITC is currently resting at critical long-term support (200 DMA). Combining this with its 3.8% dividend yield, it presents an asymmetrical risk-to-reward ratio for value portfolios.";
          contextBox = "Recommendation: Accumulate near support.";
      } else {
          aiResponse = "I understand you're looking for market alpha. I am constantly scanning the NSE500 for institutional footprints, momentum crossovers, and option chain anomalies. Please provide a specific ticker (like 'ONGC' or 'TCS') or ask about a sector you're interested in.";
      }
      
      const assistantMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          content: aiResponse,
          context: contextBox,
          actionTicker
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
      
    }, 1500);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 4rem)' }}>
      <div className="dashboard-header" style={{ marginBottom: '1.5rem', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Bot size={28} color="var(--accent-glow)" /> TradeMind GPT
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Next-Gen conversational interface hooked directly to our algorithmic pipeline.</p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid rgba(0, 210, 255, 0.15)' }}>
        
        {/* Messages Container */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              
              <div style={{ flexShrink: 0 }}>
                {msg.role === 'user' ? (
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #1e293b, #0f172a)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <User size={20} color="var(--text-muted)" />
                  </div>
                ) : (
                  <div className="brand-icon" style={{ width: 40, height: 40, borderRadius: '50%' }}>
                    <Bot size={20} />
                  </div>
                )}
              </div>
              
              <div style={{ maxWidth: '75%', display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{ 
                  background: msg.role === 'user' ? 'linear-gradient(135deg, var(--accent-blue), #2563eb)' : 'rgba(255,255,255,0.03)', 
                  padding: '1rem 1.25rem', 
                  borderRadius: msg.role === 'user' ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
                  color: '#fff',
                  border: msg.role === 'user' ? 'none' : '1px solid var(--border-subtle)',
                  boxShadow: msg.role === 'user' ? '0 4px 14px 0 rgba(37, 99, 235, 0.2)' : 'none',
                  fontSize: '0.95rem',
                  lineHeight: 1.6
                }}>
                  {msg.content}
                </div>
                
                {/* AI Context Card */}
                {msg.role === 'assistant' && msg.context && (
                  <div style={{ marginTop: '0.75rem', width: '100%', maxWidth: '400px', background: 'rgba(0,0,0,0.3)', borderLeft: '3px solid var(--accent-purple)', padding: '0.8rem 1rem', borderRadius: '4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', color: 'var(--text-primary)', fontWeight: 600}}>
                      <ShieldCheck size={14} color="var(--accent-purple)" /> Engine Output
                    </div>
                    {msg.context}
                  </div>
                )}
                
                {/* Embedded Actions */}
                {msg.role === 'assistant' && msg.actionTicker && (
                  <button 
                    onClick={() => navigate(`/stock/${msg.actionTicker.replace('.NS', '')}`)}
                    className="btn btn-primary" 
                    style={{ marginTop: '1rem', padding: '0.6rem 1rem', fontSize: '0.85rem', width: 'auto', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.3)' }}
                  >
                     <Activity size={14} /> View Live Technicals: {msg.actionTicker}
                  </button>
                )}
              </div>

            </div>
          ))}
          
          {isTyping && (
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="brand-icon" style={{ width: 40, height: 40, borderRadius: '50%' }}>
                <Bot size={20} />
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem 1.25rem', borderRadius: '4px 18px 18px 18px', border: '1px solid var(--border-subtle)' }}>
                <span style={{ display: 'inline-flex', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', background: 'var(--accent-glow)', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span>
                  <span style={{ width: '6px', height: '6px', background: 'var(--accent-glow)', borderRadius: '50%', animation: 'pulse 1s infinite 0.2s' }}></span>
                  <span style={{ width: '6px', height: '6px', background: 'var(--accent-glow)', borderRadius: '50%', animation: 'pulse 1s infinite 0.4s' }}></span>
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ask GPT about any NSE stock, sector rotation, or portfolio advice..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if(e.key === 'Enter') handleSend() }}
              style={{ paddingRight: '4rem', background: '#07090f', border: '1px solid rgba(255,255,255,0.1)', height: '54px' }}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              style={{ 
                position: 'absolute', right: '8px', top: '8px',
                width: '38px', height: '38px', 
                borderRadius: '8px', border: 'none', 
                background: input.trim() ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)', 
                color: '#fff', cursor: input.trim() ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <Search size={18} />
            </button>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
            TradeMind AI can make mistakes. Always verify predictive algorithms with fundamental analysis.
          </div>
        </div>
        
      </div>
    </div>
  );
}
