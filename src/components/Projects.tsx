import { ArrowRight, ArrowUpRight, AudioLines, FileText, GitBranch } from 'lucide-react';
import { projects } from '../data/portfolio';
import SectionHeading from './SectionHeading';

function ProjectVisual({id}:{id:string}) {
  if (id === 'sound') return <div className="project-visual audio-visual"><AudioLines size={26} aria-hidden="true" /><div className="mini-wave" aria-hidden="true">{Array.from({length:39},(_,i)=><span key={i} style={{height:10+Math.abs(Math.sin(i*.83)*Math.cos(i*.2))*80}} />)}</div><span className="visual-label">SOUND → ATTENTION → INSIGHT</span></div>;
  if (id === 'rag') return <div className="project-visual rag-visual"><div className="document-stack" aria-hidden="true"><FileText size={42} /><FileText size={42} /><FileText size={42} /></div><div className="pipeline"><span>Documents</span><ArrowRight size={14} aria-hidden="true" /><span>Retrieval</span><ArrowRight size={14} aria-hidden="true" /><span>Answers</span></div><span className="visual-label">EXTRACT · EMBED · RETRIEVE · GENERATE</span></div>;
  return <div className="project-visual medical-visual"><GitBranch size={44} aria-hidden="true" /><div className="optimization-steps"><span>Image</span><span>Optimize</span><span>Enhance</span></div><span className="visual-label">ADAPTIVE HISTOGRAM EQUALIZATION</span></div>;
}
export default function Projects() {
  return <section id="projects" className="section container" tabIndex={-1}>
    <SectionHeading number="01" label="SELECTED WORK" title="Ideas, put to work." description="Three projects across deep learning, language models, and image enhancement." />
    <div className="project-grid">{projects.map((project,index)=><article id={'project-'+project.id} className="project-card" key={project.id} tabIndex={-1}>
      <ProjectVisual id={project.id} /><div className="project-body"><p className="eyebrow"><span>0{index+1}</span>{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <details><summary>Approach & outcome <span aria-hidden="true">+</span></summary><div className="project-details"><p>{project.method}</p><p>{project.outcome}</p><small>Results as reported in the resume. Illustration above is conceptual.</small></div></details>
      <div className="project-links"><a href={project.github} target="_blank" rel="noreferrer" aria-label={'View code for '+project.description}>View code <ArrowUpRight size={16} aria-hidden="true" /></a>{project.publication && <a href={project.publication} target="_blank" rel="noreferrer" aria-label={'Read paper for '+project.description}>Read paper <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div>
    </article>)}</div>
  </section>;
}

