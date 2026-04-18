import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const tabs = ['Projects', 'Case Studies', 'Team', 'Contact'];

const projects = [
  { name: 'The Glass Pavilion', city: 'Copenhagen', year: '2024', type: 'Cultural', img: 'glass,pavilion,modern' },
  { name: 'Horizon Tower', city: 'Dubai', year: '2023', type: 'Commercial', img: 'skyscraper,tower,modern' },
  { name: 'Riverwalk Residence', city: 'Amsterdam', year: '2023', type: 'Residential', img: 'modern,house,architecture' },
  { name: 'The Void Gallery', city: 'Tokyo', year: '2022', type: 'Cultural', img: 'gallery,minimal,architecture' },
  { name: 'SkyBridge Complex', city: 'Singapore', year: '2022', type: 'Mixed Use', img: 'bridge,building,futuristic' },
  { name: 'Terra Campus', city: 'Berlin', year: '2021', type: 'Educational', img: 'campus,university,modern' },
];

const team = [
  { name: 'Elena Voss', role: 'Principal Architect', exp: '22 years' },
  { name: 'James Haruto', role: 'Design Director', exp: '18 years' },
  { name: 'Sofia Lindberg', role: 'Senior Architect', exp: '15 years' },
  { name: 'Marcus Chen', role: 'Urban Planner', exp: '12 years' },
];

export default function ArchVault() {
  const [active, setActive] = useState('Projects');
  const [heroIdx, setHeroIdx] = useState(0);

  return (
    <PageTransition transition="scale">
      <div style={{ fontFamily: "'Inter', sans-serif", background: '#f5f5f5', color: '#111111', minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(245,245,245,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #e5e5e5' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ fontFamily: "'EB Garamond', serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em' }}>ArchVault</h1>
            <div style={{ display: 'flex', gap: 32 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActive(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: active === t ? 600 : 400, color: active === t ? '#111' : '#6b7280', borderBottom: active === t ? '2px solid #6b7280' : '2px solid transparent', paddingBottom: 4 }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {active === 'Projects' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Hero slider */}
              <div style={{ position: 'relative', height: 500, borderRadius: 12, overflow: 'hidden', marginBottom: 48 }}>
                <motion.img key={heroIdx} initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} src={`https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80`} alt={projects[heroIdx].name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', padding: '48px 32px 32px' }}>
                  <h2 style={{ fontFamily: "'EB Garamond', serif", color: '#fff', fontSize: 42, marginBottom: 8 }}>{projects[heroIdx].name}</h2>
                  <p style={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={16} /> {projects[heroIdx].city} — {projects[heroIdx].year}</p>
                </div>
                <div style={{ position: 'absolute', bottom: 32, right: 32, display: 'flex', gap: 8 }}>
                  {projects.map((_, i) => (
                    <button key={i} onClick={() => setHeroIdx(i)} style={{ width: 12, height: 12, borderRadius: '50%', border: 'none', cursor: 'pointer', background: i === heroIdx ? '#fff' : 'rgba(255,255,255,0.4)' }} />
                  ))}
                </div>
              </div>

              {/* Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                {projects.map((p, i) => (
                  <motion.div key={i} whileHover={{ y: -8 }} style={{ borderRadius: 8, overflow: 'hidden', background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', cursor: 'pointer' }} onClick={() => setHeroIdx(i)}>
                    <img src={`https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80&sig=${i}`} alt={p.name} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <span style={{ fontSize: 12, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1 }}>{p.type}</span>
                      <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 22, margin: '4px 0' }}>{p.name}</h3>
                      <p style={{ color: '#6b7280', fontSize: 14 }}>{p.city} • {p.year}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {active === 'Case Studies' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: "'EB Garamond', serif", fontSize: 36, marginBottom: 32 }}>Case Studies</h2>
              {projects.slice(0, 3).map((p, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 48, background: '#fff', borderRadius: 12, overflow: 'hidden' }}>
                  <img src={`https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80&sig=${i}`} alt={p.name} style={{ width: '100%', height: 300, objectFit: 'cover' }} />
                  <div style={{ padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ fontSize: 12, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1 }}>{p.type}</span>
                    <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 28, margin: '8px 0 12px' }}>{p.name}</h3>
                    <p style={{ color: '#6b7280', lineHeight: 1.7, marginBottom: 16 }}>An innovative approach to {p.type.toLowerCase()} architecture that reimagines the boundaries between interior and exterior, creating a seamless flow that elevates the human experience within the built environment.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                      {['Area: 45,000 sqft', `Location: ${p.city}`, `Completed: ${p.year}`].map((s, j) => (
                        <div key={j} style={{ fontSize: 13, padding: '8px 12px', background: '#f5f5f5', borderRadius: 6 }}>{s}</div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {active === 'Team' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: "'EB Garamond', serif", fontSize: 36, marginBottom: 32 }}>Our Team</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
                {team.map((t, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', textAlign: 'center' }}>
                    <img src={`https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80&sig=${i}`} alt={t.name} style={{ width: '100%', height: 240, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 20 }}>{t.name}</h3>
                      <p style={{ color: '#6b7280', fontSize: 14, marginTop: 4 }}>{t.role}</p>
                      <p style={{ color: '#9ca3af', fontSize: 13, marginTop: 4 }}>{t.exp} experience</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {active === 'Contact' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: 600, margin: '0 auto' }}>
              <h2 style={{ fontFamily: "'EB Garamond', serif", fontSize: 36, marginBottom: 8, textAlign: 'center' }}>Get in Touch</h2>
              <p style={{ color: '#6b7280', textAlign: 'center', marginBottom: 32 }}>Let's discuss your next architectural project</p>
              <div style={{ background: '#fff', borderRadius: 12, padding: 32 }}>
                {['Name', 'Email', 'Project Type'].map((label, i) => (
                  <div key={i} style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>{label}</label>
                    <input style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', borderRadius: 8, fontSize: 14, background: '#fafafa', boxSizing: 'border-box' }} placeholder={`Your ${label.toLowerCase()}`} />
                  </div>
                ))}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>Message</label>
                  <textarea style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', borderRadius: 8, fontSize: 14, background: '#fafafa', minHeight: 100, boxSizing: 'border-box' }} placeholder="Tell us about your vision" />
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ width: '100%', padding: '12px 24px', background: '#111', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>Send Message <ArrowRight size={16} /></motion.button>
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
