import { Cpu } from 'lucide-react';

const tools = [
  ['Py', 'Python'], ['TF', 'TensorFlow'], ['SQL', 'SQL'], ['LC', 'LangChain'],
  ['FA', 'FAISS'], ['Pd', 'Pandas'], ['AWS', 'AWS'], ['Git', 'GitHub'],
];

export default function TechOrbit() {
  return <div className="tech-orbit-showcase">
    <div className="orbit-intro"><p className="eyebrow">CONNECTED CAPABILITIES</p><h3>Tools behind<br />the <span className="gradient-text">intelligence.</span></h3><p>From data preparation to predictive models and retrieval systems — a toolkit built around the work.</p><div className="orbit-legend"><span>Machine learning</span><span>Data & analytics</span><span>AI applications</span></div></div>
    <div className="tech-orbit" aria-label="Core technology stack">
      <div className="orbit-grid" aria-hidden="true" /><div className="orbit-inner-ring" aria-hidden="true" /><div className="orbit-dashed-ring" aria-hidden="true" />
      <div className="orbit-core"><Cpu size={30} aria-hidden="true" /><strong>AI / ML</strong><span>ENGINEERING</span></div>
      <ul className="orbit-track">{tools.map(([symbol,name],index)=>{
        const angle=(index*45-90)*Math.PI/180;
        return <li key={name} className="orbit-position" style={{left:50+39*Math.cos(angle)+'%',top:50+39*Math.sin(angle)+'%'}}><div className="orbit-node"><span className="orbit-symbol" aria-hidden="true">{symbol}</span><span className="orbit-tool-name">{name}</span></div></li>;
      })}</ul>
      <span className="orbit-caption">MODELS · DATA · SYSTEMS</span>
    </div>
  </div>;
}
