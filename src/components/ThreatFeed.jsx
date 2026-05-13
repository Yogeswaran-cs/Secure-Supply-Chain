import React from 'react';
import { AlertOctagon, AlertTriangle, Info, Terminal, ChevronRight } from 'lucide-react';

const mockThreats = [
  { id: 'TH-9942', level: 'critical', source: 'Mfg Facility 2', type: 'Ransomware Signature Detected', time: 'Just now', description: 'Heuristic analysis detected known ransomware encryption patterns traversing the local network interface.' },
  { id: 'TH-9941', level: 'high', source: 'Supplier B (Parts)', type: 'Unauthorized Data Exfiltration', time: '12 mins ago', description: 'Large outbound data transfer to unverified IP address in non-standard geolocation.' },
  { id: 'TH-9940', level: 'medium', source: 'Logistics Partner', type: 'Stale Dependency Exploit', time: '1 hour ago', description: 'Vulnerability scanner flagged outdated log4j package in the partner API gateway.' },
  { id: 'TH-9939', level: 'low', source: 'Cloud Database', type: 'Failed Login Burst', time: '3 hours ago', description: '15 failed login attempts within 60 seconds from external IP. IP has been automatically temporarily banned.' },
  { id: 'TH-9938', level: 'info', source: 'Central Command', type: 'System Audit Completed', time: '5 hours ago', description: 'Routine security audit completed. All core systems nominal. Report generated.' },
];

function ThreatFeed() {
  return (
    <div className="flex-col gap-6" style={{ height: '100%' }}>
      <div className="glass-panel flex justify-between items-center">
        <div>
          <h2 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>Live Threat Intelligence Feed</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time aggregated security alerts across the supply chain ecosystem.</p>
        </div>
        <div className="flex gap-4">
          <button style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid var(--neon-blue)', color: 'var(--neon-blue)', borderRadius: '4px', cursor: 'pointer' }}>Export Logs</button>
          <button style={{ padding: '0.5rem 1rem', background: 'var(--neon-red)', border: 'none', color: '#fff', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Lockdown Network</button>
        </div>
      </div>

      <div className="flex-col gap-4">
        {mockThreats.map((threat) => (
          <ThreatCard key={threat.id} threat={threat} />
        ))}
      </div>
    </div>
  );
}

function ThreatCard({ threat }) {
  const getLevelConfig = (level) => {
    switch(level) {
      case 'critical': return { icon: <AlertOctagon size={24} />, color: 'var(--neon-red)', bg: 'rgba(255, 51, 102, 0.1)' };
      case 'high': return { icon: <AlertTriangle size={24} />, color: '#ff9900', bg: 'rgba(255, 153, 0, 0.1)' };
      case 'medium': return { icon: <Terminal size={24} />, color: '#ffcc00', bg: 'rgba(255, 204, 0, 0.1)' };
      case 'low': return { icon: <Info size={24} />, color: 'var(--neon-blue)', bg: 'rgba(0, 204, 255, 0.1)' };
      case 'info': return { icon: <Info size={24} />, color: 'var(--text-muted)', bg: 'rgba(255, 255, 255, 0.05)' };
      default: return { icon: <Info size={24} />, color: 'var(--text-muted)', bg: 'rgba(255, 255, 255, 0.05)' };
    }
  };

  const config = getLevelConfig(threat.level);

  return (
    <div className="glass-panel flex justify-between items-start" style={{ borderLeft: `4px solid ${config.color}` }}>
      <div className="flex gap-4 w-full">
        <div style={{ color: config.color, padding: '0.5rem', background: config.bg, borderRadius: '8px', height: 'fit-content' }}>
          {config.icon}
        </div>
        <div style={{ flexGrow: 1 }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
            <div className="flex items-center gap-3">
              <span style={{ color: config.color, fontWeight: 'bold', fontSize: '1.1rem' }}>{threat.type}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>{threat.id}</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{threat.time}</span>
          </div>
          
          <div className="grid grid-cols-3 gap-4" style={{ marginBottom: '0.8rem', fontSize: '0.9rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Source Node: </span>
              <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{threat.source}</span>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Severity: </span>
              <span style={{ color: config.color, textTransform: 'uppercase', fontWeight: 600 }}>{threat.level}</span>
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            {threat.description}
          </p>
        </div>
      </div>
      
      <div style={{ paddingLeft: '1rem', display: 'flex', alignItems: 'center', height: '100%', cursor: 'pointer', color: 'var(--text-muted)' }}>
        <ChevronRight size={24} />
      </div>
    </div>
  );
}

export default ThreatFeed;
