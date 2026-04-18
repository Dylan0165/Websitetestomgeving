import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapPin, Phone, Search, Bed, Bath, Maximize, Building2 } from 'lucide-react';

const tabs = ['Properties', 'Map', 'Agents', 'About'];

const properties = [
  { title: 'Modern Lake House', price: 1250000, beds: 4, baths: 3, sqft: 3200, location: 'Lake Tahoe, CA', type: 'House', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop' },
  { title: 'Downtown Penthouse', price: 2100000, beds: 3, baths: 2, sqft: 2800, location: 'Manhattan, NY', type: 'Condo', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop' },
  { title: 'Suburban Family Home', price: 680000, beds: 5, baths: 3, sqft: 4100, location: 'Austin, TX', type: 'House', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop' },
  { title: 'Beachfront Villa', price: 3400000, beds: 6, baths: 5, sqft: 5500, location: 'Malibu, CA', type: 'Villa', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop' },
  { title: 'City Loft', price: 520000, beds: 2, baths: 1, sqft: 1400, location: 'Chicago, IL', type: 'Condo', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop' },
  { title: 'Mountain Retreat', price: 890000, beds: 3, baths: 2, sqft: 2600, location: 'Aspen, CO', type: 'House', img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&h=400&fit=crop' },
];

const agents = [
  { name: 'Sarah Mitchell', title: 'Senior Agent', sales: '$42M', listings: 28, phone: '(555) 123-4567', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
  { name: 'David Park', title: 'Luxury Specialist', sales: '$68M', listings: 15, phone: '(555) 234-5678', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop' },
  { name: 'Maria Garcia', title: 'Residential Expert', sales: '$31M', listings: 35, phone: '(555) 345-6789', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop' },
  { name: 'James Cooper', title: 'Commercial Agent', sales: '$55M', listings: 12, phone: '(555) 456-7890', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
];

const mapPins = [
  { x: 85, y: 55, label: 'Lake Tahoe', price: '$1.25M' },
  { x: 420, y: 30, label: 'Manhattan', price: '$2.1M' },
  { x: 280, y: 75, label: 'Austin', price: '$680K' },
  { x: 60, y: 65, label: 'Malibu', price: '$3.4M' },
  { x: 320, y: 35, label: 'Chicago', price: '$520K' },
  { x: 200, y: 40, label: 'Aspen', price: '$890K' },
];

export default function ReelState() {
  const [activeTab, setActiveTab] = useState('Properties');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = typeFilter === 'All' ? properties : properties.filter(p => p.type === typeFilter);

  return (
    <PageTransition transition="slideX">
      <div style={{ background: '#fafafa', color: '#1e293b', fontFamily: "'Inter', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(250,250,250,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Building2 size={24} color="#0ea5e9" />
              <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, fontWeight: 400, margin: 0 }}>ReelState</h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 500,
                  background: activeTab === tab ? '#0ea5e9' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#94a3b8', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ position: 'relative', height: 360, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&h=360&fit=crop" alt="real estate" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              style={{ fontFamily: "'DM Serif Display', serif", fontSize: 48, color: '#fff', margin: 0, textAlign: 'center' }}>
              Find Your <span style={{ color: '#7dd3fc' }}>Dream Home</span>
            </motion.h2>
            <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ marginTop: 24, display: 'flex', gap: 8, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', padding: 8, borderRadius: 12 }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} color="#999" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <input placeholder="Location..." style={{ padding: '10px 10px 10px 36px', borderRadius: 8, border: 'none', fontSize: 14, width: 200, fontFamily: 'inherit' }} />
              </div>
              <select style={{ padding: '10px 14px', borderRadius: 8, border: 'none', fontSize: 14, fontFamily: 'inherit' }}>
                <option>Any Price</option><option>$500K - $1M</option><option>$1M - $2M</option><option>$2M+</option>
              </select>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: '#0ea5e9', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                Search
              </motion.button>
            </motion.div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Properties' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, margin: 0 }}>Featured Properties</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['All', 'House', 'Condo', 'Villa'].map(t => (
                    <button key={t} onClick={() => setTypeFilter(t)} style={{
                      padding: '6px 16px', borderRadius: 20, border: typeFilter === t ? '2px solid #0ea5e9' : '1px solid #e2e8f0',
                      background: typeFilter === t ? '#f0f9ff' : '#fff', color: typeFilter === t ? '#0ea5e9' : '#64748b', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                    }}>{t}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 24 }}>
                {filtered.map((p, i) => (
                  <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #e2e8f0', cursor: 'pointer' }}>
                    <img src={p.img} alt={p.title} style={{ width: '100%', height: 220, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
                        <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, margin: 0 }}>{p.title}</h4>
                        <span style={{ fontWeight: 700, color: '#0ea5e9', fontSize: 18 }}>${(p.price / 1000000).toFixed(p.price >= 1000000 ? 1 : 0)}{p.price >= 1000000 ? 'M' : 'K'}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#94a3b8', fontSize: 13, marginBottom: 16 }}>
                        <MapPin size={14} />{p.location}
                      </div>
                      <div style={{ display: 'flex', gap: 20, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748b' }}><Bed size={16} />{p.beds} Beds</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748b' }}><Bath size={16} />{p.baths} Baths</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748b' }}><Maximize size={16} />{p.sqft.toLocaleString()} sqft</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Map' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: 24 }}>Property Map</h3>
              <div style={{ background: '#e8f4f8', borderRadius: 16, padding: 32, position: 'relative', overflow: 'hidden', minHeight: 400 }}>
                <svg viewBox="0 0 500 200" style={{ width: '100%' }}>
                  {/* Simplified US map outline */}
                  <path d="M30,60 L80,40 L130,35 L200,30 L270,25 L340,28 L400,30 L440,35 L460,50 L450,70 L430,85 L400,90 L370,95 L330,90 L300,100 L260,95 L220,90 L170,85 L120,80 L80,75 L50,70 Z"
                    fill="none" stroke="#0ea5e9" strokeWidth={1.5} opacity={0.3} />
                  {mapPins.map((pin, i) => (
                    <g key={pin.label}>
                      <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.1 }}
                        cx={pin.x} cy={pin.y} r={8} fill="#0ea5e9" opacity={0.8} />
                      <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.1 }}
                        cx={pin.x} cy={pin.y} r={4} fill="#fff" />
                      <text x={pin.x} y={pin.y - 14} textAnchor="middle" fontSize={9} fill="#0ea5e9" fontWeight={700}>{pin.price}</text>
                      <text x={pin.x} y={pin.y + 20} textAnchor="middle" fontSize={8} fill="#64748b">{pin.label}</text>
                    </g>
                  ))}
                </svg>
                <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13, marginTop: 8 }}>Click on a pin to view property details</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'Agents' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: 24 }}>Our Agents</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
                {agents.map((a, i) => (
                  <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <img src={a.img} alt={a.name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid #e0f2fe', marginBottom: 16 }} />
                    <h4 style={{ fontSize: 18, margin: '0 0 4px' }}>{a.name}</h4>
                    <p style={{ color: '#0ea5e9', fontSize: 13, margin: '0 0 16px', fontWeight: 600 }}>{a.title}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 16 }}>
                      <div><div style={{ fontWeight: 700, fontSize: 16 }}>{a.sales}</div><div style={{ fontSize: 11, color: '#94a3b8' }}>Total Sales</div></div>
                      <div><div style={{ fontWeight: 700, fontSize: 16 }}>{a.listings}</div><div style={{ fontSize: 11, color: '#94a3b8' }}>Listings</div></div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#64748b', fontSize: 13 }}>
                      <Phone size={14} />{a.phone}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, margin: '0 0 20px' }}>About ReelState</h3>
                <p style={{ color: '#64748b', fontSize: 17, lineHeight: 1.8, marginBottom: 32 }}>
                  Founded in 2015, ReelState has helped over 5,000 families find their perfect home. We combine
                  cutting-edge technology with deep local expertise to make the home-buying experience seamless and enjoyable.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginBottom: 40 }}>
                  {[{ value: '5,000+', label: 'Homes Sold' }, { value: '$2.8B', label: 'Total Volume' }, { value: '98%', label: 'Client Satisfaction' }, { value: '12', label: 'Offices' }].map(s => (
                    <div key={s.label}>
                      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: '#0ea5e9' }}>{s.value}</div>
                      <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=400&fit=crop" alt="office"
                  style={{ width: '100%', borderRadius: 16, objectFit: 'cover' }} />
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
