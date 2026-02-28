import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeSwitcher from '../ui/ThemeSwitcher';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-sky-300/35 bg-white/80 shadow-lg shadow-sky-900/10 backdrop-blur-md dark:border-cyan-200/10 dark:bg-slate-950/85 dark:shadow-slate-950/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link
            to="/"
            className="flex items-center space-x-2 text-slate-900 dark:text-cyan-100 font-bold text-xl"
            onClick={closeMenu}
          >
            <Briefcase className="h-6 w-6 text-sky-600 dark:text-cyan-300" />
            <span className="font-display">Siva&apos;s Portfolio</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors duration-300 hover:text-sky-700 dark:hover:text-cyan-200 ${
                    isActive
                      ? 'text-sky-700 dark:text-cyan-300'
                      : 'text-slate-700 dark:text-slate-200'
                  }`
                }
                end
              >
                {link.name}
              </NavLink>
            ))}
            <ThemeSwitcher />
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <ThemeSwitcher />
            <button
              className="text-slate-700 transition-colors hover:text-sky-700 dark:text-slate-200 dark:hover:text-cyan-300"
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute top-full left-0 right-0 z-50 border-b border-sky-300/35 bg-white/90 shadow-lg backdrop-blur-md dark:border-cyan-200/15 dark:bg-slate-950/95 md:hidden"
              >
                <div className="px-4 py-5 space-y-3">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      className={({ isActive }) =>
                        `block rounded py-2 px-4 text-base font-medium transition-colors duration-200 hover:bg-sky-100 hover:text-sky-700 dark:hover:text-cyan-300 dark:hover:bg-cyan-200/10 ${
                          isActive ? 'text-sky-700 dark:text-cyan-300' : 'text-slate-700 dark:text-slate-200'
                        }`
                      }
                      onClick={closeMenu}
                      end
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
