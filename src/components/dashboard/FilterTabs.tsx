import { projectTypes } from '../../data/projects';

interface FilterTabsProps {
  active: string;
  onFilter: (type: string) => void;
}

export default function FilterTabs({ active, onFilter }: FilterTabsProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {projectTypes.map((type) => (
        <button
          key={type}
          onClick={() => onFilter(type)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border ${
            active === type
              ? 'bg-white text-black border-white shadow-lg shadow-white/10'
              : 'bg-white/[0.04] text-zinc-400 border-white/[0.06] hover:bg-white/[0.08] hover:text-zinc-200 hover:border-white/10'
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
