import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Gem, Sparkles, Phone, Mail, MapPin, Heart } from 'lucide-react';

const tabs = ['Collections', 'Bespoke', 'About', 'Contact'];

const collections = [
  { name: 'Eternal Band', category: 'Rings', price: 4200, img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop', material: '18K Gold' },
  { name: 'Celestial Drop', category: 'Necklaces', price: 6800, img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop', material: 'Platinum & Diamond' },
  { name: 'Aurora Cuff', category: 'Bracelets', price: 3500, img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop', material: '14K Rose Gold' },
  { name: 'Moonstone Solitaire', category: 'Rings', price: 8900, img: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=500&fit=crop', material: 'Platinum' },
  { name: 'Pearl Cascade', category: 'Necklaces', price: 5200, img: 'https://images.unsplash.com/photo-1515562141589-67f0d37e17b5?w=400&h=500&fit=crop', material: 'South Sea Pearl & Gold' },
  { name: 'Diamond Tennis', category: 'Bracelets', price: 12400, img: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&h=500&fit=crop', material: '18K White Gold' },
];

const bespokeSteps = [
  { step: '01', title: 'Consultation', desc: 'Share your vision with our master jewelers in a private consultation at our atelier.' },
  { step: '02', title: 'Design', desc: 'Our design team creates detailed sketches and 3D renderings of your unique piece.' },
  { step: '03', title: 'Craft', desc: 'Expert artisans bring your piece to life using centuries-old techniques and the finest materials.' },
  { step: '04', title: 'Delivery', desc: 'Your bespoke creation is presented in our signature velvet box, ready to treasure forever.' },
];

export default function VelvetBox() {
  const [activeTab, setActiveTab] = useState('Collections');
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? collections : collections.filter(c => c.category === filter);

  return (
    <PageTransition transition="fade">
      <div style={{ background: '#1a1a1a', color: '#f5f0e8', fontFamily: "'Jost', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(26,26,26,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Gem size={22} color="#d4af37" />
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 600, color: '#d4af37', margin: 0, letterSpacing: 3 }}>VelvetBox</h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 4, border: 'none', cursor: 'pointer',
                  fontFamily: "'Cormorant Garamond', serif", fontSize: 15, letterSpacing: 1,
                  background: activeTab === tab ? '#d4af37' : 'transparent',
                  color: activeTab === tab ? '#1a1a1a' : '#888', transition: 'all 0.2s', fontWeight: 600,
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ position: 'relative', height: 400, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1400&h=400&fit=crop" alt="jewelry" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <Sparkles size={36} color="#d4af37" style={{ margin: '0 auto', display: 'block', marginBottom: 16 }} />
            </motion.div>
            <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 52, fontWeight: 600, color: '#f5f0e8', margin: 0, textAlign: 'center', letterSpacing: 4 }}>
              Timeless Elegance
            </motion.h2>
            <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ color: '#d4af37', fontSize: 16, marginTop: 12, letterSpacing: 3, textTransform: 'uppercase', fontFamily: "'Jost', sans-serif" }}>
              Handcrafted since 1952
            </motion.p>
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Collections' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, margin: 0, fontWeight: 600, letterSpacing: 2 }}>Our Collections</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['All', 'Rings', 'Necklaces', 'Bracelets'].map(f => (
                    <button key={f} onClick={() => setFilter(f)} style={{
                      padding: '6px 16px', borderRadius: 20, border: filter === f ? '1px solid #d4af37' : '1px solid #333',
                      background: 'transparent', color: filter === f ? '#d4af37' : '#777', fontSize: 13, cursor: 'pointer', letterSpacing: 1,
                    }}>{f}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
                {filtered.map((item, i) => (
                  <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6 }}
                    style={{ background: '#222', borderRadius: 8, overflow: 'hidden', border: '1px solid #333', cursor: 'pointer', position: 'relative' }}>
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.6 }}
                        src={item.img} alt={item.name} style={{ width: '100%', height: 360, objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', top: 12, right: 12 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                          <Heart size={18} color="#d4af37" />
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: 20, borderTop: '1px solid #d4af37' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, margin: '0 0 4px', fontWeight: 600, letterSpacing: 1 }}>{item.name}</h4>
                          <p style={{ fontSize: 12, color: '#888', margin: 0 }}>{item.material}</p>
                        </div>
                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: '#d4af37' }}>${item.price.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Bespoke' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <div style={{ fontSize: 13, color: '#d4af37', letterSpacing: 3, marginBottom: 8, textTransform: 'uppercase' }}>Bespoke Service</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, margin: '0 0 12px', fontWeight: 600, letterSpacing: 2 }}>Create Your Masterpiece</h3>
                <p style={{ color: '#888', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
                  Our bespoke service transforms your vision into an extraordinary piece of jewelry, handcrafted by our master artisans.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
                {bespokeSteps.map((step, i) => (
                  <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
                    style={{ textAlign: 'center', padding: 24 }}>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 600, color: '#d4af37', marginBottom: 12 }}>{step.step}</div>
                    <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, margin: '0 0 12px', letterSpacing: 1 }}>{step.title}</h4>
                    <p style={{ color: '#888', fontSize: 14, lineHeight: 1.6 }}>{step.desc}</p>
                  </motion.div>
                ))}
              </div>
              <div style={{ marginTop: 48, background: '#222', borderRadius: 12, padding: 40, textAlign: 'center', border: '1px solid #333' }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, margin: '0 0 12px', letterSpacing: 2 }}>Ready to Begin?</h4>
                <p style={{ color: '#888', marginBottom: 24, fontSize: 15 }}>Schedule a private consultation at our atelier</p>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  style={{ padding: '14px 40px', borderRadius: 4, border: '1px solid #d4af37', background: 'transparent', color: '#d4af37', fontSize: 16, fontFamily: "'Cormorant Garamond', serif", cursor: 'pointer', letterSpacing: 2, fontWeight: 600 }}>
                  Book Consultation
                </motion.button>
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13, color: '#d4af37', letterSpacing: 3, marginBottom: 8 }}>OUR STORY</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, margin: '0 0 20px', fontWeight: 600, letterSpacing: 2 }}>A Legacy of Excellence</h3>
                  <p style={{ color: '#999', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                    Founded in Geneva in 1952 by master jeweler Henri Beaumont, VelvetBox has spent over 70 years
                    crafting extraordinary pieces that tell stories of love, celebration, and legacy. Each creation
                    is a testament to our unwavering commitment to artistry and perfection.
                  </p>
                  <p style={{ color: '#999', fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
                    Today, the third generation of the Beaumont family continues this tradition, blending
                    time-honored techniques with modern innovation to create pieces that transcend trends.
                  </p>
                  <div style={{ display: 'flex', gap: 32 }}>
                    {[{ label: 'Years', value: '70+' }, { label: 'Artisans', value: '45' }, { label: 'Creations', value: '25K+' }].map(s => (
                      <div key={s.label}>
                        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, color: '#d4af37' }}>{s.value}</div>
                        <div style={{ fontSize: 12, color: '#666' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&h=700&fit=crop" alt="atelier"
                  style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }} />
              </div>
            </motion.div>
          )}

          {activeTab === 'Contact' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#d4af37', letterSpacing: 3, marginBottom: 8 }}>REACH OUT</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, margin: '0 0 32px', letterSpacing: 2 }}>Get in Touch</h3>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 40 }}>
                  {[{ icon: Phone, text: '+41 22 123 4567' }, { icon: Mail, text: 'atelier@velvetbox.com' }, { icon: MapPin, text: 'Geneva, Switzerland' }].map(item => (
                    <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#999', fontSize: 14 }}>
                      <item.icon size={16} color="#d4af37" />{item.text}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    {['Full Name', 'Email Address'].map(label => (
                      <div key={label}>
                        <label style={{ fontSize: 12, color: '#666', letterSpacing: 1, marginBottom: 6, display: 'block' }}>{label.toUpperCase()}</label>
                        <input style={{ width: '100%', padding: '12px 16px', borderRadius: 4, border: '1px solid #333', background: '#222', color: '#f5f0e8', fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#666', letterSpacing: 1, marginBottom: 6, display: 'block' }}>INQUIRY TYPE</label>
                    <select style={{ width: '100%', padding: '12px 16px', borderRadius: 4, border: '1px solid #333', background: '#222', color: '#f5f0e8', fontSize: 14, fontFamily: 'inherit' }}>
                      <option>General Inquiry</option><option>Bespoke Commission</option><option>Repair & Restoration</option><option>Corporate Gifting</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: '#666', letterSpacing: 1, marginBottom: 6, display: 'block' }}>MESSAGE</label>
                    <textarea rows={4} style={{ width: '100%', padding: '12px 16px', borderRadius: 4, border: '1px solid #333', background: '#222', color: '#f5f0e8', fontSize: 14, fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    style={{ padding: '14px 0', borderRadius: 4, border: 'none', background: '#d4af37', color: '#1a1a1a', fontSize: 15, fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, cursor: 'pointer', letterSpacing: 2 }}>
                    Send Message
                  </motion.button>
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
