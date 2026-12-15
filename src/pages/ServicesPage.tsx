import React from 'react';
import { Link } from 'react-router-dom';
import Services from '../components/home/Services';
import ContactCTA from '../components/home/ContactCTA';
import { caseStudyPath } from '../site';

const process = [
  ['Understand', 'Map how people work today, where they get stuck, and what a better outcome would look like.'],
  ['Prioritize', 'Define the smallest useful release. Weigh user value against effort, reliability and cost.'],
  ['Build', 'Turn the scope into clear requirements, prototype the workflow and ship in small steps.'],
  ['Improve', 'Measure what changed after launch and use feedback to decide what to improve next.'],
];

const ServicesPage: React.FC = () => (
  <div className="page-shell">
    <div className="container mx-auto px-4 sm:px-6">
      <p className="eyebrow">Services / How I can help</p>
      <h1 className="display-title mt-7 max-w-4xl">Product thinking. <span className="text-accent">Hands-on engineering.</span></h1>
      <p className="body-copy mt-8 max-w-2xl">
        I help turn messy workflows into useful software, from figuring out what to build first to shipping it and measuring whether it helped.
      </p>
      <p className="body-copy mt-4">Based in Chennai, India. Open to remote work worldwide.</p>
    </div>
    <section className="mt-16 border-t rule py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <p className="eyebrow">Product</p>
        <h2 className="section-title mt-5">A product builder’s mindset.</h2>
        <p className="body-copy mt-6 max-w-2xl">
          I start with the person doing the work. I turn their problem into a clear scope, pick what belongs in the first release, and define what to measure once it ships.
        </p>
        <p className="body-copy mt-4 max-w-2xl">
          On a vision platform supporting 4,000+ internal users, I parallelized independent steps to cut processing time from about 180 seconds to under 60.
        </p>
        <Link className="editorial-link mt-8" to={caseStudyPath}>Read the case study</Link>
      </div>
    </section>
    <Services />
    <div className="container mx-auto px-4 sm:px-6">
      <section className="border-t rule py-16">
        <p className="eyebrow">Process</p>
        <h2 className="section-title mt-5">How I take an idea to launch.</h2>
        <div className="mt-10 border-t rule">
          {process.map(([title, copy], i) => (
            <div key={title} className="grid gap-3 border-b rule py-6 sm:grid-cols-[.1fr_.35fr_1fr]">
              <span className="eyebrow">0{i + 1}</span>
              <h3 className="text-ink text-xl font-semibold">{title}</h3>
              <p className="body-copy">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
    <ContactCTA />
  </div>
);

export default ServicesPage;
