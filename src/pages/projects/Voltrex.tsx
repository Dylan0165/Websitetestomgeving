import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Palette, Calendar } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, RoundedBox } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

function CarModel() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <group ref={ref} position={[0, -0.5, 0]}>
      {/* Car body */}
      <RoundedBox args={[3, 0.8, 1.4]} radius={0.15} position={[0, 0.4, 0]}>
        <meshStandardMaterial color="#ff6b2b" metalness={0.8} roughness={0.2} />
      </RoundedBox>
      {/* Cabin */}
      <RoundedBox args={[1.6, 0.6, 1.2]} radius={0.2} position={[0.1, 0.95, 0]}>
        <meshStandardMaterial color="#222" metalness={0.5} roughness={0.1} transparent opacity={0.6} />
      </RoundedBox>
      {/* Wheels */}
      {[[-0.9, 0, 0.7], [-0.9, 0, -0.7], [0.9, 0, 0.7], [0.9, 0, -0.7]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.15, 24]} />
          <meshStandardMaterial color="#333" metalness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

const colors = [
  { name: 'Electric Orange', hex: '#ff6b2b' },
  { name: 'Midnight Black', hex: '#111111' },
  { name: 'Steel Grey', hex: '#71717a' },
  { name: 'Arctic White', hex: '#f5f5f5' },
  { name: 'Deep Blue', hex: '#1e3a5f' },
];

const specs = [
  { label: 'Range', value: '480 km' },
  { label: '0-100 km/h', value: '3.2 sec' },
  { label: 'Top Speed', value: '250 km/h' },
  { label: 'Battery', value: '95 kWh' },
  { label: 'Charge Time', value: '28 min (80%)' },
  { label: 'Power', value: '450 HP' },
];

const tabs = ['Explore', 'Configure', 'Specs', 'Test Drive'];

export default function Voltrex() {
  const [activeTab, setActiveTab] = useState('Explore');
  const [selectedColor, setSelectedColor] = useState('#ff6b2b');

  return (
    <PageTransition transition="scale">
      <div className="min-h-screen" style={{ background: '#111111', color: '#f5f5f5', fontFamily: 'Barlow, sans-serif' }}>
        <nav className="sticky top-0 z-30 bg-[#111]/90 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="text-[#ff6b2b]" size={22} />
              <span style={{ fontFamily: 'Exo 2, sans-serif' }} className="text-lg font-bold tracking-wider">VOLTREX</span>
            </div>
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm cursor-pointer transition-colors ${activeTab === tab ? 'bg-[#ff6b2b]/10 text-[#ff6b2b] font-medium' : 'text-zinc-500 hover:text-white'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'Explore' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* 3D Hero */}
              <div className="h-[65vh] rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a1a1a] to-[#111] border border-white/5 mb-10">
                <Canvas camera={{ position: [5, 2, 5], fov: 35 }}>
                  <ambientLight intensity={0.4} />
                  <spotLight position={[10, 10, 10]} intensity={1} color="#ff6b2b" />
                  <spotLight position={[-10, 5, 5]} intensity={0.5} color="#ffffff" />
                  <CarModel />
                  <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
                  <Environment preset="city" />
                </Canvas>
              </div>
              <div className="text-center mb-16">
                <h2 style={{ fontFamily: 'Exo 2, sans-serif' }} className="text-5xl font-extrabold mb-3">VOLTREX EV-1</h2>
                <p className="text-zinc-500 text-lg">The future of electric performance</p>
                <p className="text-[#ff6b2b] text-3xl font-bold mt-4" style={{ fontFamily: 'Exo 2, sans-serif' }}>From €49,990</p>
              </div>
              <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
                {specs.slice(0, 3).map((s) => (
                  <div key={s.label} className="text-center p-6 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-3xl font-bold text-[#ff6b2b]" style={{ fontFamily: 'Exo 2, sans-serif' }}>{s.value}</p>
                    <p className="text-zinc-500 text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Configure' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Exo 2, sans-serif' }} className="text-3xl font-bold mb-8">Configure Your EV-1</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="aspect-video rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5">
                  <Canvas camera={{ position: [5, 2, 5], fov: 35 }}>
                    <ambientLight intensity={0.4} />
                    <spotLight position={[10, 10, 10]} intensity={1} />
                    <CarModel />
                    <OrbitControls enableZoom={false} />
                    <Environment preset="city" />
                  </Canvas>
                </div>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-sm text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2"><Palette size={16} /> Exterior Color</h3>
                    <div className="flex gap-3">
                      {colors.map((c) => (
                        <button key={c.hex} onClick={() => setSelectedColor(c.hex)}
                          className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer ${selectedColor === c.hex ? 'border-[#ff6b2b] scale-110' : 'border-transparent'}`}
                          style={{ backgroundColor: c.hex }} title={c.name} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm text-zinc-500 uppercase tracking-wider mb-3">Wheel Type</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {['Sport 20"', 'Aero 21"', 'Classic 19"'].map((w) => (
                        <button key={w} className="p-3 rounded-xl bg-white/5 border border-white/10 text-sm hover:border-[#ff6b2b] transition-colors cursor-pointer">{w}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm text-zinc-500 uppercase tracking-wider mb-3">Interior</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Black Leather', 'Tan Leather', 'Grey Alcantara', 'White Vegan'].map((i) => (
                        <button key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 text-sm hover:border-[#ff6b2b] transition-colors cursor-pointer">{i}</button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                    <div>
                      <p className="text-zinc-500 text-sm">Total Price</p>
                      <p className="text-2xl font-bold text-[#ff6b2b]" style={{ fontFamily: 'Exo 2, sans-serif' }}>€54,990</p>
                    </div>
                    <button className="px-8 py-3 bg-[#ff6b2b] text-white rounded-xl font-bold hover:bg-[#e55a1f] transition-colors">Order Now</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Specs' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Exo 2, sans-serif' }} className="text-3xl font-bold mb-8">Technical Specifications</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {specs.map((s) => (
                  <div key={s.label} className="p-6 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-zinc-500 text-sm mb-1">{s.label}</p>
                    <p className="text-xl font-bold">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <img src="https://source.unsplash.com/featured/1600x600/?electric,car,modern" alt="Voltrex" className="w-full rounded-2xl" />
              </div>
            </motion.div>
          )}

          {activeTab === 'Test Drive' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto">
              <h2 style={{ fontFamily: 'Exo 2, sans-serif' }} className="text-3xl font-bold mb-2 text-center">Book a Test Drive</h2>
              <p className="text-zinc-500 text-center mb-8">Experience the EV-1 firsthand</p>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-8 space-y-4">
                <input placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#ff6b2b] text-white placeholder:text-zinc-600" />
                <input placeholder="Email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#ff6b2b] text-white placeholder:text-zinc-600" />
                <input placeholder="Phone" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#ff6b2b] text-white placeholder:text-zinc-600" />
                <input type="date" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#ff6b2b] text-white" />
                <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#ff6b2b] text-white">
                  <option>Select Location</option>
                  <option>Amsterdam Showroom</option>
                  <option>Berlin Center</option>
                  <option>London Docklands</option>
                </select>
                <button className="w-full py-3 bg-[#ff6b2b] text-white rounded-xl font-bold hover:bg-[#e55a1f] transition-colors flex items-center justify-center gap-2">
                  <Calendar size={18} /> Book Test Drive
                </button>
              </div>
            </motion.div>
          )}
        </main>
        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
