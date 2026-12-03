import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
export default function MotionEffects(){
 const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{document.documentElement.dataset.motion=paused?'paused':'running';return()=>{delete document.documentElement.dataset.motion;};},[paused]);
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const change=()=>setPaused(media.matches);media.addEventListener('change',change);
  const elements=document.querySelectorAll('.section-heading,.project-card,.experience-row,.publication-row,.capability,.education-row,.about-intro');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}}),{threshold:.08});
  elements.forEach((el,index)=>{el.classList.add('reveal');(el as HTMLElement).style.setProperty('--reveal-delay',(index%3)*75+'ms');observer.observe(el);});
  return()=>{observer.disconnect();media.removeEventListener('change',change);elements.forEach(el=>el.classList.remove('reveal','in-view'));};
 },[]);
 return <button className="motion-control" onClick={()=>setPaused(!paused)} aria-pressed={paused} aria-label={paused?'Enable animations':'Pause animations'}>{paused?<Play size={13} aria-hidden="true"/>:<Pause size={13} aria-hidden="true"/>}<span>Motion {paused?'off':'on'}</span></button>;
}

