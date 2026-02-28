import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../components/ui/SectionTitle';
import SkillBar, { SkillLevel } from '../components/ui/SkillBar';
import SkillIcon from '../components/ui/SkillIcon';
import { CheckCircle, Calendar, GraduationCap, Briefcase, Award, BookOpen, Mail, MapPin, Download, ExternalLink, Building2, Bot } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [timelineRef, timelineInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  // Spotlight skills aligned with latest resume
  const spotlightSkills: { name: string; level: SkillLevel; score: number; proofLinks?: { label: string; href: string }[] }[] = [
    { name: 'Python', level: 'Expert', score: 93, proofLinks: [ { label: 'Smart Order Router (Portfolio)', href: '/portfolio#blockhouse-sor-backtest' } ] },
    { name: 'YOLOv8', level: 'Advanced', score: 90 },
    { name: 'OpenCV', level: 'Advanced', score: 88 },
    { name: 'Prompt Engineering (zero-shot, few-shot, RAG)', level: 'Advanced', score: 88 },
    { name: 'Text2SQL', level: 'Advanced', score: 86 },
    { name: 'C#', level: 'Advanced', score: 86, proofLinks: [ { label: 'Activity Monitor (Portfolio)', href: '/portfolio#activity-monitor' } ] },
    { name: 'React', level: 'Advanced', score: 82, proofLinks: [ { label: 'HRMS Enhancements (Portfolio)', href: '/portfolio#hrms-enhancements' } ] },
    { name: 'AWS', level: 'Advanced', score: 82 },
  ];

  const skills = [
    'Python', 'C#', 'SQL', 'MySQL', 'HTML/CSS', 'Scala',
    'TensorFlow', 'PyTorch', 'scikit-learn', 'OpenCV', 'Transformers (Hugging Face)', 'Pandas', 'NumPy', 'YOLOv8',
    'OpenAI', 'Claude', 'LLaMA', 'LangChain', 'Langgraph', 'FAISS', 'Text2SQL', 'N8N', 'Claude Code', 'GitHub Copilot', 'MCP (Model Context Protocol)',
    '.NET Core', 'React', 'Angular', 'Flask', 'Apache Tomcat', 'Node.js', 'Express.js', 'RESTful APIs', 'Webhooks',
    'PostgreSQL', 'PostGIS', 'MariaDB', 'Supabase', 'AWS', 'Google Cloud Platform', 'Vector Databases',
    'Git/GitHub', 'VS Code', 'Visual Studio', 'Android Studio', 'Linux'
  ];

  // Structured skills by category for better UX
  const skillCategories: Record<string, string[]> = {
    'Core CS': ['Python', 'C#', 'SQL', 'MySQL', 'HTML/CSS', 'Scala', 'Data Structures & Algorithms', 'OOP', 'Computer Networks'],
    'AI / ML': ['TensorFlow', 'PyTorch', 'scikit-learn', 'OpenCV', 'Transformers (Hugging Face)', 'Pandas', 'NumPy', 'Matplotlib', 'YOLOv8', 'CNN', 'Image Processing', 'Real-time Detection'],
    'LLMs & Prompt': ['OpenAI', 'Claude', 'LLaMA', 'LangChain', 'Langgraph', 'FAISS', 'Vector Databases', 'Text2SQL', 'Voice Models (TTS & STT)', 'N8N', 'Automation Workflows', 'Claude Code', 'GitHub Copilot', 'MCP (Model Context Protocol)'],
    'Frameworks': ['.NET Core', 'React', 'Angular', 'Flask', 'Apache Tomcat', 'Node.js', 'Express.js', 'RESTful APIs', 'Webhooks'],
    'Databases & Cloud': ['PostgreSQL', 'PostGIS', 'MariaDB', 'MySQL', 'Supabase', 'AWS', 'Google Cloud Platform', 'Amazon Web Services'],
    'Program Mgmt': ['Program Scope Definition', 'Goal Setting', 'Success Metrics Design', 'Project Planning', 'Milestone Tracking', 'Technical Documentation', 'Project Documentation', 'Dashboard Creation', 'Progress Reports'],
    'Geospatial': ['ArcGIS', 'QGIS', 'Geospatial Analysis', 'Spatial Data Processing', 'Map Visualization'],
    'Tooling': ['Git/GitHub', 'VS Code', 'Visual Studio', 'Android Studio', 'Linux'],
  };

  const categoryKeys = Object.keys(skillCategories);
  const [activeCategory, setActiveCategory] = React.useState<string>(categoryKeys[0]);
  const [skillSearch, setSkillSearch] = React.useState<string>('');
  const [showAll, setShowAll] = React.useState<boolean>(false);
  const roadmapSkills: string[] = ['Rust', 'Kubernetes', 'MLOps'];

  const experience = [
    {
      title: 'Software Engineer (GenAI)',
      company: 'LTI Mindtree (Chennai, TN)',
      period: 'September 2025 - Present',
      description: (
        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
          <li>Developed a production-ready YOLOv8 object detection pipeline and optimized GPU data flows, reaching 92% detection accuracy.</li>
          <li>Architected a secure MCP server on AWS to streamline internal data exchange and reduce latency by 30%.</li>
          <li>Drove execution for a $500K+ client program through SOW authoring, sprint tracking, and cross-functional delivery coordination.</li>
        </ul>
      ),
    },
    {
      title: 'Generative AI Intern',
      company: 'NYX AI (Remote)',
      period: 'June 2025 - September 2025',
      description: (
        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
          <li>Implemented a Text-to-SQL engine integrating Azure schemas and NLP logic, achieving 95% accuracy for complex database operations.</li>
          <li>Enhanced assistant capabilities with advanced TTS/STT models, improving user engagement by 40%.</li>
          <li>Managed the lifecycle of a sales automation system in n8n Cloud, improving lead tracking by 60% and automating executive dashboards.</li>
        </ul>
      ),
    },
    {
      title: 'Software Developer Intern',
      company: 'SCM Cube Technologies (Chennai, TN)',
      period: 'November 2024 - May 2025',
      description: (
        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
          <li>Engineered an enterprise-grade Activity Monitor in C#, .NET, and MySQL deployed across 30+ systems, reducing downtime by 25%.</li>
          <li>Revamped HRMS workflows and UI across 10+ modules using Angular and React, increasing data accessibility by 40%.</li>
          <li>Built a cross-platform replication system between SQL Server and MySQL with reliable synchronization and automated exchange.</li>
        </ul>
      ),
    },
    {
      title: 'Prompt Engineer Intern',
      company: 'VKCI Groups (Remote)',
      period: 'April 2024 - October 2024',
      description: (
        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
          <li>Refined 100+ prompts for ChatGPT, LLaMA, and Claude, improving output quality and precision by 35%.</li>
          <li>Co-developed a RAG pipeline using FAISS and LangChain, reducing irrelevant responses by 40%.</li>
        </ul>
      ),
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science Engineering',
      institution: 'Amrita Vishwa Vidyapeetham, Chennai, Tamil Nadu',
      year: 'Oct 2021 - May 2025',
      description: ''
    }
  ];

  const publications = [
    {
      title: 'Advancing Offensive Meme Classification through BERT and VGG-19',
      date: 'Jan 2025 – Present',
      description: 'Researching multimodal offensive meme classification, leveraging BERT for text analysis and VGG-19 for image processing.'
    },
    {
      title: 'Two-stage Classification of Offensive Meme Content and Analysis',
      date: 'Sep 2024',
      description: (
        <>
          Published research on a two-stage classification approach integrating deep learning for content moderation. Achieved 83% accuracy for offensive content.<br />
          <span className="block mt-2 text-xs text-gray-600 dark:text-gray-400">
            DOI: <a href="https://doi.org/10.1109/CICT64037.2024.10899719" target="_blank" rel="noopener noreferrer" className="underline text-amber-700 hover:text-amber-800 dark:hover:text-amber-300">10.1109/CICT64037.2024.10899719</a> — IEEE Xplore: <a href="https://ieeexplore.ieee.org/document/10823312" target="_blank" rel="noopener noreferrer" className="underline text-amber-700 hover:text-amber-800 dark:hover:text-amber-300">ieeexplore.ieee.org/document/10823312</a>
          </span>
        </>
      )
    }
  ];

  const certifications = [
    'AWS Academy Graduate – Cloud Architecting',
    'IBM – Virtual Collaboration & Communication',
    'Rajyapuraskar Award – Bharat Scouts & Guides'
  ];

  const extracurriculars = [
    {
      title: "Tantrotsav'24 Organizer",
      org: 'Amrita Vishwa Vidyapeetham',
      period: 'Mar 2024',
      description: 'Orchestrated a national-level tech fest, managing 1500+ participants and leading cross-functional coordination.'
    },
    {
      title: 'Google Developers Students Club – Marketing & PR Lead',
      org: 'Amrita Vishwa Vidyapeetham',
      period: 'Aug 2023 – Jul 2024',
      description: 'Pioneered the GDSC Marketing and PR Lead role, improving brand presence by 25% and driving a 40% increase in student involvement.'
    },
    {
      title: 'Bharat Scouts & Guides – Rajyapuraskar Awardee',
      org: 'Bharat Scouts & Guides',
      period: 'Jul 2015 – Present',
      description: 'Earned the highest state-level recognition for Scouts and Guides for exemplary performance in service and discipline.'
    }
  ];

  const timelineItems = [
    { year: '2021', title: 'B.Tech CSE', org: 'Amrita Vishwa Vidyapeetham', desc: 'Started Computer Science Engineering program.', icon: <GraduationCap className="h-5 w-5 text-amber-700 dark:text-amber-300" /> },
    { year: '2024', title: 'Prompt Engineer Intern', org: 'VKCI Groups', desc: 'Built prompt workflows and RAG pipelines for LLM apps.', icon: <Bot className="h-5 w-5 text-amber-700 dark:text-amber-300" /> },
    { year: '2024', title: 'Software Developer Intern', org: 'SCM Cube Technologies', desc: 'Delivered Activity Monitor and HRMS platform improvements.', icon: <Briefcase className="h-5 w-5 text-amber-700 dark:text-amber-300" /> },
    { year: '2025', title: 'Generative AI Intern', org: 'NYX AI', desc: 'Shipped Text-to-SQL, TTS/STT, and n8n automation systems.', icon: <Bot className="h-5 w-5 text-amber-700 dark:text-amber-300" /> },
    { year: 'Present', title: 'Software Engineer (GenAI)', org: 'LTI Mindtree', desc: 'Production YOLOv8 pipeline, AWS MCP server, and program delivery.', icon: <Building2 className="h-5 w-5 text-amber-700 dark:text-amber-300" /> },
  ];

  return (
    <>
      <Helmet>
        <title>About | Sivagireeswaran S</title>
        <meta name="description" content="Sivagireeswaran S - Software Developer, ML Researcher, and Tech Enthusiast." />
      </Helmet>

      <div className="page-shell">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="About Me" center />

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 rotate-3 rounded-2xl bg-gradient-to-br from-amber-300/25 to-zinc-700/15"></div>
                <img
                  src="/imagee.jpg"
                  alt="Sivagireeswaran S portrait"
                  className="relative z-10 w-full rounded-2xl border border-amber-300/25 shadow-2xl transition-transform duration-300 hover:scale-105"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h2 className="mb-3 text-4xl font-bold text-slate-900 dark:text-white">Sivagireeswaran S</h2>
                <h3 className="mb-4 text-xl font-semibold text-amber-700 dark:text-amber-200">Software Developer | ML Researcher</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-slate-700 dark:text-slate-300">
                  <MapPin className="mr-3 h-5 w-5 text-amber-400" /> 
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
                <div className="flex items-center text-slate-700 dark:text-slate-300">
                  <Mail className="mr-3 h-5 w-5 text-amber-400" /> 
                  <span>sivasath287@gmail.com</span>
              </div>
              </div>

              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pt-4"
              >
                <a
                  href="/Siva_without_photo_28-02.pdf"
                  download
                  className="inline-flex items-center gap-3 rounded-xl border border-amber-300/40 bg-amber-700 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-amber-700/25 transition-all duration-300 hover:bg-amber-800 dark:bg-amber-500 dark:text-zinc-950 dark:shadow-amber-500/30 dark:hover:bg-amber-400"
                >
                  <Download className="w-5 h-5" /> Download CV
                </a>
              </motion.div>

              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                I am a passionate software developer and researcher with a strong background in distributed systems, machine learning, and full-stack development. I enjoy building scalable solutions and contributing to impactful projects in both academic and industry settings.
              </p>

              {/* Skills Preview */}
              <div>
                <h4 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Key Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.slice(0, 6).map((skill, index) => (
                    <motion.span
                    key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="chip"
                  >
                    {skill}
                    </motion.span>
                ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Timeline Section */}
          <div ref={timelineRef} className="mb-20">
            <SectionTitle title="My Journey" subtitle="Professional Timeline" center />
            <div className="relative w-full max-w-6xl mx-auto overflow-x-auto">
              {/* Horizontal Timeline Line */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 dark:from-amber-800 dark:via-amber-600 dark:to-amber-400 z-0"></div>
              <div className="flex justify-between items-center relative z-10 min-w-[820px] gap-6">
                {timelineItems.map((item, index) => {
                  const yearLabel = String(item.year);
                  const longYearLabel = yearLabel.length > 4;
                  const yearNodeSizeClass = longYearLabel ? 'h-16 w-16 text-xs' : 'h-12 w-12 text-base';

                  return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    animate={timelineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="flex flex-col items-center w-40 min-w-[160px] relative"
                  >
                    {/* Card above or below the line */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={timelineInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.1 }}
                      className={`glass-card mb-6 p-5 ${index % 2 === 0 ? 'order-1' : 'order-3'}`}
                    >
                      <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/25 dark:to-amber-800/25 rounded-xl mb-2 mx-auto">
                        {item.icon}
                    </div>
                      <h4 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-1">{item.title}</h4>
                      <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1">{item.org}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </motion.div>
                    {/* Timeline Node */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={timelineInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.2, type: "spring", stiffness: 200 }}
                      className={`z-10 flex items-center justify-center rounded-full border-4 border-slate-950 bg-gradient-to-br from-amber-400 to-amber-600 font-bold text-slate-950 shadow-lg ${yearNodeSizeClass}`}
                    >
                      {yearLabel}
                    </motion.div>
                  </motion.div>
                );
                })}
              </div>
            </div>
          </div>

          {/* Experience Section */}
          <div className="mb-20">
            <SectionTitle title="Experience" subtitle="Professional Journey" />
            <div className="space-y-8">
              {experience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card group p-8 transition-all duration-300 hover:shadow-[0_16px_46px_rgba(139,107,46,0.3)]"
                >
                  <div className="flex items-start mb-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/25 dark:to-amber-800/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <Briefcase className="text-amber-700 dark:text-amber-300 h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">{job.title}</h3>
                      <p className="mb-2 font-medium text-amber-700 dark:text-amber-200">{job.company}</p>
                      <div className="flex items-center text-sm text-slate-700 dark:text-slate-300">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{job.period}</span>
                  </div>
                    </div>
                  </div>
                  <div className="ml-16">
                    {job.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="mb-20">
            <SectionTitle title="Technical Skills" subtitle="Languages, Tools & Technologies" />
            {/* Spotlight bars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {spotlightSkills.slice(0, 8).map((s, idx) => (
                <SkillBar key={s.name} name={s.name} score={s.score} level={s.level} proofLinks={s.proofLinks} delay={idx * 0.05} />
              ))}
            </div>

            {/* Secondary categorized skills with tabs, search, and show more */}
            <div className="mb-4 flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {categoryKeys.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); setShowAll(false); setSkillSearch(''); }}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-amber-500 text-zinc-950' : 'bg-white/70 text-slate-700 hover:bg-amber-100 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-800'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div>
                <input
                  value={skillSearch}
                  onChange={(e) => setSkillSearch(e.target.value)}
                  placeholder="Search skills..."
                  className="w-full rounded-lg border border-amber-300/25 bg-white/80 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:bg-slate-900/75 dark:text-slate-100 dark:placeholder:text-slate-400 md:w-96"
                />
              </div>
            </div>

            {(() => {
              const allForCat = skillCategories[activeCategory] || [];
              const filtered = allForCat.filter(s => s.toLowerCase().includes(skillSearch.toLowerCase()));
              const visible = showAll ? filtered : filtered.slice(0, 12);
              return (
                <>
                  {filtered.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="rounded-2xl border border-dashed border-amber-300/30 bg-white/70 p-6 text-center dark:bg-zinc-900/60"
                    >
                      {/* Intentionally omit the "No matches found" headline to keep it friendly */}
                      <div className="mb-4 text-sm text-slate-700 dark:text-slate-300">
                        {skillSearch.trim() ? (
                          <>
                            {(() => {
                              const q = skillSearch.trim().toLowerCase();
                              if (['c++', 'cpp'].includes(q)) return 'C++ — keep this as a placeholder. If asked, replace with this line.';
                              if (q.includes('oops')) return 'OOP? Always — it powers most of my architecture decisions.';
                              if (q.includes('why')) return "Why this skill? Because it solves real user problems at scale.";
                              return `I'm currently learning this — stay tuned!`;
                            })()}
                          </>
                        ) : "I'm currently learning this — stay tuned!"}
                      </div>
                      <div className="mt-2">
                        <div className="flex flex-wrap justify-center gap-2">
                          {roadmapSkills
                            .filter(s => !skillSearch || s.toLowerCase().includes(skillSearch.toLowerCase()))
                            .map(s => (
                              <span key={s} className="rounded-full border border-amber-300/30 bg-amber-100/70 px-3 py-1 text-xs font-medium text-amber-900 dark:bg-amber-100/10 dark:text-amber-100">
                                {s}
                              </span>
                            ))}
                        </div>
                      </div>
                      <button
                        onClick={() => { setSkillSearch(''); setShowAll(false); }}
                        className="rounded-full bg-amber-700 px-4 py-2 text-sm text-white hover:bg-amber-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
                      >
                        Clear search
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      ref={ref}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.4 }}
                      className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 md:gap-6"
                    >
                      {visible.map((skill, index) => (
                        <SkillIcon key={skill} skillName={skill} index={index} />
                      ))}
                    </motion.div>
                  )}
                  {filtered.length > 12 && (
                    <div className="flex justify-center mt-6">
                      <button
                        onClick={() => setShowAll(!showAll)}
                        className="rounded-full border border-amber-300/30 bg-white/70 px-5 py-2 text-sm font-medium text-zinc-800 hover:bg-amber-100 dark:bg-zinc-900/70 dark:text-zinc-100 dark:hover:bg-zinc-800"
                      >
                        {showAll ? 'Show less' : `Show more (${filtered.length - 12})`}
                      </button>
                    </div>
                  )}
                </>
              );
            })()}
          </div>

          {/* Education Section */}
          <div className="mb-20">
            <SectionTitle title="Education" subtitle="Academic Background" />
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card group p-8 transition-all duration-300 hover:shadow-[0_16px_46px_rgba(139,107,46,0.3)]"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/25 dark:to-amber-800/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <GraduationCap className="text-amber-700 dark:text-amber-300 h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                      <p className="mb-2 font-medium text-amber-700 dark:text-amber-200">{edu.institution}</p>
                      <div className="mb-3 flex items-center text-sm text-slate-700 dark:text-slate-300">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{edu.year}</span>
                  </div>
                      <p className="text-slate-700 dark:text-slate-300">{edu.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Publications Section */}
          <div className="mb-20">
            <SectionTitle title="Publications" subtitle="Research & Papers" />
            <div className="space-y-8">
              {publications.map((pub, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card group p-8 transition-all duration-300 hover:shadow-[0_16px_46px_rgba(139,107,46,0.3)]"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/25 dark:to-amber-800/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <BookOpen className="text-amber-700 dark:text-amber-300 h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">{pub.title}</h3>
                      <div className="mb-3 flex items-center text-sm text-slate-700 dark:text-slate-300">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{pub.date}</span>
                      </div>
                      <div className="text-sm text-slate-700 dark:text-slate-300">{pub.description}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="mb-20">
            <SectionTitle title="Certifications" subtitle="Professional Credentials" />
            <div className="glass-card p-8">
              <ul className="space-y-3 mb-6">
              {certifications.map((cert, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="flex items-center text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle className="text-amber-600 mr-3 h-5 w-5 flex-shrink-0" />
                    {cert}
                  </motion.li>
              ))}
            </ul>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center"
              >
              <a
                href="https://drive.google.com/drive/folders/1rwxgJuE1z3FEStHd3KbxKuhsrtSPYWjl"
                target="_blank"
                rel="noopener noreferrer"
                  className="flex items-center gap-2 text-amber-700 transition-colors duration-300 hover:text-amber-800 hover:underline dark:text-amber-200 dark:hover:text-amber-100"
              >
                <img
                  src="https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png"
                  alt="Google Drive"
                  className="w-7 h-7 mr-2 inline-block align-middle"
                />
                <span className="font-medium">Certifications Repository – For more Certification</span>
                  <ExternalLink className="w-4 h-4" />
              </a>
              </motion.div>
            </div>
          </div>

          {/* Extracurriculars Section */}
          <div className="mb-20">
            <SectionTitle title="Extracurriculars" subtitle="Leadership & Community" />
            <div className="space-y-8">
              {extracurriculars.map((extra, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-card group p-8 transition-all duration-300 hover:shadow-[0_16px_46px_rgba(139,107,46,0.3)]"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/25 dark:to-amber-800/25 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <Award className="text-amber-700 dark:text-amber-300 h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-white">{extra.title}</h3>
                      <p className="mb-2 font-medium text-amber-700 dark:text-amber-200">{extra.org}</p>
                      <div className="mb-3 flex items-center text-sm text-slate-700 dark:text-slate-300">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{extra.period}</span>
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{extra.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;

