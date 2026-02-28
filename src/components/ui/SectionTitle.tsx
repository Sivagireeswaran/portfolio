import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  center = false,
  className = '',
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${center ? 'text-center' : ''} ${className}`}
    >
      <div className={`${center ? 'flex flex-col items-center' : ''}`}>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          <span className="heading-gradient">
            {title}
          </span>
        </h2>
      </div>
      {subtitle && (
        <p className="mx-auto max-w-3xl text-lg text-slate-700 dark:text-slate-300">
          {subtitle}
        </p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`mt-4 h-1 w-24 origin-left rounded bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 ${center ? 'mx-auto' : ''}`}
      />
    </motion.div>
  );
};

export default SectionTitle;
