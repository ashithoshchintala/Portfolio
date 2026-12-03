import { ArrowUpRight } from 'lucide-react';
import { publications } from '../data/portfolio';
import SectionHeading from './SectionHeading';
export default function Publications() {
  return <section id="publications" className="section container" tabIndex={-1}><SectionHeading number="03" label="RESEARCH & PUBLICATIONS" title="Questions worth exploring." description="Two IEEE publications in environmental audio and medical image enhancement." />
    <div className="publication-list">{publications.map((paper,index)=><article className="publication-row" key={paper.doi}><span className="paper-index">0{index+1}</span><div><p className="eyebrow">{paper.venue}</p><h3><a href={'https://doi.org/'+paper.doi} target="_blank" rel="noreferrer">{paper.title}</a></h3><div className="paper-links"><a href={'https://doi.org/'+paper.doi} target="_blank" rel="noreferrer">Read publication <ArrowUpRight size={15} aria-hidden="true" /></a><a href={'#project-'+paper.project}>Related project</a></div></div><span className="paper-year">{paper.year}</span></article>)}</div>
  </section>;
}

