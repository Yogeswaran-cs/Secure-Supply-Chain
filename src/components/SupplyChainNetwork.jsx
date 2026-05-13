import React, { useState } from 'react';
import { Server, Database, Cloud, Network, Shield, ShieldAlert, Cpu, X } from 'lucide-react';

const initialNodes = [
  { id: 'HQ', label: 'Central Command', type: 'hq', status: 'secure', x: 50, y: 50, ip: '10.0.0.1', uptime: '99.99%', openPorts: '443, 22' },
  { id: 'S1', label: 'Supplier A (Raw)', type: 'server', status: 'secure', x: 20, y: 20, ip: '192.168.1.10', uptime: '99.95%', openPorts: '443, 8080' },
  { id: 'S2', label: 'Supplier B (Parts)', type: 'server', status: 'warning', x: 20, y: 80, ip: '192.168.1.11', uptime: '98.50%', openPorts: '443, 21 (Warning)' },
  { id: 'M1', label: 'Mfg Facility 1', type: 'cpu', status: 'secure', x: 40, y: 20, ip: '10.0.2.5', uptime: '99.90%', openPorts: '443' },
  { id: 'M2', label: 'Mfg Facility 2', type: 'cpu', status: 'compromised', x: 40, y: 80, ip: '10.0.2.6', uptime: '85.00%', openPorts: '443, 3389 (Critical)' },
  { id: 'L1', label: 'Logistics Partner', type: 'network', status: 'secure', x: 70, y: 50, ip: '172.16.0.5', uptime: '99.98%', openPorts: '443, 53' },
  { id: 'D1', label: 'Cloud Database', type: 'db', status: 'secure', x: 85, y: 30, ip: 'AWS RDS', uptime: '100%', openPorts: '5432' },
  { id: 'C1', label: 'Customer Portal', type: 'cloud', status: 'secure', x: 85, y: 70, ip: 'AWS EC2', uptime: '99.99%', openPorts: '443' },
];

const initialConnections = [
  { from: 'S1', to: 'M1' },
  { from: 'S2', to: 'M2' },
  { from: 'M1', to: 'HQ' },
  { from: 'M2', to: 'HQ' },
  { from: 'HQ', to: 'L1' },
  { from: 'L1', to: 'D1' },
  { from: 'L1', to: 'C1' },
];

