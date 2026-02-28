import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, X } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import { projects } from '../data/projects';
import { Project } from '../types';
import ProjectCard from '../components/portfolio/ProjectCard';

const PortfolioPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['All', ...Array.from(new Set(projects.flatMap((project) => project.tags)))];
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((project) => project.tags.includes(selectedCategory));

  useEffect(() => {
    // Check if there's a hash in the URL to open a specific project
    const hash = window.location.hash.substring(1);
    if (hash) {
      const project = projects.find((p) => p.id === hash);
      if (project) {
        setSelectedProject(project);
      }
    }
  }, []);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    // Update URL hash
    window.history.pushState(null, '', `#${project.id}`);
  };

  const closeProject = () => {
    setSelectedProject(null);
    // Remove hash from URL
    window.history.pushState(null, '', window.location.pathname);
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedProject.images.length);
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? selectedProject.images.length - 1 : prevIndex - 1
      );
    }
  };

  return (
    <>
      <Helmet>
        <title>Portfolio | My Work</title>
        <meta
          name="description"
          content="Explore my portfolio of web development and design projects across various industries."
        />
      </Helmet>

      <div className="page-shell">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="My Portfolio" 
            subtitle="Explore my recent projects and creative work"
            center
          />

          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center mb-12 gap-2">
            {categories.slice(0, 8).map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                onMouseMove={(e) => {
                  const target = e.currentTarget as HTMLDivElement;
                  const rect = target.getBoundingClientRect();
                  const x = e.clientX - rect.left - rect.width / 2;
                  const y = e.clientY - rect.top - rect.height / 2;
                  target.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px)`;
                }}
                onMouseLeave={(e) => {
                  const target = e.currentTarget as HTMLDivElement;
                  target.style.transform = '';
                }}
                className="relative"
              >
                <button
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-sky-600 text-white shadow-md dark:bg-cyan-500 dark:text-slate-950'
                      : 'bg-white/70 text-slate-700 hover:bg-sky-100 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <div key={project.id} onClick={() => openProject(project)} className="cursor-pointer">
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </motion.div>

          {/* Project Modal */}
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm"
                onClick={closeProject}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card max-h-[90vh] w-full max-w-5xl overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative">
                    <div className="relative h-72 overflow-hidden bg-slate-200 sm:h-96 dark:bg-slate-800">
                      <img
                        src={selectedProject.images[currentImageIndex]}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Image Navigation */}
                      {selectedProject.images.length > 1 && (
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                          {selectedProject.images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`h-2 w-2 rounded-full ${
                                currentImageIndex === idx ? 'bg-white' : 'bg-white/50'
                              }`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentImageIndex(idx);
                              }}
                              aria-label={`Go to image ${idx + 1}`}
                            />
                          ))}
                        </div>
                      )}

                      {/* Previous/Next Buttons */}
                      {selectedProject.images.length > 1 && (
                        <>
                          <button
                            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur-sm hover:bg-black/50"
                            onClick={(e) => {
                              e.stopPropagation();
                              prevImage();
                            }}
                            aria-label="Previous image"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur-sm hover:bg-black/50"
                            onClick={(e) => {
                              e.stopPropagation();
                              nextImage();
                            }}
                            aria-label="Next image"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                    
                    <button
                      className="absolute right-4 top-4 rounded-full bg-black/30 p-2 text-white backdrop-blur-sm hover:bg-black/50"
                      onClick={closeProject}
                      aria-label="Close modal"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="p-6 sm:p-8">
                    <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                      {selectedProject.title}
                    </h2>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedProject.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-800 dark:bg-cyan-100/10 dark:text-cyan-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="md:col-span-2">
                        <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Overview</h3>
                        <p className="mb-6 text-slate-700 dark:text-slate-300">{selectedProject.description}</p>
                        
                        <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Objectives</h3>
                        <p className="mb-6 text-slate-700 dark:text-slate-300">{selectedProject.objectives}</p>
                        
                        <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Outcome</h3>
                        <p className="mb-6 text-slate-700 dark:text-slate-300">{selectedProject.outcome}</p>
                        
                        <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Key Features</h3>
                        <ul className="mb-6 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                          {selectedProject.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="rounded-lg border border-sky-300/35 bg-sky-50/70 p-6 dark:border-cyan-200/20 dark:bg-slate-900/70">
                        <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Project Details</h3>
                        
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Client</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{selectedProject.client}</p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Year</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{selectedProject.year}</p>
                          </div>
                          
                          <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Role</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{selectedProject.role}</p>
                          </div>
                          
                          {selectedProject.link && (
                            <div className="pt-2">
                              <Button
                                href={selectedProject.link}
                                external
                                icon={<ExternalLink className="h-4 w-4" />}
                                className="w-full"
                              >
                                Visit Project
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </>
  );
};

export default PortfolioPage;
