import { experiences, keyImpact } from '../data/portfolio';
import SectionHeading from './SectionHeading';
export default function Experience() {
  return <section id="experience" className="section section-tinted" tabIndex={-1}><div className="container">
    <SectionHeading number="02" label="EXPERIENCE" title="Applied beyond the notebook." description="Working with real datasets, model decisions, and the people who use them." />
    <div className="experience-list">{experiences.map((job)=><article className="experience-row" key={job.company}><div className="experience-meta"><span className="timeline-dot" /><p className="eyebrow">{job.period}</p><h3>{job.company}</h3><p>{job.location}</p></div><div className="experience-content"><h4>{job.role}</h4><p>{job.description}</p><ul>{job.highlights.map(line=><li key={line}>{line}</li>)}</ul><div className="tags">{job.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div><div className="key-impact"><p className="eyebrow">KEY IMPACT</p><div className="impact-grid">{keyImpact.map(i=><div className="impact-item" key={i.label}><strong>{i.value}</strong><h4>{i.label} <span>· {i.source}</span></h4><p>{i.detail}</p></div>)}</div></div><p className="source-note">Outcomes and metrics are reported from my resume.</p>
  </div></section>;
}

