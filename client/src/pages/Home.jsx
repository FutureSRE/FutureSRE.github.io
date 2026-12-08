import { lazy, Suspense } from 'react';
import Hero from '../sections/Hero';
import Dashboard from '../sections/Dashboard';

// Below-the-fold sections are code-split and loaded lazily.
const About = lazy(() => import('../sections/About'));
const Experience = lazy(() => import('../sections/Experience'));
const Skills = lazy(() => import('../sections/Skills'));
const Journey = lazy(() => import('../sections/Journey'));
const Projects = lazy(() => import('../sections/Projects'));
const Education = lazy(() => import('../sections/Education'));
const Contact = lazy(() => import('../sections/Contact'));

const Fallback = () => (
  <div className="grid min-h-[50vh] place-items-center" role="status" aria-label="Loading section">
    <span className="font-mono text-xs text-fg-dim">loading module<span className="animate-blink">_</span></span>
  </div>
);

export default function Home() {
  return (
    <>
      <Hero />
      <Dashboard />
      <Suspense fallback={<Fallback />}>
        <About />
        <Experience />
        <Skills />
        <Journey />
        <Projects />
        <Education />
        <Contact />
      </Suspense>
    </>
  );
}
