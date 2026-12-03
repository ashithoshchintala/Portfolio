import { ArrowUpRight, Cpu } from 'lucide-react';
import { profile } from '../data/portfolio';
export default function Footer() {
  return <footer className="site-footer container"><a className="brand" href="#home" aria-label="Back to top"><Cpu size={20} aria-hidden="true" /><span>AC<span className="accent">.</span></span></a><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a></footer>;
}

