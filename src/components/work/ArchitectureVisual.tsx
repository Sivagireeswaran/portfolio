import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Cloud, Database, GitBranch, Image as ImageIcon, Server, Sparkles } from 'lucide-react';
const nodes=[
  {icon:ImageIcon,name:'Image input',detail:'Request enters the workflow'},
  {icon:Server,name:'FastAPI',detail:'API layer'},
  {icon:GitBranch,name:'LangGraph',detail:'Supervisor & orchestration'},
  {icon:Sparkles,name:'AWS Bedrock',detail:'Parallel model reasoning'},
  {icon:Database,name:'DynamoDB',detail:'Workflow state & results'},
];
const ArchitectureVisual:React.FC=()=> <div className="surface relative overflow-hidden rounded-2xl border rule p-5 sm:p-7" aria-label="Illustrative system architecture using FastAPI, LangGraph, AWS Bedrock and DynamoDB"><div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[var(--soft)] blur-3xl"/><div className="relative flex items-center justify-between border-b rule pb-5"><div><span className="eyebrow">System architecture</span><p className="text-ink mt-2 font-semibold">Multi-Agent Vision Platform</p></div><Cloud className="text-accent h-7 w-7" aria-hidden="true"/></div><div className="relative mt-6 space-y-2">{nodes.map((node,index)=>{const Icon=node.icon;return <React.Fragment key={node.name}><motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.08}} className="soft-surface flex items-center gap-4 rounded-xl border rule px-4 py-3"><div className="surface flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border rule"><Icon className="text-accent h-5 w-5" aria-hidden="true"/></div><div className="min-w-0 flex-1"><strong className="text-ink block text-sm">{node.name}</strong><span className="text-muted text-xs">{node.detail}</span></div>{index===2&&<span className="eyebrow hidden text-[10px] sm:inline">Control plane</span>}</motion.div>{index<nodes.length-1&&<ArrowDown className="text-accent mx-auto h-4 w-4" aria-hidden="true"/>}</React.Fragment>})}</div><div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t rule pt-5"><span className="text-muted text-sm">Asynchronous execution</span><span className="text-accent flex items-center gap-2 text-sm font-semibold">Structured output <ArrowRight size={16}/></span></div></div>;
export default ArchitectureVisual;
