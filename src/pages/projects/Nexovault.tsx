import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Activity, AlertTriangle, FileText, Settings, Users, Search } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const sidebarItems = [
  { icon: Activity, label: 'Overview', id: 'overview' },
  { icon: Search, label: 'Active Scans', id: 'scans' },
  { icon: AlertTriangle, label: 'Findings', id: 'findings' },
  { icon: FileText, label: 'Compliance', id: 'compliance' },
  { icon: Users, label: 'Team', id: 'team' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const threats = [
  { id: 'CVE-2025-1234', name: 'SQL Injection in Auth Module', severity: 'Critical', status: 'Open', found: '2h ago' },
  { id: 'CVE-2025-1235', name: 'XSS in Comment Parser', severity: 'High', status: 'In Progress', found: '4h ago' },
  { id: 'CVE-2025-1236', name: 'Outdated SSL Certificate', severity: 'Medium', status: 'Open', found: '1d ago' },
  { id: 'CVE-2025-1237', name: 'Missing CSRF Token', severity: 'High', status: 'Resolved', found: '2d ago' },
  { id: 'CVE-2025-1238', name: 'Directory Traversal', severity: 'Critical', status: 'Open', found: '3h ago' },
  { id: 'CVE-2025-1239', name: 'Weak Password Policy', severity: 'Low', status: 'Open', found: '5d ago' },
];

const severityColors: Record<string, string> = {
  Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  High: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export default function Nexovault() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <PageTransition transition="scale">
      <div className="min-h-screen flex" style={{ background: '#0a0a0a', color: '#39ff14', fontFamily: 'Inter, sans-serif' }}>
        {/* Sidebar */}
        <aside className="w-60 bg-[#0d0d0d] border-r border-[#39ff14]/10 p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-8 px-2">
            <Shield className="text-[#39ff14]" size={24} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-sm font-bold tracking-wider text-[#39ff14]">NEXOVAULT</span>
          </div>
          <nav className="flex-1 space-y-1">
            {sidebarItems.map((item) => (
              <button key={item.id} onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                  activeSection === item.id ? 'bg-[#39ff14]/10 text-[#39ff14]' : 'text-[#39ff14]/50 hover:text-[#39ff14]/80 hover:bg-[#39ff14]/5'
                }`}>
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </nav>
          {/* Scan Animation */}
          <div className="mt-auto p-3 rounded-lg bg-[#39ff14]/5 border border-[#39ff14]/10">
            <p className="text-xs text-[#39ff14]/60 mb-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>SCAN STATUS</p>
            <div className="h-1.5 bg-[#39ff14]/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-[#39ff14] rounded-full" animate={{ width: ['0%', '100%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />
            </div>
            <p className="text-xs text-[#39ff14]/40 mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Scanning network...</p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {activeSection === 'overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-xl text-[#39ff14] mb-6">&gt; SECURITY OVERVIEW</h2>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Critical', value: '2', color: '#ff0040' },
                    { label: 'High', value: '5', color: '#ff8c00' },
                    { label: 'Medium', value: '12', color: '#ffd700' },
                    { label: 'Low', value: '23', color: '#00bfff' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-lg bg-[#111] border border-[#39ff14]/10 p-4">
                      <p className="text-2xl font-bold" style={{ fontFamily: 'JetBrains Mono, monospace', color: stat.color }}>{stat.value}</p>
                      <p className="text-xs text-[#39ff14]/50 mt-1">{stat.label} Issues</p>
                    </div>
                  ))}
                </div>

                {/* Threat Monitor */}
                <div className="rounded-lg bg-[#111] border border-[#39ff14]/10 p-5 mb-6">
                  <h3 style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-sm text-[#39ff14]/70 mb-4">&gt; REAL-TIME THREAT MONITOR</h3>
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#39ff14] animate-pulse" />
                        <div className="flex-1 h-1.5 bg-[#39ff14]/5 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-[#39ff14]/30 rounded-full"
                            animate={{ width: [`${Math.random() * 30}%`, `${50 + Math.random() * 50}%`, `${Math.random() * 30}%`] }}
                            transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
                          />
                        </div>
                        <span className="text-xs text-[#39ff14]/40 font-mono w-16">Port {3000 + i * 111}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Network Topology */}
                <div className="rounded-lg bg-[#111] border border-[#39ff14]/10 p-5">
                  <h3 style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-sm text-[#39ff14]/70 mb-4">&gt; NETWORK TOPOLOGY</h3>
                  <svg viewBox="0 0 600 200" className="w-full">
                    {/* Nodes */}
                    {[
                      { x: 100, y: 100, label: 'Firewall' },
                      { x: 250, y: 50, label: 'Web Server' },
                      { x: 250, y: 150, label: 'DB Server' },
                      { x: 400, y: 50, label: 'API Gateway' },
                      { x: 400, y: 150, label: 'Cache' },
                      { x: 530, y: 100, label: 'CDN' },
                    ].map((node, i) => (
                      <g key={i}>
                        <circle cx={node.x} cy={node.y} r="20" fill="none" stroke="#39ff14" strokeWidth="1" opacity="0.4" />
                        <circle cx={node.x} cy={node.y} r="4" fill="#39ff14" opacity="0.8">
                          <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                        </circle>
                        <text x={node.x} y={node.y + 35} fill="#39ff14" fontSize="9" textAnchor="middle" opacity="0.5" fontFamily="JetBrains Mono">{node.label}</text>
                      </g>
                    ))}
                    {/* Connections */}
                    {[
                      [100, 100, 250, 50], [100, 100, 250, 150],
                      [250, 50, 400, 50], [250, 150, 400, 150],
                      [400, 50, 530, 100], [400, 150, 530, 100],
                      [250, 50, 250, 150], [400, 50, 400, 150],
                    ].map(([x1, y1, x2, y2], i) => (
                      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#39ff14" strokeWidth="0.5" opacity="0.2" strokeDasharray="4,4">
                        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="1.5s" repeatCount="indefinite" />
                      </line>
                    ))}
                  </svg>
                </div>
              </motion.div>
            )}

            {activeSection === 'findings' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-xl text-[#39ff14] mb-6">&gt; VULNERABILITY FINDINGS</h2>
                <div className="rounded-lg bg-[#111] border border-[#39ff14]/10 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left border-b border-[#39ff14]/10">
                        <th className="px-4 py-3 text-[#39ff14]/50 font-mono text-xs">ID</th>
                        <th className="px-4 py-3 text-[#39ff14]/50 font-mono text-xs">VULNERABILITY</th>
                        <th className="px-4 py-3 text-[#39ff14]/50 font-mono text-xs">SEVERITY</th>
                        <th className="px-4 py-3 text-[#39ff14]/50 font-mono text-xs">STATUS</th>
                        <th className="px-4 py-3 text-[#39ff14]/50 font-mono text-xs">FOUND</th>
                      </tr>
                    </thead>
                    <tbody>
                      {threats.map((t) => (
                        <tr key={t.id} className="border-b border-[#39ff14]/5 hover:bg-[#39ff14]/5 transition-colors">
                          <td className="px-4 py-3 font-mono text-[#39ff14]/70 text-xs">{t.id}</td>
                          <td className="px-4 py-3 text-[#e0e0e0]">{t.name}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium border ${severityColors[t.severity]}`}>{t.severity}</span>
                          </td>
                          <td className="px-4 py-3 text-[#39ff14]/60 text-xs">{t.status}</td>
                          <td className="px-4 py-3 text-[#39ff14]/40 text-xs font-mono">{t.found}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {(activeSection === 'scans' || activeSection === 'compliance' || activeSection === 'team' || activeSection === 'settings') && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-xl text-[#39ff14] mb-6">
                  &gt; {activeSection.toUpperCase()}
                </h2>
                <div className="rounded-lg bg-[#111] border border-[#39ff14]/10 p-8 text-center">
                  <Shield className="mx-auto mb-4 text-[#39ff14]/30" size={48} />
                  <p className="text-[#39ff14]/50 font-mono text-sm">Module active. Data loading...</p>
                  <div className="mt-4 h-1 bg-[#39ff14]/10 rounded-full overflow-hidden max-w-xs mx-auto">
                    <motion.div className="h-full bg-[#39ff14]/40 rounded-full" animate={{ width: ['0%', '75%'] }} transition={{ duration: 2, repeat: Infinity }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
