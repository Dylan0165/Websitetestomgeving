import { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, ShoppingCart } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const tiers = [
  { name: 'Weekly Box', price: '€24.99/week', items: '8-10 seasonal items', desc: 'Fresh organic produce delivered every week', popular: false },
  { name: 'Biweekly Box', price: '€39.99/2 weeks', items: '12-15 seasonal items', desc: 'Our most popular option for families', popular: true },
  { name: 'Monthly Box', price: '€69.99/month', items: '20-25 seasonal items', desc: 'Perfect for meal prep enthusiasts', popular: false },
];

const products = [
  { name: 'Heirloom Tomatoes', price: '€4.50', img: 'tomatoes,organic,farm' },
  { name: 'Fresh Basil Bunch', price: '€2.80', img: 'basil,herbs,green' },
  { name: 'Sourdough Bread', price: '€5.20', img: 'sourdough,bread,artisan' },
  { name: 'Free-Range Eggs', price: '€6.00', img: 'eggs,organic,farm' },
  { name: 'Raw Honey Jar', price: '€8.50', img: 'honey,natural,organic' },
  { name: 'Mixed Greens', price: '€3.90', img: 'salad,greens,organic' },
];

const tabs = ['Home', 'Shop', 'Subscriptions', 'About'];

export default function TerraRoots() {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <PageTransition transition="slideX">
      <div className="min-h-screen relative" style={{ background: '#f5f0e8', color: '#2d2a26', fontFamily: 'DM Sans, sans-serif' }}>
        {/* Grain overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

        {/* Nav */}
        <nav className="sticky top-0 z-30 backdrop-blur-xl bg-[#f5f0e8]/90 border-b border-[#d4c5a9]">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="text-[#5a7a42]" size={22} />
              <span style={{ fontFamily: 'Playfair Display, serif' }} className="text-xl font-bold text-[#2d2a26]">Terra Roots</span>
            </div>
            <div className="flex gap-6">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`text-sm transition-colors cursor-pointer ${activeTab === tab ? 'text-[#5a7a42] font-semibold' : 'text-[#8a8070] hover:text-[#2d2a26]'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="relative z-20 max-w-6xl mx-auto px-6 py-8">
          {activeTab === 'Home' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Hero */}
              <div className="relative rounded-3xl overflow-hidden mb-16 h-[60vh]">
                <img src="https://source.unsplash.com/featured/1600x900/?organic,farm,vegetables" alt="Farm" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#f5f0e8]/90 via-[#f5f0e8]/50 to-transparent" />
                <div className="absolute left-10 top-1/2 -translate-y-1/2 max-w-lg">
                  {/* Floating vegetables animation */}
                  <motion.div className="text-6xl mb-4" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>🥕</motion.div>
                  <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-5xl text-[#2d2a26] leading-tight mb-4">
                    Farm-Fresh, <span className="text-[#5a7a42]">Organic</span> Goodness
                  </h2>
                  <p className="text-[#8a8070] text-lg mb-6">Sustainably sourced produce delivered straight from local farms to your doorstep.</p>
                  <button className="px-8 py-3 bg-[#5a7a42] text-white rounded-full text-sm font-semibold hover:bg-[#4a6a32] transition-colors">
                    Start Your Box
                  </button>
                </div>
              </div>

              {/* Featured products */}
              <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-3xl mb-8">Fresh This Week</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-16">
                {products.map((p, i) => (
                  <motion.div key={p.name} className="rounded-2xl overflow-hidden bg-white shadow-sm group cursor-pointer"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <div className="h-48 overflow-hidden">
                      <img src={`https://source.unsplash.com/featured/500x400/?${p.img}`} alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{p.name}</h4>
                        <p className="text-[#c2703e] font-bold text-sm">{p.price}</p>
                      </div>
                      <button className="p-2 rounded-full bg-[#5a7a42] text-white"><ShoppingCart size={16} /></button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* How it works */}
              <div className="text-center mb-16">
                <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-3xl mb-10">How It Works</h3>
                <div className="grid grid-cols-3 gap-8">
                  {[
                    { icon: '🌱', title: 'Pick Your Box', desc: 'Choose your preferred subscription tier' },
                    { icon: '🧺', title: 'We Harvest', desc: 'Fresh produce picked from local organic farms' },
                    { icon: '🚛', title: 'We Deliver', desc: 'Straight to your door, eco-friendly packaging' },
                  ].map((step, i) => (
                    <motion.div key={step.title} className="p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15 }}>
                      <div className="text-5xl mb-4">{step.icon}</div>
                      <h4 className="font-bold mb-2">{step.title}</h4>
                      <p className="text-[#8a8070] text-sm">{step.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Shop' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl mb-8">Our Products</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {[...products, ...products.slice(0, 3)].map((p, i) => (
                  <div key={`${p.name}-${i}`} className="rounded-2xl overflow-hidden bg-white shadow-sm group cursor-pointer">
                    <div className="h-48 overflow-hidden">
                      <img src={`https://source.unsplash.com/featured/500x400/?${p.img}&sig=${i}`} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold">{p.name}</h4>
                      <p className="text-[#c2703e] font-bold text-sm">{p.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Subscriptions' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl text-center mb-4">Subscription Plans</h2>
              <p className="text-center text-[#8a8070] mb-12">Choose the plan that fits your lifestyle</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tiers.map((tier) => (
                  <div key={tier.name} className={`rounded-2xl p-8 ${tier.popular ? 'bg-[#5a7a42] text-white ring-2 ring-[#5a7a42] scale-105' : 'bg-white'}`}>
                    {tier.popular && <span className="text-xs uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full inline-block mb-4">Most Popular</span>}
                    <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-2xl mb-2">{tier.name}</h3>
                    <p className={`text-3xl font-bold mb-2 ${tier.popular ? '' : 'text-[#c2703e]'}`}>{tier.price}</p>
                    <p className={`mb-6 ${tier.popular ? 'text-white/80' : 'text-[#8a8070]'}`}>{tier.items}</p>
                    <p className={`text-sm mb-8 ${tier.popular ? 'text-white/70' : 'text-[#8a8070]'}`}>{tier.desc}</p>
                    <button className={`w-full py-3 rounded-full font-semibold text-sm transition-colors ${tier.popular ? 'bg-white text-[#5a7a42]' : 'bg-[#5a7a42] text-white'}`}>
                      Subscribe Now
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto text-center py-12">
              <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl mb-6">Our Mission</h2>
              <Leaf className="mx-auto text-[#5a7a42] mb-6" size={48} />
              <p className="text-[#8a8070] text-lg leading-relaxed mb-8">
                Terra Roots connects conscious consumers with local organic farmers. We believe that food should be pure, sustainable, and accessible to everyone. Every box we deliver supports regenerative farming practices.
              </p>
              <img src="https://source.unsplash.com/featured/1200x500/?organic,farm,sustainable" alt="Farm" className="w-full rounded-2xl" />
            </motion.div>
          )}
        </main>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
