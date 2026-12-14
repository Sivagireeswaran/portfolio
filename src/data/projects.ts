import { Project } from '../types';
import { Layout, Palette, Database, Cloud, Activity, BookOpen, Users, BarChart2, Shield, Map } from 'lucide-react';
import React from 'react';

export const projects: Project[] = [
  {
    id: 'ai-resume-agent',
    title: 'AI Resume Agent',
    description: 'A Flask-based assistant that extracts resume information and answers questions about a candidate using OpenAI and Hugging Face models.',
    thumbnail: '/ai_agent.png',
    images: [
      '/ai_agent.png'
    ],
    role: 'Lead Developer',
    year: '2025',
    client: 'Personal Project',
    tags: ['Python', 'Flask', 'OpenAI', 'NLP'],
    objectives: 'Streamline structured data extraction for enhanced candidate profiling using AI.',
    outcome: 'The resume reports 25% lower response latency and 20% better query precision.',
    features: [
      'NLP-powered resume parsing',
      'Context-aware responses',
      'API efficiency improvements',
      'Query-based search algorithms',
      'Resume analytics dashboard'
    ],
    link: 'https://github.com/Sivagireeswaran/AI-Resume-Agent',
    icon: React.createElement(Cloud)
  },
  {
    id: 'db-sync-email-report',
    title: 'Database Synchronization & Email Reporting System',
    description: 'Cross-platform data synchronization connecting SQL Server and MySQL on Linux, with scheduled SMTP operational reports.',
    thumbnail: '/database.png',
    images: [
      '/database.png'
    ],
    role: 'System Architect',
    year: '2025',
    client: 'SCM Cube Technologies',
    tags: ['C#', 'SQL Server', 'MySQL', 'SMTP'],
    objectives: 'Improve reliable transfer and data integrity while reducing manual entry between SQL Server and MySQL on Linux.',
    outcome: 'Resume-reported outcomes: 100% synchronization accuracy, 80% less manual entry, and 40% lower data-loss risk.',
    features: [
      'Cross-platform SQL Server and MySQL synchronization',
      'Scheduled SMTP operational reports',
      'Data integrity checks',
      'Reduced manual entry between systems'
    ],
    link: '',
    icon: React.createElement(Database)
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'A React portfolio presenting projects and experience through reusable components, responsive layouts, animation, and theme support.',
    thumbnail: '/vs_code.png',
    images: [
      '/vs_code.png'
    ],
    role: 'Frontend Developer',
    year: '2025',
    client: 'Personal Project',
    tags: ['React', 'HTML', 'CSS', 'JavaScript'],
    objectives: 'Showcase developer skills and projects with a modern, responsive design.',
    outcome: 'Improved personal branding and discoverability.',
    features: [
      'VS Code-inspired UI',
      'Dark mode',
      'Reusable components',
      'Smooth animations',
      'Accessibility features'
    ],
    link: 'https://github.com/Sivagireeswaran/portfolio',
    icon: React.createElement(Layout)
  },
  {
    id: 'hrms-enhancements',
    title: 'HRMS Enhancements',
    description: 'Improved HR management workflows at SCM Cube Technologies with new UI modules, role-based access, dashboards, report export, and backend query optimizations.',
    thumbnail: '/hrms.png',
    images: [
      '/hrms.png'
    ],
    role: 'Full Stack Developer',
    year: '2025',
    client: 'SCM Cube Technologies',
    tags: ['Angular', 'React', 'JavaScript', 'MySQL'],
    objectives: 'Boost system response efficiency and empower HR teams with actionable insights.',
    outcome: 'Resumes report improved data accessibility and response efficiency; no verified measured outcome is included here.',
    features: [
      'Role-based permissions',
      'Interactive dashboards',
      'Exportable reports',
      'Optimized API workflows',
      'Enhanced data visualization'
    ],
    link: '',
    icon: React.createElement(Users)
  },
  {
    id: 'activity-monitor',
    title: 'Activity Monitor',
    description: 'A C#/.NET and MySQL monitoring system deployed across more than 30 workstations, collecting system and application activity for dashboards, alerts, and usage reports.',
    thumbnail: '/actmon.png',
    images: [
      '/actmon.png'
    ],
    role: 'Software Developer Intern',
    year: '2024',
    client: 'SCM Cube Technologies',
    tags: ['C#', '.NET', 'MySQL'],
    objectives: 'Enable real-time tracking and proactive IT maintenance.',
    outcome: 'Helped IT teams identify problems and plan resources across more than 30 workstations.',
    features: [
      'Real-time dashboards',
      'Distributed logging',
      'Automated alerts',
      'Trend analytics',
      'Asset tracking'
    ],
    link: '',
    icon: React.createElement(Activity)
  },
  {
    id: 'smog-sentinel',
    title: 'Smog Sentinel System',
    description: 'A Python air-quality prediction project that uses pollution data to estimate conditions and support environmental analysis.',
    thumbnail: '/project-images/smog-sentinel.png',
    images: [
      '/project-images/smog-sentinel.png'
    ],
    role: 'ML Engineer',
    year: '2024',
    client: 'Personal Project',
    tags: ['Python', 'Machine Learning', 'Google Colab', 'Kaggle'],
    objectives: 'Predict air quality levels and provide actionable insights for public health.',
    outcome: 'The resume reports 95% prediction accuracy; the experiment has not been independently validated here.',
    features: [
      'Real-time pollution prediction',
      'Distributed ML models',
      'Fast response times',
      'Actionable analytics',
      'Public health insights'
    ],
    link: 'https://github.com/Sivagireeswaran/Smog-Sentinel-System',
    icon: React.createElement(BarChart2)
  },
  {
    id: 'offensive-meme-classification',
    title: 'Multimodal Offensive Meme Classification',
    description: 'Research on offensive meme detection combining visual and textual signals, published at IEEE CICT 2024.',
    thumbnail: '/multimodal.png',
    images: [
      '/multimodal.png'
    ],
    role: 'Researcher',
    year: '2024',
    client: 'Academic',
    tags: ['Python', 'Deep Learning', 'LSTM', 'VGG16'],
    objectives: 'Improve offensive content detection by integrating image and text modalities.',
    outcome: 'The published two-stage paper reports 83% accuracy. An earlier portfolio claim of 92% relates to a separate, unverified experiment.',
    features: [
      'Stacked LSTM & VGG16',
      'Multimodal content analysis',
      'Distributed moderation',
      'Bias mitigation',
      'Team collaboration'
    ],
    link: 'https://doi.org/10.1109/CICT64037.2024.10899719',
    icon: React.createElement(BookOpen),
    paperLink: 'https://doi.org/10.1109/CICT64037.2024.10899719'
  },
  {
    id: 'route-navigator',
    title: 'Route Navigator',
    description: 'A route-planning application that models locations as a graph and computes efficient paths.',
    thumbnail: '/rn.png',
    images: [
      '/rn.png'
    ],
    role: 'Developer',
    year: '2024',
    client: 'Personal Project',
    tags: ['Java', 'Python', 'Distributed Systems'],
    objectives: 'Enhance navigation efficiency and user experience in distributed environments.',
    outcome: 'The existing portfolio and resume describe faster path calculation; no independently verified benchmark is shown here.',
    features: [
      'Optimal path computation',
      'Real-time data analysis',
      'Fault-tolerant system',
      'User-friendly interface',
      'Leadership in brainstorming'
    ],
    link: 'https://github.com/Sivagireeswaran/Route_Navigator',
    icon: React.createElement(Map)
  },
  {
    id: 'blockhouse-sor-backtest',
    title: 'Smart Order Router Backtest (Cont & Kukanov Model)',
    description: 'A Python backtest of the Cont–Kukanov static cost model for allocating a 5,000-share buy order across venues.',
    thumbnail: '/project-images/smart-order-router.png',
    images: [
      '/project-images/smart-order-router.png'
    ],
    role: 'Quantitative Developer',
    year: '2024',
    client: 'Blockhouse',
    tags: ['Python', 'Backtesting', 'Finance', 'Optimization'],
    objectives: 'Minimize total cost of executing a 5000-share buy order across multiple venues using penalty-based allocation.',
    outcome: 'Compares modeled execution costs against Best Ask, TWAP, and VWAP baselines.',
    features: [
      'Displayed liquidity, fees, and rebates',
      'Underfill and overfill penalties',
      'Grid search calibration',
      'Best Ask, TWAP, and VWAP baseline comparison'
    ],
    link: 'https://github.com/Sivagireeswaran/Optimal-order-placement-single-snapshot-',
    icon: React.createElement(BarChart2)
  },
  {
    id: 'gamanet-area-recognition',
    title: 'Raster Area Recognition ML App',
    description: 'An offline C# image-processing application designed to detect and count distinct areas in raster images.',
    thumbnail: '/project-images/raster-area-recognition.png',
    images: [
      '/project-images/raster-area-recognition.png'
    ],
    role: 'ML Developer',
    year: '2024',
    client: 'Gamanet',
    tags: ['C#', 'Machine Learning', 'Image Processing'],
    objectives: 'Recognize and count distinct areas in raster images using ML.',
    outcome: 'The resume describes sample-based evaluation; no published accuracy figure is available.',
    features: [
      'C# desktop application',
      'Custom ML module',
      'Raster image analysis',
      'Sample-based learning',
      'Offline capability'
    ],
    link: '',
    icon: React.createElement(Palette)
  }
  ,
  {
    id: 'accredian-fraud-detection',
    title: 'Accredian Fraud Detection',
    description: 'Fraud classification pipeline for a 6.36-million-row transaction dataset with leakage-aware features, imbalance handling, Random Forest modeling, and SHAP explanations.',
    thumbnail: '/fraud_detection.png',
    images: [
      '/fraud_detection.png'
    ],
    role: 'Data Scientist',
    year: '2025',
    client: 'Accredian',
    tags: ['Python', 'Pandas', 'scikit-learn', 'SMOTE', 'RandomForest', 'SHAP'],
    objectives: 'Detect fraudulent transactions at scale and reduce false positives through targeted features and model tuning.',
    outcome: 'The repository README reports ROC-AUC 0.992, recall 0.88, and precision 0.93.',
    features: [
      'Ingested 6.36M transactions; validated completeness and profiled distributions',
      'Targeted features: merchant id, type encoding, balance discrepancy signals',
      'Leakage prevention by dropping identifiers and post-event fields',
      'Stratified train/test split with scaling and SMOTE balancing',
      'Tuned class-weighted RandomForest for imbalanced data',
      'Comprehensive evaluation: precision, recall, F1, ROC-AUC, PR curve, confusion matrix',
      'Explainability with feature importances and SHAP'
    ],
    link: 'https://github.com/Sivagireeswaran/Fraud_detection',
    icon: React.createElement(Shield)
  }
  ,
  {
    id: 'text-similarity-api',
    title: 'Text Similarity API Service',
    description: 'A Flask API computing semantic similarity between text pairs with Sentence-BERT embeddings, single and batch endpoints, and Docker packaging.',
    thumbnail: '/text_similarity.png',
    images: [
      '/text_similarity.png'
    ],
    role: 'Backend NLP Engineer',
    year: '2025',
    client: 'Data Neuron',
    tags: ['Python', 'Flask', 'SentenceTransformers', 'Gunicorn', 'Docker'],
    objectives: 'Provide a robust REST API to compute semantic similarity with low latency and easy deployment.',
    outcome: 'Deployed API with health, model info, and single/batch similarity endpoints; optimized inference for responsiveness and reliability.',
    features: [
      'Endpoints: /health, /model_info, /similarity, /batch_similarity',
      'RESTful design with JSON request/response',
      'Fast inference via pre-trained Sentence-BERT models',
      'Dockerized for seamless production deployment',
      'Scalable with Gunicorn workers'
    ],
    link: 'https://github.com/Sivagireeswaran/Semantic_Similar_search',
    icon: React.createElement(Cloud)
  }
  ,
  {
    id: 'biomechanics-video-analysis',
    title: 'Biomechanics Video Analysis',
    description: 'A football video analysis pipeline that detects players and the ball, estimates movement features, overlays kinematic data on footage, and exports CSV reports for later review.',
    thumbnail: '/football.png',
    images: [
      '/football.png'
    ],
    role: 'Computer Vision Engineer',
    year: '2025',
    client: 'Flickit',
    tags: ['Python', 'OpenCV', 'YOLOv8', 'NumPy', 'Pandas', 'Computer Vision','Supervision model'],
    objectives: 'Bridge AI and sports analytics to quantify player-ball dynamics and generate actionable biomechanical metrics from video.',
    outcome: 'End-to-end system that annotates videos with kinematic overlays and exports per-event and per-player CSV reports for downstream analytics.',
    features: [
      'YOLOv8 detection for players and ball; motion tracking and association',
      'Kinematic computation: velocity, acceleration, rotation estimates',
      'On-video overlays for metrics and player/leg-level summaries',
      'CSV reports with feature extraction and statistical summaries',
      'Modularized Python pipeline with scalable processing stages',
      'Sports biomechanics context for actionable insights'
    ],
    link: '',
    icon: React.createElement(Activity)
  },
  {
    id: 'rag-knowledge-assistant', title: 'RAG Knowledge Assistant',
    description: 'Co-developed a retrieval-augmented generation pipeline for internal question answering, using LangChain to coordinate retrieval and FAISS to search indexed knowledge before LLM response generation.',
    thumbnail: '/project-images/rag-work.png', images: ['/project-images/rag-work.png'], role: 'Collaborative AI engineering', year: 'Not specified', client: 'VKCI Groups',
    tags: ['RAG', 'LangChain', 'FAISS', 'Python', 'LLMs'], objectives: 'Ground internal answers in retrieved information across at least three use cases.',
    outcome: 'The resume reports a 40% reduction in irrelevant responses.', features: ['LangChain retrieval workflow', 'FAISS knowledge search', 'Context-grounded answer generation'], icon: React.createElement(Cloud)
  },
  {
    id: 'cat-command-center', title: 'CAT Command Center',
    description: 'A catastrophe triage prototype for property insurance connecting hazard events to exposed buildings, claim photo analysis, authenticity checks, and a map-based adjuster priority queue.',
    thumbnail: '/project-images/cat-command-center.png', images: ['/project-images/cat-command-center.png'], role: 'Prototype developer', year: 'Not specified', client: 'Independent project',
    tags: ['Python', 'Gemini', 'Vertex AI', 'Geospatial analysis', 'Insurance'], objectives: 'Help human adjusters prioritize review after hazard events.',
    outcome: 'Demonstrates the workflow with NASA FIRMS wildfire data, a simulated typhoon, and synthetic policies and claims.',
    features: ['Guided claim photo analysis with Gemini on Vertex AI', 'Offline cached data and mock vision for local demos', 'Feature flags for subsystems', 'Human-reviewed recommendations; no automatic claim denial'],
    link: 'https://github.com/Sivagireeswaran/cat-command-center', icon: React.createElement(Map)
  },
  {
    id: 'cricket-motion-analysis', title: 'Cricket Motion Analysis',
    description: 'A computer vision workflow for analyzing batting, bowling, and fielding technique from cricket video through pose estimates, movement features, and corrective feedback.',
    thumbnail: '/project-images/cricket-motion-analysis.png', images: ['/project-images/cricket-motion-analysis.png'], role: 'Developer', year: 'Not specified', client: 'Independent project',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'Sports analytics', 'Pose estimation'], objectives: 'Make movement patterns easier to review from video.',
    outcome: 'Documented outputs include stance, bat angle, bowling release, follow-through, and fielding feedback; coaching outcomes have not been measured.',
    features: ['MediaPipe pose estimation', 'OpenCV video processing', 'Technique visualizations and reports'], link: 'https://github.com/Sivagireeswaran/Cricket_analysis', icon: React.createElement(Activity)
  },
  {
    id: 'email-behavior-orchestrator', title: 'Email Behavior Orchestrator',
    description: 'A human-reviewed email triage app that detects confirmation, objection, escalation, and new-information signals in threads and recommends the next action.',
    thumbnail: '/project-images/email-behavior-orchestrator.png', images: ['/project-images/email-behavior-orchestrator.png'], role: 'Developer', year: 'Not specified', client: 'Independent project',
    tags: ['Python', 'Streamlit', 'CrewAI', 'Workflow automation'], objectives: 'Make email thread triage easier to review without automating the final decision.',
    outcome: 'Provides approve and override controls, configurable rules, and a heuristic fallback when an LLM is unavailable.',
    features: ['CrewAI analyzer and reviewer', 'Behavior-to-action rules', 'JSON persistence', 'Human approval and override'], link: 'https://github.com/Sivagireeswaran/Email_behaviour', icon: React.createElement(Cloud)
  },
  {
    id: 'cve-explorer', title: 'CVE Explorer',
    description: 'A small security application for fetching and listing specified CVE records so users can inspect vulnerability information in one place.',
    thumbnail: '/project-images/cve-explorer.png', images: ['/project-images/cve-explorer.png'], role: 'Developer', year: 'Not specified', client: 'Independent project',
    tags: ['Cybersecurity', 'CVE', 'Vulnerability data'], objectives: 'Provide a compact view of selected vulnerability records.', outcome: 'Repository documentation describes CVE fetching and listing.',
    features: ['Fetch specified CVE records', 'List vulnerability information'], link: 'https://github.com/Sivagireeswaran/cve_project', icon: React.createElement(Shield)
  },
  {
    id: 'library-manager', title: 'Library Manager',
    description: 'An early desktop library management tool written in Python with a Tkinter interface.',
    thumbnail: '/project-images/library-manager.png', images: ['/project-images/library-manager.png'], role: 'Developer', year: 'Not specified', client: 'Independent project',
    tags: ['Python', 'Tkinter', 'Desktop application'], objectives: 'Explore local desktop application development.', outcome: 'The repository documents a local GUI application.',
    features: ['Tkinter interface', 'Pillow dependency', 'Local desktop workflow'], link: 'https://github.com/Sivagireeswaran/LIBMAN', icon: React.createElement(BookOpen)
  },
  {
    id: 'recovrai', title: 'RecovrAI',
    description: 'A voice-first recovery support prototype with an AI companion, educational content, clinic search, and emergency contact tools.',
    thumbnail: '/project-images/recovrai.png', images: ['/project-images/recovrai.png'], role: 'Prototype developer', year: 'Not specified', client: 'Independent project',
    tags: ['Next.js', 'Gemini', 'Firebase', 'Accessibility', 'Voice AI'], objectives: 'Explore accessible, supportive recovery software.',
    outcome: 'The README documents speech input and output, quiet-access controls, an offline response fallback, Firebase-backed contacts, and location sharing; it does not establish clinical effectiveness.',
    features: ['Voice interaction', 'Visual and gesture controls', 'Offline fallback', 'Emergency contact tools'], link: 'https://github.com/Sivagireeswaran/Prompt_wars_chn', icon: React.createElement(Cloud)
  },
  {
    id: 'grounded-answer-checker', title: 'Grounded Answer Checker',
    description: 'A deterministic command-line tool that checks statements in an AI answer against a reference document and returns evidence and support labels.',
    thumbnail: '/project-images/grounded-answer-checker.png', images: ['/project-images/grounded-answer-checker.png'], role: 'Developer', year: 'Not specified', client: 'Independent project',
    tags: ['Python', 'AI evaluation', 'Grounding', 'Command line'], objectives: 'Surface unsupported claims and required facts omitted from an answer.',
    outcome: 'Labels claims as supported, partially supported, contradicted, or unsupported; token overlap and simple negation limit paraphrase and numerical interpretation.',
    features: ['Evidence and support labels', 'Omission reporting', 'Deterministic token-overlap checks'], link: 'https://github.com/Sivagireeswaran/safeai-take-home', icon: React.createElement(Shield)
  },
  {
    id: 'url-shortener-api', title: 'URL Shortener API',
    description: 'A Flask API that validates long URLs, creates short codes, redirects users to original addresses, and reports usage statistics.',
    thumbnail: '/project-images/url-shortener.png', images: ['/project-images/url-shortener.png'], role: 'Backend developer', year: 'Not specified', client: 'Independent project',
    tags: ['Python', 'Flask', 'REST API'], objectives: 'Provide a compact URL shortening and redirect API.',
    outcome: 'Implemented shortening, redirect, health, and statistics endpoints; redirects increment click count.',
    features: ['URL validation and short codes', 'Redirect click tracking', 'Statistics with original URL and creation time'], link: 'https://github.com/Sivagireeswaran/Url_shortener', icon: React.createElement(Cloud)
  },
  {
    id: 'zenpath', title: 'ZenPath', status: 'Concept',
    description: 'A privacy-first concept for turning a photographed handwritten goal into small daily actions, with optional voice check-ins and consent-based milestone sharing.',
    thumbnail: '/project-images/zenpath.png', images: ['/project-images/zenpath.png'], role: 'Product concept', year: 'Not specified', client: 'Idea proposal',
    tags: ['Product concept', 'On-device AI', 'Privacy', 'Wellness'], objectives: 'Explore a consent-first, on-device wellness companion.',
    outcome: 'Concept-stage proposal only; offline planning, local storage, and sharing previews are design goals, not shipped features.',
    features: ['Proposed offline planning', 'Proposed local storage', 'Consent-based sharing concept'], link: 'https://github.com/Sivagireeswaran/ZenPath', icon: React.createElement(Cloud)
  }
];
