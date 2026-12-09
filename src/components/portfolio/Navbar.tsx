import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { portfolio } from '@/data/portfolio';
import { Brand } from './shared/Brand';

const items = [['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['activities', 'Activities'], ['achievements', 'Achievements'], ['contact', 'Contact']];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const visible = items.filter(([id]) => id !== 'achievements' || portfolio.showAchievements);
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  const links = visible.map(([id, label]) => <a key={id} href={`#${id}`} className="nav-link" aria-current={active === id ? 'location' : undefined} onClick={() => { setOpen(false); if (id) setActive(id); }}>{label}</a>);
  return <header className="site-header"><div className="page-width"><div className="nav-row"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{links}</nav><Button variant="ghost" size="icon" className="md:hidden" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>{open && <nav id="mobile-navigation" className="mobile-nav md:hidden" aria-label="Mobile navigation">{links}</nav>}</div></header>;
}