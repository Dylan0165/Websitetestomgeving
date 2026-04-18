import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, Globe, Search, MapPin } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

function RotatingGlobe() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });
  return (
    <Sphere ref={meshRef} args={[1.8, 64, 64]}>
      <MeshDistortMaterial
        color="#00e5ff"
        wireframe
        transparent
        opacity={0.3}
        distort={0.1}
        speed={2}
      />
    </Sphere>
  );
}

const flights = [
  { id: 'SK1012', from: 'Amsterdam', to: 'London', airline: 'SkyTrack Air', status: 'On Time', dep: '08:30', arr: '09:15', price: '€189' },
  { id: 'SK2045', from: 'New York', to: 'Paris', airline: 'Atlantic Wings', status: 'Delayed', dep: '14:00', arr: '02:30', price: '€645' },
  { id: 'SK3078', from: 'Tokyo', to: 'Seoul', airline: 'Pacific Jet', status: 'On Time', dep: '11:45', arr: '14:20', price: '€312' },
  { id: 'SK4091', from: 'Dubai', to: 'Singapore', airline: 'Gulf Airways', status: 'Boarding', dep: '22:00', arr: '08:15', price: '€478' },
  { id: 'SK5023', from: 'Berlin', to: 'Rome', airline: 'Euro Connect', status: 'On Time', dep: '16:30', arr: '18:45', price: '€156' },
  { id: 'SK6056', from: 'Sydney', to: 'Auckland', airline: 'Southern Cross', status: 'On Time', dep: '06:00', arr: '11:30', price: '€234' },
];

const tabs = ['Live Map', 'Book a Flight', 'My Flights', 'About'];

