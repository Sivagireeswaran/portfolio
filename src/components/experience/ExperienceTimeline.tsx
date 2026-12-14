import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
const roles=[['2025 — Present','LTIMindtree','GenAI and backend systems'],['2025','NYX AI','Text-to-SQL and AI experiences'],['2024 — 2025','SCM Cube Technologies','Enterprise software and data systems']];
const ExperienceTimeline:React.FC=()=> <section className="border-t rule py-24"><div className="container mx-auto px-4 sm:px-6"><p className="eyebrow">Experience</p><h2 className="section-title mt-5">From prototypes to production.</h2><div className="mt-12 border-t rule">{roles.map(([date,company,detail])=><div key={company} className="grid gap-3 border-b rule py-6 sm:grid-cols-[.25fr_.35fr_1fr]"><span className="text-muted text-sm">{date}</span><strong className="text-ink">{company}</strong><span className="text-muted">{detail}</span></div>)}</div><Link to="/about" className="editorial-link mt-9">More about me <ArrowUpRight size={18}/></Link></div></section>;
export default ExperienceTimeline;
