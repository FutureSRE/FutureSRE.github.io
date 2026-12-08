import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/** Fixed ambient backdrop: tactical grid, scanlines, slow sweep band, vignette. */
export default function Background() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gy = useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : '-240px']);
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '60%']);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div style={{ y: gy }} className="absolute inset-x-0 -top-10 h-[calc(100%+300px)] grid-bg [mask-image:linear-gradient(to_bottom,#000_0%,rgba(0,0,0,.55)_60%,transparent_100%)]" />
      <motion.div style={{ y: glowY }} className="absolute left-1/2 top-[-25vh] h-[60vh] w-[90vw] -translate-x-1/2 rounded-[50%] bg-signal/[0.05] blur-[110px]" />
      <div className="absolute bottom-[-20vh] right-[-10vw] h-[50vh] w-[50vw] rounded-full bg-steel/[0.05] blur-[120px]" />
      <div className="absolute inset-0 scanlines opacity-60" />
      <div className="absolute inset-x-0 top-0 h-40 animate-scan bg-gradient-to-b from-transparent via-signal/[0.025] to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(6,8,9,0.9)_100%)]" />
    </div>
  );
}
