import { GraduationCap, ArrowUpRight } from 'lucide-react';
import { education } from '../data/portfolio';
export default function Education() {
 return <div id="education" className="education" tabIndex={-1}><p className="eyebrow">EDUCATION</p>{education.map((item,index)=><article className="education-row" key={item.school}><span className="education-icon"><GraduationCap size={27} aria-hidden="true"/></span><div className="education-copy"><span className="education-type">{index===0?'POSTGRADUATE · IN PROGRESS':'UNDERGRADUATE · COMPLETED'}</span><h3>{item.school}</h3><p>{item.degree}</p><span>{item.detail}</span></div><span className="education-period">{item.period}<ArrowUpRight size={18} aria-hidden="true"/></span></article>)}</div>;
}

