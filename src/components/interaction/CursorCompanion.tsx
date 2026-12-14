import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CursorCompanion: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(0, { stiffness: 105, damping: 20, mass: 0.65 });
  const y = useSpring(0, { stiffness: 105, damping: 20, mass: 0.65 });
  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    const move = (event: MouseEvent) => { x.set(event.clientX + 18); y.set(event.clientY + 18); };
    window.addEventListener('mousemove', move);
    return () => { media.removeEventListener('change', update); window.removeEventListener('mousemove', move); };
  }, [x, y]);
  if (!enabled) return null;
  return <motion.div aria-hidden="true" style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-12 w-12 items-center justify-center md:flex">
    <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 19C10 17 5 23 7 35C8 41 13 44 18 42L23 28Z" fill="#98623D" stroke="#4B3026" strokeWidth="2" />
      <path d="M46 19C54 17 59 23 57 35C56 41 51 44 46 42L41 28Z" fill="#98623D" stroke="#4B3026" strokeWidth="2" />
      <path d="M32 10C19 10 13 21 14 37C15 49 23 56 32 56C41 56 49 49 50 37C51 21 45 10 32 10Z" fill="#D9AA74" stroke="#4B3026" strokeWidth="2" />
      <path d="M25 39C25 33 29 31 32 31C35 31 39 33 39 39V46C39 51 36 54 32 54C28 54 25 51 25 46Z" fill="#F4DFC0" />
      <circle cx="24" cy="30" r="2" fill="#29241F" /><circle cx="40" cy="30" r="2" fill="#29241F" />
      <path d="M28 40C28 37 36 37 36 40C36 42 34 44 32 44C30 44 28 42 28 40Z" fill="#29241F" />
      <path d="M32 44V47M32 47C30 49 28 49 26 47M32 47C34 49 36 49 38 47" stroke="#4B3026" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  </motion.div>;
};

export default CursorCompanion;
