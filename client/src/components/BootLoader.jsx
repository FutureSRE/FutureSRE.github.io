import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { EASE } from '../animations/variants';

const STEPS = ['Verifying operator identity', 'Arming monitors & alert rules', 'Loading incident runbooks', 'Perimeter scan complete'];

/** "Access granted" intro, once per session. */
export default function BootLoader({ onDone }) {
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const timers = STEPS.map((_, i) => setTimeout(() => setStep(i + 1), 180 + i * 230));
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1200);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(onDone, 1650);
    return () => { timers.forEach(clearTimeout); clearTimeout(done); cancelAnimationFrame(raf); };
  }, [onDone]);

  const granted = step >= STEPS.length;
  return (
    <motion.div className="fixed inset-0 z-[200] grid place-items-center bg-void-950 px-6" exit={{ opacity: 0, transition: { duration: 0.5, ease: EASE } }} role="status" aria-label="Loading portfolio">
      <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(circle,#000,transparent_70%)]" />
      <div className="relative w-full max-w-md">
        <div className="hud relative border border-line bg-void-900 p-6 sm:p-7">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-fg-dim">
            <span className="flex items-center gap-2 text-signal"><ShieldCheck size={15} /> Sentinel / auth</span>
            <span>{String(pct).padStart(3, '0')}%</span>
          </div>
          <ul className="mt-5 space-y-2 font-mono text-[12.5px]">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 transition-opacity ${i < step ? 'opacity-100' : 'opacity-25'}`}>
                <span className={i < step ? 'text-secure' : 'text-fg-dim'}>{i < step ? '[✓]' : '[ ]'}</span>
                <span className="text-fg-mute">{s}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 h-1.5 bg-void-700">
            <div className="h-full bg-signal" style={{ width: `${pct}%` }} />
          </div>
          <p className={`mt-4 font-display text-lg font-bold uppercase tracking-[0.25em] transition-colors ${granted ? 'text-secure' : 'text-fg-dim'}`}>
            {granted ? 'Access granted' : 'Authenticating…'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
