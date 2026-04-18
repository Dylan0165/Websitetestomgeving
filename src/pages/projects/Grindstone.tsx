import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, ShoppingCart } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const products = [
  { name: 'Ethiopian Yirgacheffe', cat: 'Single Origin', price: '€16.90', desc: 'Floral, citrus notes with a honey-like sweetness', img: 'coffee,beans,ethiopia' },
  { name: 'Colombian Supremo', cat: 'Single Origin', price: '€14.50', desc: 'Rich caramel, nutty undertones', img: 'coffee,colombia,roasted' },
  { name: 'House Blend', cat: 'Blend', price: '€12.90', desc: 'Balanced, chocolatey, perfect everyday', img: 'coffee,blend,espresso' },
  { name: 'Dark Roast Reserve', cat: 'Blend', price: '€15.50', desc: 'Bold, smoky, full-bodied', img: 'dark,roast,coffee,beans' },
  { name: 'V60 Pour Over Kit', cat: 'Equipment', price: '€34.00', desc: 'Hario V60 ceramic dripper set', img: 'pour-over,coffee,equipment' },
  { name: 'Hand Grinder Pro', cat: 'Equipment', price: '€68.00', desc: 'Precision burr grinder', img: 'coffee,grinder,manual' },
];

const brewSteps = [
  { step: '01', title: 'Grind Fresh', desc: 'Grind beans to medium-fine consistency just before brewing', icon: '⚙️' },
  { step: '02', title: 'Heat Water', desc: 'Bring water to 93°C — just off the boil', icon: '🔥' },
  { step: '03', title: 'Bloom', desc: 'Pour twice the weight of coffee in water, wait 30 seconds', icon: '💧' },
  { step: '04', title: 'Pour Slowly', desc: 'Pour in circular motions, keeping the bed flat', icon: '🌀' },
  { step: '05', title: 'Enjoy', desc: 'Total brew time: 3-4 minutes. Sip and savor.', icon: '☕' },
];

const tabs = ['Shop', 'Brewing Guide', 'Subscription', 'About'];

export default function Grindstone() {
  const [activeTab, setActiveTab] = useState('Shop');
  const [activeCat, setActiveCat] = useState('All');
  const cats = ['All', 'Single Origin', 'Blend', 'Equipment'];
  const filtered = activeCat === 'All' ? products : products.filter(p => p.cat === activeCat);

  return (
    <PageTransition transition="fade">
      <div className="min-h-screen" style={{ background: '#f9f3ed', color: '#2c1810', fontFamily: 'Lato, sans-serif' }}>
        <nav className="sticky top-0 z-30 bg-[#f9f3ed]/95 backdrop-blur-sm border-b border-[#e0d0be]">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coffee className="text-[#b87333]" size={22} />
              <span style={{ fontFamily: 'Abril Fatface, serif' }} className="text-xl text-[#2c1810]">Grindstone</span>
            </div>
            <div className="flex gap-6">
              {tabs.map((t) => (
                <button key={t} onClick={() => setActiveTab(t)} className={`text-sm cursor-pointer transition-colors ${activeTab === t ? 'text-[#b87333] font-semibold' : 'text-[#8a7060] hover:text-[#2c1810]'}`}>{t}</button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-8">
          {activeTab === 'Shop' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="relative h-[50vh] rounded-2xl overflow-hidden mb-10">
                <img src="https://source.unsplash.com/featured/1600x900/?coffee,barista,cafe" alt="Coffee" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2c1810]/80 to-transparent" />
                <div className="absolute left-10 top-1/2 -translate-y-1/2">
                  <h2 style={{ fontFamily: 'Abril Fatface, serif' }} className="text-5xl text-white mb-4">Craft Coffee,<br />Delivered</h2>
                  <p className="text-white/70 mb-6">Small-batch roasted beans from the world's finest farms</p>
                </div>
              </div>
              <div className="flex gap-4 mb-8">
                {cats.map((c) => (
                  <button key={c} onClick={() => setActiveCat(c)} className={`px-4 py-1.5 rounded-full text-sm cursor-pointer border transition-all ${activeCat === c ? 'bg-[#2c1810] text-white border-[#2c1810]' : 'border-[#d0c0ae] text-[#8a7060] hover:border-[#2c1810]'}`}>{c}</button>
                ))}
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p, i) => (
                  <motion.div key={p.name} className="bg-white rounded-xl overflow-hidden shadow-sm group cursor-pointer" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <div className="h-48 overflow-hidden"><img src={`https://source.unsplash.com/featured/500x400/?${p.img}`} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                    <div className="p-4">
                      <p className="text-xs text-[#b87333] uppercase tracking-wider">{p.cat}</p>
                      <h3 className="font-bold mt-1">{p.name}</h3>
                      <p className="text-[#8a7060] text-sm mt-1">{p.desc}</p>
                      <div className="flex justify-between items-center mt-3">
                        <span className="font-bold text-[#b87333]">{p.price}</span>
                        <button className="p-2 rounded-lg bg-[#2c1810] text-white"><ShoppingCart size={14} /></button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Brewing Guide' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Abril Fatface, serif' }} className="text-4xl text-center mb-2">The Perfect Pour Over</h2>
              <p className="text-center text-[#8a7060] mb-12">Follow these steps for cafe-quality coffee at home</p>
              <div className="max-w-2xl mx-auto space-y-6">
                {brewSteps.map((s, i) => (
                  <motion.div key={s.step} className="flex gap-6 items-start" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}>
                    <div className="text-4xl">{s.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs text-[#b87333] font-mono">{s.step}</span>
                        <h3 className="font-bold text-lg">{s.title}</h3>
                      </div>
                      <p className="text-[#8a7060]">{s.desc}</p>
                      {i < brewSteps.length - 1 && <div className="w-px h-8 bg-[#d0c0ae] ml-0 mt-3" />}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Subscription' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto text-center py-8">
              <h2 style={{ fontFamily: 'Abril Fatface, serif' }} className="text-4xl mb-4">Coffee Club</h2>
              <p className="text-[#8a7060] mb-10">Fresh roasted coffee delivered to your door monthly</p>
              {[{ name: 'Explorer', price: '€19/mo', desc: '250g single origin, rotating selection' },
                { name: 'Enthusiast', price: '€34/mo', desc: '500g + brewing tips card' },
                { name: 'Connoisseur', price: '€54/mo', desc: '1kg + exclusive micro-lot access' },
              ].map((t) => (
                <div key={t.name} className="bg-white rounded-xl p-6 mb-4 text-left flex justify-between items-center shadow-sm">
                  <div><h3 className="font-bold">{t.name}</h3><p className="text-sm text-[#8a7060]">{t.desc}</p></div>
                  <div className="text-right"><p className="font-bold text-[#b87333] text-lg">{t.price}</p><button className="mt-1 text-xs text-[#2c1810] underline cursor-pointer">Subscribe</button></div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto text-center py-12">
              <h2 style={{ fontFamily: 'Abril Fatface, serif' }} className="text-4xl mb-6">Our Story</h2>
              <p className="text-[#8a7060] text-lg leading-relaxed mb-8">Since 2015, Grindstone has been sourcing, roasting, and delivering specialty coffee with a commitment to quality and sustainability. Every bean tells a story.</p>
              <img src="https://source.unsplash.com/featured/1200x600/?coffee,roasting,artisan" alt="Roastery" className="w-full rounded-2xl" />
            </motion.div>
          )}
        </main>
        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
