import { Search } from 'lucide-react';

interface DashboardNavProps {
  search: string;
  onSearch: (value: string) => void;
}

export default function DashboardNav({ search, onSearch }: DashboardNavProps) {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-xl bg-black/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <h1 className="font-clash text-xl font-bold tracking-tight text-white whitespace-nowrap">
          ATELIER<span className="text-indigo-400">.</span>STUDIO
        </h1>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>
    </nav>
  );
}
