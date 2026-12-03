import { Brain, Code2, Database, Network } from 'lucide-react';
import { capabilities } from '../data/portfolio';
import TechOrbit from './TechOrbit';
const icons=[Brain,Network,Database,Code2];
export default function Skills() {
 return <div id="skills" className="capabilities" tabIndex={-1}><p className="eyebrow">TECHNICAL TOOLKIT</p><TechOrbit /><div className="capability-grid">{capabilities.map((item,index)=>{const Icon=icons[index];return <div className="capability" key={item.title}><div className="capability-top"><span className="stack-icon"><Icon size={23} aria-hidden="true"/></span><span className="capability-index">0{index+1}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="stack-tools">{item.tools.split(', ').map(tool=><span key={tool}>{tool}</span>)}</div></div>;})}</div></div>;
}

