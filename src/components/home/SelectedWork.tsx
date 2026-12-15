import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { caseStudyPath } from '../../site';
import { projects } from '../../data/projects';
import AgentArchitecture from '../work/AgentArchitecture';
import ArchitectureVisual from '../work/ArchitectureVisual';
import ProjectCover from '../ProjectCover';

const ids = ['ai-resume-agent', 'text-similarity-api', 'offensive-meme-classification'];
const selected = ids.map(id => projects.find(project => project.id === id)).filter((project): project is NonNullable<typeof project> => !!project);

const SelectedWork: React.FC = () => (
  <section id="selected-work" className="selected-work-section py-24">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="eyebrow">Selected work</p><h2 className="section-title mt-5 max-w-xl">Built to solve something.</h2></div>
        <Link to="/portfolio" className="editorial-link">All projects <ArrowUpRight size={18} /></Link>
      </div>

      <article className="mt-12 border-t rule pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_.9fr]">
          <div>
            <p className="eyebrow">Featured system · Computer vision</p>
            <h3 className="text-ink mt-4 text-3xl font-semibold sm:text-5xl">Multi-Agent Vision Platform</h3>
            <p className="body-copy mt-5">An asynchronous vision workflow with a supervisor and parallel specialist agents, built with AWS Bedrock, LangGraph, FastAPI and DynamoDB.</p>
            <div className="mt-8 flex flex-wrap gap-6 border-t rule pt-6">
              <div><strong className="text-ink block text-2xl">~180s → &lt;60s</strong><span className="text-muted text-sm">processing latency</span></div>
              <div><strong className="text-ink block text-2xl">4,000+</strong><span className="text-muted text-sm">internal users</span></div>
            </div>
            <Link to={caseStudyPath} className="editorial-link mt-7">Read the vision pipeline case study <ArrowUpRight size={18} /></Link>
          </div>
          <ArchitectureVisual />
        </div>
        <div className="mt-10"><AgentArchitecture /></div>
      </article>

      <div className="mt-12 border-t rule">
        {selected.map((project, index) => (
          <Link key={project.id} to={`/portfolio#${project.id}`} className="group grid gap-5 border-b rule py-7 hover:bg-[var(--soft)] md:grid-cols-[.1fr_.42fr_1fr_auto] md:items-center">
            <span className="eyebrow">0{index + 1}</span>
            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-[var(--soft)]"><ProjectCover project={project} /></div>
            <div><p className="eyebrow">{project.role}</p><h3 className="text-ink mt-3 text-2xl font-semibold">{project.title}</h3><p className="text-muted mt-2 line-clamp-2 leading-relaxed">{project.description}</p></div>
            <ArrowUpRight className="text-accent hidden md:block" />
          </Link>
        ))}
      </div>
    </div>
  </section>
);
export default SelectedWork;
