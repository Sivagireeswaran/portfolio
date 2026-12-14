import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const CurrentlyWorkingOn: React.FC = () => (
  <section className="py-16 sm:py-20" aria-labelledby="currently-working-title">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid gap-7 border-t rule pt-8 md:grid-cols-[.3fr_1fr]">
        <div className="flex items-start gap-3">
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <p className="eyebrow">Currently working on</p>
        </div>
        <div>
          <h2 id="currently-working-title" className="text-ink max-w-3xl text-2xl font-semibold leading-snug sm:text-4xl">Production GenAI and backend systems at LTIMindtree.</h2>
          <p className="body-copy mt-5 max-w-2xl">Working across intelligent workflows, cloud infrastructure, and the engineering needed to make AI useful in real products.</p>
          <Link to="/portfolio" className="editorial-link mt-7">More about my work <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </div>
  </section>
);

export default CurrentlyWorkingOn;
