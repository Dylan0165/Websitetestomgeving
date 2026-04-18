import { useState, useMemo } from 'react';
import DashboardNav from '../components/dashboard/DashboardNav';
import FilterTabs from '../components/dashboard/FilterTabs';
import PortfolioGrid from '../components/dashboard/PortfolioGrid';
import BackgroundCanvas from '../components/dashboard/BackgroundCanvas';
import { projects } from '../data/projects';
import { motion } from 'framer-motion';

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
    <div className="min-h-screen bg-[#060608] text-white">
      <BackgroundCanvas />
      <DashboardNav search={search} onSearch={setSearch} />
      <main className="max-w-[1400px] mx-auto px-6 pt-10 pb-20">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-2 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Portfolio
          </h2>
          <p className="text-zinc-500 text-base mb-6">
            {filtered.length} projects — crafted with precision
          </p>
          <FilterTabs active={filter} onFilter={setFilter} />
        </motion.div>
        <PortfolioGrid projects={filtered} />
      </main>
    </div>
  );
}
