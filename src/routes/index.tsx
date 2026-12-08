import { createFileRoute } from "@tanstack/react-router";
import robot from '@/assets/study-robot.png.asset.json';
import { Navbar } from '@/components/portfolio/Navbar';
import { Hero } from '@/components/portfolio/Hero';
import { About } from '@/components/portfolio/About';
import { Education } from '@/components/portfolio/Education';
import { Skills } from '@/components/portfolio/Skills';
import { Projects } from '@/components/portfolio/Projects';
import { Achievements } from '@/components/portfolio/Achievements';
import { Contact } from '@/components/portfolio/Contact';
import { Footer } from '@/components/portfolio/Footer';

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: 'Ushna Dilshad | A Cyber Security Learning Journey' },
    { name: 'description', content: 'Meet Ushna Dilshad, a first-semester BS Cyber Security student exploring programming, creativity, and continuous learning.' },
    { property: 'og:title', content: 'Ushna Dilshad | A Cyber Security Learning Journey' },
    { property: 'og:description', content: 'A personal portfolio of developing skills, interests, and a journey into cybersecurity.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100 focus:bg-card focus:p-3">Skip to main content</a><Navbar /><main id="main-content"><Hero illustration={robot.url} /><About /><Education /><Skills /><Projects /><Achievements /><Contact /></main><Footer /></>;
}
