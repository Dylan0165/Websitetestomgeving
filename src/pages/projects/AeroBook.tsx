import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, MapPin, CheckCircle } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const results = [
  { airline: 'SkyWings', from: 'AMS', to: 'LHR', dep: '08:30', arr: '09:15', duration: '1h 45m', price: '€89', stops: 'Direct' },
  { airline: 'EuroJet', from: 'AMS', to: 'LHR', dep: '11:00', arr: '11:50', duration: '1h 50m', price: '€105', stops: 'Direct' },
  { airline: 'Atlantic Air', from: 'AMS', to: 'LHR', dep: '14:20', arr: '15:30', duration: '2h 10m', price: '€67', stops: '1 Stop' },
  { airline: 'NordWind', from: 'AMS', to: 'LHR', dep: '17:45', arr: '18:40', duration: '1h 55m', price: '€134', stops: 'Direct' },
];

const seatRows = Array.from({ length: 20 }, (_, i) => i + 1);
const seatCols = ['A', 'B', 'C', '', 'D', 'E', 'F'];

const tabs = ['Search', 'Results', 'Seat Selection', 'Confirmation'];

export default function AeroBook() {
  const [activeTab, setActiveTab] = useState('Search');
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const occupied = ['3A', '3B', '5D', '7E', '7F', '10C', '12A', '15B', '15D'];

  return (
    <PageTransition transition="slideY">
      <div className="min-h-screen" style={{ background: '#ffffff', color: '#1e293b', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        <nav className="sticky top-0 z-30 bg-white border-b border-slate-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plane className="text-sky-500" size={22} />
              <span className="text-lg font-bold text-slate-800">AeroBook</span>
            </div>
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm cursor-pointer transition-colors ${activeTab === tab ? 'bg-sky-50 text-sky-600 font-medium' : 'text-slate-400 hover:text-slate-600'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-8">
          {activeTab === 'Search' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto mt-16">
              <h2 className="text-4xl font-bold text-center mb-2">Find Your Flight</h2>
              <p className="text-slate-400 text-center mb-10">Search from 450+ airlines worldwide</p>
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">From</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                      <input placeholder="Amsterdam" className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">To</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                      <input placeholder="London" className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Date</label>
                    <input type="date" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Passengers</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                      <option>1</option><option>2</option><option>3</option><option>4</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Class</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                      <option>Economy</option><option>Business</option><option>First</option>
                    </select>
                  </div>
                </div>
                <button onClick={() => setActiveTab('Results')} className="w-full py-3 bg-sky-500 text-white rounded-xl font-semibold hover:bg-sky-600 transition-colors">
                  Search Flights
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'Results' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold mb-6">Available Flights</h2>
              <div className="space-y-3">
                {results.map((r, i) => (
                  <motion.div key={i} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    onClick={() => setActiveTab('Seat Selection')}>
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center">
                        <Plane className="text-sky-500" size={20} />
                      </div>
                      <div>
                        <p className="font-semibold">{r.airline}</p>
                        <p className="text-slate-400 text-xs">{r.stops}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-mono font-bold">{r.dep}</p>
                      <p className="text-xs text-slate-400">{r.from}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-slate-400">{r.duration}</p>
                      <div className="w-24 h-px bg-slate-200 my-1" />
                    </div>
                    <div className="text-center">
                      <p className="font-mono font-bold">{r.arr}</p>
                      <p className="text-xs text-slate-400">{r.to}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sky-600 font-bold text-xl">{r.price}</p>
                      <p className="text-xs text-slate-400">per person</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Seat Selection' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Select Your Seat</h2>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                {/* Plane nose */}
                <div className="w-24 h-12 mx-auto bg-slate-100 rounded-t-full mb-4" />
                {/* Seat grid */}
                <div className="space-y-1">
                  {seatRows.map((row) => (
                    <div key={row} className="flex items-center justify-center gap-1">
                      {seatCols.map((col, ci) => {
                        if (col === '') return <div key={ci} className="w-8" />;
                        const seatId = `${row}${col}`;
                        const isOccupied = occupied.includes(seatId);
                        const isSelected = selectedSeat === seatId;
                        return (
                          <button key={ci}
                            onClick={() => !isOccupied && setSelectedSeat(seatId)}
                            disabled={isOccupied}
                            className={`w-7 h-7 rounded text-[10px] font-mono transition-all cursor-pointer ${
                              isOccupied ? 'bg-slate-200 text-slate-400 cursor-not-allowed' :
                              isSelected ? 'bg-sky-500 text-white' :
                              'bg-sky-50 text-sky-600 hover:bg-sky-100'
                            }`}>
                            {col}
                          </button>
                        );
                      })}
                      <span className="w-6 text-center text-[10px] text-slate-400">{row}</span>
                    </div>
                  ))}
                </div>
                {selectedSeat && (
                  <div className="mt-6 text-center">
                    <p className="text-sm text-slate-500">Selected: <strong className="text-sky-600">{selectedSeat}</strong></p>
                    <button onClick={() => setActiveTab('Confirmation')} className="mt-3 px-8 py-2.5 bg-sky-500 text-white rounded-xl text-sm font-semibold hover:bg-sky-600 transition-colors">
                      Confirm Seat
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'Confirmation' && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto mt-16 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}>
                <CheckCircle className="mx-auto text-emerald-500 mb-4" size={64} />
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
              <p className="text-slate-400 mb-8">Your flight has been booked successfully</p>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-left">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-slate-400">Route</p><p className="font-semibold">AMS → LHR</p></div>
                  <div><p className="text-slate-400">Date</p><p className="font-semibold">Apr 25, 2026</p></div>
                  <div><p className="text-slate-400">Seat</p><p className="font-semibold">{selectedSeat || '12A'}</p></div>
                  <div><p className="text-slate-400">Class</p><p className="font-semibold">Economy</p></div>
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
