import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, MapPin, Star, Check, Phone, Mail, Calendar, Users, Flower2 } from 'lucide-react';

const venues = [
  { name: 'Rosewood Estate', location: 'Napa Valley, CA', price: '$$$', rating: 4.9, capacity: 200, img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80', tags: ['Outdoor', 'Vineyard'] },
  { name: 'The Glass Pavilion', location: 'Lake Como, Italy', price: '$$$$', rating: 4.8, capacity: 150, img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80', tags: ['Lakeside', 'Modern'] },
  { name: 'Willow Creek Barn', location: 'Hudson Valley, NY', price: '$$', rating: 4.7, capacity: 120, img: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&q=80', tags: ['Rustic', 'Barn'] },
  { name: 'Château Belle Rose', location: 'Provence, France', price: '$$$$', rating: 4.9, capacity: 180, img: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80', tags: ['Historic', 'Garden'] },
  { name: 'Seaside Terrace', location: 'Malibu, CA', price: '$$$', rating: 4.6, capacity: 100, img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80', tags: ['Beach', 'Outdoor'] },
  { name: 'The Ivory Hall', location: 'Charleston, SC', price: '$$', rating: 4.8, capacity: 250, img: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80', tags: ['Ballroom', 'Classic'] },
];

const checklist = [
  { category: 'Planning', items: [
    { text: 'Set wedding date', done: true },
    { text: 'Create budget', done: true },
    { text: 'Build guest list', done: true },
    { text: 'Choose wedding party', done: false },
  ]},
  { category: 'Vendors', items: [
    { text: 'Book venue', done: true },
    { text: 'Hire photographer', done: false },
    { text: 'Book caterer', done: false },
    { text: 'Order flowers', done: false },
    { text: 'Book DJ / Band', done: false },
  ]},
  { category: 'Attire & Beauty', items: [
    { text: 'Find wedding dress', done: true },
    { text: 'Book hair & makeup', done: false },
    { text: 'Buy accessories', done: false },
    { text: 'Bridesmaid dresses', done: false },
  ]},
  { category: 'Final Details', items: [
    { text: 'Send invitations', done: false },
    { text: 'Plan ceremony readings', done: false },
    { text: 'Write vows', done: false },
    { text: 'Arrange transportation', done: false },
    { text: 'Finalize seating chart', done: false },
  ]},
];

const tabs = ['Home', 'Venues', 'Checklist', 'Contact'] as const;
type Tab = typeof tabs[number];

export default function Bloom() {
  const [activeTab, setActiveTab] = useState<Tab>('Home');
  const [venueFilter, setVenueFilter] = useState<string>('All');
  const [checkItems, setCheckItems] = useState(checklist);

  const allTags = ['All', ...Array.from(new Set(venues.flatMap(v => v.tags)))];
  const filteredVenues = venueFilter === 'All' ? venues : venues.filter(v => v.tags.includes(venueFilter));

  const toggleCheck = (catIdx: number, itemIdx: number) => {
    setCheckItems(prev => prev.map((cat, ci) =>
      ci === catIdx ? { ...cat, items: cat.items.map((it, ii) => ii === itemIdx ? { ...it, done: !it.done } : it) } : cat
    ));
  };

  const totalItems = checkItems.reduce((a, c) => a + c.items.length, 0);
  const doneItems = checkItems.reduce((a, c) => a + c.items.filter(i => i.done).length, 0);

  return (
    <PageTransition transition="fade">
      <div style={{ background: '#fdf8f4', color: '#3d3027', fontFamily: "'Jost', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 40, background: 'rgba(253,248,244,0.92)',
          backdropFilter: 'blur(12px)', borderBottom: '1px solid #ede5db',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
            <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: 30, color: '#86a873' }}>
              Bloom
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{
                  padding: '8px 18px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: activeTab === t ? '#86a873' : 'transparent',
                  color: activeTab === t ? '#ffffff' : '#8b7e74',
                }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>

            {/* Home Tab */}
            {activeTab === 'Home' && (
              <div>
                {/* Full-bleed hero */}
                <div style={{ position: 'relative', height: '85vh', overflow: 'hidden' }}>
                  <div style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=80)',
                    backgroundSize: 'cover', backgroundPosition: 'center', height: '100%',
                  }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(61,48,39,0.6), transparent 50%)' }} />
                  <div style={{ position: 'absolute', bottom: 100, left: 0, right: 0, textAlign: 'center', color: '#fff' }}>
                    <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{
                      fontFamily: "'Great Vibes', cursive", fontSize: 72, margin: '0 0 12px', fontWeight: 400,
                    }}>
                      Your Perfect Day
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                      style={{ fontSize: 20, color: '#e8ddd4', maxWidth: 500, margin: '0 auto' }}>
                      Plan every beautiful moment — from venue to vows.
                    </motion.p>
                  </div>
                </div>

                {/* Editorial section */}
                <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                    <div>
                      <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: 44, color: '#86a873', marginBottom: 16, fontWeight: 400 }}>Love in Every Detail</h2>
                      <p style={{ fontSize: 17, lineHeight: 1.8, color: '#6b5e54' }}>
                        Bloom helps you curate, plan, and celebrate your wedding with grace. Browse stunning venues, track your checklist, and bring your vision to life — one petal at a time.
                      </p>
                      <div style={{ display: 'flex', gap: 32, marginTop: 32 }}>
                        {[{ n: '500+', l: 'Venues' }, { n: '10K', l: 'Couples' }, { n: '98%', l: 'Satisfaction' }].map((s, i) => (
                          <div key={i}>
                            <p style={{ fontSize: 28, fontWeight: 700, margin: 0, color: '#86a873' }}>{s.n}</p>
                            <p style={{ fontSize: 13, color: '#8b7e74' }}>{s.l}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      {[
                        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=80',
                        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=80',
                        'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80',
                        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=80',
                      ].map((src, i) => (
                        <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                          style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: i % 2 === 0 ? '3/4' : '4/3' }}>
                          <img src={src} alt="Wedding" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Venues Tab */}
            {activeTab === 'Venues' && (
              <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
                <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: 40, color: '#86a873', marginBottom: 8, fontWeight: 400 }}>Dream Venues</h2>
                <p style={{ color: '#8b7e74', fontSize: 16, marginBottom: 32 }}>Find the perfect setting for your celebration.</p>
                {/* Filter */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
                  {allTags.map(tag => (
                    <button key={tag} onClick={() => setVenueFilter(tag)} style={{
                      padding: '8px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                      border: venueFilter === tag ? 'none' : '1px solid #ede5db', cursor: 'pointer',
                      background: venueFilter === tag ? '#86a873' : '#fff',
                      color: venueFilter === tag ? '#fff' : '#6b5e54',
                    }}>{tag}</button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                  {filteredVenues.map((v, i) => (
                    <motion.div key={v.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -6 }}
                      style={{ borderRadius: 16, overflow: 'hidden', background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
                      <div style={{ height: 200, backgroundImage: `url(${v.img})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                        <motion.button whileHover={{ scale: 1.1 }} style={{ position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Heart size={16} style={{ color: '#86a873' }} />
                        </motion.button>
                      </div>
                      <div style={{ padding: 20 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{v.name}</h3>
                          <span style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 3, color: '#d4a259' }}><Star size={13} fill="#d4a259" /> {v.rating}</span>
                        </div>
                        <p style={{ fontSize: 13, color: '#8b7e74', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}><MapPin size={13} /> {v.location}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#8b7e74' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={13} /> Up to {v.capacity}</span>
                          <span style={{ fontWeight: 600, color: '#86a873' }}>{v.price}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                          {v.tags.map(tag => (
                            <span key={tag} style={{ padding: '3px 10px', borderRadius: 12, fontSize: 11, background: '#f3efe9', color: '#6b5e54' }}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Checklist Tab */}
            {activeTab === 'Checklist' && (
              <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px' }}>
                <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: 40, color: '#86a873', marginBottom: 8, fontWeight: 400 }}>Wedding Checklist</h2>
                <p style={{ color: '#8b7e74', fontSize: 16, marginBottom: 24 }}>Stay on track for the big day.</p>
                {/* Progress */}
                <div style={{ background: '#fff', borderRadius: 12, padding: 20, marginBottom: 32, border: '1px solid #ede5db' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                    <span style={{ fontWeight: 600 }}>{doneItems} of {totalItems} completed</span>
                    <span style={{ color: '#86a873', fontWeight: 600 }}>{Math.round((doneItems / totalItems) * 100)}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: '#f3efe9', overflow: 'hidden' }}>
                    <motion.div animate={{ width: `${(doneItems / totalItems) * 100}%` }} transition={{ duration: 0.6 }}
                      style={{ height: '100%', background: '#86a873', borderRadius: 4 }} />
                  </div>
                </div>
                {/* Categories */}
                {checkItems.map((cat, ci) => (
                  <motion.div key={ci} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.1 }}
                    style={{ marginBottom: 28 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Flower2 size={18} style={{ color: '#86a873' }} /> {cat.category}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {cat.items.map((item, ii) => (
                        <motion.div key={ii} whileHover={{ x: 4 }}
                          onClick={() => toggleCheck(ci, ii)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                            background: '#fff', borderRadius: 10, border: '1px solid #ede5db', cursor: 'pointer',
                            opacity: item.done ? 0.6 : 1,
                          }}>
                          {item.done ? (
                            <div style={{ width: 22, height: 22, borderRadius: 6, background: '#86a873', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <Check size={14} color="#fff" />
                            </div>
                          ) : (
                            <div style={{ width: 22, height: 22, borderRadius: 6, border: '2px solid #d6cec4', flexShrink: 0 }} />
                          )}
                          <span style={{ fontSize: 15, textDecoration: item.done ? 'line-through' : 'none', color: item.done ? '#a89e94' : '#3d3027' }}>{item.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Contact Tab */}
            {activeTab === 'Contact' && (
              <div style={{ maxWidth: 800, margin: '0 auto', padding: '80px 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                  <h2 style={{ fontFamily: "'Great Vibes', cursive", fontSize: 48, color: '#86a873', marginBottom: 12, fontWeight: 400 }}>Let's Plan Together</h2>
                  <p style={{ fontSize: 17, color: '#8b7e74', maxWidth: 500, margin: '0 auto' }}>
                    Reach out to our wedding planning team — we'd love to help make your day unforgettable.
                  </p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginBottom: 48 }}>
                  {[
                    { icon: <Phone size={20} />, label: '+1 (555) 789-0123' },
                    { icon: <Mail size={20} />, label: 'hello@bloom.love' },
                    { icon: <Calendar size={20} />, label: 'Book a consultation' },
                  ].map((c, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: '#6b5e54' }}>
                      <span style={{ color: '#86a873' }}>{c.icon}</span>{c.label}
                    </div>
                  ))}
                </div>
                <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    {['Your Name', "Partner's Name"].map(f => (
                      <input key={f} placeholder={f} style={{
                        padding: '14px 16px', borderRadius: 10, border: '1px solid #ede5db', fontSize: 15,
                        background: '#fff', outline: 'none', fontFamily: "'Jost', sans-serif",
                      }} />
                    ))}
                  </div>
                  <input placeholder="Email" style={{ padding: '14px 16px', borderRadius: 10, border: '1px solid #ede5db', fontSize: 15, background: '#fff', outline: 'none', fontFamily: "'Jost', sans-serif" }} />
                  <input placeholder="Wedding Date (estimated)" style={{ padding: '14px 16px', borderRadius: 10, border: '1px solid #ede5db', fontSize: 15, background: '#fff', outline: 'none', fontFamily: "'Jost', sans-serif" }} />
                  <textarea placeholder="Tell us about your dream wedding..." rows={5} style={{
                    padding: '14px 16px', borderRadius: 10, border: '1px solid #ede5db', fontSize: 15,
                    background: '#fff', outline: 'none', resize: 'vertical', fontFamily: "'Jost', sans-serif",
                  }} />
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{
                    padding: '14px 32px', borderRadius: 10, border: 'none', fontSize: 16, fontWeight: 600,
                    background: '#86a873', color: '#fff', cursor: 'pointer', alignSelf: 'center',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <Heart size={16} /> Send with Love
                  </motion.button>
                </form>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
