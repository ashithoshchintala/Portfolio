import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Cpu, Menu, X } from 'lucide-react';

const links = [['About', 'about'], ['Projects', 'projects'], ['Experience', 'experience'], ['Research', 'publications'], ['Contact', 'contact']];
export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const resize = () => { if (window.innerWidth >= 900) setOpen(false); };
    window.addEventListener('keydown', escape); window.addEventListener('resize', resize);
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('resize', resize); };
  }, []);
  return <header className="site-header">
    <div className="container header-inner">
      <a className="brand" href="#home" aria-label="Ashithosh Chintala, home"><Cpu size={23} aria-hidden="true" /><span>AC<span className="accent">.</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,id]) => <a key={id} href={'#'+id}>{label}</a>)}</nav>
      <a className="header-contact" href="#contact" onClick={() => requestAnimationFrame(() => document.getElementById('contact')?.focus({preventScroll:true}))}>Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
      <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-nav" className="mobile-nav container" aria-label="Mobile navigation" hidden={!open}>{links.map(([label,id]) => <a key={id} href={'#'+id} onClick={() => { setOpen(false); requestAnimationFrame(() => document.getElementById(id)?.focus({preventScroll:true})); }}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}<a className="mobile-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a></nav>
  </header>;
}

