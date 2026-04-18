import { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Eye, Users as UsersIcon } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Environment } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

function RoomModel() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.1;
  });
  return (
    <group ref={ref}>
      {/* Floor */}
      <Box args={[4, 0.1, 4]} position={[0, -1, 0]}>
        <meshStandardMaterial color="#d4c5a0" />
      </Box>
      {/* Walls */}
      <Box args={[4, 2.5, 0.1]} position={[0, 0.25, -2]}>
        <meshStandardMaterial color="#f5f0e8" />
      </Box>
      <Box args={[0.1, 2.5, 4]} position={[-2, 0.25, 0]}>
        <meshStandardMaterial color="#ebe6dc" />
      </Box>
      {/* Furniture */}
      <Box args={[1.5, 0.5, 0.8]} position={[0, -0.5, -1.2]}>
        <meshStandardMaterial color="#b8976a" />
      </Box>
      <Box args={[0.6, 0.8, 0.6]} position={[-1.2, -0.3, 0.5]}>
        <meshStandardMaterial color="#8a7a60" />
      </Box>
    </group>
  );
}

const projectsData = [
  { name: 'Villa Serene', cat: 'Residential', img: 'scandinavian,interior,minimal,living' },
  { name: 'Nordic Loft', cat: 'Residential', img: 'loft,minimal,scandinavian,apartment' },
  { name: 'Birch Office', cat: 'Commercial', img: 'office,minimal,scandinavian,workspace' },
  { name: 'Fjord Cabin', cat: 'Residential', img: 'cabin,scandinavian,cozy,winter' },
  { name: 'Hygge Kitchen', cat: 'Kitchen', img: 'kitchen,scandinavian,minimal,modern' },
  { name: 'Atrium House', cat: 'Residential', img: 'modern,house,interior,natural' },
];

const tabs = ['Portfolio', 'Room Viewer', 'About', 'Contact'];

export default function Nordhaus() {
  const [activeTab, setActiveTab] = useState('Portfolio');

  return (
    <PageTransition transition="fade">
      <div className="min-h-screen" style={{ background: '#fafaf8', color: '#2c2c2c', fontFamily: 'Inter, sans-serif' }}>
        <nav className="sticky top-0 z-30 bg-[#fafaf8]/95 backdrop-blur-sm border-b border-[#e8e4dc]">
          <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
            <span style={{ fontFamily: 'Libre Baskerville, serif' }} className="text-lg tracking-wide">NORDHAUS</span>
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`text-sm transition-colors cursor-pointer ${activeTab === tab ? 'text-[#2c2c2c]' : 'text-[#aaa] hover:text-[#2c2c2c]'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-8 py-10">
          {activeTab === 'Portfolio' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="mb-16">
                <h2 style={{ fontFamily: 'Libre Baskerville, serif' }} className="text-5xl leading-tight mb-4">Design that<br />breathes simplicity</h2>
                <p className="text-[#999] max-w-xl">Scandinavian-inspired interiors crafted with natural materials and timeless aesthetics.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projectsData.map((p, i) => (
                  <motion.div key={p.name} className={`group cursor-pointer overflow-hidden rounded-lg relative ${i === 0 || i === 3 ? 'md:col-span-2 h-[50vh]' : 'h-[40vh]'}`}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <img src={`https://source.unsplash.com/featured/1200x800/?${p.img}`} alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white/70 text-xs uppercase tracking-wider">{p.cat}</p>
                      <h3 style={{ fontFamily: 'Libre Baskerville, serif' }} className="text-white text-xl">{p.name}</h3>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Room Viewer' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <h2 style={{ fontFamily: 'Libre Baskerville, serif' }} className="text-3xl mb-2">3D Room Viewer</h2>
              <p className="text-[#999] mb-8">Drag to rotate the model</p>
              <div className="aspect-video max-h-[500px] rounded-2xl overflow-hidden bg-[#f0ece4] border border-[#e8e4dc]">
                <Canvas camera={{ position: [4, 3, 4], fov: 45 }}>
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[5, 5, 5]} intensity={0.8} />
                  <RoomModel />
                  <OrbitControls enableZoom={false} />
                  <Environment preset="apartment" />
                </Canvas>
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto py-12">
              <h2 style={{ fontFamily: 'Libre Baskerville, serif' }} className="text-4xl mb-6">About Nordhaus</h2>
              <p className="text-[#888] text-lg leading-relaxed mb-10">
                Founded in Stockholm in 2008, Nordhaus is a design studio that believes in the power of simplicity. We create spaces that feel like home — warm, functional, and timeless.
              </p>
              <img src="https://source.unsplash.com/featured/1200x600/?scandinavia,studio,design" alt="Studio" className="w-full rounded-lg mb-10" />
              <div className="grid grid-cols-3 gap-6">
                {[{ icon: Home, label: '200+ Projects' }, { icon: Eye, label: '15+ Awards' }, { icon: UsersIcon, label: '30 Designers' }].map((s) => (
                  <div key={s.label} className="text-center p-6 bg-[#f5f0e8] rounded-xl">
                    <s.icon className="mx-auto text-[#b8976a] mb-2" size={28} />
                    <p className="font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Contact' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto py-12">
              <h2 style={{ fontFamily: 'Libre Baskerville, serif' }} className="text-4xl mb-8 text-center">Contact Us</h2>
              <div className="space-y-4">
                <input placeholder="Name" className="w-full px-5 py-3.5 rounded-lg bg-[#f5f0e8] border border-[#e8e4dc] text-sm focus:outline-none focus:ring-1 focus:ring-[#b8976a]" />
                <input placeholder="Email" className="w-full px-5 py-3.5 rounded-lg bg-[#f5f0e8] border border-[#e8e4dc] text-sm focus:outline-none focus:ring-1 focus:ring-[#b8976a]" />
                <textarea placeholder="Tell us about your project" rows={5} className="w-full px-5 py-3.5 rounded-lg bg-[#f5f0e8] border border-[#e8e4dc] text-sm focus:outline-none focus:ring-1 focus:ring-[#b8976a] resize-none" />
                <button className="w-full py-3.5 bg-[#2c2c2c] text-white rounded-lg text-sm font-medium hover:bg-[#444] transition-colors">Send Message</button>
              </div>
            </motion.div>
          )}
        </main>
        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
