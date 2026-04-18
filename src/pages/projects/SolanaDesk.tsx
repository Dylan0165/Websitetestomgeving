import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import BackToDashboard from '../../components/shared/BackToDashboard';
import PageTransition from '../../components/shared/PageTransition';

const coins = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$67,234.50', change: '+2.4%', up: true },
  { name: 'Ethereum', symbol: 'ETH', price: '$3,456.78', change: '+1.8%', up: true },
  { name: 'Solana', symbol: 'SOL', price: '$145.67', change: '-0.5%', up: false },
  { name: 'Cardano', symbol: 'ADA', price: '$0.82', change: '+3.1%', up: true },
  { name: 'Polkadot', symbol: 'DOT', price: '$12.34', change: '-1.2%', up: false },
];

const orders = [
  { type: 'Buy', pair: 'BTC/USDT', price: '67,234.50', amount: '0.015', total: '$1,008.52' },
  { type: 'Sell', pair: 'ETH/USDT', price: '3,456.78', amount: '0.5', total: '$1,728.39' },
  { type: 'Buy', pair: 'SOL/USDT', price: '145.67', amount: '10', total: '$1,456.70' },
  { type: 'Buy', pair: 'BTC/USDT', price: '66,890.00', amount: '0.02', total: '$1,337.80' },
  { type: 'Sell', pair: 'ADA/USDT', price: '0.82', amount: '5000', total: '$4,100.00' },
];

const tabs = ['Markets', 'Portfolio', 'Trade', 'Wallet'];

export default function SolanaDesk() {
  const [activeTab, setActiveTab] = useState('Markets');

  return (
    <PageTransition transition="slideY">
      <div className="min-h-screen" style={{ background: '#0f172a', color: '#e2e8f0', fontFamily: 'Sora, sans-serif' }}>
        <nav className="sticky top-0 z-30 bg-[#0f172a]/95 backdrop-blur-xl border-b border-[#84cc16]/10">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="text-[#84cc16]" size={22} />
              <span style={{ fontFamily: 'IBM Plex Mono, monospace' }} className="text-lg font-bold tracking-wider text-[#84cc16]">SOLANA DESK</span>
            </div>
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm cursor-pointer transition-colors ${activeTab === tab ? 'bg-[#84cc16]/10 text-[#84cc16]' : 'text-slate-500 hover:text-white'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'Markets' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Price Chart SVG */}
              <div className="rounded-xl bg-[#1e293b] border border-[#84cc16]/10 p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 style={{ fontFamily: 'IBM Plex Mono, monospace' }} className="text-[#84cc16]">BTC/USDT</h3>
                    <p className="text-2xl font-bold text-white">$67,234.50</p>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-sm">+2.4%</span>
                </div>
                <svg viewBox="0 0 800 200" className="w-full">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#84cc16" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#84cc16" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,150 Q40,140 80,130 T160,145 T240,110 T320,125 T400,90 T480,100 T560,70 T640,85 T720,60 T800,50"
                    fill="none" stroke="#84cc16" strokeWidth="2">
                    <animate attributeName="d" dur="3s" repeatCount="indefinite"
                      values="M0,150 Q40,140 80,130 T160,145 T240,110 T320,125 T400,90 T480,100 T560,70 T640,85 T720,60 T800,50;M0,150 Q40,135 80,140 T160,120 T240,130 T320,105 T400,95 T480,110 T560,65 T640,75 T720,55 T800,45;M0,150 Q40,140 80,130 T160,145 T240,110 T320,125 T400,90 T480,100 T560,70 T640,85 T720,60 T800,50" />
                  </path>
                  <path d="M0,150 Q40,140 80,130 T160,145 T240,110 T320,125 T400,90 T480,100 T560,70 T640,85 T720,60 T800,50 L800,200 L0,200 Z"
                    fill="url(#chartGrad)" />
                </svg>
              </div>
              {/* Market Table */}
              <div className="rounded-xl bg-[#1e293b] border border-[#84cc16]/10 overflow-hidden">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-[#84cc16]/10 text-slate-500">
                    <th className="text-left px-6 py-3">Asset</th><th className="text-right px-6 py-3">Price</th><th className="text-right px-6 py-3">Change</th>
                  </tr></thead>
                  <tbody>
                    {coins.map((c) => (
                      <tr key={c.symbol} className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#84cc16]/10 flex items-center justify-center text-xs font-bold text-[#84cc16]">{c.symbol[0]}</div>
                          <div><p className="font-medium text-white">{c.name}</p><p className="text-slate-500 text-xs">{c.symbol}</p></div>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-white">{c.price}</td>
                        <td className="px-6 py-4 text-right">
                          <span className={`flex items-center justify-end gap-1 ${c.up ? 'text-emerald-400' : 'text-red-400'}`}>
                            {c.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{c.change}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Portfolio' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold mb-6">Portfolio Overview</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-xl bg-[#1e293b] border border-[#84cc16]/10 p-6">
                  <p className="text-slate-500 text-sm">Total Balance</p>
                  <p className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>$24,567.89</p>
                  {/* SVG Pie Chart */}
                  <svg viewBox="0 0 200 200" className="w-48 mx-auto">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#84cc16" strokeWidth="30" strokeDasharray="180 320" strokeDashoffset="0" />
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#38bdf8" strokeWidth="30" strokeDasharray="100 400" strokeDashoffset="-180" />
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#f97316" strokeWidth="30" strokeDasharray="60 440" strokeDashoffset="-280" />
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#a855f7" strokeWidth="30" strokeDasharray="60 440" strokeDashoffset="-340" />
                  </svg>
                </div>
                <div className="space-y-3">
                  {coins.slice(0, 4).map((c) => (
                    <div key={c.symbol} className="rounded-xl bg-[#1e293b] border border-[#84cc16]/10 p-4 flex justify-between items-center">
                      <div><p className="font-medium text-white text-sm">{c.symbol}</p><p className="text-slate-500 text-xs">{c.name}</p></div>
                      <p className={`text-sm ${c.up ? 'text-emerald-400' : 'text-red-400'}`}>{c.change}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Trade' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold mb-6">Order Book</h2>
              <div className="rounded-xl bg-[#1e293b] border border-[#84cc16]/10 overflow-hidden">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-[#84cc16]/10 text-slate-500">
                    <th className="text-left px-6 py-3">Type</th><th className="px-6 py-3">Pair</th><th className="px-6 py-3">Price</th><th className="px-6 py-3">Amount</th><th className="text-right px-6 py-3">Total</th>
                  </tr></thead>
                  <tbody>
                    {orders.map((o, i) => (
                      <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                        <td className="px-6 py-3"><span className={`px-2 py-0.5 rounded text-xs ${o.type === 'Buy' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>{o.type}</span></td>
                        <td className="px-6 py-3 font-mono">{o.pair}</td>
                        <td className="px-6 py-3 font-mono">{o.price}</td>
                        <td className="px-6 py-3 font-mono">{o.amount}</td>
                        <td className="px-6 py-3 font-mono text-right">{o.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Wallet' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg mx-auto text-center py-12">
              <Wallet className="mx-auto text-[#84cc16] mb-4" size={64} />
              <h2 className="text-3xl font-bold mb-2">Connect Wallet</h2>
              <p className="text-slate-500 mb-8">Connect your wallet to start trading</p>
              <div className="space-y-3">
                {['MetaMask', 'Phantom', 'WalletConnect', 'Coinbase Wallet'].map((w) => (
                  <button key={w} className="w-full py-3 rounded-xl bg-[#1e293b] border border-[#84cc16]/10 text-white hover:bg-white/10 transition-colors cursor-pointer">{w}</button>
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
