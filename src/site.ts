export const siteUrl = 'https://sivagireeswaran-profile.vercel.app';
export const fullName = 'Sivagireeswaran S';
export const profiles = [
  'https://github.com/Sivagireeswaran',
  'https://www.linkedin.com/in/sivagireeswaran-s/',
];
export const caseStudyPath = '/work/multi-agent-vision-platform';
export const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Sivagireeswaran S | Generative AI & Backend Engineer in Chennai',
    description: 'Sivagireeswaran S is a Chennai-based engineer building production AI agents, computer vision pipelines and Python backends with LangGraph, FastAPI and AWS.',
  },
  '/about': {
    title: 'About Sivagireeswaran S | Experience & Research',
    description: 'Experience at LTIMindtree, NYX AI and SCM Cube Technologies, along with IEEE research and cloud certifications.',
  },
  '/portfolio': {
    title: 'AI, Backend & Research Projects | Sivagireeswaran S',
    description: 'Explore AI agents, retrieval systems, backend projects and published multimodal research by Sivagireeswaran S.',
  },
  '/services': {
    title: 'Product Building & AI Engineering | Sivagireeswaran S',
    description: 'Product scoping, prototyping and delivery for AI workflows, backend systems and cloud applications.',
  },
  '/contact': {
    title: 'Contact Sivagireeswaran S | Chennai, India',
    description: 'Contact Sivagireeswaran S about AI engineering, backend systems, or collaboration.',
  },
  [caseStudyPath]: {
    title: 'Multi-Agent Vision with LangGraph & AWS | Sivagireeswaran S',
    description: 'How parallel LangGraph inference reduced processing time from roughly 180 seconds to under 60 on a production computer vision platform serving 4,000+ internal users.',
  },
};
