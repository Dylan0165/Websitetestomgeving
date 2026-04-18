import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Leaf, Sun, Waves, TreePine } from 'lucide-react';

const tabs = ['Impact', 'Projects', 'Report', 'About'];

const impactStats = [
  { label: 'Trees Planted', value: 2400000, suffix: '+', icon: TreePine, color: '#059669' },
  { label: 'CO₂ Offset (tons)', value: 850000, suffix: '', icon: Leaf, color: '#10b981' },
  { label: 'Clean Energy (MWh)', value: 1200000, suffix: '+', icon: Sun, color: '#f59e0b' },
  { label: 'Ocean Plastic (kg)', value: 340000, suffix: '', icon: Waves, color: '#0ea5e9' },
];

const projects = [
  { name: 'Amazon Reforestation', category: 'Reforestation', status: 'Active', progress: 72, desc: 'Restoring 50,000 hectares of degraded rainforest in the Amazon basin.', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop' },
  { name: 'Sahara Solar Farm', category: 'Solar', status: 'Active', progress: 88, desc: 'A 200MW solar array providing clean energy to 120,000 homes.', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop' },
  { name: 'Pacific Ocean Cleanup', category: 'Ocean Cleanup', status: 'Active', progress: 45, desc: 'Advanced collection systems targeting the Great Pacific Garbage Patch.', img: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=600&h=400&fit=crop' },
  { name: 'Nordic Wind Initiative', category: 'Wind Energy', status: 'Planning', progress: 15, desc: 'Offshore wind farm project in the North Sea — 500MW capacity.', img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop' },
  { name: 'Kenya Clean Water', category: 'Water', status: 'Active', progress: 60, desc: 'Building solar-powered desalination plants across arid Kenya.', img: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=600&h=400&fit=crop' },
  { name: 'Urban Carbon Capture', category: 'Carbon Capture', status: 'Research', progress: 25, desc: 'Direct air capture facilities in major metropolitan areas.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop' },
];

const reportData = [
  { year: '2021', carbon: 120, energy: 200, trees: 400 },
  { year: '2022', carbon: 280, energy: 450, trees: 700 },
  { year: '2023', carbon: 520, energy: 680, trees: 1200 },
  { year: '2024', carbon: 680, energy: 900, trees: 1800 },
  { year: '2025', carbon: 850, energy: 1200, trees: 2400 },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function GreenShift() {
  const [activeTab, setActiveTab] = useState('Impact');
  const maxVal = Math.max(...reportData.map(d => Math.max(d.carbon, d.energy, d.trees)));

  return (
    <PageTransition transition="fade">
      <div style={{ background: '#f0f7f0', color: '#1a332a', fontFamily: "'Work Sans', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(240,247,240,0.95)', backdropFilter: 'blur(12px)', borderBottom: '2px solid #059669' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Leaf size={24} color="#059669" />
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, margin: 0 }}>GreenShift</h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                  background: activeTab === tab ? '#059669' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#5a8a6e', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&h=380&fit=crop" alt="nature" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, color: '#fff', margin: 0, textAlign: 'center' }}>
              Building a <span style={{ color: '#6ee7b7' }}>Sustainable</span> Future
            </motion.h2>
            <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ color: '#aadbc0', fontSize: 17, marginTop: 12 }}>
              Every action counts. Every impact matters.
            </motion.p>
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Impact' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 32 }}>Our Global Impact</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
                {impactStats.map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
                    style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #d1e8d5', textAlign: 'center' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '50%', background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <stat.icon size={28} color={stat.color} />
                    </div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: stat.color }}>
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div style={{ fontSize: 14, color: '#5a8a6e', marginTop: 4 }}>{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Projects' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 32 }}>Active Projects</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
                {projects.map((p, i) => (
                  <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #d1e8d5' }}>
                    <img src={p.img} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span style={{ fontSize: 12, color: '#059669', fontWeight: 600, background: '#d1fae5', padding: '2px 10px', borderRadius: 12 }}>{p.category}</span>
                        <span style={{ fontSize: 12, color: p.status === 'Active' ? '#059669' : p.status === 'Planning' ? '#f59e0b' : '#8b5cf6' }}>{p.status}</span>
                      </div>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, margin: '0 0 8px' }}>{p.name}</h4>
                      <p style={{ color: '#666', fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>{p.desc}</p>
                      <div style={{ background: '#f0f7f0', borderRadius: 8, height: 8, overflow: 'hidden' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${p.progress}%` }} transition={{ delay: 0.5, duration: 1 }}
                          style={{ height: '100%', background: '#059669', borderRadius: 8 }} />
                      </div>
                      <div style={{ fontSize: 13, color: '#5a8a6e', marginTop: 6, textAlign: 'right' }}>{p.progress}% complete</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Report' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 32 }}>Sustainability Report</h3>
              <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #d1e8d5' }}>
                <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
                  {[{ label: 'CO₂ Offset', color: '#059669' }, { label: 'Clean Energy', color: '#f59e0b' }, { label: 'Trees (thousands)', color: '#10b981' }].map(l => (
                    <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />{l.label}
                    </div>
                  ))}
                </div>
                <svg viewBox="0 0 600 250" style={{ width: '100%' }}>
                  {reportData.map((d, i) => {
                    const x = 60 + i * 120;
                    const barW = 28;
                    return (
                      <g key={d.year}>
                        <motion.rect initial={{ height: 0, y: 220 }} animate={{ height: (d.carbon / maxVal) * 180, y: 220 - (d.carbon / maxVal) * 180 }}
                          transition={{ delay: 0.3 + i * 0.1 }} x={x - barW * 1.5} width={barW} fill="#059669" rx={4} />
                        <motion.rect initial={{ height: 0, y: 220 }} animate={{ height: (d.energy / maxVal) * 180, y: 220 - (d.energy / maxVal) * 180 }}
                          transition={{ delay: 0.4 + i * 0.1 }} x={x - barW * 0.5} width={barW} fill="#f59e0b" rx={4} />
                        <motion.rect initial={{ height: 0, y: 220 }} animate={{ height: (d.trees / maxVal) * 180, y: 220 - (d.trees / maxVal) * 180 }}
                          transition={{ delay: 0.5 + i * 0.1 }} x={x + barW * 0.5} width={barW} fill="#10b981" rx={4} />
                        <text x={x} y={240} textAnchor="middle" fontSize={12} fill="#5a8a6e">{d.year}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13, color: '#059669', fontWeight: 600, letterSpacing: 2, marginBottom: 8 }}>OUR PHILOSOPHY</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, margin: '0 0 20px' }}>For People. For Planet.</h3>
                  <p style={{ color: '#555', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                    GreenShift was founded on a simple belief: that business and sustainability are not opposing forces.
                    Since 2018, we have been working with communities, governments, and corporations to build solutions
                    that restore our planet while creating economic opportunity.
                  </p>
                  <p style={{ color: '#555', fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
                    From our first reforestation project in Costa Rica to our latest solar farm in the Sahara,
                    every initiative is guided by scientific rigor and human compassion.
                  </p>
                  <div style={{ display: 'flex', gap: 32 }}>
                    {[{ label: 'Countries', value: '24' }, { label: 'Partners', value: '180+' }, { label: 'Employees', value: '450' }].map(s => (
                      <div key={s.label}>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: '#059669' }}>{s.value}</div>
                        <div style={{ fontSize: 13, color: '#5a8a6e' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=700&fit=crop" alt="sustainability"
                    style={{ width: '100%', borderRadius: 16, objectFit: 'cover' }} />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
