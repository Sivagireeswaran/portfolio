import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import ScrollToTop from './components/utils/ScrollToTop';

import SiteMetadata from './components/SiteMetadata';
import VisionCaseStudy from './pages/VisionCaseStudy';
import { caseStudyPath } from './site';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path={caseStudyPath} element={<VisionCaseStudy />} />
          <Route path="*" element={<div className="page-shell"><div className="container mx-auto px-4"><h1 className="section-title">Page not found</h1><Link to="/" className="editorial-link mt-5">Back to home</Link></div></div>} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider>
      <SiteMetadata />
      <ScrollToTop />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </ThemeProvider>
  );
}

export default App;
