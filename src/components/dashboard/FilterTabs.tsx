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
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border ${
            active === type
              ? 'bg-white text-black border-white'
              : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white'
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
