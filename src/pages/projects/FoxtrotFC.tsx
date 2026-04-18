import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, ShoppingBag, ChevronDown } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const squad = [
  { name: 'Marcus Sterling', pos: 'Forward', num: 9, nat: 'England' },
  { name: 'Alejandro Reyes', pos: 'Midfielder', num: 10, nat: 'Spain' },
  { name: 'Kofi Mensah', pos: 'Defender', num: 4, nat: 'Ghana' },
  { name: 'Lars Eriksen', pos: 'Goalkeeper', num: 1, nat: 'Denmark' },
  { name: 'Jean-Pierre Dubois', pos: 'Midfielder', num: 8, nat: 'France' },
  { name: 'Yuki Tanaka', pos: 'Forward', num: 11, nat: 'Japan' },
  { name: 'Bruno Oliveira', pos: 'Defender', num: 5, nat: 'Brazil' },
  { name: 'Ahmed Hassan', pos: 'Midfielder', num: 6, nat: 'Egypt' },
];

const fixtures = [
  { home: 'Foxtrot FC', away: 'Red Lions', date: 'Sat, Apr 20', score: '3 - 1', comp: 'Premier League' },
  { home: 'Blue City', away: 'Foxtrot FC', date: 'Wed, Apr 24', score: '1 - 2', comp: 'Champions League' },
  { home: 'Foxtrot FC', away: 'Northern United', date: 'Sat, Apr 27', score: '2 - 0', comp: 'Premier League' },
  { home: 'Royal Athletic', away: 'Foxtrot FC', date: 'Tue, Apr 30', score: '0 - 0', comp: 'FA Cup' },
  { home: 'Foxtrot FC', away: 'Coastal FC', date: 'Sat, May 3', score: null, comp: 'Premier League' },
];

const transfers = [
  'BREAKING: Foxtrot FC eye €40M move for midfielder Paulo Santos',
  'Lars Eriksen signs new 5-year contract extension',
  'Youth academy prospect Kai Williams called up to first team',
  'Summer transfer window: 3 targets identified by management',
];

const tabs = ['Squads', 'Fixtures', 'Results', 'Club', 'Shop'];
const squadTabs = ['Men', 'Women', 'U21', 'U18'];

