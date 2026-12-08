import { ArrowUp, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { portfolio } from '@/data/portfolio';
export function Footer() { return <footer className="footer"><div className="page-width footer-row"><p>© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</p><p className="flex items-center gap-1.5">Made with curiosity <Heart size={11} className="text-primary" aria-hidden="true" /> and a little lavender.</p><Button asChild variant="ghost" size="sm"><a href="#home">Back to top <ArrowUp aria-hidden="true" /></a></Button></div></footer>; }