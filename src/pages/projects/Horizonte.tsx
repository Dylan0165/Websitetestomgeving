import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plane, MapPin, Calendar, Users, Star, Crown, Award, Globe, Clock } from 'lucide-react';

const tabs = ['Destinations', 'Book', 'Loyalty', 'About'];

const destinations = [
  { city: 'Santorini', country: 'Greece', price: 'From $1,299', desc: 'Azure seas and whitewashed cliffs await.', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=700&h=500&fit=crop' },
  { city: 'Kyoto', country: 'Japan', price: 'From $1,499', desc: 'Ancient temples surrounded by cherry blossoms.', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=700&h=500&fit=crop' },
  { city: 'Marrakech', country: 'Morocco', price: 'From $899', desc: 'Vibrant souks, riads, and desert sunsets.', img: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=700&h=500&fit=crop' },
  { city: 'Amalfi Coast', country: 'Italy', price: 'From $1,199', desc: 'Coastal charm along the Mediterranean.', img: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=700&h=500&fit=crop' },
  { city: 'Bora Bora', country: 'French Polynesia', price: 'From $2,499', desc: 'Overwater bungalows in tropical paradise.', img: 'https://images.unsplash.com/photo-1589197331516-4d84b72ebde3?w=700&h=500&fit=crop' },
  { city: 'Patagonia', country: 'Argentina', price: 'From $1,699', desc: 'Untamed wilderness at the edge of the world.', img: 'https://images.unsplash.com/photo-1531761535209-180857e963b9?w=700&h=500&fit=crop' },
];

const loyaltyTiers = [
  { name: 'Silver', miles: '0 – 24,999', color: '#94a3b8', benefits: ['Priority check-in', '1 free checked bag', '10% lounge discount', 'Seat upgrade waitlist'] },
  { name: 'Gold', miles: '25,000 – 74,999', color: '#c98b4a', benefits: ['Lounge access', '2 free checked bags', 'Priority boarding', 'Complimentary upgrades (subject to availability)', 'Dedicated support line'] },
  { name: 'Platinum', miles: '75,000+', color: '#e2e8f0', benefits: ['Unlimited lounge access + guest', '3 free checked bags', 'Guaranteed upgrades', 'Concierge service', 'Annual companion ticket', 'Exclusive event invites'] },
];

export default function Horizonte() {
  const [activeTab, setActiveTab] = useState('Destinations');
  const [travelClass, setTravelClass] = useState('Business');

  return (
    <PageTransition transition="scale">
      <div style={{ background: '#f0ebe3', color: '#1a1a2e', fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(240,235,227,0.95)', backdropFilter: 'blur(12px)', borderBottom: '2px solid #c98b4a' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Plane size={22} color="#c98b4a" />
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: 1 }}>Horizonte</h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                  background: activeTab === tab ? '#c98b4a' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#8b7b6b', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ position: 'relative', height: 420, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1400&h=420&fit=crop" alt="travel" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: 52, color: '#f0ebe3', margin: 0, textAlign: 'center' }}>
              Where Will You <span style={{ color: '#c98b4a' }}>Go</span>?
            </motion.h2>
            <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ color: '#d4c5b0', fontSize: 17, marginTop: 12, letterSpacing: 1 }}>
              Premium air travel. Unforgettable journeys.
            </motion.p>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Destinations' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 32 }}>Popular Destinations</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 24 }}>
                {destinations.map((dest, i) => (
                  <motion.div key={dest.city} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6 }}
                    style={{ borderRadius: 12, overflow: 'hidden', cursor: 'pointer', position: 'relative', height: 320 }}>
                    <img src={dest.img} alt={dest.city} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 40%, rgba(0,0,0,0.8))' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                        <div>
                          <div style={{ fontSize: 13, color: '#c98b4a', fontWeight: 600, marginBottom: 4 }}>{dest.country}</div>
                          <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: '#fff', margin: '0 0 6px' }}>{dest.city}</h4>
                          <p style={{ color: '#ccc', fontSize: 14, margin: 0 }}>{dest.desc}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#c98b4a', fontWeight: 700 }}>{dest.price}</div>
                          <div style={{ fontSize: 11, color: '#999' }}>round trip</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Book' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 32 }}>Book Your Flight</h3>
              <div style={{ background: '#fff', borderRadius: 16, padding: 40, maxWidth: 700, margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                  {['Economy', 'Business', 'First Class'].map(cls => (
                    <button key={cls} onClick={() => setTravelClass(cls)} style={{
                      flex: 1, padding: '10px 0', borderRadius: 8, border: travelClass === cls ? '2px solid #c98b4a' : '1px solid #e5e0d5',
                      background: travelClass === cls ? 'rgba(201,139,74,0.1)' : '#fff', color: travelClass === cls ? '#c98b4a' : '#888',
                      fontWeight: 600, fontSize: 14, cursor: 'pointer',
                    }}>{cls}</button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontSize: 13, color: '#888', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><Plane size={14} /> From</label>
                    <input placeholder="Departure city" style={{ width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, color: '#888', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={14} /> To</label>
                    <input placeholder="Destination city" style={{ width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 24 }}>
                  <div>
                    <label style={{ fontSize: 13, color: '#888', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><Calendar size={14} /> Departure</label>
                    <input type="date" style={{ width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, color: '#888', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><Calendar size={14} /> Return</label>
                    <input type="date" style={{ width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, color: '#888', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><Users size={14} /> Passengers</label>
                    <select style={{ width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', background: '#fff' }}>
                      <option>1 Adult</option><option>2 Adults</option><option>2 Adults + 1 Child</option><option>2 Adults + 2 Children</option>
                    </select>
                  </div>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  style={{ width: '100%', padding: '16px 0', borderRadius: 10, border: 'none', background: '#c98b4a', color: '#fff', fontSize: 17, fontFamily: "'Playfair Display', serif", fontWeight: 700, cursor: 'pointer', letterSpacing: 1 }}>
                  Search Flights
                </motion.button>
              </div>
            </motion.div>
          )}

          {activeTab === 'Loyalty' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, margin: '0 0 8px' }}>Horizonte Rewards</h3>
                <p style={{ color: '#8b7b6b', fontSize: 16 }}>Earn miles. Unlock privileges. Travel better.</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                {loyaltyTiers.map((tier, i) => (
                  <motion.div key={tier.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
                    whileHover={{ y: -6 }}
                    style={{
                      background: '#fff', borderRadius: 16, padding: 32, border: '2px solid transparent',
                      borderImage: tier.name === 'Gold' ? 'linear-gradient(135deg, #c98b4a, #e8c78e) 1' : 'none',
                      borderColor: tier.name !== 'Gold' ? '#e5e0d5' : undefined,
                      position: 'relative', overflow: 'hidden',
                    }}>
                    {tier.name === 'Gold' && (
                      <div style={{ position: 'absolute', top: 12, right: 12 }}>
                        <Crown size={20} color="#c98b4a" />
                      </div>
                    )}
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${tier.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                      <Star size={24} color={tier.color} fill={tier.color} />
                    </div>
                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, margin: '0 0 4px' }}>{tier.name}</h4>
                    <p style={{ color: '#c98b4a', fontSize: 14, fontWeight: 600, marginBottom: 20 }}>{tier.miles} miles</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {tier.benefits.map(b => (
                        <li key={b} style={{ padding: '8px 0', fontSize: 14, color: '#666', display: 'flex', alignItems: 'flex-start', gap: 8, borderBottom: '1px solid #f5f0e8' }}>
                          <Award size={14} color="#c98b4a" style={{ marginTop: 2, flexShrink: 0 }} />{b}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13, color: '#c98b4a', fontWeight: 600, letterSpacing: 2, marginBottom: 8 }}>OUR STORY</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, margin: '0 0 20px' }}>Flying Since 1968</h3>
                  <p style={{ color: '#666', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                    Horizonte was born from a simple vision: that air travel should be an experience to cherish, not endure.
                    For over 55 years, we have been connecting continents and cultures while setting the standard for
                    premium hospitality in the skies.
                  </p>
                  <p style={{ color: '#666', fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
                    From our flagship A380 suites to our sustainably sourced in-flight dining, every detail is crafted
                    to make your journey as remarkable as your destination.
                  </p>
                  <div style={{ display: 'flex', gap: 32 }}>
                    {[{ icon: Globe, label: '120+ Destinations' }, { icon: Plane, label: '280 Aircraft' }, { icon: Users, label: '45M Passengers/yr' }, { icon: Clock, label: '55+ Years' }].map(s => (
                      <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                        <s.icon size={24} color="#c98b4a" />
                        <span style={{ fontSize: 13, color: '#666', textAlign: 'center' }}>{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <img src="https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=600&h=700&fit=crop" alt="airplane"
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
