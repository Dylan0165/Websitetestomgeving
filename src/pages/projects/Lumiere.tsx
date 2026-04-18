import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Grid3X3, ChevronRight } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const categories = ['All', 'Dresses', 'Bags', 'Shoes', 'Accessories'];
const products = [
  { id: 1, name: 'Silk Noir Gown', cat: 'Dresses', price: '€2,450', img: 'fashion,dress,black,luxury' },
  { id: 2, name: 'Le Petit Clutch', cat: 'Bags', price: '€890', img: 'luxury,handbag,leather' },
  { id: 3, name: 'Velvet Stilettos', cat: 'Shoes', price: '€1,120', img: 'luxury,shoes,heels' },
  { id: 4, name: 'Gold Chain Necklace', cat: 'Accessories', price: '€560', img: 'gold,necklace,jewelry' },
  { id: 5, name: 'Ivory Cashmere', cat: 'Dresses', price: '€1,890', img: 'fashion,cashmere,elegant' },
  { id: 6, name: 'Tote Parisienne', cat: 'Bags', price: '€1,340', img: 'tote,bag,fashion,luxury' },
  { id: 7, name: 'Satin Wrap Dress', cat: 'Dresses', price: '€1,650', img: 'satin,dress,fashion' },
  { id: 8, name: 'Pearl Drop Earrings', cat: 'Accessories', price: '€320', img: 'pearl,earrings,jewelry' },
];

const tabs = ['Collection', 'New Arrivals', 'About', 'Contact'];

