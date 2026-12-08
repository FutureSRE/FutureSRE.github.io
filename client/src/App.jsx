import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';

// Below-the-fold sections are code-split and loaded lazily.
const AboutSection = lazy(() => import('./sections/AboutSection'));
const ExperienceSection = lazy(() => import('./sections/ExperienceSection'));
const SkillsSection = lazy(() => import('./sections/SkillsSection'));
const ReliabilityProcess = lazy(() => import('./sections/ReliabilityProcess'));
const ProjectsSection = lazy(() => import('./sections/ProjectsSection'));
const LearningRoadmap = lazy(() => import('./sections/LearningRoadmap'));
const EducationSection = lazy(() => import('./sections/EducationSection'));
const ContactSection = lazy(() => import('./sections/ContactSection'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-ivory">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <StatsSection />
        <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ReliabilityProcess />
          <ProjectsSection />
          <LearningRoadmap />
          <EducationSection />
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
