import { useCallback, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Background from './components/Background';
import Crosshair from './components/Crosshair';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import BootLoader from './components/BootLoader';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { EASE } from './animations/variants';

const BOOT_KEY = 'sentinel-booted';

export default function App() {
  const reduce = useReducedMotion();
  const location = useLocation();
  // Show the boot intro once per session (skipped for reduced motion)
  const [booting, setBooting] = useState(() => !reduce && !sessionStorage.getItem(BOOT_KEY));
  const finishBoot = useCallback(() => {
    sessionStorage.setItem(BOOT_KEY, '1');
    setBooting(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-void-950">
        Skip to content
      </a>
      <AnimatePresence>{booting && <BootLoader key="boot" onDone={finishBoot} />}</AnimatePresence>

      <Background />
      <Crosshair />

      {!booting && (
        <>
          <ScrollProgress />
          <Navbar />
          <AnimatePresence mode="wait">
            <motion.main
              id="main"
              key={location.pathname}
              className="relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.main>
          </AnimatePresence>
          <Footer />
          <BackToTop />
        </>
      )}
    </MotionConfig>
  );
}
