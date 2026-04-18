import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Dumbbell, Flame, Heart, Trophy, Star, ChevronRight } from 'lucide-react';

const tabs = ['Programs', 'Trainers', 'Schedule', 'Join'];

const programs = [
  { name: 'Strength & Power', icon: Dumbbell, desc: 'Build raw strength with progressive overload training.', level: 'Advanced', duration: '60 min' },
  { name: 'HIIT Inferno', icon: Flame, desc: 'Burn maximum calories with high-intensity intervals.', level: 'Intermediate', duration: '45 min' },
  { name: 'Yoga Flow', icon: Heart, desc: 'Improve flexibility and mindfulness through guided flows.', level: 'All Levels', duration: '50 min' },
  { name: 'CrossFit WOD', icon: Trophy, desc: 'Functional fitness with constantly varied movements.', level: 'Advanced', duration: '55 min' },
  { name: 'Boxing Cardio', icon: Flame, desc: 'Punch your way to peak cardiovascular fitness.', level: 'Intermediate', duration: '40 min' },
  { name: 'Powerlifting', icon: Dumbbell, desc: 'Squat, bench, deadlift — master the big three.', level: 'Advanced', duration: '75 min' },
];

const trainers = [
  { name: 'Marcus Cole', specialty: 'Strength & Conditioning', experience: '12 years', clients: 340, rating: 4.9, img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop' },
  { name: 'Sasha Rivera', specialty: 'HIIT & Cardio', experience: '8 years', clients: 520, rating: 4.8, img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop' },
  { name: 'Dmitri Volkov', specialty: 'Powerlifting', experience: '15 years', clients: 210, rating: 5.0, img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop' },
  { name: 'Lena Park', specialty: 'Yoga & Mobility', experience: '10 years', clients: 680, rating: 4.9, img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop' },
];

const schedule = [
  { day: 'Monday', classes: ['6AM — Strength', '9AM — Yoga', '12PM — HIIT', '5PM — Boxing', '7PM — CrossFit'] },
  { day: 'Tuesday', classes: ['6AM — HIIT', '9AM — Powerlifting', '12PM — Yoga', '5PM — Strength', '7PM — Boxing'] },
  { day: 'Wednesday', classes: ['6AM — CrossFit', '9AM — HIIT', '12PM — Strength', '5PM — Yoga', '7PM — Powerlifting'] },
  { day: 'Thursday', classes: ['6AM — Boxing', '9AM — Strength', '12PM — CrossFit', '5PM — HIIT', '7PM — Yoga'] },
  { day: 'Friday', classes: ['6AM — Powerlifting', '9AM — Boxing', '12PM — HIIT', '5PM — CrossFit', '7PM — Strength'] },
  { day: 'Saturday', classes: ['8AM — HIIT', '10AM — Yoga', '12PM — Strength'] },
  { day: 'Sunday', classes: ['9AM — Yoga', '11AM — Recovery'] },
];

const pricing = [
  { tier: 'Starter', price: 29, period: '/mo', features: ['Access to gym floor', 'Locker room', '2 group classes/week', 'Basic app access'] },
  { tier: 'Pro', price: 59, period: '/mo', features: ['Unlimited classes', 'Personal locker', 'Nutrition plan', 'App + tracking', '1 PT session/month'], popular: true },
  { tier: 'Elite', price: 99, period: '/mo', features: ['Everything in Pro', 'Unlimited PT sessions', 'Recovery suite', 'Priority booking', 'Guest passes'] },
];

export default function IronFit() {
  const [activeTab, setActiveTab] = useState('Programs');

  return (
    <PageTransition transition="slideY">
      <div style={{ background: '#0a0a0a', color: '#f5f5f5', fontFamily: "'Nunito', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(239,68,68,0.3)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h1 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 28, fontWeight: 700, color: '#ef4444', letterSpacing: 2, textTransform: 'uppercase', margin: 0 }}>
              IronFit
            </h1>
            <div style={{ display: 'flex', gap: 8 }}>
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '8px 20px', borderRadius: 6, border: 'none', cursor: 'pointer',
                    fontFamily: "'Oswald', sans-serif", fontSize: 14, textTransform: 'uppercase', letterSpacing: 1,
                    background: activeTab === tab ? '#ef4444' : 'transparent',
                    color: activeTab === tab ? '#fff' : '#999',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ position: 'relative', height: 400, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&h=400&fit=crop" alt="gym" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.h2
              initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: 56, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 4, margin: 0 }}
            >
              Forge Your <span style={{ color: '#ef4444' }}>Legacy</span>
            </motion.h2>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} style={{ fontSize: 18, color: '#aaa', marginTop: 12 }}>
              No shortcuts. No excuses. Just results.
            </motion.p>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Programs' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 32, textTransform: 'uppercase', marginBottom: 32, color: '#ef4444' }}>Our Programs</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340, 1fr))', gap: 24 }}>
                {programs.map((p, i) => (
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.03, borderColor: '#ef4444' }}
                    style={{ background: '#141414', border: '1px solid #222', borderRadius: 12, padding: 28, cursor: 'pointer', transition: 'border-color 0.3s' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                      <div style={{ background: 'rgba(239,68,68,0.15)', padding: 10, borderRadius: 8 }}>
                        <p.icon size={24} color="#ef4444" />
                      </div>
                      <div>
                        <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 20, margin: 0, textTransform: 'uppercase' }}>{p.name}</h4>
                        <span style={{ fontSize: 12, color: '#ef4444' }}>{p.level}</span>
                      </div>
                    </div>
                    <p style={{ color: '#999', fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{p.desc}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: '#666' }}>{p.duration}</span>
                      <ChevronRight size={18} color="#ef4444" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Trainers' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 32, textTransform: 'uppercase', marginBottom: 32, color: '#ef4444' }}>Elite Trainers</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
                {trainers.map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.15 }}
                    whileHover={{ y: -8 }}
                    style={{ background: '#141414', borderRadius: 12, overflow: 'hidden', border: '1px solid #222' }}
                  >
                    <img src={t.img} alt={t.name} style={{ width: '100%', height: 220, objectFit: 'cover', filter: 'grayscale(30%)' }} />
                    <div style={{ padding: 20 }}>
                      <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 20, margin: '0 0 4px', textTransform: 'uppercase' }}>{t.name}</h4>
                      <p style={{ color: '#ef4444', fontSize: 13, margin: '0 0 16px' }}>{t.specialty}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, textAlign: 'center' }}>
                        <div><div style={{ fontSize: 18, fontWeight: 700 }}>{t.experience}</div><div style={{ fontSize: 11, color: '#666' }}>Experience</div></div>
                        <div><div style={{ fontSize: 18, fontWeight: 700 }}>{t.clients}+</div><div style={{ fontSize: 11, color: '#666' }}>Clients</div></div>
                        <div><div style={{ fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><Star size={14} color="#ef4444" />{t.rating}</div><div style={{ fontSize: 11, color: '#666' }}>Rating</div></div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Schedule' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 32, textTransform: 'uppercase', marginBottom: 32, color: '#ef4444' }}>Weekly Schedule</h3>
              <div style={{ overflowX: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${schedule.length}, minmax(150px, 1fr))`, gap: 12 }}>
                  {schedule.map((day, i) => (
                    <motion.div key={day.day} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                      style={{ background: '#141414', borderRadius: 12, border: '1px solid #222', overflow: 'hidden' }}>
                      <div style={{ background: '#ef4444', padding: '12px 16px', fontFamily: "'Oswald', sans-serif", textTransform: 'uppercase', fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>
                        {day.day}
                      </div>
                      <div style={{ padding: 12 }}>
                        {day.classes.map(cls => (
                          <div key={cls} style={{ padding: '8px 0', borderBottom: '1px solid #1a1a1a', fontSize: 13, color: '#ccc' }}>{cls}</div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Join' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 32, textTransform: 'uppercase', marginBottom: 8, color: '#ef4444' }}>Membership Plans</h3>
              <p style={{ color: '#777', marginBottom: 40, fontSize: 16 }}>Choose the plan that matches your ambition.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
                {pricing.map((plan, i) => (
                  <motion.div
                    key={plan.tier}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
                    whileHover={{ y: -6 }}
                    style={{
                      background: plan.popular ? 'linear-gradient(135deg, #1a0000, #2a0000)' : '#141414',
                      border: plan.popular ? '2px solid #ef4444' : '1px solid #222',
                      borderRadius: 16, padding: 32, position: 'relative',
                    }}
                  >
                    {plan.popular && (
                      <div style={{ position: 'absolute', top: -12, right: 20, background: '#ef4444', color: '#fff', padding: '4px 16px', borderRadius: 20, fontSize: 12, fontWeight: 700, textTransform: 'uppercase' }}>
                        Most Popular
                      </div>
                    )}
                    <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 24, textTransform: 'uppercase', margin: '0 0 8px' }}>{plan.tier}</h4>
                    <div style={{ fontSize: 48, fontWeight: 700, fontFamily: "'Oswald', sans-serif", color: '#ef4444' }}>
                      ${plan.price}<span style={{ fontSize: 16, color: '#666' }}>{plan.period}</span>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '24px 0' }}>
                      {plan.features.map(f => (
                        <li key={f} style={{ padding: '8px 0', fontSize: 14, color: '#bbb', display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }} /> {f}
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      style={{
                        width: '100%', padding: '14px 0', borderRadius: 8, border: 'none', cursor: 'pointer',
                        fontFamily: "'Oswald', sans-serif", fontSize: 16, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1,
                        background: plan.popular ? '#ef4444' : '#222', color: '#fff',
                      }}
                    >
                      Get Started
                    </motion.button>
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
