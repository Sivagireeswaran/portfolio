import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Briefcase } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-sky-300/35 bg-white/80 text-slate-900 backdrop-blur-md dark:border-cyan-200/10 dark:bg-slate-950/85 dark:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-slate-900 dark:text-white font-bold text-xl">
              <Briefcase className="h-6 w-6 text-sky-600 dark:text-cyan-300" />
              <span> Siva's Portfolio</span>
            </Link>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              Building AI-native products and full-stack systems with measurable business impact.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/sivagireeswaran"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sivagireeswaran-s/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              {/* <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a> */}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">About</Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Web Development</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">UI/UX Design</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Brand Strategy</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Digital Marketing</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-200 transition-colors">Content Creation</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300">
              <li>Email: sivasath287@gmail.com</li>
              <li>Location: Chennai, TN</li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-4 rounded-xl border border-sky-300/60 bg-sky-600 px-4 py-2 font-medium text-white transition-colors hover:bg-sky-700 dark:border-cyan-200/30 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-sky-300/35 pt-8 text-center text-sm text-slate-600 dark:border-cyan-200/10 dark:text-slate-300">
          <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
