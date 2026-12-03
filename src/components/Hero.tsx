import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import NeuralBackground from './NeuralBackground';
import { profile } from '../data/portfolio';

const papers = [
  { id: 'sound', tab: 'Sound', venue: 'IEEE ICCES 2024', caption: ['NOISE → ATTENTION → CLASSIFICATION', 'Conceptual signal study'], value: '93.02', unit: '%', label: 'Accuracy on UrbanSound8K', title: 'Environmental sound classification', sub: 'Time–Frequency Attention DNN', link: '#project-sound' },
  { id: 'medical', tab: 'Medical', venue: 'IEEE ICSCSS 2025', caption: ['LOW CONTRAST → EVOLVE → EQUALIZED', 'Conceptual histogram study'], value: 'PSNR', unit: ' · SSIM', label: 'Image quality, entropy evaluated', title: 'Medical image enhancement', sub: 'Adaptive Genetic Algorithm (AGAHE)', link: '#project-medical' },
];
function ResearchCard() {
  const [active, setActive] = useState(0);
  const paper = papers[active];
  return <div className="hero-study" data-paper={paper.id}>
    <div className="study-heading">
      <div className="paper-switch" role="tablist" aria-label="Research papers">
        <span className="paper-thumb" style={{ transform: `translateX(${active * 100}%)` }} />
        {papers.map((item, i) => <button key={item.id} role="tab" aria-selected={active === i} className={active === i ? 'active' : ''} onClick={() => setActive(i)}><span>0{i + 1}</span> {item.tab}</button>)}
      </div>
      <span className="study-venue"><span className="study-dot" />{paper.venue}</span>
    </div>
    <div key={paper.id} className="study-swap">
      {paper.id === 'sound'
        ? <div className="wave-illustration" aria-hidden="true"><div className="wave-axis" />{Array.from({length:61},(_,i) => <span key={i} style={{height:12+Math.abs(Math.sin(i*.69)*Math.sin(i*.13))*150, opacity:.25+Math.abs(Math.sin(i*.13))*.65}} />)}</div>
        : <div className="wave-illustration histo-illustration" aria-hidden="true"><div className="wave-axis" />{Array.from({length:48},(_,i) => { const low = 10 + Math.exp(-Math.pow((i - 22) / 5, 2)) * 150; const eq = 40 + Math.abs(Math.sin(i * .5) * Math.cos(i * .17)) * 70; return <span key={i} style={{ ['--a' as string]: low + 'px', ['--b' as string]: eq + 'px', animationDelay: i * 40 + 'ms' }} />; })}</div>}
      <div className="study-caption"><span>{paper.caption[0]}</span><span>{paper.caption[1]}</span></div>
      <div className="study-result"><div><strong>{paper.value}<span>{paper.unit}</span></strong><span>{paper.label}</span></div><a href={paper.link} aria-label={`Explore ${paper.title} project`}><ArrowUpRight size={25} /></a></div>
      <p>{paper.title}<br /><span>{paper.sub}</span></p>
    </div>
  </div>;
}
export default function Hero() {
  return <section id="home" className="hero" tabIndex={-1}>
    <div className="hero-bg" aria-hidden="true">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0">
        <NeuralBackground />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(3,7,18,0.3) 0%, rgba(3,7,18,0.1) 40%, rgba(3,7,18,0.95) 100%)' }} />
      </div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.05) 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.04) 0%, transparent 70%)' }} />
    </div>
    <div className="container hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="small-line" /> AI/ML ENGINEER & DATA ANALYST</div>
        <h1>Ashithosh<br /><span className="gradient-text">Chintala<span className="name-period">.</span></span></h1>
        <p className="hero-statement">Building intelligence.<br />Making it <span>understandable.</span></p>
        <p className="hero-description">I build explainable predictive models, document retrieval systems, and analytics that turn complex data into practical answers.</p>
        <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18} aria-hidden="true" /></a><a className="button secondary" href={profile.resume} download><Download size={17} aria-hidden="true" /> Download resume</a></div>
        <div className="hero-meta"><span><MapPin size={14} aria-hidden="true" />{profile.location}</span><span className="meta-divider" /><span>M.Tech candidate · IIT Patna</span><span className="meta-divider" /><span>Co-founder, Neduor · enterprise SaaS (building)</span></div>
      </div>
      <ResearchCard />
    </div>
    <div className="container hero-bottom"><a href="#projects">SCROLL TO EXPLORE <ArrowDown size={14} aria-hidden="true" /></a><div><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a><span>RESEARCH. BUILD. REFINE.</span></div></div>
  </section>;
}

