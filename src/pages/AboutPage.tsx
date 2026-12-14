import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SkillSet from '../components/home/SkillSet';

const experience = [
  ['2025 — Present', 'LTIMindtree', 'Software Engineer, GenAI', 'Production vision workflows, AWS infrastructure and internal AI services.'],
  ['2025', 'NYX AI', 'Generative AI Intern', 'Text-to-SQL, conversational interfaces and workflow automation.'],
  ['2024 — 2025', 'SCM Cube Technologies', 'Software Developer Intern', 'Enterprise monitoring, HRMS and database synchronization.'],
  ['2024', 'VKCI Groups', 'Prompt Engineer Intern', 'Prompt workflows and retrieval augmented generation.'],
];

const certifications = [
  ['AWS Certified AI Practitioner', 'Amazon Web Services'],
  ['AWS Academy Graduate — Cloud Architecting', 'AWS Academy'],
  ['Virtual Collaboration & Communication', 'IBM'],
];

const achievements = [
  ['Google Developer Student Clubs', 'Marketing & PR Lead at Amrita Vishwa Vidyapeetham.'],
  ['Tantrotsav ’24', 'Helped organize a national technology festival with 1,500+ participants.'],
  ['Rajyapuraskar Award', 'State-level recognition from Bharat Scouts & Guides.'],
];

const AboutPage: React.FC = () => <><Helmet><title>About | Sivagireeswaran S.</title><meta name="description" content="Meet Sivagireeswaran S., a generative AI and backend engineer based in Chennai." /></Helmet>
  <div className="page-shell"><div className="container mx-auto px-4 sm:px-6">
    <p className="eyebrow">About / The engineer behind the work</p>
    <h1 className="display-title mt-7 max-w-4xl">Curious by nature. <span className="text-accent">Practical by design.</span></h1>
    <div className="mt-16 grid gap-12 border-t rule pt-12 md:grid-cols-[.7fr_1fr]">
      <img src="/imagee.jpg" alt="Illustration of a developer working at a laptop" className="aspect-[4/5] w-full max-w-sm rounded-xl object-cover" />
      <div className="space-y-6">
        <p className="body-copy text-xl">I’m Sivagireeswaran, a computer science graduate and engineer based in Chennai. I enjoy the point where a hard technical problem becomes a simple, useful product.</p>
        <p className="body-copy">My work spans AI agents, retrieval, computer vision, APIs and cloud services. I care about response time, reliability and the people who use what I build.</p>
        <p className="body-copy">I graduated in Computer Science Engineering from Amrita Vishwa Vidyapeetham in 2025. I’ve worked across product and enterprise settings, from experimentation through deployment.</p>
        <a href="/S_Sivagireeswaran_Resume.pdf" download="S_Sivagireeswaran_Resume.pdf" className="editorial-link">Download my resume <ArrowUpRight size={18} /></a>
      </div>
    </div>

    <section className="mt-28">
      <p className="eyebrow">Experience</p><h2 className="section-title my-8">Where I’ve built.</h2>
      <div className="border-t rule">{experience.map(([date, company, role, detail]) => <div key={company} className="grid gap-3 border-b rule py-8 md:grid-cols-[.25fr_.35fr_1fr]"><span className="text-muted text-sm">{date}</span><strong className="text-ink">{company}</strong><div><h3 className="text-ink text-lg font-semibold">{role}</h3><p className="body-copy mt-2">{detail}</p></div></div>)}</div>
    </section>

    <section className="mt-28 border-t rule pt-12">
      <p className="eyebrow">Publication / IEEE CICT 2024</p>
      <h2 className="section-title mt-5 max-w-3xl">Two-stage Classification of Offensive Meme Content and Analysis</h2>
      <p className="body-copy mt-6 max-w-3xl">Research combining visual and textual signals to classify offensive meme content. The published two-stage approach reports 83% accuracy.</p>
      <a href="https://doi.org/10.1109/CICT64037.2024.10899719" target="_blank" rel="noopener noreferrer" className="editorial-link mt-6">Read the publication <ArrowUpRight size={18} /></a>
    </section>

    <section className="mt-28 grid gap-12 lg:grid-cols-2">
      <div><p className="eyebrow">Achievements</p><h2 className="section-title mt-5">Beyond the code.</h2><div className="mt-8 border-t rule">{achievements.map(([title, detail]) => <div key={title} className="border-b rule py-5"><h3 className="text-ink text-lg font-semibold">{title}</h3><p className="text-muted mt-1 leading-relaxed">{detail}</p></div>)}</div></div>
      <div><p className="eyebrow">Certifications</p><h2 className="section-title mt-5">Always learning.</h2><div className="mt-8 border-t rule">{certifications.map(([title, issuer]) => <div key={title} className="border-b rule py-5"><h3 className="text-ink text-lg font-semibold">{title}</h3><p className="text-muted mt-1 text-sm">{issuer}</p></div>)}</div></div>
    </section>
  </div></div>
  <SkillSet />
  <div className="container mx-auto px-4 pb-24 sm:px-6"><Link to="/portfolio" className="editorial-link">See the work <ArrowUpRight size={18} /></Link></div>
</>;
export default AboutPage;