function SupplyChainNetwork({ isLockdown }) {
  const [selectedNode, setSelectedNode] = useState(null);

  // In lockdown, we visually 'sever' or red-out connections
  const connections = isLockdown 
    ? initialConnections.map(c => ({ ...c, isSevered: c.from === 'S2' || c.to === 'M2' || c.from === 'M2' })) // Sever compromised paths
    : initialConnections;

  return (
    <div className="flex-col gap-6" style={{ height: '100%', position: 'relative' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '0.5rem', color: isLockdown ? 'var(--neon-red)' : 'var(--text-main)' }}>Supply Chain Topological View</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Click on any node to view detailed diagnostics and status.</p>
      </div>

      <div className="glass-panel" style={{ flexGrow: 1, position: 'relative', overflow: 'hidden', minHeight: '600px', borderColor: isLockdown ? 'var(--neon-red)' : 'var(--glass-border)' }}>
        {/* Draw connections */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          {connections.map((conn, idx) => {
            const fromNode = initialNodes.find(n => n.id === conn.from);
            const toNode = initialNodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return null;
            
            const isDanger = fromNode.status === 'compromised' || toNode.status === 'compromised';
            
            let strokeColor = isDanger ? 'var(--neon-red)' : 'var(--neon-blue)';
            let strokeOpacity = isDanger ? 0.8 : 0.3;
            
            if (isLockdown) {
              if (conn.isSevered) {
                strokeColor = '#555'; // Severed link
                strokeOpacity = 0.3;
              } else {
                strokeColor = 'var(--neon-red)'; // Everything else locked down
                strokeOpacity = 0.5;
              }
            }

            const strokeWidth = isDanger ? 3 : 2;
            const strokeDasharray = (isDanger || conn.isSevered) ? "5,5" : "none";

            return (
              <line 
                key={idx}
                x1={`${fromNode.x}%`} 
                y1={`${fromNode.y}%`} 
                x2={`${toNode.x}%`} 
                y2={`${toNode.y}%`} 
                stroke={strokeColor} 
                strokeOpacity={strokeOpacity}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                className={isDanger && !conn.isSevered && !isLockdown ? "animate-pulse-red" : ""}
              />
            );
          })}
        </svg>

        {/* Draw nodes */}
        {initialNodes.map(node => (
          <Node 
            key={node.id} 
            data={node} 
            onClick={() => setSelectedNode(node)} 
            isSelected={selectedNode?.id === node.id}
            isLockdown={isLockdown}
          />
        ))}
      </div>

      {/* Node Details Panel */}
      {selectedNode && (
        <div className="glass-panel" style={{ position: 'absolute', top: '100px', right: '2rem', width: '300px', zIndex: 50, animation: 'slideInRight 0.3s ease' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
            <h3 style={{ margin: 0 }}>Node Details</h3>
            <X size={20} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setSelectedNode(null)} />
          </div>
          
          <div className="flex-col gap-4">
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Identifier</span>
              <div style={{ fontWeight: 'bold' }}>{selectedNode.id} - {selectedNode.label}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status</span>
              <div style={{ color: selectedNode.status === 'compromised' ? 'var(--neon-red)' : selectedNode.status === 'warning' ? '#ff9900' : 'var(--neon-green)', fontWeight: 'bold', textTransform: 'uppercase' }}>
                {selectedNode.status}
              </div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>IP Address</span>
              <div style={{ fontFamily: 'monospace' }}>{selectedNode.ip}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Open Ports</span>
              <div style={{ fontFamily: 'monospace' }}>{selectedNode.openPorts}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Uptime</span>
              <div>{selectedNode.uptime}</div>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <button 
                style={{ 
                  width: '100%', 
                  padding: '0.5rem', 
                  backgroundColor: 'transparent', 
                  border: '1px solid var(--neon-blue)', 
                  color: 'var(--neon-blue)', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Run Diagnostics
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Node({ data, onClick, isSelected, isLockdown }) {
  const getIcon = () => {
    switch(data.type) {
      case 'hq': return <Shield size={32} />;
      case 'server': return <Server size={24} />;
      case 'cpu': return <Cpu size={24} />;
      case 'network': return <Network size={24} />;
      case 'db': return <Database size={24} />;
      case 'cloud': return <Cloud size={24} />;
      default: return <Server size={24} />;
    }
  };

  const getStatusStyles = () => {
    if(data.status === 'compromised') {
      return { border: '2px solid var(--neon-red)', color: 'var(--neon-red)', boxShadow: '0 0 15px rgba(255, 51, 102, 0.6)', background: 'rgba(255, 51, 102, 0.1)' };
    }
    if(data.status === 'warning') {
      return { border: '2px solid #ffcc00', color: '#ffcc00', boxShadow: '0 0 15px rgba(255, 204, 0, 0.4)', background: 'rgba(255, 204, 0, 0.1)' };
    }
    
    // Default secure styles depending on lockdown
    if (isLockdown && data.type !== 'hq') {
      return { border: '2px solid #555', color: '#888', background: 'rgba(0,0,0,0.5)' }; // Dimmed
    }
    
    return { border: '2px solid var(--neon-blue)', color: 'var(--neon-blue)', boxShadow: '0 0 10px rgba(0, 204, 255, 0.2)', background: 'var(--bg-panel)' };
  };

  return (
    <div 
      style={{
        position: 'absolute',
        left: `${data.x}%`,
        top: `${data.y}%`,
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        zIndex: 10,
        cursor: 'pointer'
      }}
      onClick={onClick}
    >
      <div 
        className={data.status === 'compromised' ? 'animate-pulse-red' : ''}
        style={{
          width: data.type === 'hq' ? '64px' : '48px',
          height: data.type === 'hq' ? '64px' : '48px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)',
          transform: isSelected ? 'scale(1.2)' : 'scale(1)',
          transition: 'transform 0.2s',
          ...getStatusStyles()
        }}
      >
        {data.status === 'compromised' ? <ShieldAlert size={data.type === 'hq' ? 32 : 24} /> : getIcon()}
      </div>
      <div 
        style={{ 
          background: 'var(--bg-panel)', 
          padding: '4px 8px', 
          borderRadius: '4px', 
          border: isSelected ? '1px solid var(--neon-blue)' : '1px solid var(--glass-border)',
          fontSize: '0.8rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          color: isLockdown && data.status !== 'compromised' && data.type !== 'hq' ? '#888' : 'var(--text-main)',
          boxShadow: isSelected ? '0 0 10px rgba(0,204,255,0.3)' : 'none'
        }}
      >
        {data.label}
      </div>
    </div>
  );
}

export default SupplyChainNetwork;
