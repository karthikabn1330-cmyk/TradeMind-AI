import React, { useState } from 'react';
import { Bot, LogIn, UserPlus } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call for login/register
    setTimeout(() => {
      onLogin({
        name: isLogin ? 'Investor User' : formData.name,
        email: formData.email
      });
    }, 600);
  };

  return (
    <div className="auth-page">
      <div className="auth-container glass-panel">
        <div className="auth-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <img 
              src="/trademind_logo.png" 
              alt="TradeMind GPT Logo" 
              style={{ width: 84, height: 84, borderRadius: 20, boxShadow: '0 8px 32px rgba(0, 210, 255, 0.25)', border: '1px solid rgba(255, 255, 255, 0.1)' }} 
            />
          </div>
          <h1 style={{letterSpacing: '-1px'}}>TradeMind <span className="gradient-text">AI</span></h1>
          <p style={{marginTop: '0.2rem', color: 'var(--accent-blue)', fontWeight: 500}}>Think Faster. Trade Smarter.</p>
          <p style={{marginTop: '1rem'}}>{isLogin ? 'Sign in to access your intelligence layer' : 'Create an account to uncover alpha'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group stagger-1 animate-slide-up">
              <label className="input-label">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="input-field"
                placeholder="Rakesh Jhunjhunwala"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          )}

          <div className={`input-group ${!isLogin ? 'stagger-2' : 'stagger-1'} animate-slide-up`}>
            <label className="input-label">Email Address</label>
            <input
              type="email"
              name="email"
              required
              className="input-field"
              placeholder="investor@etmarkets.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className={`input-group ${!isLogin ? 'stagger-3' : 'stagger-2'} animate-slide-up`}>
            <label className="input-label">Password</label>
            <input
              type="password"
              name="password"
              required
              className="input-field"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            {isLogin ? <><LogIn size={18} /> Sign In</> : <><UserPlus size={18} /> Register Account</>}
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register now' : 'Sign in'}
          </span>
        </div>
      </div>
    </div>
  );
}
