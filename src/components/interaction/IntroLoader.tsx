import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const greetings = ['Hello', 'Bonjour', 'Hola', 'Ciao', 'Namaste', 'வணக்கம்'];

const IntroLoader: React.FC = () => {
  const reduced = useReducedMotion();
  // Render the page normally on the server; play the intro after hydration.
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) { setVisible(false); return; }
    setVisible(true);
    const interval = window.setInterval(() => setIndex(i => Math.min(i + 1, greetings.length - 1)), 1000);
    const timeout = window.setTimeout(() => setVisible(false), 6000);
    return () => { window.clearInterval(interval); window.clearTimeout(timeout); };
  }, [reduced]);

  return <AnimatePresence>{visible && <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, y: '-6%' }} transition={{ duration: 0.55 }} className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
    <div className="text-center" aria-hidden="true">
      <p className="eyebrow mb-5">Sivagireeswaran S</p>
      <AnimatePresence mode="wait"><motion.p key={index} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }} className="text-5xl font-semibold sm:text-7xl">{greetings[index]}</motion.p></AnimatePresence>
    </div>
  </motion.div>}</AnimatePresence>;
};

export default IntroLoader;
