import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Scale, Shield, BookOpen, Users, Phone, Mail, MapPin, Briefcase, Gavel } from 'lucide-react';

const tabs = ['Practice Areas', 'Attorneys', 'Cases', 'Contact'];

const practiceAreas = [
  { name: 'Corporate Law', icon: Briefcase, desc: 'Mergers, acquisitions, governance, and compliance for businesses of all sizes.' },
  { name: 'Criminal Defense', icon: Gavel, desc: 'Vigorous legal defense for individuals facing criminal charges.' },
  { name: 'Intellectual Property', icon: Shield, desc: 'Protecting your innovations, trademarks, and creative works.' },
  { name: 'Family Law', icon: Users, desc: 'Compassionate guidance through divorce, custody, and adoption.' },
  { name: 'Real Estate', icon: BookOpen, desc: 'Transactions, disputes, and zoning for residential and commercial properties.' },
  { name: 'Employment Law', icon: Scale, desc: 'Employment contracts, disputes, wrongful termination, and workplace safety.' },
];

const attorneys = [
  { name: 'Victoria Ashford', title: 'Managing Partner', specialty: 'Corporate Law', experience: '22 years', cases: '500+', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
  { name: 'James Whitfield', title: 'Senior Partner', specialty: 'Criminal Defense', experience: '18 years', cases: '350+', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop' },
  { name: 'Elena Vasquez', title: 'Partner', specialty: 'Family Law', experience: '14 years', cases: '420+', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop' },
  { name: 'Robert Chen', title: 'Associate', specialty: 'Intellectual Property', experience: '9 years', cases: '180+', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
];

const caseResults = [
  { title: 'Tech Corp Merger Defense', area: 'Corporate Law', result: '$240M Settlement', year: '2025' },
  { title: 'Landmark IP Dispute', area: 'Intellectual Property', result: 'Full Acquittal', year: '2024' },
  { title: 'Federal Criminal Defense', area: 'Criminal Defense', result: 'Charges Dismissed', year: '2025' },
  { title: 'High-Profile Custody Case', area: 'Family Law', result: 'Full Custody Awarded', year: '2024' },
  { title: 'Commercial Lease Dispute', area: 'Real Estate', result: '$18M Recovery', year: '2023' },
  { title: 'Wrongful Termination Suit', area: 'Employment Law', result: '$5.2M Verdict', year: '2025' },
];

export default function Lexara() {
  const [activeTab, setActiveTab] = useState('Practice Areas');

  return (
    <PageTransition transition="fade">
      <div style={{ background: '#f5f2eb', color: '#1a1a2e', fontFamily: "'Source Sans 3', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(245,242,235,0.95)', backdropFilter: 'blur(12px)', borderBottom: '2px solid #b8860b' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h1 style={{ fontFamily: "'EB Garamond', serif", fontSize: 30, fontWeight: 700, color: '#1a1a2e', margin: 0 }}>
              Lexara<span style={{ color: '#b8860b' }}>.</span>
            </h1>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 4, border: 'none', cursor: 'pointer',
                  fontFamily: "'EB Garamond', serif", fontSize: 15,
                  background: activeTab === tab ? '#1a1a2e' : 'transparent',
                  color: activeTab === tab ? '#f5f2eb' : '#555', transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ position: 'relative', height: 360, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1400&h=360&fit=crop" alt="law" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) sepia(20%)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
              style={{ fontFamily: "'EB Garamond', serif", fontSize: 48, fontWeight: 700, color: '#f5f2eb', margin: 0, textAlign: 'center' }}>
              Justice. Integrity. <span style={{ color: '#b8860b' }}>Excellence.</span>
            </motion.h2>
            <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
              style={{ fontSize: 17, color: '#ccc', marginTop: 12, fontFamily: "'EB Garamond', serif", fontStyle: 'italic' }}>
              Serving clients with distinction since 1987
            </motion.p>
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
          {activeTab === 'Practice Areas' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 32, marginBottom: 32, color: '#1a1a2e' }}>Our Practice Areas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
                {practiceAreas.map((area, i) => (
                  <motion.div key={area.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}
                    style={{ background: '#fff', borderRadius: 8, padding: 28, border: '1px solid #e5e0d5', cursor: 'pointer' }}>
                    <div style={{ background: 'rgba(184,134,11,0.1)', width: 48, height: 48, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                      <area.icon size={24} color="#b8860b" />
                    </div>
                    <h4 style={{ fontFamily: "'EB Garamond', serif", fontSize: 22, margin: '0 0 8px' }}>{area.name}</h4>
                    <p style={{ color: '#666', fontSize: 15, lineHeight: 1.6, margin: 0 }}>{area.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Attorneys' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 32, marginBottom: 32 }}>Our Attorneys</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24 }}>
                {attorneys.map((a, i) => (
                  <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }}
                    whileHover={{ y: -4 }}
                    style={{ background: '#fff', borderRadius: 8, overflow: 'hidden', border: '1px solid #e5e0d5' }}>
                    <img src={a.img} alt={a.name} style={{ width: '100%', height: 260, objectFit: 'cover' }} />
                    <div style={{ padding: 20 }}>
                      <h4 style={{ fontFamily: "'EB Garamond', serif", fontSize: 20, margin: '0 0 2px' }}>{a.name}</h4>
                      <p style={{ color: '#b8860b', fontSize: 13, margin: '0 0 4px', fontWeight: 600 }}>{a.title}</p>
                      <p style={{ color: '#888', fontSize: 13, margin: '0 0 12px' }}>{a.specialty}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#555' }}>
                        <span>{a.experience}</span><span>{a.cases} cases</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Cases' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 32, marginBottom: 32 }}>Notable Case Results</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {caseResults.map((c, i) => (
                  <motion.div key={c.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    style={{ background: '#fff', borderRadius: 8, padding: '20px 28px', border: '1px solid #e5e0d5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontFamily: "'EB Garamond', serif", fontSize: 20, margin: '0 0 4px' }}>{c.title}</h4>
                      <p style={{ color: '#888', fontSize: 14, margin: 0 }}>{c.area} · {c.year}</p>
                    </div>
                    <div style={{ background: 'rgba(184,134,11,0.1)', padding: '8px 20px', borderRadius: 6 }}>
                      <span style={{ fontFamily: "'EB Garamond', serif", fontSize: 18, fontWeight: 700, color: '#b8860b' }}>{c.result}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Contact' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'EB Garamond', serif", fontSize: 32, marginBottom: 32 }}>Get in Touch</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    {[
                      { icon: Phone, label: 'Phone', value: '+1 (555) 234-5678' },
                      { icon: Mail, label: 'Email', value: 'contact@lexara.law' },
                      { icon: MapPin, label: 'Office', value: '450 Park Avenue, Suite 3200, New York, NY 10022' },
                    ].map(item => (
                      <div key={item.label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                        <div style={{ background: 'rgba(184,134,11,0.1)', padding: 10, borderRadius: 8 }}>
                          <item.icon size={20} color="#b8860b" />
                        </div>
                        <div>
                          <div style={{ fontSize: 13, color: '#888', marginBottom: 2 }}>{item.label}</div>
                          <div style={{ fontSize: 15, fontWeight: 500 }}>{item.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 32, padding: 24, background: '#fff', borderRadius: 8, borderLeft: '4px solid #b8860b' }}>
                    <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 20, fontStyle: 'italic', color: '#444', margin: 0 }}>
                      "The right counsel can change everything. Let us stand with you."
                    </p>
                    <p style={{ fontSize: 14, color: '#b8860b', marginTop: 8, marginBottom: 0 }}>— Victoria Ashford, Managing Partner</p>
                  </div>
                </div>
                <div style={{ background: '#fff', borderRadius: 8, padding: 32, border: '1px solid #e5e0d5' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {['Full Name', 'Email Address', 'Phone Number'].map(label => (
                      <div key={label}>
                        <label style={{ fontSize: 13, color: '#888', marginBottom: 4, display: 'block' }}>{label}</label>
                        <input style={{ width: '100%', padding: '10px 14px', borderRadius: 6, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontSize: 13, color: '#888', marginBottom: 4, display: 'block' }}>Your Message</label>
                      <textarea rows={4} style={{ width: '100%', padding: '10px 14px', borderRadius: 6, border: '1px solid #ddd', fontSize: 15, fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      style={{ padding: '12px 0', borderRadius: 6, border: 'none', background: '#b8860b', color: '#fff', fontSize: 16, fontFamily: "'EB Garamond', serif", fontWeight: 700, cursor: 'pointer', letterSpacing: 1 }}>
                      Send Message
                    </motion.button>
                  </div>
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
