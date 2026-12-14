import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
const offers=[['AI systems and agents','Practical retrieval and agent workflows built for dependable outcomes.'],['Backend engineering','APIs, data and integrations that make the product reliable.'],['Cloud delivery','Infrastructure and deployment that help software reach real users.']];
const Services:React.FC=()=> <section id="services" className="border-t rule py-24"><div className="container mx-auto px-4 sm:px-6"><p className="eyebrow">Capabilities</p><h2 className="section-title mt-5">How I contribute.</h2><div className="mt-12 border-t rule">{offers.map(([title,copy],i)=><div key={title} className="grid gap-3 border-b rule py-6 sm:grid-cols-[.12fr_.4fr_1fr]"><span className="eyebrow">0{i+1}</span><h3 className="text-ink text-xl font-semibold">{title}</h3><p className="text-muted leading-relaxed">{copy}</p></div>)}</div><Link to="/services" className="editorial-link mt-9">See how I work <ArrowUpRight size={18}/></Link></div></section>;
export default Services;
