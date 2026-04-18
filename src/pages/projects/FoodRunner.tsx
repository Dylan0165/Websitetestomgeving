import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Search, Star, Clock, ShoppingCart, Plus, Minus, Percent, Bike } from 'lucide-react';

const tabs = ['Order', 'Restaurants', 'Cart', 'Promotions'];

const categories = ['All', 'Pizza', 'Sushi', 'Burgers', 'Thai', 'Mexican', 'Healthy'];

const restaurants = [
  { name: 'Bella Napoli', cuisine: 'Pizza', rating: 4.8, time: '25-35 min', delivery: 'Free', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=300&fit=crop', featured: true },
  { name: 'Sakura Roll', cuisine: 'Sushi', rating: 4.9, time: '30-40 min', delivery: '$2.99', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=300&fit=crop', featured: false },
  { name: 'Stack House', cuisine: 'Burgers', rating: 4.6, time: '20-30 min', delivery: 'Free', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=300&fit=crop', featured: true },
  { name: 'Thai Orchid', cuisine: 'Thai', rating: 4.7, time: '35-45 min', delivery: '$1.99', img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=500&h=300&fit=crop', featured: false },
  { name: 'El Fuego', cuisine: 'Mexican', rating: 4.5, time: '25-35 min', delivery: 'Free', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=300&fit=crop', featured: false },
  { name: 'Green Bowl', cuisine: 'Healthy', rating: 4.8, time: '20-30 min', delivery: '$1.49', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop', featured: true },
];

const menuItems = [
  { name: 'Margherita Pizza', restaurant: 'Bella Napoli', price: 14.99, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop' },
  { name: 'Dragon Roll', restaurant: 'Sakura Roll', price: 16.99, img: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=300&h=200&fit=crop' },
  { name: 'Classic Smash Burger', restaurant: 'Stack House', price: 12.49, img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300&h=200&fit=crop' },
  { name: 'Pad Thai', restaurant: 'Thai Orchid', price: 13.99, img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=300&h=200&fit=crop' },
  { name: 'Burrito Bowl', restaurant: 'El Fuego', price: 11.99, img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop' },
  { name: 'Açai Power Bowl', restaurant: 'Green Bowl', price: 10.99, img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300&h=200&fit=crop' },
];

const promotions = [
  { title: 'Free Delivery Weekend', desc: 'Order $20+ and get free delivery on all restaurants this Saturday & Sunday.', code: 'FREEDEL', discount: 'Free Delivery', color: '#22c55e' },
  { title: '30% Off First Order', desc: 'New to FoodRunner? Enjoy 30% off your very first order.', code: 'WELCOME30', discount: '30% Off', color: '#8b5cf6' },
  { title: 'Buy 1 Get 1 Free', desc: 'Select items from Bella Napoli and Stack House are BOGO this week.', code: 'BOGO2026', discount: 'BOGO', color: '#ef4444' },
  { title: 'Lunch Special', desc: 'Order between 11AM-2PM and save $5 on orders over $15.', code: 'LUNCH5', discount: '$5 Off', color: '#0ea5e9' },
];

export default function FoodRunner() {
  const [activeTab, setActiveTab] = useState('Order');
  const [catFilter, setCatFilter] = useState('All');
  const [cart, setCart] = useState<{ name: string; price: number; qty: number }[]>([]);

  const filteredRestaurants = catFilter === 'All' ? restaurants : restaurants.filter(r => r.cuisine === catFilter);

  const addToCart = (name: string, price: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === name);
      if (existing) return prev.map(item => item.name === name ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { name, price, qty: 1 }];
    });
  };

  const updateQty = (name: string, delta: number) => {
    setCart(prev => prev.map(item => item.name === name ? { ...item, qty: Math.max(0, item.qty + delta) } : item).filter(item => item.qty > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <PageTransition transition="slideY">
      <div style={{ background: '#ffffff', color: '#1f2937', fontFamily: "'Open Sans', sans-serif", minHeight: '100vh' }}>
        {/* Nav */}
        <nav style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bike size={24} color="#22c55e" />
              <h1 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 24, fontWeight: 700, margin: 0 }}>Food<span style={{ color: '#22c55e' }}>Runner</span></h1>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: '8px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  fontFamily: "'Poppins', sans-serif", fontSize: 14, fontWeight: 600,
                  background: activeTab === tab ? '#22c55e' : 'transparent',
                  color: activeTab === tab ? '#fff' : '#888', transition: 'all 0.2s',
                }}>
                  {tab}
                  {tab === 'Cart' && cart.length > 0 && (
                    <span style={{ marginLeft: 6, background: '#ef4444', color: '#fff', borderRadius: '50%', width: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>{cart.length}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', padding: '48px 24px', textAlign: 'center' }}>
          <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            style={{ fontFamily: "'Poppins', sans-serif", fontSize: 40, fontWeight: 700, margin: '0 0 12px' }}>
            Craving something <span style={{ color: '#22c55e' }}>delicious</span>?
          </motion.h2>
          <motion.p initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ color: '#666', fontSize: 16, marginBottom: 24 }}>Delivery in 30 minutes or less</motion.p>
          <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ maxWidth: 500, margin: '0 auto', position: 'relative' }}>
            <Search size={20} color="#999" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
            <input placeholder="Search restaurants or dishes..." style={{
              width: '100%', padding: '14px 16px 14px 48px', borderRadius: 12, border: '2px solid #e5e7eb', fontSize: 15,
              fontFamily: 'inherit', boxSizing: 'border-box', outline: 'none',
            }} />
          </motion.div>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
          {activeTab === 'Order' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 24, marginBottom: 24 }}>Popular Right Now</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                {menuItems.map((item, i) => (
                  <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #f0f0f0' }}>
                    <img src={item.img} alt={item.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
                    <div style={{ padding: 16 }}>
                      <h4 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, margin: '0 0 4px' }}>{item.name}</h4>
                      <p style={{ color: '#999', fontSize: 13, margin: '0 0 12px' }}>{item.restaurant}</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 700, color: '#22c55e', fontSize: 18 }}>${item.price}</span>
                        <motion.button onClick={() => addToCart(item.name, item.price)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, border: 'none', background: '#22c55e', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                          <Plus size={14} /> Add
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Restaurants' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setCatFilter(cat)} style={{
                    padding: '6px 16px', borderRadius: 20, border: catFilter === cat ? '2px solid #22c55e' : '1px solid #e5e7eb',
                    background: catFilter === cat ? '#f0fdf4' : '#fff', color: catFilter === cat ? '#22c55e' : '#666', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  }}>{cat}</button>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                {filteredRestaurants.map((r, i) => (
                  <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #f0f0f0', cursor: 'pointer' }}>
                    <div style={{ position: 'relative' }}>
                      <img src={r.img} alt={r.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                      {r.featured && <div style={{ position: 'absolute', top: 12, left: 12, background: '#22c55e', color: '#fff', padding: '2px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>Featured</div>}
                    </div>
                    <div style={{ padding: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <h4 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, margin: '0 0 4px' }}>{r.name}</h4>
                          <p style={{ color: '#999', fontSize: 13, margin: 0 }}>{r.cuisine}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#f0fdf4', padding: '4px 8px', borderRadius: 6 }}>
                          <Star size={14} color="#22c55e" fill="#22c55e" /><span style={{ fontSize: 13, fontWeight: 700, color: '#22c55e' }}>{r.rating}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 13, color: '#666' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} />{r.time}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Bike size={14} />{r.delivery}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Cart' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 24, marginBottom: 24 }}>Your Cart</h3>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#999' }}>
                  <ShoppingCart size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
                  <p style={{ fontSize: 16 }}>Your cart is empty</p>
                </div>
              ) : (
                <div style={{ maxWidth: 600 }}>
                  {cart.map(item => (
                    <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #f0f0f0' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: 14, color: '#22c55e', fontWeight: 700 }}>${(item.price * item.qty).toFixed(2)}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <button onClick={() => updateQty(item.name, -1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #ddd', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={14} /></button>
                        <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.name, 1)} style={{ width: 28, height: 28, borderRadius: '50%', border: 'none', background: '#22c55e', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={14} /></button>
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop: 24, padding: 20, background: '#f0fdf4', borderRadius: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span>Subtotal</span><span style={{ fontWeight: 700 }}>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, color: '#666', fontSize: 14 }}>
                      <span>Delivery fee</span><span>$2.99</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid #d1fae5', fontWeight: 700, fontSize: 18 }}>
                      <span>Total</span><span style={{ color: '#22c55e' }}>${(cartTotal + 2.99).toFixed(2)}</span>
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      style={{ width: '100%', marginTop: 16, padding: '14px 0', borderRadius: 10, border: 'none', background: '#22c55e', color: '#fff', fontSize: 16, fontFamily: "'Poppins', sans-serif", fontWeight: 700, cursor: 'pointer' }}>
                      Place Order
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'Promotions' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 24, marginBottom: 24 }}>Active Promotions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                {promotions.map((promo, i) => (
                  <motion.div key={promo.code} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #f0f0f0' }}>
                    <div style={{ background: promo.color, padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Percent size={32} color="#fff" />
                      <span style={{ color: '#fff', fontFamily: "'Poppins', sans-serif", fontSize: 20, fontWeight: 700 }}>{promo.discount}</span>
                    </div>
                    <div style={{ padding: 20 }}>
                      <h4 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 16, margin: '0 0 8px' }}>{promo.title}</h4>
                      <p style={{ color: '#777', fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>{promo.desc}</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <code style={{ background: '#f5f5f5', padding: '4px 12px', borderRadius: 6, fontSize: 14, fontWeight: 700, color: promo.color }}>{promo.code}</code>
                        <button style={{ padding: '6px 14px', borderRadius: 6, border: `1px solid ${promo.color}`, background: 'transparent', color: promo.color, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Apply</button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <BackToDashboard />
      </div>
    </PageTransition>
  );
}