export default function FoxtrotFC() {
  const [activeTab, setActiveTab] = useState('Squads');
  const [activeSquad, setActiveSquad] = useState('Men');
  const [showDropdown, setShowDropdown] = useState<string | null>(null);

  return (
    <PageTransition transition="slideY">
      <div className="min-h-screen" style={{ background: '#0b2818', color: '#f0f0e8', fontFamily: 'Lato, sans-serif' }}>
        {/* Hero */}
        <div className="relative h-[50vh] overflow-hidden">
          <img src="https://source.unsplash.com/featured/1600x900/?football,stadium" alt="Stadium" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b2818] via-[#0b2818]/60 to-transparent" />
          <div className="absolute bottom-10 left-0 right-0 text-center">
            <h1 style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-7xl text-white tracking-wider">FOXTROT FC</h1>
            <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mt-2">Est. 1892 — Glory Through Unity</p>
          </div>
          {/* Transfer ticker */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#d4af37] text-[#0b2818] py-1.5 overflow-hidden">
            <motion.div
              className="flex gap-16 whitespace-nowrap text-xs font-bold"
              animate={{ x: [0, -2000] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              {[...transfers, ...transfers].map((t, i) => (
                <span key={i}>⚽ {t}</span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Nav */}
        <nav className="sticky top-0 z-30 bg-[#0d3020] border-b border-[#d4af37]/20">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-2 py-3">
              <Trophy className="text-[#d4af37]" size={20} />
              <span style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-lg tracking-wider">FOXTROT FC</span>
            </div>
            <div className="flex">
              {tabs.map((tab) => (
                <div key={tab} className="relative"
                  onMouseEnter={() => tab === 'Squads' ? setShowDropdown('Squads') : null}
                  onMouseLeave={() => setShowDropdown(null)}>
                  <button
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-4 text-sm font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                      activeTab === tab ? 'text-[#d4af37] border-b-2 border-[#d4af37]' : 'text-[#8aad8c] hover:text-white'
                    }`}
                  >
                    {tab}
                    {tab === 'Squads' && <ChevronDown size={14} />}
                  </button>
                  {tab === 'Squads' && showDropdown === 'Squads' && (
                    <div className="absolute top-full left-0 bg-[#0d3020] border border-[#d4af37]/20 rounded-b-lg overflow-hidden min-w-[150px] shadow-xl z-50">
                      {squadTabs.map((st) => (
                        <button key={st} onClick={() => { setActiveSquad(st); setActiveTab('Squads'); setShowDropdown(null); }}
                          className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-[#d4af37]/10 transition-colors cursor-pointer ${activeSquad === st ? 'text-[#d4af37]' : 'text-[#8aad8c]'}`}>
                          {st}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-10">
          {activeTab === 'Squads' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-4xl mb-2">{activeSquad}'s Squad</h2>
              <p className="text-[#8aad8c] mb-8">2025/26 Season</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {squad.map((player, i) => (
                  <motion.div key={player.name} className="group rounded-xl overflow-hidden bg-[#0d3020] border border-[#d4af37]/10 hover:border-[#d4af37]/40 transition-all"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <div className="relative h-48 overflow-hidden">
                      <img src={`https://source.unsplash.com/featured/400x500/?soccer,player,athlete&sig=${i}`} alt={player.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-[#d4af37] text-[#0b2818] w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                        {player.num}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-white">{player.name}</h3>
                      <p className="text-[#8aad8c] text-sm">{player.pos}</p>
                      <p className="text-[#d4af37] text-xs mt-1">{player.nat}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {(activeTab === 'Fixtures' || activeTab === 'Results') && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-4xl mb-8">Fixtures & Results</h2>
              <div className="space-y-3">
                {fixtures.map((f, i) => (
                  <div key={i} className="rounded-xl bg-[#0d3020] border border-[#d4af37]/10 p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Calendar className="text-[#8aad8c]" size={16} />
                      <span className="text-sm text-[#8aad8c] w-28">{f.date}</span>
                      <span className="text-white font-medium">{f.home}</span>
                    </div>
                    <div className="px-4 py-1 bg-[#d4af37]/10 rounded-lg">
                      <span style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-[#d4af37] text-xl tracking-wider">
                        {f.score || 'TBD'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-white font-medium">{f.away}</span>
                      <span className="text-xs px-2 py-0.5 bg-[#d4af37]/10 text-[#d4af37] rounded-full">{f.comp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Club' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto text-center py-12">
              <h2 style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-5xl mb-4">The Club</h2>
              <p className="text-[#8aad8c] text-lg leading-relaxed mb-10">
                Founded in 1892, Foxtrot FC has been a cornerstone of English football. With a rich history of triumphs and a passionate global fanbase, the club continues to pursue excellence on and off the pitch.
              </p>
              <img src="https://source.unsplash.com/featured/1200x600/?football,team" alt="Team" className="w-full rounded-2xl mb-8" />
              <div className="grid grid-cols-3 gap-6">
                {[{ label: 'Trophies', value: '47' }, { label: 'Founded', value: '1892' }, { label: 'Capacity', value: '76,000' }].map((s) => (
                  <div key={s.label} className="rounded-xl bg-[#0d3020] border border-[#d4af37]/10 p-5">
                    <p style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-[#d4af37] text-4xl">{s.value}</p>
                    <p className="text-[#8aad8c] text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Shop' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: 'Bebas Neue, sans-serif' }} className="text-4xl mb-8">Official Shop</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Home Kit 2025/26', price: '£85', img: 'jersey,football,green' },
                  { name: 'Away Kit 2025/26', price: '£85', img: 'sports,kit,white' },
                  { name: 'Training Top', price: '£55', img: 'sportswear,training' },
                  { name: 'Official Scarf', price: '£22', img: 'scarf,sports,football' },
                  { name: 'Club Cap', price: '£18', img: 'cap,sports' },
                  { name: 'Match Ball', price: '£30', img: 'football,ball' },
                ].map((item) => (
                  <div key={item.name} className="rounded-xl overflow-hidden bg-[#0d3020] border border-[#d4af37]/10 group">
                    <div className="h-48 overflow-hidden">
                      <img src={`https://source.unsplash.com/featured/400x300/?${item.img}`} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4 flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-white">{item.name}</h3>
                        <p className="text-[#d4af37] font-bold">{item.price}</p>
                      </div>
                      <button className="p-2 rounded-lg bg-[#d4af37] text-[#0b2818]"><ShoppingBag size={18} /></button>
                    </div>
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
