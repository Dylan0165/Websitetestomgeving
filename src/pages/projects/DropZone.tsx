import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Package, Truck, MapPin, Clock, CheckCircle2, Circle, Search, Star, Navigation, Box, Users } from 'lucide-react';

const shipments = [
  { id: 'DZ-78421', from: 'New York, NY', to: 'Los Angeles, CA', status: 'In Transit', eta: 'Apr 20', weight: '12.4 kg', courier: 'Alex Turner' },
  { id: 'DZ-78422', from: 'Chicago, IL', to: 'Miami, FL', status: 'Delivered', eta: 'Apr 16', weight: '3.2 kg', courier: 'Maria Santos' },
  { id: 'DZ-78423', from: 'Seattle, WA', to: 'Austin, TX', status: 'Processing', eta: 'Apr 22', weight: '8.7 kg', courier: 'Pending' },
  { id: 'DZ-78424', from: 'Boston, MA', to: 'Denver, CO', status: 'In Transit', eta: 'Apr 21', weight: '5.1 kg', courier: 'James Lee' },
  { id: 'DZ-78425', from: 'San Francisco, CA', to: 'Portland, OR', status: 'Out for Delivery', eta: 'Apr 18', weight: '2.8 kg', courier: 'Nina Patel' },
  { id: 'DZ-78426', from: 'Dallas, TX', to: 'Atlanta, GA', status: 'Delivered', eta: 'Apr 15', weight: '15.3 kg', courier: 'Omar Diaz' },
];

const trackingSteps = [
  { label: 'Order Placed', time: 'Apr 14, 10:30 AM', done: true },
  { label: 'Picked Up', time: 'Apr 14, 2:15 PM', done: true },
  { label: 'In Transit – Hub NYC', time: 'Apr 15, 8:00 AM', done: true },
  { label: 'In Transit – Hub DAL', time: 'Apr 16, 11:45 AM', done: true },
  { label: 'Out for Delivery', time: 'Apr 18, 7:30 AM', done: false, active: true },
  { label: 'Delivered', time: 'Estimated Apr 18', done: false },
];

