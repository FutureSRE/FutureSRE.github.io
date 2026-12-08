import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a href="#top" aria-label="Back to top" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center border border-line-strong bg-void-900/95 text-signal transition hover:border-signal sm:bottom-8 sm:right-8">
          <motion.span className="absolute bottom-0 left-0 h-[2px] bg-signal" style={{ width: '100%', scaleX: scrollYProgress, originX: 0 }} />
          <ArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
