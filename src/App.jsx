import React, { useState, useEffect } from 'react';
import { Shield, Activity, Share2, AlertTriangle, Settings as SettingsIcon, Bell, X, AlertOctagon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SupplyChainNetwork from './components/SupplyChainNetwork';
import ThreatFeed from './components/ThreatFeed';
import Settings from './components/Settings';
import Login from './components/Login';
import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLockdown, setIsLockdown] = useState(false);
  const [themeColor, setThemeColor] = useState('blue');
  const [notifications, setNotifications] = useState([]);

  // Mock real-time notification system
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const messages = [
      "New vendor node connected.",
      "Firewall rules updated.",
      "⚠️ Suspicious login attempt from external IP.",
      "Database backup completed.",
      "Anomaly detected in Node 4 traffic."
    ];

    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        const newNotif = { id: Date.now(), text: randomMsg, type: randomMsg.includes('⚠️') ? 'danger' : 'info' };
        setNotifications(prev => [...prev, newNotif]);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== newNotif.id));
        }, 5000);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const addNotification = (text, type = 'info') => {
    const newNotif = { id: Date.now(), text, type };
    setNotifications(prev => [...prev, newNotif]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotif.id));
    }, 5000);
  };

  const toggleLockdown = () => {
    setIsLockdown(!isLockdown);
    if (!isLockdown) {
      addNotification("CRITICAL: NETWORK LOCKDOWN INITIATED", "danger");
    } else {
      addNotification("Lockdown lifted. Normal operations resuming.", "info");
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard isLockdown={isLockdown} />;
      case 'network':
        return <SupplyChainNetwork isLockdown={isLockdown} />;
      case 'threats':
        return <ThreatFeed isLockdown={isLockdown} toggleLockdown={toggleLockdown} addNotification={addNotification} />;
      case 'settings':
        return <Settings themeColor={themeColor} setThemeColor={setThemeColor} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className={`flex h-full scanline-effect ${isLockdown ? 'lockdown-active' : ''}`} style={{ minHeight: '100vh', transition: 'background-color 0.5s' }}>
      
      {/* Dynamic Red Overlay for Lockdown Mode */}
      {isLockdown && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255, 0, 0, 0.05)', pointerEvents: 'none', zIndex: 9998, border: '4px solid var(--neon-red)', animation: 'pulse 2s infinite' }}></div>
      )}

      {/* Sidebar */}
      <aside className="glass-panel" style={{ width: '250px', margin: '1rem', display: 'flex', flexDirection: 'column', borderRadius: '16px', zIndex: 10 }}>
        <div className="flex items-center gap-4" style={{ marginBottom: '2rem' }}>
          <Shield className={isLockdown ? "text-neon-red animate-pulse-red" : "text-neon-blue"} size={32} />
          <h1 className={isLockdown ? "text-neon-red" : "text-neon-blue"} style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>
            NexusGuard<br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Supply Chain Sec</span>
          </h1>
        </div>
        
        <nav className="flex-col gap-4" style={{ flexGrow: 1 }}>
          <NavItem icon={<Activity />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isLockdown={isLockdown} />
          <NavItem icon={<Share2 />} label="Network Graph" active={activeTab === 'network'} onClick={() => setActiveTab('network')} isLockdown={isLockdown} />
          <NavItem icon={<AlertTriangle />} label="Threat Feed" active={activeTab === 'threats'} onClick={() => setActiveTab('threats')} isLockdown={isLockdown} />
          <NavItem icon={<SettingsIcon />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} isLockdown={isLockdown} />
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <div className="flex items-center gap-4">
            <div className={`status-dot ${isLockdown ? 'status-danger' : 'status-healthy'}`}></div>
            <span style={{ fontSize: '0.9rem', color: isLockdown ? 'var(--neon-red)' : 'inherit', fontWeight: isLockdown ? 'bold' : 'normal' }}>
              {isLockdown ? 'DEFCON 1' : 'System Online'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-col w-full" style={{ padding: '1rem', overflowY: 'auto', zIndex: 10 }}>
        
        {/* Header */}
        <header className="glass-panel flex justify-between items-center" style={{ marginBottom: '1rem', padding: '1rem 2rem', borderRadius: '16px', borderColor: isLockdown ? 'var(--neon-red)' : 'var(--glass-border)' }}>
          <div className="flex items-center gap-4">
            <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Overview</h2>
            {isLockdown && (
              <span className="text-neon-red animate-pulse-red" style={{ padding: '0.2rem 0.5rem', backgroundColor: 'rgba(255,0,0,0.1)', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertOctagon size={16} /> NETWORK LOCKED
              </span>
            )}
          </div>
          <div className="flex items-center gap-6">
            <button className="glass-panel" style={{ padding: '0.5rem', borderRadius: '50%', background: 'transparent', color: 'var(--text-main)', cursor: 'pointer', position: 'relative' }}>
              <Bell size={20} />
              {notifications.length > 0 && <span style={{ position: 'absolute', top: '-2px', right: '-2px', width: '10px', height: '10px', backgroundColor: 'var(--neon-red)', borderRadius: '50%' }}></span>}
            </button>
            <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0, 204, 255, 0.1)', cursor: 'pointer' }} onClick={() => setIsAuthenticated(false)}>
              <span className="text-neon-blue" style={{ fontWeight: 'bold' }}>AD</span>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div style={{ flexGrow: 1 }}>
          {renderContent()}
        </div>
      </main>

      {/* Toast Notifications Container */}
      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 10000 }}>
        {notifications.map(n => (
          <div key={n.id} className="glass-panel" style={{ padding: '1rem', borderLeft: `4px solid ${n.type === 'danger' ? 'var(--neon-red)' : 'var(--neon-blue)'}`, backgroundColor: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', animation: 'slideIn 0.3s ease-out' }}>
            <span style={{ fontSize: '0.9rem' }}>{n.text}</span>
            <X size={16} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setNotifications(prev => prev.filter(notif => notif.id !== n.id))} />
          </div>
        ))}
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, isLockdown }) {
  const activeColor = isLockdown ? 'var(--neon-red)' : 'var(--neon-blue)';
  const activeBg = isLockdown ? 'rgba(255, 51, 102, 0.1)' : 'rgba(0, 204, 255, 0.1)';

  return (
    <button 
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        width: '100%',
        padding: '0.8rem 1rem',
        backgroundColor: active ? activeBg : 'transparent',
        border: active ? `1px solid ${activeColor}` : '1px solid transparent',
        borderRadius: '8px',
        color: active ? activeColor : 'var(--text-muted)',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.2s',
        marginBottom: '0.5rem'
      }}
      onMouseOver={(e) => {
        if(!active) {
          e.currentTarget.style.color = 'var(--text-main)';
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
        }
      }}
      onMouseOut={(e) => {
        if(!active) {
          e.currentTarget.style.color = 'var(--text-muted)';
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
    >
      {icon}
      <span style={{ fontSize: '1rem', fontWeight: active ? 600 : 400 }}>{label}</span>
    </button>
  );
}

export default App;
