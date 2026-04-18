import { Search } from 'lucide-react';

interface DashboardNavProps {
  search: string;
  onSearch: (value: string) => void;
}

export default function DashboardNav({ search, onSearch }: DashboardNavProps) {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-2xl bg-[#060608]/80 border-b border-white/[0.06]">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-content font-bold text-sm text-white flex items-center justify-center">A</div>
          <h1 className="text-lg font-bold tracking-tight text-white whitespace-nowrap" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            ATELIER<span className="text-indigo-400">.</span>STUDIO
          </h1>
        </div>
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all"
          />
        </div>
      </div>
    </nav>
  );
}
