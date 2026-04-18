import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { AlertTriangle, Terminal, Activity, CheckCircle, XCircle } from 'lucide-react';

const tabs = ['Servers', 'Deployments', 'Alerts', 'Logs'];

const servers = [
  { name: 'prod-web-01', ip: '10.0.1.12', status: 'healthy', cpu: 34, memory: 62, uptime: '42d 8h', region: 'US-East' },
  { name: 'prod-web-02', ip: '10.0.1.13', status: 'healthy', cpu: 28, memory: 55, uptime: '42d 8h', region: 'US-East' },
  { name: 'prod-api-01', ip: '10.0.2.20', status: 'warning', cpu: 78, memory: 81, uptime: '15d 3h', region: 'US-West' },
  { name: 'prod-db-01', ip: '10.0.3.10', status: 'healthy', cpu: 45, memory: 72, uptime: '89d 12h', region: 'EU-West' },
  { name: 'staging-web-01', ip: '10.1.1.12', status: 'healthy', cpu: 12, memory: 34, uptime: '7d 2h', region: 'US-East' },
  { name: 'prod-cache-01', ip: '10.0.4.5', status: 'critical', cpu: 95, memory: 93, uptime: '0d 4h', region: 'US-East' },
  { name: 'prod-worker-01', ip: '10.0.5.8', status: 'healthy', cpu: 52, memory: 48, uptime: '30d 6h', region: 'US-West' },
];

const deployments = [
  { id: 'deploy-4821', service: 'frontend', branch: 'main', commit: 'a3f8c21', author: 'sarah.c', status: 'success', time: '2 min ago', stages: ['Build', 'Test', 'Stage', 'Deploy'] },
  { id: 'deploy-4820', service: 'api-gateway', branch: 'main', commit: 'b7d2e19', author: 'james.k', status: 'running', time: '5 min ago', stages: ['Build', 'Test', 'Stage', 'Deploy'] },
  { id: 'deploy-4819', service: 'auth-service', branch: 'hotfix/token', commit: 'c1a9f42', author: 'alex.m', status: 'failed', time: '12 min ago', stages: ['Build', 'Test', 'Stage', 'Deploy'] },
  { id: 'deploy-4818', service: 'payments', branch: 'main', commit: 'e5b3d78', author: 'maria.l', status: 'success', time: '1h ago', stages: ['Build', 'Test', 'Stage', 'Deploy'] },
  { id: 'deploy-4817', service: 'notifications', branch: 'main', commit: 'f2c8a61', author: 'david.p', status: 'success', time: '3h ago', stages: ['Build', 'Test', 'Stage', 'Deploy'] },
];

const alerts = [
  { severity: 'critical', service: 'prod-cache-01', message: 'CPU usage exceeded 95% threshold', time: '4 min ago', acknowledged: false },
  { severity: 'critical', service: 'prod-cache-01', message: 'Memory usage exceeded 90% threshold', time: '4 min ago', acknowledged: false },
  { severity: 'warning', service: 'prod-api-01', message: 'Response latency above 500ms (p99)', time: '18 min ago', acknowledged: true },
  { severity: 'warning', service: 'prod-api-01', message: 'CPU usage exceeded 75% threshold', time: '22 min ago', acknowledged: true },
  { severity: 'info', service: 'deploy-4821', message: 'Deployment completed successfully', time: '2 min ago', acknowledged: false },
  { severity: 'info', service: 'prod-db-01', message: 'Automated backup completed', time: '1h ago', acknowledged: false },
  { severity: 'warning', service: 'staging-web-01', message: 'SSL certificate expires in 14 days', time: '6h ago', acknowledged: false },
];

const logs = [
  { time: '14:32:05.421', level: 'INFO', service: 'api-gateway', message: 'Request processed: GET /api/v1/users — 200 OK (45ms)' },
  { time: '14:32:04.892', level: 'WARN', service: 'prod-cache-01', message: 'Cache eviction rate high: 340 keys/s, memory pressure detected' },
  { time: '14:32:04.156', level: 'ERROR', service: 'auth-service', message: 'Token validation failed: expired_token for user_id=8291' },
  { time: '14:32:03.721', level: 'INFO', service: 'payments', message: 'Payment processed: txn_id=pay_3f8a2c — $149.99 — stripe_charge_succeeded' },
  { time: '14:32:02.998', level: 'DEBUG', service: 'frontend', message: 'Static asset cache hit ratio: 94.2%, CDN origin requests: 847/min' },
  { time: '14:32:02.445', level: 'ERROR', service: 'prod-cache-01', message: 'Redis connection pool exhausted: max_connections=500 reached' },
  { time: '14:32:01.887', level: 'INFO', service: 'notifications', message: 'Email batch sent: 1,240 messages queued, 1,238 delivered, 2 bounced' },
  { time: '14:32:00.312', level: 'WARN', service: 'prod-api-01', message: 'Slow query detected: SELECT * FROM orders WHERE... (892ms)' },
];

