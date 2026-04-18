import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Zap, Shield, BarChart3, Layers, Rocket, Star, Check, ArrowRight, Quote } from 'lucide-react';

const features = [
  { icon: <Zap size={24} />, title: 'Lightning Fast', desc: 'Deploy in seconds with our optimized CI/CD pipeline and global edge network.' },
  { icon: <Shield size={24} />, title: 'Enterprise Security', desc: 'SOC 2 compliant with end-to-end encryption and role-based access controls.' },
  { icon: <BarChart3 size={24} />, title: 'Real-Time Analytics', desc: 'Monitor key metrics with customizable dashboards and automated reporting.' },
  { icon: <Layers size={24} />, title: 'Seamless Integrations', desc: 'Connect with 200+ tools including Slack, Jira, GitHub, and Figma.' },
  { icon: <Rocket size={24} />, title: 'Auto Scaling', desc: 'Automatically scales resources based on traffic with zero configuration.' },
  { icon: <Star size={24} />, title: 'AI Copilot', desc: 'Built-in AI assistant that helps your team automate repetitive tasks.' },
];

const plans = [
  { name: 'Starter', priceM: 0, priceY: 0, desc: 'For individuals getting started', features: ['1 project', '1GB storage', 'Community support', 'Basic analytics'] },
  { name: 'Pro', priceM: 29, priceY: 24, desc: 'For growing teams', features: ['Unlimited projects', '50GB storage', 'Priority support', 'Advanced analytics', 'Custom domains', 'Team collaboration'], popular: true },
  { name: 'Enterprise', priceM: 99, priceY: 84, desc: 'For large organizations', features: ['Everything in Pro', '500GB storage', 'Dedicated support', 'SSO & SAML', 'Custom SLAs', 'On-premise option', 'Audit logs'] },
];

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO at Flowbase', quote: 'LaunchPad cut our deployment time by 80%. The developer experience is unmatched.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'Marcus Rivera', role: 'Founder of Stackly', quote: 'We migrated from three different tools to LaunchPad. It does everything and does it better.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Anika Patel', role: 'VP Engineering at Modo', quote: 'The analytics alone are worth the price. Our team finally has visibility into what matters.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80' },
  { name: 'James Kim', role: 'Lead Dev at Nexora', quote: 'The AI copilot feature saves us hours every week. It\'s like having an extra team member.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
];

const tabs = ['Home', 'Features', 'Pricing', 'Testimonials'] as const;
type Tab = typeof tabs[number];

