import { useState, useMemo } from 'react';
import DashboardNav from '../components/dashboard/DashboardNav';
import FilterTabs from '../components/dashboard/FilterTabs';
import PortfolioGrid from '../components/dashboard/PortfolioGrid';
import BackgroundCanvas from '../components/dashboard/BackgroundCanvas';
import { projects } from '../data/projects';

export default function Dashboard() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchType = filter === 'All' || p.type === filter;
      const matchSearch =
        search === '' ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.client.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchType && matchSearch;
    });
  }, [filter, search]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <BackgroundCanvas />
      <DashboardNav search={search} onSearch={setSearch} />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="font-clash text-4xl font-bold mb-2">Portfolio</h2>
          <p className="text-zinc-500 text-sm mb-6">
            {filtered.length} projects — crafted with precision
          </p>
          <FilterTabs active={filter} onFilter={setFilter} />
        </div>
        <PortfolioGrid projects={filtered} />
      </main>
    </div>
  );
}
