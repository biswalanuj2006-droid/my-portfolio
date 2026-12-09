import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { site } from '../content';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']];
  return <header className="nav-wrap"><nav className="nav container">
    <a className="brand" href="#home" aria-label="Anuj Biswal home">AB<span>.</span></a>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    <div className={`nav-links ${open ? 'show' : ''}`}>{links.map(([name, href]) => <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>)}</div>
    <div className="nav-social"><a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div>
  </nav></header>;
}
