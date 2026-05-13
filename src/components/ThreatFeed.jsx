import React, { useState } from 'react';
import { AlertOctagon, AlertTriangle, Info, Terminal, ChevronRight, ChevronDown, Download, Shield } from 'lucide-react';

const initialThreats = [
  { id: 'TH-9942', level: 'critical', source: 'Mfg Facility 2', type: 'Ransomware Signature Detected', time: 'Just now', description: 'Heuristic analysis detected known ransomware encryption patterns traversing the local network interface. Immediate isolation recommended.', resolved: false },
  { id: 'TH-9941', level: 'high', source: 'Supplier B (Parts)', type: 'Unauthorized Data Exfiltration', time: '12 mins ago', description: 'Large outbound data transfer to unverified IP address in non-standard geolocation. Connection automatically severed.', resolved: false },
  { id: 'TH-9940', level: 'medium', source: 'Logistics Partner', type: 'Stale Dependency Exploit', time: '1 hour ago', description: 'Vulnerability scanner flagged outdated log4j package in the partner API gateway.', resolved: false },
  { id: 'TH-9939', level: 'low', source: 'Cloud Database', type: 'Failed Login Burst', time: '3 hours ago', description: '15 failed login attempts within 60 seconds from external IP. IP has been automatically temporarily banned.', resolved: false },
  { id: 'TH-9938', level: 'info', source: 'Central Command', type: 'System Audit Completed', time: '5 hours ago', description: 'Routine security audit completed. All core systems nominal. Report generated.', resolved: true },
];

function ThreatFeed({ isLockdown, toggleLockdown, addNotification }) {
  const [threats, setThreats] = useState(initialThreats);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filteredThreats = threats.filter(t => {
    const matchesFilter = filter === 'all' || t.level === filter;
    const matchesSearch = t.type.toLowerCase().includes(searchQuery.toLowerCase()) || t.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleExport = () => {
    // Generate mock CSV
    const headers = "ID,Severity,Source,Type,Time,Description\n";
    const rows = threats.map(t => `${t.id},${t.level},${t.source},${t.type},${t.time},"${t.description}"`).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    
    // Trigger download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "threat_logs.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    addNotification("Exported threat_logs.csv successfully.", "info");
  };

  const resolveThreat = (id) => {
    setThreats(prev => prev.map(t => t.id === id ? { ...t, resolved: true, level: 'info' } : t));
    setExpandedId(null);
    addNotification(`Threat ${id} mitigated and resolved.`, "info");
  };

  return (
    <div className="flex-col gap-6" style={{ height: '100%' }}>
      <div className="glass-panel flex justify-between items-center" style={{ borderColor: isLockdown ? 'var(--neon-red)' : 'var(--glass-border)' }}>
        <div>
          <h2 style={{ marginBottom: '0.5rem', color: isLockdown ? 'var(--neon-red)' : 'var(--text-main)' }}>Live Threat Intelligence Feed</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time aggregated security alerts across the supply chain ecosystem.</p>
        </div>
        <div className="flex gap-4 items-center">
          <button onClick={handleExport} style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid var(--neon-blue)', color: 'var(--neon-blue)', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Download size={16} /> Export Logs
          </button>
          <button onClick={toggleLockdown} style={{ padding: '0.5rem 1rem', background: isLockdown ? 'transparent' : 'var(--neon-red)', border: isLockdown ? '1px solid var(--neon-red)' : 'none', color: isLockdown ? 'var(--neon-red)' : '#fff', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            {isLockdown ? 'LIFT LOCKDOWN' : 'LOCKDOWN NETWORK'}
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex gap-4">
        <input 
          type="text" 
          placeholder="Search threats..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-panel)', color: 'white', flexGrow: 1 }}
        />
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-panel)', color: 'white', outline: 'none' }}
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="flex-col gap-4">
        {filteredThreats.length === 0 ? (
          <div className="glass-panel text-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>No threats found matching criteria.</div>
        ) : (
          filteredThreats.map((threat) => (
            <ThreatCard 
              key={threat.id} 
              threat={threat} 
              isExpanded={expandedId === threat.id}
              onClick={() => setExpandedId(expandedId === threat.id ? null : threat.id)}
              onResolve={() => resolveThreat(threat.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function ThreatCard({ threat, isExpanded, onClick, onResolve }) {
  const getLevelConfig = (level) => {
    switch(level) {
      case 'critical': return { icon: <AlertOctagon size={24} />, color: 'var(--neon-red)', bg: 'rgba(255, 51, 102, 0.1)' };
      case 'high': return { icon: <AlertTriangle size={24} />, color: '#ff9900', bg: 'rgba(255, 153, 0, 0.1)' };
      case 'medium': return { icon: <Terminal size={24} />, color: '#ffcc00', bg: 'rgba(255, 204, 0, 0.1)' };
      case 'low': return { icon: <Info size={24} />, color: 'var(--neon-blue)', bg: 'rgba(0, 204, 255, 0.1)' };
      case 'info': return { icon: <Shield size={24} />, color: 'var(--text-muted)', bg: 'rgba(255, 255, 255, 0.05)' };
      default: return { icon: <Info size={24} />, color: 'var(--text-muted)', bg: 'rgba(255, 255, 255, 0.05)' };
    }
  };

  const config = getLevelConfig(threat.level);

  return (
    <div className="glass-panel flex-col" style={{ borderLeft: `4px solid ${config.color}`, opacity: threat.resolved ? 0.6 : 1, transition: 'all 0.3s' }}>
      <div className="flex justify-between items-start cursor-pointer" onClick={onClick}>
        <div className="flex gap-4 w-full">
          <div style={{ color: config.color, padding: '0.5rem', background: config.bg, borderRadius: '8px', height: 'fit-content' }}>
            {config.icon}
          </div>
          <div style={{ flexGrow: 1 }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
              <div className="flex items-center gap-3">
                <span style={{ color: config.color, fontWeight: 'bold', fontSize: '1.1rem', textDecoration: threat.resolved ? 'line-through' : 'none' }}>{threat.type}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>{threat.id}</span>
                {threat.resolved && <span style={{ fontSize: '0.7rem', color: 'var(--neon-green)', border: '1px solid var(--neon-green)', padding: '2px 4px', borderRadius: '4px' }}>RESOLVED</span>}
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
          </div>
        </div>
        
        <div style={{ paddingLeft: '1rem', display: 'flex', alignItems: 'center', height: '100%', color: 'var(--text-muted)' }}>
          {isExpanded ? <ChevronDown size={24} /> : <ChevronRight size={24} />}
        </div>
      </div>

      {/* Expanded Action Panel */}
      {isExpanded && !threat.resolved && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', animation: 'slideIn 0.2s ease-out' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
            <strong style={{color: 'var(--text-main)'}}>Details: </strong>{threat.description}
          </p>
          <div className="flex gap-4">
            <button onClick={(e) => { e.stopPropagation(); onResolve(); }} style={{ padding: '0.5rem 1.5rem', background: 'var(--neon-blue)', color: 'var(--bg-dark)', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Execute Countermeasure
            </button>
            <button style={{ padding: '0.5rem 1.5rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--glass-border)', borderRadius: '4px', cursor: 'pointer' }}>
              Ignore
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ThreatFeed;
