import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Search, Users, Calendar, BedDouble, FileBarChart, Heart, Activity, Clock, ChevronLeft, ChevronRight, User } from 'lucide-react';

const stats = [
  { label: 'Total Patients', value: '2,847', change: '+12%', icon: <Users size={20} />, color: '#2563eb' },
  { label: 'Appointments Today', value: '64', change: '+5%', icon: <Calendar size={20} />, color: '#8b5cf6' },
  { label: 'Beds Occupied', value: '186/240', change: '77%', icon: <BedDouble size={20} />, color: '#f59e0b' },
  { label: 'Avg. Heart Rate', value: '72 bpm', change: 'Normal', icon: <Heart size={20} />, color: '#ef4444' },
];

const patients = [
  { id: 'P-1001', name: 'Emily Rodriguez', age: 34, condition: 'Post-Surgery Recovery', status: 'Stable', ward: 'ICU', bp: '120/80', admitted: 'Apr 12' },
  { id: 'P-1002', name: 'James Whitfield', age: 67, condition: 'Cardiac Monitoring', status: 'Critical', ward: 'Cardiology', bp: '140/95', admitted: 'Apr 10' },
  { id: 'P-1003', name: 'Aisha Patel', age: 28, condition: 'Fracture – Left Arm', status: 'Stable', ward: 'Orthopedics', bp: '118/76', admitted: 'Apr 15' },
  { id: 'P-1004', name: 'Robert Kim', age: 52, condition: 'Pneumonia', status: 'Improving', ward: 'Pulmonary', bp: '130/85', admitted: 'Apr 8' },
  { id: 'P-1005', name: 'Sofia Martinez', age: 41, condition: 'Appendectomy', status: 'Discharged', ward: 'General', bp: '115/72', admitted: 'Apr 14' },
  { id: 'P-1006', name: 'David Okafor', age: 73, condition: 'Dialysis', status: 'Stable', ward: 'Nephrology', bp: '135/88', admitted: 'Apr 5' },
];

const appointments = [
  { time: '08:00', patient: 'Emily Rodriguez', type: 'Follow-Up', doctor: 'Dr. Shah' },
  { time: '09:00', patient: 'Marcus Lee', type: 'Consultation', doctor: 'Dr. Patel' },
  { time: '09:30', patient: 'Lisa Wong', type: 'Lab Results', doctor: 'Dr. Rivera' },
  { time: '10:00', patient: 'James Whitfield', type: 'ECG Review', doctor: 'Dr. Shah' },
  { time: '11:00', patient: 'Aisha Patel', type: 'X-Ray Review', doctor: 'Dr. Kim' },
  { time: '13:00', patient: 'Robert Kim', type: 'Discharge Eval', doctor: 'Dr. Patel' },
  { time: '14:00', patient: 'Nina Brooks', type: 'New Patient', doctor: 'Dr. Rivera' },
  { time: '15:30', patient: 'David Okafor', type: 'Dialysis Check', doctor: 'Dr. Kim' },
];

const bedWards = [
  { name: 'ICU', total: 20, occupied: 18 },
  { name: 'Cardiology', total: 30, occupied: 24 },
  { name: 'Orthopedics', total: 25, occupied: 16 },
  { name: 'Pulmonary', total: 30, occupied: 22 },
  { name: 'General', total: 80, occupied: 62 },
  { name: 'Nephrology', total: 20, occupied: 15 },
  { name: 'Pediatrics', total: 20, occupied: 17 },
  { name: 'Maternity', total: 15, occupied: 12 },
];

const tabs = ['Patients', 'Calendar', 'Beds', 'Reports'] as const;
type Tab = typeof tabs[number];

const statusColor = (s: string) => {
  if (s === 'Critical') return '#ef4444';
  if (s === 'Stable') return '#22c55e';
  if (s === 'Improving') return '#3b82f6';
  if (s === 'Discharged') return '#a3a3a3';
  return '#6b7280';
};

