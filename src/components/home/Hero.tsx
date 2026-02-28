import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BrainCircuit, Briefcase, ChevronDown, Code2 } from 'lucide-react';
import Button from '../ui/Button';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('featured-projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Parallax based on scroll
  const { scrollY } = useScroll();
  const yOrb1 = useTransform(scrollY, [0, 600], [0, -60]);
  const yOrb2 = useTransform(scrollY, [0, 600], [0, 40]);
  const yOrb3 = useTransform(scrollY, [0, 600], [0, -30]);

  return (
    <div className="relative flex min-h-screen items-center overflow-hidden bg-[linear-gradient(125deg,#f5faff_0%,#e8f3ff_45%,#ecf7ff_100%)] dark:bg-[linear-gradient(125deg,#020617_0%,#0a1938_45%,#0b2b52_100%)]">
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(14,116,144,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(14,116,144,0.08)_1px,transparent_1px)] [background-size:48px_48px] dark:opacity-35 dark:[background-image:linear-gradient(rgba(125,211,252,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.07)_1px,transparent_1px)]" />
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ y: -20, opacity: 0.2 }}
          animate={{ y: [-20, 10, -20], opacity: 0.25 }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
          style={{ y: yOrb1 }}
          className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <motion.div
          initial={{ y: 0, opacity: 0.2 }}
          animate={{ y: [0, -15, 0], opacity: 0.25 }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut', delay: 0.6 }}
          style={{ y: yOrb2 }}
          className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl"
        />
        <motion.div
          initial={{ y: 10, opacity: 0.2 }}
          animate={{ y: [10, -10, 10], opacity: 0.25 }}
          transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut', delay: 0.3 }}
          style={{ y: yOrb3 }}
          className="absolute bottom-20 right-1/4 h-44 w-44 rounded-full bg-teal-300/20 blur-3xl"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid min-h-[70vh] items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-sky-100/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-sky-800 dark:border-cyan-300/40 dark:bg-cyan-100/10 dark:text-cyan-100">
              <Briefcase className="h-4 w-4" />
              Open to Full-Time AI and Full-Stack Roles
            </div>

            <h1 className="mb-6 max-w-2xl text-4xl font-extrabold leading-[1.06] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Building Product-Ready
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-300 to-teal-200 bg-clip-text text-transparent">
                AI Experiences
              </span>
              <span className="mt-2 block">That Solve Real Problems</span>
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
              I design and ship end-to-end systems across React, Python, NLP, and deployment pipelines.
              From applied ML prototypes to polished user interfaces, I focus on measurable outcomes.
            </p>

            <div className="mb-9 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-sky-300/40 bg-white/70 px-4 py-2 text-slate-800 dark:border-white/20 dark:bg-white/10 dark:text-slate-100">
                Full-Stack Delivery
              </span>
              <span className="rounded-full border border-sky-300/40 bg-white/70 px-4 py-2 text-slate-800 dark:border-white/20 dark:bg-white/10 dark:text-slate-100">
                NLP and Deep Learning
              </span>
              <span className="rounded-full border border-sky-300/40 bg-white/70 px-4 py-2 text-slate-800 dark:border-white/20 dark:bg-white/10 dark:text-slate-100">
                Business Impact
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                to="/portfolio"
                size="lg"
                className="border border-sky-300/60 bg-sky-600 text-white shadow-lg shadow-sky-500/25 hover:bg-sky-700 dark:border-cyan-300/40 dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyan-500/30 dark:hover:bg-cyan-400"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                View Projects
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="border-sky-500/70 text-sky-700 hover:bg-sky-100 dark:border-cyan-300/70 dark:text-cyan-100 dark:hover:bg-cyan-200/10"
              >
                Let&apos;s Work Together
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-cyan-300/35 to-blue-500/25 blur-xl" />
            <div className="relative rounded-[2rem] border border-sky-300/40 bg-white/75 p-3 shadow-[0_24px_80px_rgba(2,132,199,0.18)] backdrop-blur-xl dark:border-cyan-200/25 dark:bg-slate-900/70 dark:shadow-[0_24px_80px_rgba(2,132,199,0.26)]">
              <img
                src="/ai_agent.png"
                alt="AI product showcase"
                className="h-full w-full rounded-[1.3rem] border border-cyan-200/20 object-cover"
              />
            </div>
            <div className="absolute -left-6 top-8 hidden rounded-2xl border border-sky-300/40 bg-white/80 px-4 py-3 text-slate-800 backdrop-blur-md dark:border-white/20 dark:bg-slate-900/85 dark:text-slate-100 md:block">
              <div className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wider text-sky-700 dark:text-cyan-200">
                <BrainCircuit className="h-4 w-4" />
                Core Focus
              </div>
              <p className="text-sm font-semibold">AI product engineering</p>
            </div>
            <div className="absolute -bottom-6 right-0 hidden rounded-2xl border border-sky-300/40 bg-white/80 px-4 py-3 text-slate-800 backdrop-blur-md dark:border-white/20 dark:bg-slate-900/85 dark:text-slate-100 md:block">
              <div className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wider text-sky-700 dark:text-teal-200">
                <Code2 className="h-4 w-4" />
                Delivery Style
              </div>
              <p className="text-sm font-semibold">Build, measure, improve</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        >
          <button
            onClick={scrollToProjects}
            className="flex flex-col items-center text-slate-600 transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200"
            aria-label="Scroll down"
          >
            <span className="mb-2 text-sm">Scroll Down</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ChevronDown className="h-6 w-6" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
