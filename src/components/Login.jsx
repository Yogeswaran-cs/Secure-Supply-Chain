import React, { useState } from 'react';
import { Shield, Lock, ChevronRight } from 'lucide-react';

function Login({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'admin' || password === '1234') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="flex items-center justify-center scanline-effect" style={{ height: '100vh', width: '100vw', backgroundColor: 'var(--bg-dark)' }}>
      <div className="glass-panel" style={{ width: '400px', padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Shield size={64} className="text-neon-blue" style={{ marginBottom: '1rem' }} />
        <h1 className="text-neon-blue" style={{ marginBottom: '0.5rem', textAlign: 'center' }}>NEXUS GUARD</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>Secure Supply Chain Monitor</p>

        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div style={{ position: 'relative', width: '100%', marginBottom: '1.5rem' }}>
            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="password" 
              placeholder="Enter Access Key..." 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1rem 0.8rem 2.5rem',
                backgroundColor: 'rgba(0,0,0,0.3)',
                border: error ? '1px solid var(--neon-red)' : '1px solid var(--glass-border)',
                borderRadius: '8px',
                color: 'var(--text-main)',
                outline: 'none',
                fontFamily: 'monospace'
              }}
            />
            {error && <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neon-red)', fontSize: '0.8rem' }}>ACCESS DENIED</span>}
          </div>

          <button 
            type="submit"
            className="flex items-center justify-center gap-2"
            style={{
              width: '100%',
              padding: '0.8rem',
              backgroundColor: 'rgba(0, 204, 255, 0.1)',
              border: '1px solid var(--neon-blue)',
              color: 'var(--neon-blue)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 204, 255, 0.2)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 204, 255, 0.1)'}
          >
            INITIALIZE UPLINK <ChevronRight size={18} />
          </button>
        </form>

        <p style={{ marginTop: '2rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Hint: try 'admin'
        </p>
      </div>
    </div>
  );
}

export default Login;
