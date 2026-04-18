import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

const works = [
  { title: 'Neon District', category: 'Branding', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80' },
  { title: 'Voidform', category: 'Web Design', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80' },
  { title: 'Primal Edge', category: 'Campaign', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80' },
  { title: 'Flux State', category: 'Identity', img: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80' },
  { title: 'Black Canvas', category: 'Editorial', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80' },
  { title: 'Raw Signal', category: 'Motion', img: 'https://images.unsplash.com/photo-1516900448138-898720b936c7?w=800&q=80' },
];

const services = [
  { num: '01', title: 'Brand Strategy', desc: 'We define who you are, what you stand for, and how you communicate it to the world.' },
  { num: '02', title: 'Visual Identity', desc: 'Logos, type systems, color palettes — every element designed with uncompromising precision.' },
  { num: '03', title: 'Web & Digital', desc: 'High-impact websites and digital experiences that break the mold.' },
  { num: '04', title: 'Motion Design', desc: 'Kinetic storytelling through animation, video, and interactive media.' },
  { num: '05', title: 'Campaign Design', desc: 'Multi-channel campaign systems that make noise and move metrics.' },
  { num: '06', title: 'Editorial Design', desc: 'Print and digital publications with brutally beautiful layouts.' },
];

const tabs = ['Work', 'Services', 'About', 'Contact'] as const;
type Tab = typeof tabs[number];

export default function StudioRaw() {
  const [activeTab, setActiveTab] = useState<Tab>('Work');
  const [hoveredWork, setHoveredWork] = useState<number | null>(null);

  return (
    <PageTransition transition="fade">
      <div style={{ background: '#fafafa', color: '#0a0a0a', fontFamily: "'Inter', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 40, background: 'rgba(250,250,250,0.92)',
          backdropFilter: 'blur(12px)', borderBottom: '3px solid #0a0a0a',
        }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
            <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 28, textTransform: 'uppercase', letterSpacing: 2 }}>
              Studio<span style={{ color: '#dc2626' }}>Raw</span>
            </span>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{
                  padding: '8px 20px', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: activeTab === t ? '#0a0a0a' : 'transparent',
                  color: activeTab === t ? '#fafafa' : '#737373',
                }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>

            {/* Work Tab */}
            {activeTab === 'Work' && (
              <div>
                {/* Brutalist hero */}
                <div style={{ padding: '80px 32px 40px', maxWidth: 1400, margin: '0 auto' }}>
                  <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} style={{
                    fontFamily: "'Anton', sans-serif", fontSize: 'clamp(60px, 10vw, 140px)', lineHeight: 0.95,
                    textTransform: 'uppercase', margin: 0, letterSpacing: -2,
                  }}>
                    We Make<br />
                    <span style={{ color: '#dc2626' }}>Bold</span> Work<span style={{ color: '#dc2626' }}>.</span>
                  </motion.h1>
                </div>

                {/* Work grid */}
                <div style={{ maxWidth: 1400, margin: '0 auto', padding: '20px 32px 80px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
                    {works.map((w, i) => (
                      <motion.div
                        key={i}
                        onMouseEnter={() => setHoveredWork(i)}
                        onMouseLeave={() => setHoveredWork(null)}
                        style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', cursor: 'pointer' }}
                      >
                        <motion.div
                          animate={{ scale: hoveredWork === i ? 1.08 : 1 }}
                          transition={{ duration: 0.5 }}
                          style={{
                            backgroundImage: `url(${w.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                            height: '100%', width: '100%', filter: hoveredWork === i ? 'none' : 'grayscale(100%)',
                            transition: 'filter 0.4s',
                          }}
                        />
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredWork === i ? 1 : 0 }}
                          style={{
                            position: 'absolute', inset: 0, background: 'rgba(220,38,38,0.85)',
                            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 24,
                          }}
                        >
                          <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>{w.category}</p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 28, color: '#fff', textTransform: 'uppercase', margin: 0 }}>{w.title}</h3>
                            <ArrowUpRight size={24} color="#fff" />
                          </div>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Services Tab */}
            {activeTab === 'Services' && (
              <div style={{ maxWidth: 1000, margin: '0 auto', padding: '80px 32px' }}>
                <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 64, textTransform: 'uppercase', marginBottom: 60, lineHeight: 1 }}>
                  What We <span style={{ color: '#dc2626' }}>Do</span>
                </h2>
                {services.map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    style={{ borderTop: '2px solid #0a0a0a', padding: '32px 0', display: 'grid', gridTemplateColumns: '80px 1fr', gap: 24, alignItems: 'start' }}>
                    <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 48, color: '#dc2626', lineHeight: 1 }}>{s.num}</span>
                    <div>
                      <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 32, textTransform: 'uppercase', margin: '0 0 8px', lineHeight: 1 }}>{s.title}</h3>
                      <p style={{ fontSize: 16, lineHeight: 1.6, color: '#525252', maxWidth: 500 }}>{s.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* About Tab */}
            {activeTab === 'About' && (
              <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
                  <div>
                    <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 64, textTransform: 'uppercase', lineHeight: 1, marginBottom: 32 }}>
                      No Fluff<span style={{ color: '#dc2626' }}>.</span><br />No Filler<span style={{ color: '#dc2626' }}>.</span>
                    </h2>
                    <p style={{ fontSize: 18, lineHeight: 1.8, color: '#404040', marginBottom: 24 }}>
                      StudioRaw is a creative agency that believes design should be felt, not just seen. We strip away the unnecessary and amplify what matters.
                    </p>
                    <p style={{ fontSize: 18, lineHeight: 1.8, color: '#404040' }}>
                      Founded in 2018, we've worked with brands that share our appetite for the unconventional. From startups to global names, our approach doesn't change — bold ideas, brutal execution.
                    </p>
                    <div style={{ display: 'flex', gap: 48, marginTop: 48 }}>
                      {[{ n: '120+', l: 'Projects' }, { n: '40+', l: 'Clients' }, { n: '8', l: 'Awards' }].map((s, i) => (
                        <div key={i}>
                          <p style={{ fontFamily: "'Anton', sans-serif", fontSize: 40, margin: 0 }}>{s.n}</p>
                          <p style={{ fontSize: 14, color: '#737373', textTransform: 'uppercase', letterSpacing: 1 }}>{s.l}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt="Studio" style={{ width: '100%', height: 500, objectFit: 'cover', filter: 'grayscale(100%)' }} />
                    <div style={{ position: 'absolute', bottom: -20, right: -20, width: 200, height: 200, background: '#dc2626' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Contact Tab */}
            {activeTab === 'Contact' && (
              <div style={{ maxWidth: 1000, margin: '0 auto', padding: '80px 32px' }}>
                <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 80, textTransform: 'uppercase', lineHeight: 1, marginBottom: 48 }}>
                  Let's<br /><span style={{ color: '#dc2626' }}>Talk</span>.
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
                  <div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
                      {[
                        { icon: <Mail size={20} />, text: 'hello@studioraw.co' },
                        { icon: <Phone size={20} />, text: '+1 (555) 901-2345' },
                        { icon: <MapPin size={20} />, text: 'Brooklyn, New York' },
                      ].map((c, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 16 }}>
                          <span style={{ color: '#dc2626' }}>{c.icon}</span> {c.text}
                        </div>
                      ))}
                    </div>
                  </div>
                  <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {['Name', 'Email', 'Subject'].map(f => (
                      <input key={f} placeholder={f} style={{
                        padding: '14px 0', border: 'none', borderBottom: '2px solid #0a0a0a', fontSize: 16,
                        background: 'transparent', outline: 'none', fontFamily: "'Inter', sans-serif",
                      }} />
                    ))}
                    <textarea placeholder="Message" rows={4} style={{
                      padding: '14px 0', border: 'none', borderBottom: '2px solid #0a0a0a', fontSize: 16,
                      background: 'transparent', outline: 'none', resize: 'none', fontFamily: "'Inter', sans-serif",
                    }} />
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{
                      padding: '16px 40px', border: '3px solid #0a0a0a', background: '#0a0a0a', color: '#fafafa',
                      fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start', marginTop: 8,
                    }}>
                      Send It <ArrowUpRight size={16} />
                    </motion.button>
                  </form>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
