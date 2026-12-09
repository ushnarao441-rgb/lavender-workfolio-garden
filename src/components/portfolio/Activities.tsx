import { Flag, Presentation, Users } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { SectionHeading } from './shared/SectionHeading';

const icons = { workshop: Presentation, event: Users, flag: Flag };

export function Activities() {
  return (
    <section id="activities" className="section">
      <div className="page-width reveal">
        <SectionHeading eyebrow="Learning beyond the classroom" title="Activities & Participation" centered>Workshops, events and competitions I’ve taken part in.</SectionHeading>
        <div className="skill-grid activity-grid">
          {portfolio.activities.map(item => { const Icon = icons[item.icon]; return (
            <article className="skill-card" key={item.title}>
              <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
              <h3>{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </article>
          ); })}
        </div>
      </div>
    </section>
  );
}