export default function CloudOps() {
  const [activeTab, setActiveTab] = useState('Servers');

  const statusColor = (status: string) => status === 'healthy' ? '#22c55e' : status === 'warning' ? '#f59e0b' : '#ef4444';
  const severityColor = (sev: string) => sev === 'critical' ? '#ef4444' : sev === 'warning' ? '#f59e0b' : '#06b6d4';
  const levelColor = (lvl: string) => lvl === 'ERROR' ? '#ef4444' : lvl === 'WARN' ? '#f59e0b' : lvl === 'DEBUG' ? '#8b5cf6' : '#22c55e';

  return (
    <PageTransition transition="slideX">
      <div style={{ background: '#0f172a', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(6,182,212,0.2)' }}>
          <div style={{ maxWidth: 1300, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Terminal size={22} color="#06b6d4" />
              <h1 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, fontWeight: 700, color: '#06b6d4', margin: 0 }}>CloudOps</h1>
              <span style={{ fontSize: 11, color: '#334155', fontFamily: "'JetBrains Mono', monospace", marginLeft: 8 }}>v3.2.1</span>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 16px', borderRadius: 6, border: 'none', cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: 0.5,
                  background: activeTab === tab ? '#06b6d4' : 'transparent',
                  color: activeTab === tab ? '#0f172a' : '#64748b', transition: 'all 0.2s', fontWeight: 600,
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Status bar */}
        <div style={{ background: '#1e293b', borderBottom: '1px solid #334155', padding: '10px 24px' }}>
          <div style={{ maxWidth: 1300, margin: '0 auto', display: 'flex', gap: 32, fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#22c55e' }}>● {servers.filter(s => s.status === 'healthy').length} Healthy</span>
            <span style={{ color: '#f59e0b' }}>● {servers.filter(s => s.status === 'warning').length} Warning</span>
            <span style={{ color: '#ef4444' }}>● {servers.filter(s => s.status === 'critical').length} Critical</span>
            <span style={{ color: '#64748b', marginLeft: 'auto' }}>Last sync: 4s ago</span>
          </div>
        </div>

        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
          {activeTab === 'Servers' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, marginBottom: 20, color: '#06b6d4' }}>Server Infrastructure</h3>
              <div style={{ background: '#1e293b', borderRadius: 8, border: '1px solid #334155', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #334155' }}>
                      {['Status', 'Server', 'IP', 'CPU', 'Memory', 'Uptime', 'Region'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#64748b', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {servers.map((s, i) => (
                      <motion.tr key={s.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        style={{ borderBottom: '1px solid #1e293b', background: s.status === 'critical' ? 'rgba(239,68,68,0.05)' : 'transparent' }}>
                        <td style={{ padding: '12px 16px' }}>
                          <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: statusColor(s.status), boxShadow: `0 0 8px ${statusColor(s.status)}40` }} />
                        </td>
                        <td style={{ padding: '12px 16px', fontWeight: 600 }}>{s.name}</td>
                        <td style={{ padding: '12px 16px', color: '#64748b' }}>{s.ip}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 60, height: 4, background: '#334155', borderRadius: 2, overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${s.cpu}%`, background: s.cpu > 80 ? '#ef4444' : s.cpu > 60 ? '#f59e0b' : '#22c55e', borderRadius: 2 }} />
                            </div>
                            <span style={{ color: s.cpu > 80 ? '#ef4444' : '#94a3b8', fontSize: 12 }}>{s.cpu}%</span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 60, height: 4, background: '#334155', borderRadius: 2, overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${s.memory}%`, background: s.memory > 80 ? '#ef4444' : s.memory > 60 ? '#f59e0b' : '#22c55e', borderRadius: 2 }} />
                            </div>
                            <span style={{ color: s.memory > 80 ? '#ef4444' : '#94a3b8', fontSize: 12 }}>{s.memory}%</span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', color: '#64748b' }}>{s.uptime}</td>
                        <td style={{ padding: '12px 16px', color: '#64748b' }}>{s.region}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Deployments' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, marginBottom: 20, color: '#06b6d4' }}>Deployment Pipeline</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {deployments.map((d, i) => (
                  <motion.div key={d.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                    style={{ background: '#1e293b', borderRadius: 8, padding: '18px 24px', border: '1px solid #334155' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#64748b' }}>{d.id}</span>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600 }}>{d.service}</span>
                        <code style={{ fontSize: 11, color: '#06b6d4', background: 'rgba(6,182,212,0.1)', padding: '2px 8px', borderRadius: 4 }}>{d.branch}</code>
                        <code style={{ fontSize: 11, color: '#64748b' }}>{d.commit}</code>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 12, color: '#64748b' }}>{d.author} · {d.time}</span>
                        {d.status === 'success' && <CheckCircle size={16} color="#22c55e" />}
                        {d.status === 'failed' && <XCircle size={16} color="#ef4444" />}
                        {d.status === 'running' && <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}><Activity size={16} color="#06b6d4" /></motion.div>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {d.stages.map((stage, si) => {
                        const completed = d.status === 'success' ? true : d.status === 'failed' ? si < 2 : si < 3;
                        const current = d.status === 'running' && si === 2;
                        const failed = d.status === 'failed' && si === 2;
                        return (
                          <div key={stage} style={{ flex: 1 }}>
                            <div style={{
                              height: 4, borderRadius: 2,
                              background: failed ? '#ef4444' : current ? '#06b6d4' : completed ? '#22c55e' : '#334155',
                              boxShadow: current ? '0 0 8px rgba(6,182,212,0.5)' : 'none',
                            }} />
                            <div style={{ fontSize: 10, color: '#64748b', marginTop: 4, textAlign: 'center', fontFamily: "'JetBrains Mono', monospace" }}>{stage}</div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Alerts' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, marginBottom: 20, color: '#06b6d4' }}>Alert Log</h3>
              <div style={{ background: '#1e293b', borderRadius: 8, border: '1px solid #334155', overflow: 'hidden' }}>
                {alerts.map((alert, i) => (
                  <motion.div key={alert.message + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderBottom: '1px solid #293548',
                      background: alert.severity === 'critical' ? 'rgba(239,68,68,0.05)' : 'transparent' }}>
                    <AlertTriangle size={16} color={severityColor(alert.severity)} />
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1,
                      color: severityColor(alert.severity), padding: '2px 8px', borderRadius: 4, background: `${severityColor(alert.severity)}15`, minWidth: 60, textAlign: 'center',
                    }}>{alert.severity}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#06b6d4', minWidth: 120 }}>{alert.service}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#94a3b8', flex: 1 }}>{alert.message}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#475569' }}>{alert.time}</span>
                    {alert.acknowledged && <span style={{ fontSize: 10, color: '#22c55e', fontFamily: "'JetBrains Mono', monospace" }}>ACK</span>}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Logs' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, marginBottom: 20, color: '#06b6d4' }}>Live Logs</h3>
              <div style={{ background: '#0a0f1a', borderRadius: 8, border: '1px solid #1e293b', padding: 20, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid #1e293b' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
                  <span style={{ marginLeft: 8, color: '#475569' }}>cloudops-terminal — live stream</span>
                </div>
                {logs.map((log, i) => (
                  <motion.div key={log.time + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}
                    style={{ padding: '6px 0', color: '#22c55e', display: 'flex', gap: 12 }}>
                    <span style={{ color: '#475569', minWidth: 110 }}>{log.time}</span>
                    <span style={{ color: levelColor(log.level), minWidth: 50, fontWeight: 700 }}>{log.level.padEnd(5)}</span>
                    <span style={{ color: '#06b6d4', minWidth: 130 }}>[{log.service}]</span>
                    <span style={{ color: log.level === 'ERROR' ? '#fca5a5' : log.level === 'WARN' ? '#fde68a' : '#4ade80' }}>{log.message}</span>
                  </motion.div>
                ))}
                <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}
                  style={{ display: 'inline-block', width: 8, height: 16, background: '#22c55e', marginTop: 8 }} />
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
