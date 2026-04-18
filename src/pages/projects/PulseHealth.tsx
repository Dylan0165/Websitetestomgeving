import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, UserCircle } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const patients = [
  { name: 'Emma Johnson', age: 34, condition: 'Routine Checkup', status: 'Scheduled', time: '09:00 AM' },
  { name: 'Michael Chen', age: 52, condition: 'Cardiology Follow-up', status: 'In Progress', time: '10:30 AM' },
  { name: 'Sarah Williams', age: 28, condition: 'Dermatology', status: 'Completed', time: '11:00 AM' },
  { name: 'James Brown', age: 67, condition: 'Blood Work Review', status: 'Scheduled', time: '02:00 PM' },
  { name: 'Lisa Garcia', age: 41, condition: 'Physical Therapy', status: 'Scheduled', time: '03:30 PM' },
];

const doctors = [
  { name: 'Dr. Amara Patel', spec: 'Cardiology', rating: 4.9, img: 'doctor,medical,professional' },
  { name: 'Dr. James Liu', spec: 'Dermatology', rating: 4.8, img: 'physician,healthcare,doctor' },
  { name: 'Dr. Sofia Rodriguez', spec: 'Pediatrics', rating: 4.9, img: 'medical,professional,woman' },
  { name: 'Dr. Marcus Thompson', spec: 'Neurology', rating: 4.7, img: 'doctor,man,professional' },
];

const tabs = ['Overview', 'Appointments', 'Doctors', 'Profile'];

export default function PulseHealth() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <PageTransition transition="slideX">
      <div className="min-h-screen" style={{ background: '#fefefe', color: '#1e293b', fontFamily: 'Source Serif 4, serif' }}>
        <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="text-teal-500" size={22} />
              <span style={{ fontFamily: 'Nunito, sans-serif' }} className="text-lg font-bold">Pulse Health</span>
            </div>
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm cursor-pointer transition-colors ${activeTab === tab ? 'bg-teal-50 text-teal-600 font-medium' : 'text-slate-400 hover:text-slate-600'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-8">
          {activeTab === 'Overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Nunito, sans-serif' }} className="text-2xl font-bold mb-6">Health Dashboard</h2>
              <div className="grid grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Heart Rate', value: '72 bpm', color: 'text-red-500', bg: 'bg-red-50' },
                  { label: 'Blood Pressure', value: '120/80', color: 'text-blue-500', bg: 'bg-blue-50' },
                  { label: 'Temperature', value: '36.6°C', color: 'text-orange-500', bg: 'bg-orange-50' },
                  { label: 'O2 Saturation', value: '98%', color: 'text-teal-500', bg: 'bg-teal-50' },
                ].map((m) => (
                  <div key={m.label} className={`p-5 rounded-xl ${m.bg}`}>
                    <p className="text-slate-500 text-xs mb-1">{m.label}</p>
                    <p className={`text-2xl font-bold ${m.color}`} style={{ fontFamily: 'Nunito, sans-serif' }}>{m.value}</p>
                  </div>
                ))}
              </div>
              {/* SVG Chart */}
              <div className="bg-white rounded-xl border border-slate-100 p-6 mb-8">
                <h3 style={{ fontFamily: 'Nunito, sans-serif' }} className="font-bold mb-4">Heart Rate (7 days)</h3>
                <svg viewBox="0 0 700 200" className="w-full">
                  <defs>
                    <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,120 Q50,100 100,110 T200,90 T300,105 T400,80 T500,95 T600,75 T700,85" fill="none" stroke="#14b8a6" strokeWidth="2" />
                  <path d="M0,120 Q50,100 100,110 T200,90 T300,105 T400,80 T500,95 T600,75 T700,85 L700,200 L0,200 Z" fill="url(#heartGrad)" />
                </svg>
              </div>
              {/* Upcoming */}
              <h3 style={{ fontFamily: 'Nunito, sans-serif' }} className="font-bold mb-4">Today's Appointments</h3>
              <div className="space-y-3">
                {patients.slice(0, 3).map((p) => (
                  <div key={p.name} className="bg-white rounded-xl border border-slate-100 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <UserCircle className="text-teal-400" size={36} />
                      <div>
                        <p className="font-semibold text-sm">{p.name}</p>
                        <p className="text-slate-400 text-xs">{p.condition}</p>
                      </div>
                    </div>
                    <span className="text-sm text-slate-500">{p.time}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${p.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : p.status === 'In Progress' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Appointments' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Nunito, sans-serif' }} className="text-2xl font-bold mb-6">Appointment Calendar</h2>
              <div className="bg-white rounded-xl border border-slate-100 p-6 mb-6">
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                    <div key={d} className="text-center text-xs text-slate-400 font-medium py-2">{d}</div>
                  ))}
                  {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
                    <div key={day} className={`text-center py-2 text-sm rounded-lg cursor-pointer transition-colors ${
                      day === 18 ? 'bg-teal-500 text-white font-bold' :
                      [5, 12, 22, 25].includes(day) ? 'bg-teal-50 text-teal-600' :
                      'hover:bg-slate-50'
                    }`}>{day}</div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {patients.map((p) => (
                  <div key={p.name} className="bg-white rounded-xl border border-slate-100 p-4 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{p.name}, {p.age}</p>
                      <p className="text-slate-400 text-xs">{p.condition}</p>
                    </div>
                    <span className="text-sm text-slate-500 font-mono">{p.time}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${p.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Doctors' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Nunito, sans-serif' }} className="text-2xl font-bold mb-6">Our Doctors</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {doctors.map((d, i) => (
                  <motion.div key={d.name} className="bg-white rounded-xl border border-slate-100 overflow-hidden"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <div className="h-48 overflow-hidden">
                      <img src={`https://source.unsplash.com/featured/400x500/?${d.img}&sig=${i}`} alt={d.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-sm">{d.name}</h3>
                      <p className="text-teal-600 text-xs">{d.spec}</p>
                      <p className="text-amber-500 text-xs mt-1">★ {d.rating}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg mx-auto py-8 text-center">
              <UserCircle className="mx-auto text-teal-400 mb-4" size={80} />
              <h2 style={{ fontFamily: 'Nunito, sans-serif' }} className="text-2xl font-bold">Emma Johnson</h2>
              <p className="text-slate-400 mb-8">Patient ID: PH-20251234</p>
              <div className="bg-white rounded-xl border border-slate-100 p-6 text-left space-y-4">
                {[{ l: 'Age', v: '34' }, { l: 'Blood Type', v: 'O+' }, { l: 'Allergies', v: 'None reported' }, { l: 'Next Appointment', v: 'Apr 25, 2026' }].map((row) => (
                  <div key={row.l} className="flex justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-400">{row.l}</span>
                    <span className="font-medium">{row.v}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </main>
        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
