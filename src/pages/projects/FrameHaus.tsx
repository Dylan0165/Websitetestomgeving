import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Camera, Image, Mail, MapPin, Award } from 'lucide-react';

const tabs = ['Gallery', 'Collections', 'About', 'Contact'];

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop', title: 'Mountain Dawn', category: 'Landscape' },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop', title: 'Portrait in Light', category: 'Portrait' },
  { src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=600&fit=crop', title: 'City Pulse', category: 'Street' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop', title: 'Golden Hour', category: 'Portrait' },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop', title: 'Misty Forest', category: 'Landscape' },
  { src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=600&fit=crop', title: 'Night Market', category: 'Street' },
  { src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop', title: 'Studio Noir', category: 'Portrait' },
  { src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop', title: 'Lake Reflection', category: 'Landscape' },
  { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&h=600&fit=crop', title: 'Urban Grid', category: 'Street' },
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=800&fit=crop', title: 'Natural Light', category: 'Portrait' },
  { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop', title: 'Valley Sunrise', category: 'Landscape' },
  { src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&h=600&fit=crop', title: 'Skyline', category: 'Street' },
];

const collections = [
  { name: 'Portrait', count: 48, cover: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=500&fit=crop', desc: 'Intimate studies of the human form and expression.' },
  { name: 'Landscape', count: 62, cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop', desc: 'Sweeping vistas and the quiet beauty of nature.' },
  { name: 'Street', count: 35, cover: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=500&fit=crop', desc: 'Candid moments from the streets of the world.' },
];

export default function FrameHaus() {
  const [activeTab, setActiveTab] = useState('Gallery');
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? galleryImages : galleryImages.filter(img => img.category === filter);

  return (
    <PageTransition transition="scale">
      <div style={{ background: '#0f0f0f', color: '#ffffff', fontFamily: "'Lato', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(15,15,15,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h1 style={{ fontFamily: "'Italiana', serif", fontSize: 28, fontWeight: 400, color: '#d4af37', margin: 0, letterSpacing: 4 }}>
              FrameHaus
            </h1>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 4, border: 'none', cursor: 'pointer',
                  fontFamily: "'Italiana', serif", fontSize: 15, letterSpacing: 1,
                  background: activeTab === tab ? '#d4af37' : 'transparent',
                  color: activeTab === tab ? '#0f0f0f' : '#888', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Gallery' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
                <h3 style={{ fontFamily: "'Italiana', serif", fontSize: 32, fontWeight: 400, margin: 0, letterSpacing: 2 }}>Gallery</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['All', 'Portrait', 'Landscape', 'Street'].map(f => (
                    <button key={f} onClick={() => setFilter(f)} style={{
                      padding: '6px 16px', borderRadius: 20, border: filter === f ? '1px solid #d4af37' : '1px solid #333',
                      background: 'transparent', color: filter === f ? '#d4af37' : '#777', fontSize: 13, cursor: 'pointer',
                    }}>{f}</button>
                  ))}
                </div>
              </div>
              <div style={{ columnCount: 3, columnGap: 16 }}>
                {filtered.map((img, i) => (
                  <motion.div key={img.title + i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    style={{ breakInside: 'avoid', marginBottom: 16, cursor: 'pointer', position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
                    <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }}>
                      <img src={img.src} alt={img.title} style={{ width: '100%', display: 'block', borderRadius: 8 }} />
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '24px 16px 16px' }}>
                        <div style={{ fontFamily: "'Italiana', serif", fontSize: 16, letterSpacing: 1 }}>{img.title}</div>
                        <div style={{ fontSize: 12, color: '#d4af37' }}>{img.category}</div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Collections' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Italiana', serif", fontSize: 32, fontWeight: 400, marginBottom: 32, letterSpacing: 2 }}>Collections</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {collections.map((col, i) => (
                  <motion.div key={col.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
                    whileHover={{ y: -4 }}
                    style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', height: 300, cursor: 'pointer' }}>
                    <img src={col.cover} alt={col.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }} />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px' }}>
                      <div style={{ fontSize: 13, color: '#d4af37', letterSpacing: 2, marginBottom: 8 }}>{col.count} PHOTOGRAPHS</div>
                      <h4 style={{ fontFamily: "'Italiana', serif", fontSize: 42, fontWeight: 400, margin: '0 0 12px', letterSpacing: 3 }}>{col.name}</h4>
                      <p style={{ color: '#aaa', fontSize: 16, maxWidth: 500 }}>{col.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                <div>
                  <img src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&h=700&fit=crop" alt="photographer"
                    style={{ width: '100%', borderRadius: 12, filter: 'grayscale(30%)' }} />
                </div>
                <div>
                  <div style={{ fontSize: 13, color: '#d4af37', letterSpacing: 3, marginBottom: 12 }}>THE ARTIST</div>
                  <h3 style={{ fontFamily: "'Italiana', serif", fontSize: 36, fontWeight: 400, margin: '0 0 20px', letterSpacing: 2 }}>Elias Voss</h3>
                  <p style={{ color: '#999', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                    Born in Vienna, raised between darkrooms and digital studios. With over 15 years behind the lens,
                    Elias captures the intersection of light, shadow, and human emotion. His work has been featured in
                    Vogue, National Geographic, and exhibited in galleries across Europe and North America.
                  </p>
                  <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
                    {[
                      { label: 'Years Active', value: '15+' },
                      { label: 'Exhibitions', value: '42' },
                      { label: 'Publications', value: '120+' },
                    ].map(s => (
                      <div key={s.label}>
                        <div style={{ fontFamily: "'Italiana', serif", fontSize: 28, color: '#d4af37' }}>{s.value}</div>
                        <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    {[Award, Camera, Image].map((Icon, i) => (
                      <div key={i} style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <Icon size={18} color="#d4af37" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Contact' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#d4af37', letterSpacing: 3, marginBottom: 12 }}>GET IN TOUCH</div>
                <h3 style={{ fontFamily: "'Italiana', serif", fontSize: 36, fontWeight: 400, marginBottom: 32, letterSpacing: 2 }}>Let's Create Together</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    {['Your Name', 'Email'].map(label => (
                      <div key={label}>
                        <label style={{ fontSize: 12, color: '#666', letterSpacing: 1, marginBottom: 6, display: 'block' }}>{label.toUpperCase()}</label>
                        <input style={{ width: '100%', padding: '12px 16px', borderRadius: 4, border: '1px solid #333', background: '#1a1a1a', color: '#fff', fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#666', letterSpacing: 1, marginBottom: 6, display: 'block' }}>PROJECT TYPE</label>
                    <select style={{ width: '100%', padding: '12px 16px', borderRadius: 4, border: '1px solid #333', background: '#1a1a1a', color: '#fff', fontSize: 14, fontFamily: 'inherit' }}>
                      <option>Portrait Session</option><option>Event Coverage</option><option>Commercial</option><option>Editorial</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#666', letterSpacing: 1, marginBottom: 6, display: 'block' }}>MESSAGE</label>
                    <textarea rows={4} style={{ width: '100%', padding: '12px 16px', borderRadius: 4, border: '1px solid #333', background: '#1a1a1a', color: '#fff', fontSize: 14, fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    style={{ padding: '14px 0', borderRadius: 4, border: 'none', background: '#d4af37', color: '#0f0f0f', fontSize: 15, fontFamily: "'Italiana', serif", fontWeight: 700, cursor: 'pointer', letterSpacing: 2 }}>
                    Send Inquiry
                  </motion.button>
                </div>
                <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center', gap: 32 }}>
                  {[{ icon: Mail, text: 'elias@framehaus.art' }, { icon: MapPin, text: 'Vienna, Austria' }, { icon: Image, text: '@framehaus' }].map(item => (
                    <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#888', fontSize: 14 }}>
                      <item.icon size={16} color="#d4af37" />{item.text}
                    </div>
                  ))}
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
