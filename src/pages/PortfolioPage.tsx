import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, X } from 'lucide-react';
import { projects } from '../data/projects';
import { Project } from '../types';
import ProjectCover from '../components/ProjectCover';

const featured = ['ai-resume-agent', 'rag-knowledge-assistant', 'cat-command-center', 'text-similarity-api', 'offensive-meme-classification'];
const ordered = [...featured.map(id => projects.find(project => project.id === id)).filter((project): project is Project => !!project), ...projects.filter(project => !featured.includes(project.id))];
const details = (project: Project) => project.role;

const PortfolioPage: React.FC = () => {
  const [active, setActive] = useState<Project | null>(null);
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) setActive(projects.find(project => project.id === id) || null);
  }, []);
  const close = () => {
    setActive(null);
    window.history.replaceState(null, '', window.location.pathname);
  };
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);
  const open = (project: Project) => {
    setActive(project);
    window.history.replaceState(null, '', '#' + project.id);
  };

  return <><Helmet><title>Work | Sivagireeswaran S.</title><meta name="description" content="AI systems, backend engineering, research, and product concepts by Sivagireeswaran S." /></Helmet>
    <div className="page-shell"><div className="container mx-auto px-4 sm:px-6">
      <p className="eyebrow">Selected work</p>
      <h1 className="display-title mt-7 max-w-4xl">Proof in the <span className="text-accent">products.</span></h1>
      <p className="body-copy mt-8 max-w-2xl">Software, AI systems, research, and concepts. Open a project to see the problem, approach, and result.</p>
      <div className="mt-16 border-t rule">{ordered.map((project, index) => <button type="button" onClick={() => open(project)} key={project.id} className="group grid w-full gap-6 border-b rule py-8 text-left transition-colors hover:bg-[var(--soft)] md:grid-cols-[.12fr_.7fr_1fr_auto] md:items-center">
        <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
        <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[var(--soft)]"><ProjectCover project={project} /></div>
        <div><span className="eyebrow">{details(project)}</span><h2 className="text-ink mt-3 text-2xl font-semibold md:text-3xl">{project.title} {project.status === 'Concept' && <span className="chip align-middle text-sm font-medium">Concept</span>}</h2><p className="text-muted mt-3 line-clamp-2 leading-relaxed">{project.description}</p><p className="text-accent mt-4 text-sm font-semibold">{project.tags.slice(0, 3).join(' · ')}</p></div>
        <ArrowUpRight className="text-accent hidden md:block" />
      </button>)}</div>
    </div></div>
    {active && <div role="presentation" onMouseDown={close} className="fixed inset-0 z-[80] overflow-y-auto bg-black/70 p-3 sm:p-8"><div role="dialog" aria-modal="true" aria-label={active.title} onMouseDown={event => event.stopPropagation()} className="surface mx-auto my-8 max-w-3xl rounded-xl p-6 shadow-2xl sm:p-10">
      <div className="flex items-start justify-between gap-5"><div><p className="eyebrow">{details(active)}</p><h2 className="section-title mt-4">{active.title}</h2>{active.status === 'Concept' && <span className="chip mt-4 inline-block">Concept — proposed, not shipped</span>}</div><button autoFocus onClick={close} aria-label="Close project" className="text-ink rounded-full p-2"><X /></button></div>
      <div className="mt-8 aspect-video w-full overflow-hidden rounded-lg bg-[var(--soft)]"><ProjectCover project={active} detail /></div>
      {active.thumbnail.startsWith('/project-images/') && <p className="text-muted mt-2 text-xs">Illustrative artwork, not a product screenshot</p>}
      <div className="mt-8 space-y-6"><p className="body-copy">{active.description}</p><div><h3 className="text-ink text-xl font-semibold">The goal</h3><p className="body-copy mt-2">{active.objectives}</p></div><div><h3 className="text-ink text-xl font-semibold">{active.status === 'Concept' ? 'Current stage' : 'The result'}</h3><p className="body-copy mt-2">{active.outcome}</p></div><div><h3 className="text-ink text-xl font-semibold">Details</h3><ul className="body-copy mt-2 list-disc space-y-1 pl-5">{active.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div><p className="text-accent text-sm font-semibold">{active.tags.join(' · ')}</p>{active.link && <a href={active.link} target="_blank" rel="noopener noreferrer" className="editorial-link">View {active.paperLink ? 'paper' : 'repository'} <ArrowUpRight size={18} /></a>}</div>
    </div></div>}
  </>;
};
export default PortfolioPage;
