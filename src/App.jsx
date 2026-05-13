import React, { useState } from 'react';
import { Shield, Activity, Share2, AlertTriangle, Settings, Bell } from 'lucide-react';
import Dashboard from './components/Dashboard';
import SupplyChainNetwork from './components/SupplyChainNetwork';
import ThreatFeed from './components/ThreatFeed';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'network':
        return <SupplyChainNetwork />;
      case 'threats':
        return <ThreatFeed />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-full scanline-effect" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside className="glass-panel" style={{ width: '250px', margin: '1rem', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}>
        <div className="flex items-center gap-4" style={{ marginBottom: '2rem' }}>
          <Shield className="text-neon-blue" size={32} />
          <h1 className="text-neon-blue" style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>NexusGuard<br/><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Supply Chain Sec</span></h1>
        </div>
        
        <nav className="flex-col gap-4" style={{ flexGrow: 1 }}>
          <NavItem icon={<Activity />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Share2 />} label="Network Graph" active={activeTab === 'network'} onClick={() => setActiveTab('network')} />
          <NavItem icon={<AlertTriangle />} label="Threat Feed" active={activeTab === 'threats'} onClick={() => setActiveTab('threats')} />
          <NavItem icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <div className="flex items-center gap-4">
            <div className="status-dot status-healthy"></div>
            <span style={{ fontSize: '0.9rem' }}>System Online</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-col w-full" style={{ padding: '1rem', overflowY: 'auto' }}>
        {/* Header */}
        <header className="glass-panel flex justify-between items-center" style={{ marginBottom: '1rem', padding: '1rem 2rem', borderRadius: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Overview</h2>
          <div className="flex items-center gap-6">
            <div className="glass-panel flex items-center gap-4" style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}>
              <span className="text-neon-red font-bold" style={{ fontSize: '0.9rem' }}>DEFCON 3</span>
            </div>
            <button className="glass-panel" style={{ padding: '0.5rem', borderRadius: '50%', background: 'transparent', color: 'var(--text-main)', cursor: 'pointer' }}>
              <Bell size={20} />
            </button>
            <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0, 204, 255, 0.1)' }}>
              <span className="text-neon-blue" style={{ fontWeight: 'bold' }}>AD</span>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div style={{ flexGrow: 1 }}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        width: '100%',
        padding: '0.8rem 1rem',
        backgroundColor: active ? 'rgba(0, 204, 255, 0.1)' : 'transparent',
        border: active ? '1px solid rgba(0, 204, 255, 0.3)' : '1px solid transparent',
        borderRadius: '8px',
        color: active ? 'var(--neon-blue)' : 'var(--text-muted)',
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