export default function SkyTrack() {
  const [activeTab, setActiveTab] = useState('Live Map');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');

  return (
    <PageTransition transition="slideX">
      <div className="min-h-screen" style={{ background: '#0a1628', color: '#e0f7ff', fontFamily: 'Sora, sans-serif' }}>
        {/* Nav */}
        <nav className="sticky top-0 z-30 backdrop-blur-xl bg-[#0a1628]/80 border-b border-cyan-900/30">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plane className="text-cyan-400" size={24} />
              <span style={{ fontFamily: 'Space Mono, monospace' }} className="text-lg font-bold text-white tracking-wider">SKYTRACK</span>
            </div>
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    activeTab === tab ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'Live Map' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                {/* 3D Globe */}
                <div className="aspect-square max-h-[500px] rounded-2xl overflow-hidden bg-[#0d1f3c] border border-cyan-900/20">
                  <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.3} />
                    <pointLight position={[10, 10, 10]} intensity={0.8} color="#00e5ff" />
                    <RotatingGlobe />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                  </Canvas>
                </div>

                {/* Live Flight Map SVG */}
                <div className="rounded-2xl overflow-hidden bg-[#0d1f3c] border border-cyan-900/20 p-6">
                  <h3 style={{ fontFamily: 'Space Mono, monospace' }} className="text-cyan-400 text-lg mb-4">LIVE FLIGHT PATHS</h3>
                  <svg viewBox="0 0 800 400" className="w-full">
                    <rect fill="#0a1628" width="800" height="400" />
                    {/* Simplified world map outline */}
                    <path d="M100,180 Q200,160 300,170 T500,165 T700,180" fill="none" stroke="#1e3a5f" strokeWidth="1" />
                    <path d="M80,200 Q250,190 400,195 T650,200 T750,210" fill="none" stroke="#1e3a5f" strokeWidth="1" />
                    <path d="M120,250 Q300,240 500,245 T720,255" fill="none" stroke="#1e3a5f" strokeWidth="1" />
                    {/* Animated flight paths */}
                    {[
                      { x1: 200, y1: 170, x2: 400, y2: 150 },
                      { x1: 150, y1: 200, x2: 500, y2: 180 },
                      { x1: 600, y1: 160, x2: 650, y2: 200 },
                      { x1: 450, y1: 220, x2: 680, y2: 190 },
                    ].map((path, i) => (
                      <g key={i}>
                        <line x1={path.x1} y1={path.y1} x2={path.x2} y2={path.y2} stroke="#00e5ff" strokeWidth="1" opacity="0.4" strokeDasharray="4,4">
                          <animate attributeName="stroke-dashoffset" from="8" to="0" dur="1s" repeatCount="indefinite" />
                        </line>
                        <circle r="3" fill="#00e5ff">
                          <animateMotion dur={`${3 + i}s`} repeatCount="indefinite" path={`M${path.x1},${path.y1} L${path.x2},${path.y2}`} />
                        </circle>
                        <circle cx={path.x1} cy={path.y1} r="4" fill="#00e5ff" opacity="0.6" />
                        <circle cx={path.x2} cy={path.y2} r="4" fill="#00e5ff" opacity="0.6" />
                      </g>
                    ))}
                    {/* City labels */}
                    <text x="185" y="165" fill="#4dd0e1" fontSize="10" fontFamily="Space Mono">AMS</text>
                    <text x="395" y="145" fill="#4dd0e1" fontSize="10" fontFamily="Space Mono">LHR</text>
                    <text x="135" y="215" fill="#4dd0e1" fontSize="10" fontFamily="Space Mono">JFK</text>
                    <text x="495" y="175" fill="#4dd0e1" fontSize="10" fontFamily="Space Mono">CDG</text>
                    <text x="590" y="155" fill="#4dd0e1" fontSize="10" fontFamily="Space Mono">NRT</text>
                    <text x="645" y="215" fill="#4dd0e1" fontSize="10" fontFamily="Space Mono">ICN</text>
                  </svg>
                </div>
              </div>

              {/* Flight Table */}
              <div className="rounded-2xl overflow-hidden bg-[#0d1f3c] border border-cyan-900/20">
                <div className="p-6 border-b border-cyan-900/20">
                  <h3 style={{ fontFamily: 'Space Mono, monospace' }} className="text-cyan-400 text-lg">AIRLINE SCHEDULES</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-cyan-600 border-b border-cyan-900/20">
                        <th className="px-6 py-3">Flight</th>
                        <th className="px-6 py-3">From</th>
                        <th className="px-6 py-3">To</th>
                        <th className="px-6 py-3">Airline</th>
                        <th className="px-6 py-3">Departure</th>
                        <th className="px-6 py-3">Arrival</th>
                        <th className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {flights.map((f) => (
                        <tr key={f.id} className="border-b border-cyan-900/10 hover:bg-cyan-900/10 transition-colors">
                          <td className="px-6 py-4 font-mono text-cyan-300">{f.id}</td>
                          <td className="px-6 py-4">{f.from}</td>
                          <td className="px-6 py-4">{f.to}</td>
                          <td className="px-6 py-4 text-slate-400">{f.airline}</td>
                          <td className="px-6 py-4 font-mono">{f.dep}</td>
                          <td className="px-6 py-4 font-mono">{f.arr}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              f.status === 'On Time' ? 'bg-emerald-500/20 text-emerald-400' :
                              f.status === 'Delayed' ? 'bg-red-500/20 text-red-400' :
                              'bg-amber-500/20 text-amber-400'
                            }`}>
                              {f.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Book a Flight' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="max-w-2xl mx-auto">
                <h2 style={{ fontFamily: 'Space Mono, monospace' }} className="text-2xl text-white mb-8 text-center">Search Flights</h2>
                <div className="rounded-2xl bg-[#0d1f3c] border border-cyan-900/20 p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-cyan-500 text-xs mb-2 uppercase tracking-wider">From</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" size={16} />
                        <input value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)} placeholder="Departure city" className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0a1628] border border-cyan-900/30 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-cyan-500 text-xs mb-2 uppercase tracking-wider">To</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" size={16} />
                        <input value={searchTo} onChange={(e) => setSearchTo(e.target.value)} placeholder="Arrival city" className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0a1628] border border-cyan-900/30 text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500" />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="block text-cyan-500 text-xs mb-2 uppercase tracking-wider">Date</label>
                      <input type="date" className="w-full px-4 py-3 rounded-xl bg-[#0a1628] border border-cyan-900/30 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500" />
                    </div>
                    <div>
                      <label className="block text-cyan-500 text-xs mb-2 uppercase tracking-wider">Passengers</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-[#0a1628] border border-cyan-900/30 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500">
                        <option>1 Passenger</option>
                        <option>2 Passengers</option>
                        <option>3 Passengers</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-cyan-500 text-xs mb-2 uppercase tracking-wider">Class</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-[#0a1628] border border-cyan-900/30 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500">
                        <option>Economy</option>
                        <option>Business</option>
                        <option>First</option>
                      </select>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-cyan-500 text-[#0a1628] font-bold rounded-xl hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2">
                    <Search size={18} /> Search Flights
                  </button>
                </div>

                <div className="mt-8 space-y-4">
                  {flights.slice(0, 3).map((f) => (
                    <motion.div key={f.id} className="rounded-xl bg-[#0d1f3c] border border-cyan-900/20 p-5 flex items-center justify-between" whileHover={{ scale: 1.01 }}>
                      <div>
                        <p className="font-mono text-cyan-300 text-sm">{f.id}</p>
                        <p className="text-white font-medium">{f.from} → {f.to}</p>
                        <p className="text-slate-500 text-xs">{f.airline}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-cyan-400 font-bold text-lg">{f.price}</p>
                        <p className="text-slate-500 text-xs">{f.dep} – {f.arr}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'My Flights' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: 'Space Mono, monospace' }} className="text-2xl text-white mb-6">My Bookings</h2>
              <div className="space-y-4">
                {flights.slice(0, 2).map((f) => (
                  <div key={f.id} className="rounded-xl bg-[#0d1f3c] border border-cyan-900/20 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-mono text-cyan-300">{f.id}</p>
                        <h3 className="text-xl text-white">{f.from} → {f.to}</h3>
                      </div>
                      <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs">Confirmed</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div><p className="text-slate-500">Departure</p><p className="text-white">{f.dep}</p></div>
                      <div><p className="text-slate-500">Arrival</p><p className="text-white">{f.arr}</p></div>
                      <div><p className="text-slate-500">Airline</p><p className="text-white">{f.airline}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="max-w-3xl mx-auto text-center py-16">
                <Globe className="mx-auto text-cyan-400 mb-6" size={64} />
                <h2 style={{ fontFamily: 'Space Mono, monospace' }} className="text-4xl text-white mb-4">About SkyTrack</h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  SkyTrack is the world's leading flight tracking platform, providing real-time data on thousands of flights worldwide. Our mission is to make air travel transparent and accessible.
                </p>
                <div className="grid grid-cols-3 gap-8">
                  {[{ label: 'Flights Tracked', value: '1.2M+' }, { label: 'Airlines', value: '450+' }, { label: 'Airports', value: '8,000+' }].map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-[#0d1f3c] border border-cyan-900/20 p-6">
                      <p className="text-cyan-400 text-3xl font-bold font-mono">{stat.value}</p>
                      <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </main>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
