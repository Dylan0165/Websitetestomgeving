import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Clock, Compass, BookOpen } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const tabs = ['Explore', 'Destinations', 'Blog', 'About'];

const destinations = [
  { name: 'Santorini', country: 'Greece', rating: 4.9, img: 'santorini,greece,sea', desc: 'Sun-bleached villages perched on volcanic cliffs above the Aegean.' },
  { name: 'Kyoto', country: 'Japan', rating: 4.8, img: 'kyoto,temple,japan', desc: 'Ancient temples and bamboo forests where tradition meets tranquility.' },
  { name: 'Patagonia', country: 'Argentina', rating: 4.9, img: 'patagonia,mountains,nature', desc: 'Vast wilderness of glaciers, peaks, and endless steppe.' },
  { name: 'Marrakech', country: 'Morocco', rating: 4.7, img: 'marrakech,morocco,market', desc: 'A sensory whirlwind of spice souks, riads, and desert sunsets.' },
  { name: 'Amalfi Coast', country: 'Italy', rating: 4.8, img: 'amalfi,coast,italy', desc: 'Pastel villages cascading down cliffsides to turquoise waters.' },
  { name: 'Reykjavik', country: 'Iceland', rating: 4.7, img: 'iceland,aurora,landscape', desc: 'Land of fire and ice, northern lights, and geothermal springs.' },
];

const blogPosts = [
  { title: 'Lost in the Medina: A Night in Fez', date: 'Mar 15, 2024', read: '8 min', excerpt: 'The narrow alleys swallowed me whole, each turn revealing another layer of this ancient city...' },
  { title: '72 Hours in Tokyo on a Budget', date: 'Feb 28, 2024', read: '12 min', excerpt: 'You don\'t need deep pockets to experience the magic of Japan\'s neon-lit capital...' },
  { title: 'Chasing Waterfalls in Iceland', date: 'Jan 10, 2024', read: '6 min', excerpt: 'With every waterfall more breathtaking than the last, Iceland never stops surprising...' },
];

const mapDots = [
  { x: 170, y: 85, label: 'Iceland' }, { x: 260, y: 110, label: 'Greece' },
  { x: 250, y: 120, label: 'Italy' }, { x: 255, y: 118, label: 'Morocco' },
  { x: 380, y: 108, label: 'Japan' }, { x: 135, y: 195, label: 'Argentina' },
];

