import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeSwitcher from '../ui/ThemeSwitcher';

const links = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b rule backdrop-blur-xl" style={{ background: 'color-mix(in srgb, var(--paper) 92%, transparent)' }}>
    <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">
      <Link to="/" onClick={() => setOpen(false)} className="text-ink font-display text-lg font-bold tracking-tight">Sivagireeswaran S</Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
        {links.map(link => <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm font-semibold ${isActive ? 'text-accent' : 'text-muted'} hover:text-accent`}>{link.label}</NavLink>)}
        <a href="/S_Sivagireeswaran_Resume.pdf" download="S_Sivagireeswaran_Resume.pdf" className="text-muted text-sm font-semibold hover:text-accent">Resume</a>
        <ThemeSwitcher />
      </nav>
      <div className="flex items-center gap-3 md:hidden">
        <ThemeSwitcher />
        <button onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="text-ink p-2">{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav aria-label="Mobile navigation" className="surface border-t rule px-6 py-5 md:hidden">
      {links.map(link => <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-ink block border-b rule py-3 font-semibold">{link.label}</NavLink>)}
      <a href="/S_Sivagireeswaran_Resume.pdf" download="S_Sivagireeswaran_Resume.pdf" className="text-ink block py-3 font-semibold">Resume</a>
    </nav>}
  </header>;
};

export default Navbar;