export default function LaunchPad() {
  const [activeTab, setActiveTab] = useState<Tab>('Home');
  const [yearly, setYearly] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  return (
    <PageTransition transition="slideY">
      <div style={{ background: '#fafafa', color: '#1e1b4b', fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 40, background: 'rgba(250,250,250,0.92)',
          backdropFilter: 'blur(12px)', borderBottom: '1px solid #e5e7eb',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
            <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 700 }}>
              Launch<span style={{ color: '#eab308' }}>Pad</span>
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{
                  padding: '8px 18px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: activeTab === t ? '#1e1b4b' : 'transparent',
                  color: activeTab === t ? '#ffffff' : '#6b7280',
                }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>

            {/* Home Tab */}
            {activeTab === 'Home' && (
              <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', paddingTop: 100, paddingBottom: 80 }}>
                  <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <span style={{ display: 'inline-block', background: '#fef3c7', color: '#92400e', fontSize: 13, fontWeight: 600, padding: '6px 14px', borderRadius: 20, marginBottom: 24 }}>
                      Now in Public Beta
                    </span>
                    <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 64, fontWeight: 800, lineHeight: 1.1, margin: '0 0 20px', letterSpacing: -2 }}>
                      Ship faster.<br />Scale <span style={{ color: '#eab308' }}>smarter</span>.
                    </h1>
                    <p style={{ fontSize: 20, color: '#6b7280', maxWidth: 540, margin: '0 auto 40px', lineHeight: 1.6 }}>
                      The modern platform for teams that want to build, deploy, and grow — without the complexity.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{
                        padding: '14px 32px', borderRadius: 10, border: 'none', fontSize: 16, fontWeight: 600,
                        background: '#1e1b4b', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                      }}>Get Started Free <ArrowRight size={18} /></motion.button>
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{
                        padding: '14px 32px', borderRadius: 10, border: '2px solid #e5e7eb', fontSize: 16, fontWeight: 600,
                        background: 'transparent', color: '#1e1b4b', cursor: 'pointer',
                      }}>Watch Demo</motion.button>
                    </div>
                  </motion.div>

                  {/* Floating 3D mockup */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    style={{ marginTop: 80, perspective: 1000 }}
                  >
                    <motion.div
                      animate={{ rotateX: [2, -2, 2], rotateY: [-3, 3, -3] }}
                      transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                      style={{
                        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
                        borderRadius: 16, padding: 32, maxWidth: 700, margin: '0 auto',
                        boxShadow: '0 40px 80px rgba(30,27,75,0.3)', transformStyle: 'preserve-3d',
                      }}
                    >
                      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                        {['#ef4444', '#eab308', '#22c55e'].map(c => (
                          <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
                        ))}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16 }}>
                        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: 16 }}>
                          {['Dashboard', 'Analytics', 'Deploy', 'Settings'].map((item, i) => (
                            <div key={i} style={{ padding: '8px 12px', borderRadius: 6, fontSize: 13, color: i === 0 ? '#eab308' : 'rgba(255,255,255,0.5)', background: i === 0 ? 'rgba(234,179,8,0.1)' : 'transparent', marginBottom: 4, textAlign: 'left' }}>
                              {item}
                            </div>
                          ))}
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 20, textAlign: 'left' }}>
                          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginBottom: 8 }}>Total Deployments</div>
                          <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', marginBottom: 16 }}>2,847</div>
                          <div style={{ display: 'flex', gap: 4, height: 40, alignItems: 'flex-end' }}>
                            {[40, 65, 45, 80, 60, 90, 70, 85, 55, 75, 95, 88].map((h, i) => (
                              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.5 + i * 0.05 }}
                                style={{ flex: 1, background: '#eab308', borderRadius: 2, opacity: 0.8 }} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            )}

            {/* Features Tab */}
            {activeTab === 'Features' && (
              <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 64 }}>
                  <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 12 }}>Everything You Need</h2>
                  <p style={{ fontSize: 18, color: '#6b7280', maxWidth: 480, margin: '0 auto' }}>Powerful features designed to help your team move faster.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                  {features.map((f, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
                      style={{ padding: 32, borderRadius: 16, background: '#fff', border: '1px solid #f3f4f6', transition: 'box-shadow 0.3s' }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#92400e', marginBottom: 20 }}>
                        {f.icon}
                      </div>
                      <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                      <p style={{ fontSize: 15, lineHeight: 1.6, color: '#6b7280' }}>{f.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Pricing Tab */}
            {activeTab === 'Pricing' && (
              <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                  <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 12 }}>Simple Pricing</h2>
                  <p style={{ fontSize: 18, color: '#6b7280', marginBottom: 32 }}>Start free, upgrade when you're ready.</p>
                  <div style={{ display: 'inline-flex', background: '#f3f4f6', borderRadius: 10, padding: 4 }}>
                    {['Monthly', 'Yearly'].map(p => (
                      <button key={p} onClick={() => setYearly(p === 'Yearly')} style={{
                        padding: '8px 24px', borderRadius: 8, border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                        background: (p === 'Yearly') === yearly ? '#1e1b4b' : 'transparent',
                        color: (p === 'Yearly') === yearly ? '#fff' : '#6b7280',
                      }}>{p} {p === 'Yearly' && <span style={{ color: '#eab308', marginLeft: 4 }}>-17%</span>}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, alignItems: 'start' }}>
                  {plans.map((plan, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      style={{
                        padding: 32, borderRadius: 16, background: '#fff',
                        border: plan.popular ? '2px solid #eab308' : '1px solid #e5e7eb',
                        position: 'relative', boxShadow: plan.popular ? '0 8px 30px rgba(234,179,8,0.15)' : 'none',
                      }}>
                      {plan.popular && (
                        <span style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#eab308', color: '#1e1b4b', fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>
                          MOST POPULAR
                        </span>
                      )}
                      <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{plan.name}</h3>
                      <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 20 }}>{plan.desc}</p>
                      <div style={{ marginBottom: 24 }}>
                        <span style={{ fontSize: 48, fontWeight: 800 }}>${yearly ? plan.priceY : plan.priceM}</span>
                        <span style={{ fontSize: 16, color: '#6b7280' }}>/mo</span>
                      </div>
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{
                        width: '100%', padding: '12px 0', borderRadius: 10, border: 'none', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginBottom: 24,
                        background: plan.popular ? '#1e1b4b' : '#f3f4f6', color: plan.popular ? '#fff' : '#1e1b4b',
                      }}>Get Started</motion.button>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {plan.features.map((f, fi) => (
                          <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#4b5563' }}>
                            <Check size={16} style={{ color: '#22c55e', flexShrink: 0 }} /> {f}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials Tab */}
            {activeTab === 'Testimonials' && (
              <div style={{ maxWidth: 800, margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 12 }}>Loved by Teams</h2>
                <p style={{ fontSize: 18, color: '#6b7280', marginBottom: 64 }}>Hear from the people who build with LaunchPad every day.</p>
                <AnimatePresence mode="wait">
                  <motion.div key={testimonialIdx} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }}>
                    <Quote size={40} style={{ color: '#eab308', marginBottom: 24 }} />
                    <p style={{ fontSize: 24, lineHeight: 1.6, fontStyle: 'italic', color: '#1e1b4b', marginBottom: 32, maxWidth: 600, margin: '0 auto 32px' }}>
                      "{testimonials[testimonialIdx].quote}"
                    </p>
                    <img src={testimonials[testimonialIdx].img} alt={testimonials[testimonialIdx].name} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', marginBottom: 12 }} />
                    <p style={{ fontSize: 16, fontWeight: 700 }}>{testimonials[testimonialIdx].name}</p>
                    <p style={{ fontSize: 14, color: '#6b7280' }}>{testimonials[testimonialIdx].role}</p>
                  </motion.div>
                </AnimatePresence>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40 }}>
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => setTestimonialIdx(i)} style={{
                      width: testimonialIdx === i ? 32 : 10, height: 10, borderRadius: 5,
                      background: testimonialIdx === i ? '#1e1b4b' : '#d1d5db',
                      border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                    }} />
                  ))}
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
