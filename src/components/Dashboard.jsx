import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShieldAlert, Server, Activity, Users } from 'lucide-react';

const data = [
  { time: '00:00', anomalies: 4 },
  { time: '04:00', anomalies: 3 },
  { time: '08:00', anomalies: 12 },
  { time: '12:00', anomalies: 8 },
  { time: '16:00', anomalies: 45 },
  { time: '20:00', anomalies: 18 },
  { time: '24:00', anomalies: 10 },
];

function Dashboard() {
  return (
    <div className="flex-col gap-6" style={{ height: '100%', paddingBottom: '2rem' }}>
      {/* Top Metrics Row */}
      <div className="grid grid-cols-3 gap-6">
        <MetricCard 
          title="Overall Threat Level" 
          value="ELEVATED" 
          icon={<ShieldAlert className="text-neon-red animate-pulse-red" size={32} />} 
          color="var(--neon-red)" 
        />
        <MetricCard 
          title="Active Nodes" 
          value="1,204" 
          icon={<Server className="text-neon-blue" size={32} />} 
          color="var(--neon-blue)" 
        />
        <MetricCard 
          title="Detected Anomalies (24h)" 
          value="104" 
          icon={<Activity className="text-neon-purple" size={32} />} 
          color="var(--neon-purple)" 
        />
      </div>

      {/* Main Chart Area */}
      <div className="glass-panel w-full" style={{ flexGrow: 1, minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Network Anomaly Detection Traffic</h3>
        <div style={{ flexGrow: 1, width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border-neon)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--neon-green)' }}
              />
              <Line 
                type="monotone" 
                dataKey="anomalies" 
                stroke="var(--neon-red)" 
                strokeWidth={3}
                dot={{ r: 6, fill: 'var(--bg-dark)', stroke: 'var(--neon-red)', strokeWidth: 2 }}
                activeDot={{ r: 8, fill: 'var(--neon-red)' }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Summary Row */}
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-panel">
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Top Vulnerable Vendors</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <VendorListItem name="LogisticsCorp Systems" score={92} status="Critical" />
            <VendorListItem name="Global Freight API" score={78} status="High" />
            <VendorListItem name="CloudStore Solutions" score={65} status="Medium" />
          </ul>
        </div>
        <div className="glass-panel">
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Recent Security Events</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <EventItem time="10 mins ago" desc="Multiple failed logins from IP 192.168.1.45" type="warning" />
            <EventItem time="45 mins ago" desc="Data exfiltration attempt blocked at Node 7" type="danger" />
            <EventItem time="2 hours ago" desc="New vendor API integrated successfully" type="success" />
          </ul>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, color }) {
  return (
    <div className="glass-panel flex items-center justify-between">
      <div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
        <h2 style={{ color, fontSize: '2rem', fontWeight: 'bold' }}>{value}</h2>
      </div>
      <div>{icon}</div>
    </div>
  );
}

function VendorListItem({ name, score, status }) {
  const getStatusColor = () => {
    if(status === 'Critical') return 'var(--neon-red)';
    if(status === 'High') return '#ff9900';
    return 'var(--neon-blue)';
  };
  
  return (
    <li className="flex justify-between items-center" style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="flex items-center gap-3">
        <Users size={18} color="var(--text-muted)" />
        <span>{name}</span>
      </div>
      <div className="flex items-center gap-4">
        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Risk Score: <span style={{ color: getStatusColor(), fontWeight: 'bold' }}>{score}</span></span>
        <span style={{ padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', backgroundColor: `${getStatusColor()}20`, color: getStatusColor(), border: `1px solid ${getStatusColor()}40` }}>
          {status}
        </span>
      </div>
    </li>
  );
}

function EventItem({ time, desc, type }) {
  const getColor = () => {
    if(type === 'danger') return 'var(--neon-red)';
    if(type === 'warning') return '#ff9900';
    return 'var(--neon-green)';
  };

  return (
    <li className="flex gap-4" style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--glass-border)' }}>
      <div style={{ marginTop: '0.3rem' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: getColor(), boxShadow: `0 0 8px ${getColor()}` }} />
      </div>
      <div>
        <p style={{ fontSize: '0.95rem', marginBottom: '0.2rem' }}>{desc}</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{time}</p>
      </div>
    </li>
  );
}

export default Dashboard;
