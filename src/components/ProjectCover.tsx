import React from 'react';
import { Project } from '../types';

interface ProjectCoverProps {
  project: Project;
  detail?: boolean;
}

const ProjectCover: React.FC<ProjectCoverProps> = ({ project, detail = false }) => {
  if (detail) {
    return <div className="flex h-full w-full items-center justify-center bg-[var(--soft)] p-3 sm:p-6">
      <img
        src={project.images[0] || project.thumbnail}
        alt={project.title}
        className={`max-h-full max-w-full object-contain ${project.id === 'portfolio-website' ? 'w-auto' : ''}`}
        style={project.id === 'portfolio-website' ? { maxWidth: 293, maxHeight: 172 } : undefined}
      />
    </div>;
  }

  const category = project.status === 'Concept' ? 'Product concept' : project.tags[0] || 'Engineering';
  const monogram = project.title.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();

  return <div
    role="img"
    aria-label={`Illustrative cover for ${project.title}`}
    className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#17372e] p-5 text-[#f2f8f2] sm:p-7"
  >
    <div aria-hidden="true" className="pointer-events-none absolute -right-[15%] -top-[50%] aspect-square w-[85%] rounded-full border-[1.5rem] border-[#76b996]/25" />
    <div aria-hidden="true" className="pointer-events-none absolute -right-[4%] -top-[20%] aspect-square w-[54%] rounded-full border border-[#a8d7b6]/40" />
    <div aria-hidden="true" className="pointer-events-none absolute bottom-[18%] right-[18%] h-3 w-3 rounded-full bg-[#a8d7b6]" />
    <div className="relative flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[.18em] sm:text-xs">
      <span>SG / WORK</span><span className="truncate text-[#b8dac3]">{category}</span>
    </div>
    <div className="relative">
      <span aria-hidden="true" className={`font-display font-semibold leading-none tracking-[-.08em] text-[#a8d7b6] ${detail ? 'text-8xl' : 'text-5xl sm:text-6xl'}`}>{monogram}</span>
      <div className="mt-4 h-px w-14 bg-[#a8d7b6]" />
      <p className={`mt-3 max-w-[85%] font-display font-semibold leading-tight ${detail ? 'text-xl sm:text-3xl' : 'text-sm sm:text-lg'}`}>{project.title}</p>
    </div>
  </div>;
};

export default ProjectCover;
