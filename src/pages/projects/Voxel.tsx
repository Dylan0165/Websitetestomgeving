import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Gamepad2, Swords, Target, Shield } from 'lucide-react';

const tabs = ['Roster', 'Schedule', 'Standings', 'Merch'];

const roster = [
  { tag: 'PhantomX', name: 'Alex Chen', role: 'Entry Fragger', kda: '1.42', kills: 2840, winRate: '68%', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  { tag: 'Viper_Q', name: 'Sarah Quinn', role: 'AWPer', kda: '1.38', kills: 2210, winRate: '71%', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
  { tag: 'N0va', name: 'Marcus Lee', role: 'IGL / Support', kda: '1.15', kills: 1890, winRate: '73%', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
  { tag: 'Zer0G', name: 'Kim Ji-hoon', role: 'Lurker', kda: '1.29', kills: 2450, winRate: '65%', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
  { tag: 'Blitz', name: 'Diego Ramirez', role: 'Entry / Flex', kda: '1.35', kills: 2680, winRate: '67%', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop' },
];

const matches = [
  { date: 'Apr 20', time: '18:00 CET', opponent: 'NightOwls', event: 'VCT Masters', status: 'upcoming' },
  { date: 'Apr 23', time: '20:00 CET', opponent: 'SteelWolves', event: 'VCT Masters', status: 'upcoming' },
  { date: 'Apr 27', time: '15:00 CET', opponent: 'Zenith.GG', event: 'ESL Pro League', status: 'upcoming' },
  { date: 'Apr 15', time: '19:00 CET', opponent: 'FrostByte', event: 'VCT Masters', score: '13-8', status: 'won' },
  { date: 'Apr 12', time: '21:00 CET', opponent: 'RedShift', event: 'ESL Pro League', score: '16-14', status: 'won' },
  { date: 'Apr 8', time: '17:00 CET', opponent: 'Eclipse', event: 'VCT Masters', score: '9-13', status: 'lost' },
];

const standings = [
  { rank: 1, team: 'Voxel Esports', wins: 14, losses: 3, pts: 42, streak: 'W5' },
  { rank: 2, team: 'NightOwls', wins: 12, losses: 5, pts: 36, streak: 'W2' },
  { rank: 3, team: 'SteelWolves', wins: 11, losses: 6, pts: 33, streak: 'L1' },
  { rank: 4, team: 'FrostByte', wins: 10, losses: 7, pts: 30, streak: 'W1' },
  { rank: 5, team: 'Zenith.GG', wins: 9, losses: 8, pts: 27, streak: 'L2' },
  { rank: 6, team: 'RedShift', wins: 8, losses: 9, pts: 24, streak: 'W3' },
  { rank: 7, team: 'Eclipse', wins: 7, losses: 10, pts: 21, streak: 'L3' },
  { rank: 8, team: 'KronoX', wins: 5, losses: 12, pts: 15, streak: 'L1' },
];

const merch = [
  { name: 'Voxel Pro Jersey 2026', price: 79.99, img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop', tag: 'New' },
  { name: 'Neon Hoodie', price: 64.99, img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop', tag: 'Popular' },
  { name: 'Voxel Mousepad XL', price: 29.99, img: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=400&fit=crop', tag: null },
  { name: 'Team Cap', price: 34.99, img: 'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=400&h=400&fit=crop', tag: null },
];

export default function Voxel() {
  const [activeTab, setActiveTab] = useState('Roster');

  return (
    <PageTransition transition="slideX">
      <div style={{ background: '#0c0a1a', color: '#e0e0ff', fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(12,10,26,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(139,92,246,0.3)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Gamepad2 size={24} color="#8b5cf6" />
              <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, color: '#8b5cf6', margin: 0, letterSpacing: 3, textTransform: 'uppercase' }}>Voxel</h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 20px', borderRadius: 6, border: 'none', cursor: 'pointer',
                  fontFamily: "'Rajdhani', sans-serif", fontSize: 14, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600,
                  background: activeTab === tab ? '#8b5cf6' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#777', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero Banner */}
        <div style={{ position: 'relative', height: 320, overflow: 'hidden', background: 'linear-gradient(135deg, #0c0a1a 0%, #1a0a3a 50%, #0c0a1a 100%)' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.15), transparent 70%)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}
              style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 64, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 8, textAlign: 'center' }}>
              <span style={{ color: '#8b5cf6' }}>Voxel</span> Esports
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ color: '#8888cc', fontSize: 16, letterSpacing: 3, textTransform: 'uppercase' }}>
              Dominate. Evolve. Conquer.
            </motion.p>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Roster' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 32, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 32, color: '#8b5cf6' }}>Active Roster</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {roster.map((p, i) => (
                  <motion.div key={p.tag} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ borderColor: '#8b5cf6' }}
                    style={{ background: '#110e24', borderRadius: 12, padding: '20px 28px', border: '1px solid #221e3a', display: 'flex', alignItems: 'center', gap: 24, transition: 'border-color 0.3s' }}>
                    <img src={p.img} alt={p.tag} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: '2px solid #8b5cf6' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 22, fontWeight: 700, textTransform: 'uppercase' }}>{p.tag}</div>
                      <div style={{ fontSize: 13, color: '#8888cc' }}>{p.name} · {p.role}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 32, textAlign: 'center' }}>
                      {[
                        { label: 'KDA', value: p.kda, icon: Target },
                        { label: 'Kills', value: p.kills.toLocaleString(), icon: Swords },
                        { label: 'Win Rate', value: p.winRate, icon: Shield },
                      ].map(stat => (
                        <div key={stat.label} style={{ minWidth: 70 }}>
                          <stat.icon size={16} color="#8b5cf6" style={{ marginBottom: 4 }} />
                          <div style={{ fontSize: 18, fontWeight: 700 }}>{stat.value}</div>
                          <div style={{ fontSize: 11, color: '#666' }}>{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Schedule' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 32, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 32, color: '#8b5cf6' }}>Match Schedule</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {matches.map((m, i) => (
                  <motion.div key={m.date + m.opponent} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}
                    style={{ background: '#110e24', borderRadius: 10, padding: '18px 24px', border: '1px solid #221e3a', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <div style={{ textAlign: 'center', minWidth: 60 }}>
                        <div style={{ fontSize: 13, color: '#8888cc' }}>{m.date}</div>
                        <div style={{ fontSize: 12, color: '#555' }}>{m.time}</div>
                      </div>
                      <div style={{ width: 1, height: 32, background: '#221e3a' }} />
                      <div>
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 18, fontWeight: 700 }}>
                          VOXEL <span style={{ color: '#8b5cf6', margin: '0 8px' }}>vs</span> {m.opponent.toUpperCase()}
                        </div>
                        <div style={{ fontSize: 12, color: '#666' }}>{m.event}</div>
                      </div>
                    </div>
                    <div>
                      {m.status === 'upcoming' ? (
                        <span style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>UPCOMING</span>
                      ) : m.status === 'won' ? (
                        <span style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>W {m.score}</span>
                      ) : (
                        <span style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>L {m.score}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Standings' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 32, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 32, color: '#8b5cf6' }}>League Standings</h3>
              <div style={{ background: '#110e24', borderRadius: 12, border: '1px solid #221e3a', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #221e3a' }}>
                      {['#', 'Team', 'W', 'L', 'PTS', 'Streak'].map(h => (
                        <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, color: '#8888cc', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {standings.map((team, i) => (
                      <motion.tr key={team.team} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                        style={{ borderBottom: '1px solid #1a1730', background: team.team === 'Voxel Esports' ? 'rgba(139,92,246,0.08)' : 'transparent' }}>
                        <td style={{ padding: '14px 16px', fontWeight: 700, color: team.rank <= 3 ? '#8b5cf6' : '#555' }}>{team.rank}</td>
                        <td style={{ padding: '14px 16px', fontWeight: team.team === 'Voxel Esports' ? 700 : 400, color: team.team === 'Voxel Esports' ? '#8b5cf6' : '#e0e0ff' }}>{team.team}</td>
                        <td style={{ padding: '14px 16px', color: '#22c55e' }}>{team.wins}</td>
                        <td style={{ padding: '14px 16px', color: '#ef4444' }}>{team.losses}</td>
                        <td style={{ padding: '14px 16px', fontWeight: 700 }}>{team.pts}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ color: team.streak.startsWith('W') ? '#22c55e' : '#ef4444', fontWeight: 600 }}>{team.streak}</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Merch' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 32, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 32, color: '#8b5cf6' }}>Official Merch</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
                {merch.map((item, i) => (
                  <motion.div key={item.name} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6, borderColor: '#8b5cf6' }}
                    style={{ background: '#110e24', borderRadius: 12, overflow: 'hidden', border: '1px solid #221e3a', cursor: 'pointer', position: 'relative', transition: 'all 0.3s' }}>
                    {item.tag && (
                      <div style={{ position: 'absolute', top: 12, right: 12, background: '#8b5cf6', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: 11, fontWeight: 700, zIndex: 1 }}>{item.tag}</div>
                    )}
                    <img src={item.img} alt={item.name} style={{ width: '100%', height: 240, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 18, margin: '0 0 8px', textTransform: 'uppercase' }}>{item.name}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 20, fontWeight: 700, color: '#8b5cf6' }}>${item.price}</span>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          style={{ padding: '8px 20px', borderRadius: 6, border: 'none', background: '#8b5cf6', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                          Add to Cart
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