export default function Lumiere() {
  const [activeTab, setActiveTab] = useState('Collection');
  const [activeCat, setActiveCat] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState('M');

  const filtered = activeCat === 'All' ? products : products.filter(p => p.cat === activeCat);
  const detail = products.find(p => p.id === selectedProduct);

  return (
    <PageTransition transition="fade">
      <div className="min-h-screen" style={{ background: '#faf8f5', color: '#1a1a1a', fontFamily: 'Inter, sans-serif' }}>
        {/* Nav */}
        <nav className="sticky top-0 z-30 backdrop-blur-xl bg-[#faf8f5]/90 border-b border-[#e5e0d8]">
          <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-2xl tracking-[0.15em] text-[#1a1a1a]">LUMIÈRE</h1>
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => { setActiveTab(tab); setSelectedProduct(null); }}
                  className={`text-sm tracking-wider uppercase transition-colors cursor-pointer ${activeTab === tab ? 'text-[#1a1a1a]' : 'text-[#999] hover:text-[#1a1a1a]'}`}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Heart size={18} className="text-[#999] cursor-pointer hover:text-[#1a1a1a]" />
              <ShoppingBag size={18} className="text-[#999] cursor-pointer hover:text-[#1a1a1a]" />
            </div>
          </div>
        </nav>

        {!selectedProduct && activeTab === 'Collection' && (
          <>
            {/* Hero */}
            <motion.div className="relative h-[70vh] overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <img src="https://source.unsplash.com/featured/1600x900/?luxury,fashion,haute-couture" alt="Lumière" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f5] via-[#faf8f5]/40 to-transparent" />
              <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 max-w-lg">
                <motion.p className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase mb-3" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                  Spring / Summer 2026
                </motion.p>
                <motion.h2 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-5xl md:text-6xl text-[#1a1a1a] leading-tight mb-6"
                  initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                  Elegance Redefined
                </motion.h2>
                <motion.button className="px-8 py-3 bg-[#1a1a1a] text-[#faf8f5] text-sm tracking-widest uppercase hover:bg-[#333] transition-colors"
                  initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
                  Explore Collection
                </motion.button>
              </div>
            </motion.div>

            {/* Filter */}
            <div className="max-w-7xl mx-auto px-8 py-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-6">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => setActiveCat(cat)}
                      className={`text-sm tracking-wider uppercase cursor-pointer transition-colors pb-1 ${activeCat === cat ? 'text-[#1a1a1a] border-b border-[#1a1a1a]' : 'text-[#999] hover:text-[#1a1a1a]'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
                <Grid3X3 size={18} className="text-[#999]" />
              </div>

              {/* Products */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {filtered.map((product, i) => (
                  <motion.div key={product.id} className="group cursor-pointer"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    onClick={() => setSelectedProduct(product.id)}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-3">
                      <img src={`https://source.unsplash.com/featured/600x800/?${product.img}`} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart size={18} className="text-white drop-shadow-lg" />
                      </div>
                    </div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-lg">{product.name}</h3>
                    <p className="text-[#c9a96e] text-sm">{product.price}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedProduct && detail && (
          <motion.div className="max-w-7xl mx-auto px-8 py-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <button onClick={() => setSelectedProduct(null)} className="text-sm text-[#999] mb-6 flex items-center gap-1 cursor-pointer hover:text-[#1a1a1a]">
              ← Back to Collection
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img src={`https://source.unsplash.com/featured/800x1000/?${detail.img}`} alt={detail.name} className="w-full h-full object-cover" />
              </div>
              <div className="py-8">
                <p className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase mb-2">{detail.cat}</p>
                <h2 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-4xl mb-2">{detail.name}</h2>
                <p className="text-[#c9a96e] text-2xl mb-8" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{detail.price}</p>
                <p className="text-[#666] leading-relaxed mb-8">
                  Crafted with the finest materials and meticulous attention to detail, this piece embodies the essence of modern luxury. Each item is handmade by our artisans in Milan.
                </p>
                <div className="mb-8">
                  <p className="text-sm uppercase tracking-wider mb-3">Size</p>
                  <div className="flex gap-3">
                    {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                      <button key={size} onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-sm border text-sm cursor-pointer transition-all ${selectedSize === size ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]' : 'border-[#ddd] hover:border-[#1a1a1a]'}`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <button className="w-full py-4 bg-[#1a1a1a] text-[#faf8f5] text-sm tracking-widest uppercase hover:bg-[#333] transition-colors flex items-center justify-center gap-2">
                  <ShoppingBag size={16} /> Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'New Arrivals' && (
          <motion.div className="max-w-7xl mx-auto px-8 py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-5xl text-center mb-12">New Arrivals</h2>
            <div className="grid grid-cols-3 gap-4">
              {products.slice(0, 3).map((p, i) => (
                <motion.div key={p.id} className="aspect-[3/4] relative overflow-hidden cursor-pointer group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}>
                  <img src={`https://source.unsplash.com/featured/600x800/?${p.img}&sig=new${i}`} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute bottom-6 left-6">
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-white text-2xl">{p.name}</h3>
                    <p className="text-white/70">{p.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'About' && (
          <motion.div className="max-w-3xl mx-auto px-8 py-20 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-5xl mb-6">Our Story</h2>
            <p className="text-[#666] text-lg leading-relaxed mb-8">
              Since 1947, Lumière has been at the forefront of haute couture. Founded in Paris by Madame Éloise Fontaine, the house continues to push the boundaries of elegance and craftsmanship.
            </p>
            <img src="https://source.unsplash.com/featured/1200x600/?paris,fashion,atelier" alt="Atelier" className="w-full rounded-sm" />
          </motion.div>
        )}

        {activeTab === 'Contact' && (
          <motion.div className="max-w-xl mx-auto px-8 py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-4xl text-center mb-8">Get in Touch</h2>
            <div className="space-y-4">
              <input placeholder="Name" className="w-full px-4 py-3 border border-[#ddd] bg-transparent text-sm focus:outline-none focus:border-[#1a1a1a]" />
              <input placeholder="Email" className="w-full px-4 py-3 border border-[#ddd] bg-transparent text-sm focus:outline-none focus:border-[#1a1a1a]" />
              <textarea placeholder="Message" rows={5} className="w-full px-4 py-3 border border-[#ddd] bg-transparent text-sm focus:outline-none focus:border-[#1a1a1a] resize-none" />
              <button className="w-full py-3 bg-[#1a1a1a] text-[#faf8f5] text-sm tracking-widest uppercase flex items-center justify-center gap-2">
                Send <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
