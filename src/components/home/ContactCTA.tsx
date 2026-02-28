import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Button from '../ui/Button';

const ContactCTA: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-cyan-300/15 blur-2xl"></div>
        <div className="absolute -left-20 top-20 h-60 w-60 rounded-full bg-sky-300/15 blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="section-panel mx-auto max-w-3xl p-8 text-center md:p-12"
        >
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Ready to Start Your Next Project?</h2>
          <p className="mb-8 text-lg text-slate-300 md:text-xl">
            Let's work together to create something amazing. Contact me today to discuss your project needs and how I can help bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              to="/contact"
              className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
              size="lg"
            >
              Get in Touch
            </Button>
            <Button
              to="/portfolio"
              variant="outline"
              className="border-cyan-300/70 text-cyan-100 hover:bg-cyan-100/10"
              size="lg"
            >
              View My Work
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
