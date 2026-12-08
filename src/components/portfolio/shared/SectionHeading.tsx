import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

export function SectionHeading({ eyebrow, title, children, centered = false }: { eyebrow: string; title: string; children?: ReactNode; centered?: boolean }) {
  return <header className={`section-header ${centered ? 'centered' : ''}`}><div className="eyebrow"><Sparkles size={13} aria-hidden="true" />{eyebrow}</div><h2>{title}</h2>{children && <p>{children}</p>}</header>;
}