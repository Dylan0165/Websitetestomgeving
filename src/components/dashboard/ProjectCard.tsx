import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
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

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className={`${sizeClasses[project.cardSize]} group cursor-pointer relative overflow-hidden rounded-2xl`}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      onClick={() => navigate(`/project/${project.slug}`)}
      style={{ background: project.colorBg }}
    >
      {/* Image section */}
      <div className={`relative overflow-hidden ${project.cardSize === 'tall' ? 'aspect-[3/4]' : 'aspect-[16/10]'}`}>
        {/* Shimmer placeholder */}
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 animate-pulse" />
        )}
        {/* Gradient fallback if image fails */}
        {imgError && (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${project.colorBg} 0%, ${project.colorAccent}33 100%)`,
            }}
          />
        )}
        <img
          src={project.coverImage}
          alt={project.name}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Type badge */}
        <span
          className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md"
          style={{
            backgroundColor: project.colorAccent + '20',
            color: project.colorAccent,
            border: `1px solid ${project.colorAccent}40`,
          }}
        >
          {project.type}
        </span>

        {/* Arrow icon on hover */}
        <div className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight size={16} className="text-white" />
        </div>

        {/* Bottom content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3
            className="text-white text-xl font-bold tracking-tight mb-1 drop-shadow-lg"
            style={{ fontFamily: project.fontHeading }}
          >
            {project.name}
          </h3>
          <p className="text-white/60 text-sm mb-3">{project.client}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium text-white/70 bg-white/10 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Accent line at bottom */}
      <div
        className="h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: project.colorAccent }}
      />
    </motion.div>
  );
}
