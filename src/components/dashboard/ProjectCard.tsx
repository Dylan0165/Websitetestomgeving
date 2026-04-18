import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const sizeClasses: Record<string, string> = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-1 row-span-1 md:col-span-1',
  large: 'col-span-1 md:col-span-2 row-span-1',
  tall: 'col-span-1 row-span-1 md:row-span-2',
  wide: 'col-span-1 md:col-span-2 row-span-1',
};

const hoverVariants: Record<string, any> = {
  lift: { y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' },
  glow: { boxShadow: '0 0 30px rgba(99,102,241,0.4)', y: -4 },
  borderReveal: { boxShadow: '0 0 0 2px rgba(255,255,255,0.3)', y: -4 },
  imageZoom: { y: -4 },
  colorInvert: { y: -4 },
  glitch: { x: [0, -2, 2, -1, 0], y: -4 },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      className={`${sizeClasses[project.cardSize]} group cursor-pointer relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/5`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hoverVariants[project.hoverEffect] || hoverVariants.lift}
      onClick={() => navigate(`/project/${project.slug}`)}
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={`https://source.unsplash.com/featured/800x500/?${project.imageKeywords}`}
          alt={project.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            project.hoverEffect === 'imageZoom' ? 'group-hover:scale-110' : ''
          }`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <span
          className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: project.colorAccent + '22', color: project.colorAccent, border: `1px solid ${project.colorAccent}44` }}
        >
          {project.type}
        </span>
      </div>
      <div className="p-4">
        <h3
          className="text-lg font-bold tracking-tight mb-1"
          style={{ fontFamily: project.fontHeading }}
        >
          {project.name}
        </h3>
        <p className="text-xs text-zinc-400 mb-2">{project.client}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-white/5 rounded-md text-[10px] text-zinc-500">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
