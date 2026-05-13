import React from 'react';
import { Server, Database, Cloud, Network, Shield, ShieldAlert, Cpu } from 'lucide-react';

// Mock data for the supply chain nodes
const nodes = [
  { id: 'HQ', label: 'Central Command', type: 'hq', status: 'secure', x: 50, y: 50 },
  
  { id: 'S1', label: 'Supplier A (Raw)', type: 'server', status: 'secure', x: 20, y: 20 },
  { id: 'S2', label: 'Supplier B (Parts)', type: 'server', status: 'warning', x: 20, y: 80 },
  
  { id: 'M1', label: 'Mfg Facility 1', type: 'cpu', status: 'secure', x: 40, y: 20 },
  { id: 'M2', label: 'Mfg Facility 2', type: 'cpu', status: 'compromised', x: 40, y: 80 },
  
  { id: 'L1', label: 'Logistics Partner', type: 'network', status: 'secure', x: 70, y: 50 },
  
  { id: 'D1', label: 'Cloud Database', type: 'db', status: 'secure', x: 85, y: 30 },
  { id: 'C1', label: 'Customer Portal', type: 'cloud', status: 'secure', x: 85, y: 70 },
];

const connections = [
  { from: 'S1', to: 'M1' },
  { from: 'S2', to: 'M2' },
  { from: 'M1', to: 'HQ' },
  { from: 'M2', to: 'HQ' },
  { from: 'HQ', to: 'L1' },
  { from: 'L1', to: 'D1' },
  { from: 'L1', to: 'C1' },
];

function SupplyChainNetwork() {
  return (
    <div className="flex-col gap-6" style={{ height: '100%' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>Supply Chain Topological View</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time monitoring of all vendor, manufacturing, and logistics nodes.</p>
      </div>

      <div className="glass-panel" style={{ flexGrow: 1, position: 'relative', overflow: 'hidden', minHeight: '600px' }}>
        {/* Draw connections (simplified using SVG) */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          {connections.map((conn, idx) => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return null;
            
            // Check if connection involves compromised node
            const isDanger = fromNode.status === 'compromised' || toNode.status === 'compromised';
            const strokeColor = isDanger ? 'var(--neon-red)' : 'rgba(0, 204, 255, 0.3)';
            const strokeWidth = isDanger ? 3 : 2;
            const strokeDasharray = isDanger ? "5,5" : "none";

            return (
              <line 
                key={idx}
                x1={`${fromNode.x}%`} 
                y1={`${fromNode.y}%`} 
                x2={`${toNode.x}%`} 
                y2={`${toNode.y}%`} 
                stroke={strokeColor} 
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                className={isDanger ? "animate-pulse-red" : ""}
              />
            );
          })}
        </svg>

        {/* Draw nodes */}
        {nodes.map(node => (
          <Node key={node.id} data={node} />
        ))}
      </div>
    </div>
  );
}

function Node({ data }) {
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
        zIndex: 10
      }}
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
          border: '1px solid var(--glass-border)',
          fontSize: '0.8rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          color: 'var(--text-main)'
        }}
      >
        {data.label}
      </div>
    </div>
  );
}

export default SupplyChainNetwork;
