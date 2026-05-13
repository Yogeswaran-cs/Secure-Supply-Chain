import React from 'react';
import { Palette, Shield, Zap } from 'lucide-react';

function Settings({ themeColor, setThemeColor }) {
  const themes = [
    { id: 'blue', name: 'Neon Blue', hex: '#00ccff', rgb: '0, 204, 255' },
    { id: 'green', name: 'Cyber Green', hex: '#00ffcc', rgb: '0, 255, 204' },
    { id: 'purple', name: 'Hacker Purple', hex: '#b026ff', rgb: '176, 38, 255' },
  ];

  const applyTheme = (theme) => {
    setThemeColor(theme.id);
    document.documentElement.style.setProperty('--neon-blue', theme.hex);
    // Overriding the primary "blue" which acts as the main theme color in many places
    if (theme.id === 'green') {
      document.documentElement.style.setProperty('--neon-blue', '#00ffcc');
    } else if (theme.id === 'purple') {
      document.documentElement.style.setProperty('--neon-blue', '#b026ff');
    } else {
      document.documentElement.style.setProperty('--neon-blue', '#00ccff');
    }
  };

  return (
    <div className="flex-col gap-6" style={{ height: '100%', paddingBottom: '2rem' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>System Settings</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Configure dashboard preferences and theme options.</p>
      </div>

      <div className="glass-panel">
        <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
          <Palette className="text-neon-blue" />
          <h3 style={{ margin: 0 }}>Terminal Theme</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-6">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => applyTheme(t)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                padding: '2rem 1rem',
                backgroundColor: themeColor === t.id ? `rgba(${t.rgb}, 0.1)` : 'var(--bg-dark)',
                border: `1px solid ${themeColor === t.id ? t.hex : 'var(--glass-border)'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'var(--text-main)',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: t.hex, boxShadow: `0 0 15px ${t.hex}` }}></div>
              <span style={{ fontWeight: 'bold' }}>{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass-panel">
          <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
            <Zap className="text-neon-blue" />
            <h3 style={{ margin: 0 }}>Auto-Response Protocols</h3>
          </div>
          <div className="flex justify-between items-center" style={{ padding: '1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <span>Auto-Ban Suspicious IPs</span>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--neon-blue)', transform: 'scale(1.2)' }} />
          </div>
          <div className="flex justify-between items-center" style={{ padding: '1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
            <span>Auto-Isolate Compromised Nodes</span>
            <input type="checkbox" style={{ accentColor: 'var(--neon-blue)', transform: 'scale(1.2)' }} />
          </div>
        </div>

        <div className="glass-panel">
          <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
            <Shield className="text-neon-blue" />
            <h3 style={{ margin: 0 }}>Security Thresholds</h3>
          </div>
          <div style={{ padding: '0.5rem 0' }}>
            <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
              <span>Anomaly Sensitivity</span>
              <span className="text-neon-blue">High (85%)</span>
            </div>
            <input type="range" min="1" max="100" defaultValue="85" style={{ width: '100%', accentColor: 'var(--neon-blue)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