export default function MediVault() {
  const [activeTab, setActiveTab] = useState<Tab>('Patients');
  const [search, setSearch] = useState('');
  const [calendarWeek, setCalendarWeek] = useState(0);

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageTransition transition="scale">
      <div style={{ background: '#ffffff', color: '#1e293b', fontFamily: "'Libre Franklin', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)', borderBottom: '1px solid #e2e8f0',
        }}>
          <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
            <span style={{ fontFamily: "'Mulish', sans-serif", fontSize: 22, fontWeight: 800 }}>
              Medi<span style={{ color: '#2563eb' }}>Vault</span>
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{
                  padding: '8px 18px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: activeTab === t ? '#2563eb' : 'transparent',
                  color: activeTab === t ? '#ffffff' : '#64748b',
                }}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        {/* Stats row */}
        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '24px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                style={{ background: '#f8fafc', borderRadius: 12, padding: 20, border: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>{s.label}</span>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Mulish', sans-serif" }}>{s.value}</div>
                <span style={{ fontSize: 12, color: '#22c55e', fontWeight: 600 }}>{s.change}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>

            {/* Patients Tab */}
            {activeTab === 'Patients' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <h2 style={{ fontFamily: "'Mulish', sans-serif", fontSize: 24, fontWeight: 800, margin: 0 }}>Patient Records</h2>
                  <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients..."
                      style={{ padding: '10px 12px 10px 36px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, width: 260, outline: 'none', background: '#f8fafc' }} />
                  </div>
                </div>
                <div style={{ background: '#f8fafc', borderRadius: 12, overflow: 'hidden', border: '1px solid #f1f5f9' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        {['ID', 'Patient', 'Age', 'Condition', 'Status', 'Ward', 'BP', 'Admitted'].map(h => (
                          <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#64748b', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPatients.map((p, i) => (
                        <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                          style={{ borderBottom: '1px solid #f1f5f9', background: i % 2 === 0 ? '#fff' : '#f8fafc' }}>
                          <td style={{ padding: '12px 16px', color: '#94a3b8', fontWeight: 500 }}>{p.id}</td>
                          <td style={{ padding: '12px 16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={14} style={{ color: '#2563eb' }} /></div>
                            {p.name}
                          </td>
                          <td style={{ padding: '12px 16px' }}>{p.age}</td>
                          <td style={{ padding: '12px 16px' }}>{p.condition}</td>
                          <td style={{ padding: '12px 16px' }}>
                            <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: `${statusColor(p.status)}18`, color: statusColor(p.status) }}>{p.status}</span>
                          </td>
                          <td style={{ padding: '12px 16px' }}>{p.ward}</td>
                          <td style={{ padding: '12px 16px' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Activity size={14} style={{ color: '#ef4444' }} />{p.bp}</span></td>
                          <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{p.admitted}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Calendar Tab */}
            {activeTab === 'Calendar' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <h2 style={{ fontFamily: "'Mulish', sans-serif", fontSize: 24, fontWeight: 800, margin: 0 }}>Appointments</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <button onClick={() => setCalendarWeek(w => w - 1)} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: '6px 10px', background: '#fff', cursor: 'pointer' }}><ChevronLeft size={16} /></button>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>Week of Apr {14 + calendarWeek * 7}, 2026</span>
                    <button onClick={() => setCalendarWeek(w => w + 1)} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: '6px 10px', background: '#fff', cursor: 'pointer' }}><ChevronRight size={16} /></button>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 32 }}>
                  {weekDays.map((d, i) => (
                    <div key={i} style={{ background: i === 3 ? '#2563eb' : '#f8fafc', color: i === 3 ? '#fff' : '#1e293b', borderRadius: 10, padding: 16, textAlign: 'center', border: '1px solid #f1f5f9' }}>
                      <p style={{ fontSize: 12, fontWeight: 500, opacity: 0.7, margin: '0 0 4px' }}>{d}</p>
                      <p style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>{14 + calendarWeek * 7 + i}</p>
                    </div>
                  ))}
                </div>
                <h3 style={{ fontFamily: "'Mulish', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Today's Schedule</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {appointments.map((a, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                      style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderRadius: 10, background: '#f8fafc', border: '1px solid #f1f5f9' }}>
                      <div style={{ width: 60, fontSize: 14, fontWeight: 700, color: '#2563eb', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} /> {a.time}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{a.patient}</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#94a3b8' }}>{a.type}</p>
                      </div>
                      <span style={{ fontSize: 13, color: '#64748b' }}>{a.doctor}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Beds Tab */}
            {activeTab === 'Beds' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
                <h2 style={{ fontFamily: "'Mulish', sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Bed Availability</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                  {bedWards.map((w, wi) => {
                    const pct = Math.round((w.occupied / w.total) * 100);
                    const barColor = pct > 85 ? '#ef4444' : pct > 60 ? '#f59e0b' : '#22c55e';
                    return (
                      <motion.div key={wi} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: wi * 0.06 }}
                        style={{ background: '#f8fafc', borderRadius: 12, padding: 20, border: '1px solid #f1f5f9' }}>
                        <h4 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700 }}>{w.name}</h4>
                        <p style={{ margin: '0 0 12px', fontSize: 13, color: '#94a3b8' }}>{w.occupied}/{w.total} occupied</p>
                        <div style={{ height: 8, borderRadius: 4, background: '#e2e8f0', overflow: 'hidden', marginBottom: 12 }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: wi * 0.08 }}
                            style={{ height: '100%', background: barColor, borderRadius: 4 }} />
                        </div>
                        {/* Mini bed grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(w.total, 10)}, 1fr)`, gap: 3 }}>
                          {Array.from({ length: w.total }).map((_, bi) => (
                            <div key={bi} style={{
                              aspectRatio: '1', borderRadius: 3,
                              background: bi < w.occupied ? barColor : '#e2e8f0',
                              opacity: bi < w.occupied ? 0.7 : 0.4,
                            }} />
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'Reports' && (
              <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 24px' }}>
                <h2 style={{ fontFamily: "'Mulish', sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Reports & Analytics</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                  {/* Chart area */}
                  <div style={{ background: '#f8fafc', borderRadius: 12, padding: 24, border: '1px solid #f1f5f9' }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Patient Admissions (Last 12 Months)</h3>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 200 }}>
                      {[85, 92, 78, 105, 98, 112, 87, 95, 120, 108, 115, 125].map((v, i) => (
                        <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${(v / 130) * 100}%` }} transition={{ delay: i * 0.06, duration: 0.6 }}
                          style={{ flex: 1, background: '#2563eb', borderRadius: '4px 4px 0 0', position: 'relative', cursor: 'pointer' }}>
                          <span style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)', fontSize: 11, fontWeight: 600, color: '#64748b' }}>{v}</span>
                        </motion.div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'].map(m => (
                        <span key={m} style={{ flex: 1, textAlign: 'center', fontSize: 11, color: '#94a3b8' }}>{m}</span>
                      ))}
                    </div>
                  </div>
                  {/* Reports list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {[
                      { title: 'Monthly Summary', desc: 'Apr 2026 overview', icon: <FileBarChart size={18} /> },
                      { title: 'ICU Utilization', desc: 'Last 30 days', icon: <Activity size={18} /> },
                      { title: 'Staff Performance', desc: 'Q1 2026 review', icon: <Users size={18} /> },
                      { title: 'Discharge Report', desc: 'Weekly discharge data', icon: <BedDouble size={18} /> },
                    ].map((r, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                        whileHover={{ x: 4 }}
                        style={{ padding: 16, background: '#f8fafc', borderRadius: 10, border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                        <div style={{ width: 36, height: 36, borderRadius: 8, background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb' }}>{r.icon}</div>
                        <div>
                          <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{r.title}</p>
                          <p style={{ margin: 0, fontSize: 12, color: '#94a3b8' }}>{r.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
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
