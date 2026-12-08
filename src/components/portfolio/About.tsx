import { BookOpen, Bike, Music2, Trophy } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { SectionHeading } from './shared/SectionHeading';
const icons = [BookOpen, Trophy, Bike, Music2];
export function About() {
  return <section id="about" className="section"><div className="page-width about-layout reveal"><div><SectionHeading eyebrow="A little about me" title="More than a curious mind." /><div className="body-copy">{portfolio.about.map(text => <p key={text}>{text}</p>)}</div></div><div><p className="small-label mb-4">Things that make me, me</p><div className="interest-grid">{portfolio.interests.map((interest, index) => { const Icon = icons[index] ?? BookOpen; return <article className="interest-card" key={interest}><span className="icon-tile"><Icon size={21} aria-hidden="true" /></span><h3>{interest}</h3></article>; })}</div></div></div></section>;
}