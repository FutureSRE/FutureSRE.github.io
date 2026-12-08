import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const variants = {
  primary: 'bg-signal text-void-950 font-semibold hover:bg-signal-soft shadow-[0_0_0_1px_#FFB300,0_12px_40px_-14px_rgba(255,179,0,.7)]',
  secondary: 'border border-line-strong bg-void-850/80 text-fg hover:border-signal hover:text-signal',
  ghost: 'border border-transparent text-fg-mute hover:text-fg hover:border-line',
};

/** Sharp-edged tactical CTA, gently pulled toward the cursor. */
export default function MagneticButton({ children, href, variant = 'primary', strength = 0.3, className = '', ...props }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 240, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  const Comp = href ? motion.a : motion.button;

  return (
    <Comp
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden px-6 py-3 font-mono text-[13px] uppercase tracking-[0.12em] transition-colors duration-200 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))] ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </Comp>
  );
}
