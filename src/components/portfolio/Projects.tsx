import { useState } from 'react';
import { Braces, Laptop, ShieldCheck, ArrowUpRight, Github } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { portfolio, safeWebUrl, type Project } from '@/data/portfolio';
import { SectionHeading } from './shared/SectionHeading';

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projects" className="section section-tinted">
      <div className="page-width reveal">
        <SectionHeading eyebrow="Ideas into practice" title="My Projects" centered>From console-based cybersecurity to websites, here’s what I’m building.</SectionHeading>
        <div className="project-grid">
          {portfolio.projects.map(project => {
            const Icon = project.illustration === 'shield' ? ShieldCheck : project.illustration === 'code' ? Braces : Laptop;
            const url = safeWebUrl(project.url);
            const github = safeWebUrl(project.githubUrl);
            return <article className="project-card" key={project.id}>
              <div className="project-visual"><span className="pill">{project.status}</span><Icon aria-hidden="true" /></div>
              <div className="project-content">
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="project-technologies">{project.technologies.map(tech => <span className="pill" key={tech}>{tech}</span>)}</div>
                <div className="flex gap-2">
                  {url ? <Button asChild variant="outline" size="sm"><a href={url} target="_blank" rel="noopener noreferrer">View Project <ArrowUpRight /></a></Button> : project.showDetails && <Button variant="outline" size="sm" aria-label={`View ${project.title} details`} onClick={() => setSelected(project)}>View Details <ArrowUpRight aria-hidden="true" /></Button>}
                  {github && <Button asChild variant="ghost" size="icon"><a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}><Github /></a></Button>}
                </div>
              </div>
            </article>;
          })}
        </div>
      </div>
      <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent><DialogTitle>{selected?.title}</DialogTitle><DialogDescription>{selected?.description}</DialogDescription>{selected?.details && <p className="text-sm leading-relaxed">{selected.details}</p>}<Button onClick={() => setSelected(null)}>Back to portfolio</Button></DialogContent>
      </Dialog>
    </section>
  );
}