import React from 'react';

const groups = [
  { label: 'AI & agents', skills: ['LangGraph', 'Multi-agent orchestration', 'MCP', 'AWS Bedrock', 'LangChain', 'RAG', 'Vector search', 'Prompt engineering', 'Computer vision', 'YOLOv8'] },
  { label: 'Backend & data', skills: ['Python', 'FastAPI', 'Flask', 'C# / .NET', 'SQL', 'PostgreSQL', 'MySQL', 'DynamoDB', 'REST APIs'] },
  { label: 'Geospatial', skills: ['ArcGIS', 'PostGIS', 'Spatial data processing'] },
  { label: 'Product & cloud', skills: ['AWS', 'React', 'TypeScript', 'Docker', 'Git', 'CI/CD', 'Monitoring', 'System design', 'Jira', 'Confluence', 'Claude Code', 'Codex'] },
];

const SkillSet: React.FC = () => <section className="border-t rule py-24">
  <div className="container mx-auto px-4 sm:px-6">
    <p className="eyebrow">Technical toolkit</p>
    <h2 className="section-title mt-5 max-w-2xl">The tools behind the work.</h2>
    <p className="body-copy mt-5 max-w-2xl">A practical mix of AI, backend engineering and product delivery. The stack changes with the problem.</p>
    <div className="mt-12 border-t rule">{groups.map(group => <div key={group.label} className="grid gap-5 border-b rule py-8 md:grid-cols-[.32fr_1fr]">
      <h3 className="text-ink text-xl font-semibold">{group.label}</h3>
      <div className="flex flex-wrap gap-2">{group.skills.map(skill => <span key={skill} className="chip transition-colors hover:bg-[var(--soft)]">{skill}</span>)}</div>
    </div>)}</div>
  </div>
</section>;

export default SkillSet;