const couriers = [
  { name: 'Alex Turner', area: 'Northeast', deliveries: 1247, rating: 4.9, status: 'Active', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Maria Santos', area: 'Southeast', deliveries: 983, rating: 4.8, status: 'Active', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'James Lee', area: 'Midwest', deliveries: 1102, rating: 4.7, status: 'On Route', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: 'Nina Patel', area: 'West Coast', deliveries: 876, rating: 4.9, status: 'On Route', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80' },
  { name: 'Omar Diaz', area: 'South Central', deliveries: 1340, rating: 4.6, status: 'Active', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80' },
];

const routePoints = [
  { x: 82, y: 30, label: 'NYC' },
  { x: 68, y: 42, label: 'DAL' },
  { x: 55, y: 48, label: 'Hub' },
  { x: 22, y: 35, label: 'LA' },
];

const tabs = ['Track', 'Shipments', 'Couriers', 'About'] as const;
type Tab = typeof tabs[number];

const statusColor = (s: string) => {
  if (s === 'Delivered') return '#22c55e';
  if (s === 'In Transit') return '#f97316';
  if (s === 'Out for Delivery') return '#3b82f6';
  if (s === 'Processing') return '#a3a3a3';
  return '#6b7280';
};

export default function DropZone() {
  const [activeTab, setActiveTab] = useState<Tab>('Track');
  const [searchShip, setSearchShip] = useState('');

  const filtered = shipments.filter(s =>
    s.id.toLowerCase().includes(searchShip.toLowerCase()) || s.to.toLowerCase().includes(searchShip.toLowerCase())
  );

  return (
    <PageTransition transition="slideX">
      <div style={{ background: '#f8f8f8', color: '#1f2937', fontFamily: "'Open Sans', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 40, background: 'rgba(248,248,248,0.95)',
          backdropFilter: 'blur(12px)', borderBottom: '1px solid #e5e7eb',
        }}>
          <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
            <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 26, fontWeight: 700 }}>
              Drop<span style={{ color: '#f97316' }}>Zone</span>
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{
                  padding: '8px 18px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: activeTab === t ? '#f97316' : 'transparent',
                  color: activeTab === t ? '#ffffff' : '#6b7280',
                }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>

            {/* Track Tab */}
            {activeTab === 'Track' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '48px 24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40 }}>
                  {/* Timeline */}
                  <div>
                    <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Track Package</h2>
                    <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 32 }}>Tracking ID: <strong style={{ color: '#f97316' }}>DZ-78421</strong></p>
                    <div style={{ position: 'relative', paddingLeft: 32 }}>
                      {/* Connecting line */}
                      <div style={{ position: 'absolute', left: 11, top: 8, bottom: 8, width: 2, background: '#e5e7eb' }} />
                      {trackingSteps.map((step, i) => (
                        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}
                          style={{ position: 'relative', marginBottom: 32, paddingLeft: 16 }}>
                          <div style={{ position: 'absolute', left: -32, top: 2, zIndex: 2 }}>
                            {step.done ? (
                              <CheckCircle2 size={22} style={{ color: '#22c55e' }} fill="#22c55e" stroke="#fff" />
                            ) : step.active ? (
                              <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                                <Circle size={22} style={{ color: '#f97316' }} fill="#f97316" stroke="#fff" />
                              </motion.div>
                            ) : (
                              <Circle size={22} style={{ color: '#d1d5db' }} />
                            )}
                          </div>
                          <p style={{ margin: 0, fontWeight: 600, fontSize: 15, color: step.done || step.active ? '#1f2937' : '#9ca3af' }}>{step.label}</p>
                          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#9ca3af' }}>{step.time}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* SVG Map */}
                  <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #f3f4f6' }}>
                    <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Route Map</h3>
                    <svg viewBox="0 0 100 60" style={{ width: '100%', height: 'auto', background: '#fafafa', borderRadius: 12 }}>
                      {/* US outline simplified */}
                      <rect x="10" y="15" width="80" height="40" rx="4" fill="#f3f4f6" stroke="#e5e7eb" strokeWidth="0.5" />
                      {/* Route line */}
                      <motion.path
                        d={`M ${routePoints.map(p => `${p.x},${p.y}`).join(' L ')}`}
                        fill="none" stroke="#f97316" strokeWidth="0.8" strokeDasharray="2 2"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, ease: 'easeInOut' }}
                      />
                      {/* Dots */}
                      {routePoints.map((p, i) => (
                        <g key={i}>
                          <motion.circle cx={p.x} cy={p.y} r={2.5} fill="#f97316"
                            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 + i * 0.3 }} />
                          <text x={p.x} y={p.y - 5} textAnchor="middle" fill="#1f2937" fontSize="3" fontWeight="600">{p.label}</text>
                          {i === 2 && (
                            <motion.circle cx={p.x} cy={p.y} r={5} fill="none" stroke="#f97316" strokeWidth="0.4"
                              animate={{ scale: [1, 2], opacity: [0.8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} />
                          )}
                        </g>
                      ))}
                      {/* Animated dot on route */}
                      <motion.circle r={1.8} fill="#fff" stroke="#f97316" strokeWidth="0.6"
                        animate={{ cx: routePoints.map(p => p.x), cy: routePoints.map(p => p.y) }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
                    </svg>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20, fontSize: 13 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Navigation size={14} style={{ color: '#f97316' }} /> New York → Los Angeles</span>
                      <span style={{ color: '#6b7280' }}>ETA: Apr 20, 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Shipments Tab */}
            {activeTab === 'Shipments' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, margin: 0 }}>All Shipments</h2>
                  <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input value={searchShip} onChange={e => setSearchShip(e.target.value)} placeholder="Search by ID or destination..."
                      style={{ padding: '10px 12px 10px 36px', borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 14, width: 280, outline: 'none', background: '#fff' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {filtered.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                      style={{ display: 'grid', gridTemplateColumns: '100px 1.5fr 1.5fr 120px 100px 80px 120px', alignItems: 'center', gap: 12, padding: '16px 20px', background: '#fff', borderRadius: 12, border: '1px solid #f3f4f6' }}>
                      <span style={{ fontWeight: 700, color: '#f97316', fontSize: 14 }}>{s.id}</span>
                      <span style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} style={{ color: '#9ca3af' }} />{s.from}</span>
                      <span style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} style={{ color: '#f97316' }} />{s.to}</span>
                      <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: `${statusColor(s.status)}18`, color: statusColor(s.status), textAlign: 'center' }}>{s.status}</span>
                      <span style={{ fontSize: 13, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} />{s.eta}</span>
                      <span style={{ fontSize: 13, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 4 }}><Box size={13} />{s.weight}</span>
                      <span style={{ fontSize: 13, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 4 }}><Truck size={13} />{s.courier}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Couriers Tab */}
            {activeTab === 'Couriers' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
                <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Courier Management</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
                  {couriers.map((c, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -4 }}
                      style={{ background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #f3f4f6' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                        <img src={c.img} alt={c.name} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
                        <div>
                          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{c.name}</h3>
                          <p style={{ margin: 0, fontSize: 13, color: '#6b7280' }}>{c.area}</p>
                        </div>
                        <span style={{
                          marginLeft: 'auto', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                          background: c.status === 'On Route' ? '#fff7ed' : '#f0fdf4',
                          color: c.status === 'On Route' ? '#f97316' : '#22c55e',
                        }}>{c.status}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6b7280' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Package size={13} /> {c.deliveries} deliveries</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={13} fill="#fbbf24" style={{ color: '#fbbf24' }} /> {c.rating}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* About Tab */}
            {activeTab === 'About' && (
              <div style={{ maxWidth: 900, margin: '0 auto', padding: '80px 24px' }}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
                  <Package size={48} style={{ color: '#f97316', marginBottom: 24 }} />
                  <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 40, fontWeight: 700, marginBottom: 16 }}>About DropZone</h2>
                  <p style={{ fontSize: 18, lineHeight: 1.8, color: '#4b5563', maxWidth: 600, margin: '0 auto 40px' }}>
                    DropZone is a next-generation logistics platform connecting shippers with a nationwide network of trusted couriers. Real-time tracking, smart routing, and seamless delivery management — all in one place.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 48 }}>
                    {[
                      { icon: <Truck size={24} />, n: '50K+', l: 'Deliveries' },
                      { icon: <Users size={24} />, n: '200+', l: 'Couriers' },
                      { icon: <MapPin size={24} />, n: '48', l: 'States' },
                    ].map((s, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
                        style={{ textAlign: 'center' }}>
                        <div style={{ width: 56, height: 56, borderRadius: 14, background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f97316', margin: '0 auto 12px' }}>{s.icon}</div>
                        <p style={{ fontSize: 32, fontWeight: 800, margin: 0, fontFamily: "'Rajdhani', sans-serif" }}>{s.n}</p>
                        <p style={{ fontSize: 14, color: '#6b7280' }}>{s.l}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