export default function WanderLog() {
  const [active, setActive] = useState('Explore');

  return (
    <PageTransition transition="slideX">
      <div style={{ fontFamily: "'Josefin Sans', sans-serif", background: '#faf8f2', color: '#292524', minHeight: '100vh' }}>
        <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(250,248,242,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #e7e5e4' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ fontFamily: "'Merriweather', serif", fontSize: 26, fontWeight: 700 }}>WanderLog</h1>
            <div style={{ display: 'flex', gap: 32 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActive(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: active === t ? 600 : 400, color: active === t ? '#292524' : '#78716c', borderBottom: active === t ? '2px solid #2563eb' : '2px solid transparent', paddingBottom: 4 }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {active === 'Explore' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 42, marginBottom: 12 }}>Your Journey Starts Here</h2>
                <p style={{ color: '#78716c', fontSize: 18, maxWidth: 600, margin: '0 auto' }}>Discover stories, guides, and inspiration from every corner of the world.</p>
              </div>
              {/* SVG World Map */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 32, marginBottom: 48 }}>
                <svg viewBox="0 0 450 250" style={{ width: '100%' }}>
                  <rect width="450" height="250" fill="#f5f3ee" rx="8" />
                  {/* Simplified continents */}
                  <ellipse cx="120" cy="120" rx="55" ry="50" fill="#e7e5e4" />
                  <ellipse cx="250" cy="115" rx="45" ry="55" fill="#e7e5e4" />
                  <ellipse cx="130" cy="190" rx="30" ry="35" fill="#e7e5e4" />
                  <ellipse cx="370" cy="115" rx="50" ry="45" fill="#e7e5e4" />
                  <ellipse cx="310" cy="195" rx="30" ry="25" fill="#e7e5e4" />
                  {mapDots.map((d, i) => (
                    <g key={i}>
                      <motion.circle cx={d.x} cy={d.y} r="5" fill="#2563eb" initial={{ scale: 0 }} animate={{ scale: [1, 1.3, 1] }} transition={{ delay: i * 0.2, repeat: Infinity, duration: 2 }} />
                      <text x={d.x + 8} y={d.y + 4} fontSize="8" fill="#78716c">{d.label}</text>
                    </g>
                  ))}
                </svg>
              </div>
              {/* Featured destinations */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                {destinations.slice(0, 3).map((d, i) => (
                  <motion.div key={i} whileHover={{ y: -6 }} style={{ borderRadius: 12, overflow: 'hidden', background: '#fff', cursor: 'pointer' }}>
                    <img src={`https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80&sig=${i}`} alt={d.name} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <h3 style={{ fontFamily: "'Merriweather', serif", fontSize: 20 }}>{d.name}</h3>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#f59e0b', fontSize: 14 }}><Star size={14} fill="#f59e0b" /> {d.rating}</span>
                      </div>
                      <p style={{ color: '#78716c', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} /> {d.country}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {active === 'Destinations' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 36, marginBottom: 32 }}>All Destinations</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
                {destinations.map((d, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ display: 'flex', background: '#fff', borderRadius: 12, overflow: 'hidden' }}>
                    <img src={`https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=300&q=80&sig=${i}`} alt={d.name} style={{ width: 200, objectFit: 'cover' }} />
                    <div style={{ padding: 24, flex: 1 }}>
                      <h3 style={{ fontFamily: "'Merriweather', serif", fontSize: 22, marginBottom: 4 }}>{d.name}</h3>
                      <p style={{ color: '#78716c', fontSize: 13, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} /> {d.country} <span style={{ marginLeft: 12, display: 'flex', alignItems: 'center', gap: 4, color: '#f59e0b' }}><Star size={13} fill="#f59e0b" /> {d.rating}</span></p>
                      <p style={{ color: '#57534e', lineHeight: 1.6, fontSize: 14 }}>{d.desc}</p>
                      <button style={{ marginTop: 12, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 16px', fontSize: 13, cursor: 'pointer' }}>Read Guide →</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {active === 'Blog' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 36, marginBottom: 32 }}>Journal Entries</h2>
              {blogPosts.map((p, i) => (
                <motion.article key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} style={{ background: '#fff', borderRadius: 12, padding: 32, marginBottom: 24, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 12, color: '#78716c', fontSize: 13 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> {p.date}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><BookOpen size={13} /> {p.read} read</span>
                  </div>
                  <h3 style={{ fontFamily: "'Merriweather', serif", fontSize: 24, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ color: '#57534e', lineHeight: 1.7, fontSize: 16 }}>{p.excerpt}</p>
                  <button style={{ marginTop: 16, background: 'none', border: 'none', color: '#2563eb', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Continue Reading →</button>
                </motion.article>
              ))}
            </motion.div>
          )}

          {active === 'About' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
              <Compass size={48} color="#2563eb" style={{ marginBottom: 16 }} />
              <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 36, marginBottom: 16 }}>About WanderLog</h2>
              <p style={{ color: '#57534e', lineHeight: 1.8, fontSize: 17, marginBottom: 24 }}>WanderLog was born from a simple belief: that travel transforms us. We're a community of writers, photographers, and dreamers documenting the world's most extraordinary places — from hidden alleyways in ancient medinas to vast polar landscapes.</p>
              <p style={{ color: '#57534e', lineHeight: 1.8, fontSize: 17, marginBottom: 32 }}>Every story on WanderLog is a personal invitation to explore, to wander without a map, and to find beauty in the unexpected.</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 48 }}>
                {[['42', 'Countries'], ['180+', 'Stories'], ['25K', 'Readers']].map(([n, l], i) => (
                  <div key={i}>
                    <div style={{ fontFamily: "'Merriweather', serif", fontSize: 32, fontWeight: 700, color: '#2563eb' }}>{n}</div>
                    <div style={{ color: '#78716c', fontSize: 14 }}>{l}</div>
                  </div>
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
