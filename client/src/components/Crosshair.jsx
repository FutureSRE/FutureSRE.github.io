import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useFinePointer } from '../hooks/useMediaQuery';

/** Targeting crosshair + coordinate readout following the mouse (desktop only). */
export default function Crosshair() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const wrap = useRef(null), h = useRef(null), v = useRef(null), ret = useRef(null), txt = useRef(null);

  useEffect(() => {
    if (!fine || reduce) return;
    let raf, x = -100, y = -100;
    const move = (e) => { x = e.clientX; y = e.clientY; cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
    const paint = () => {
      if (wrap.current) wrap.current.style.opacity = '1';
      if (h.current) h.current.style.transform = `translateY(${y}px)`;
      if (v.current) v.current.style.transform = `translateX(${x}px)`;
      if (ret.current) ret.current.style.transform = `translate(${x - 14}px, ${y - 14}px)`;
      if (txt.current) {
        txt.current.style.transform = `translate(${x + 18}px, ${y + 16}px)`;
        txt.current.textContent = `X:${String(x).padStart(4, '0')} Y:${String(y).padStart(4, '0')}`;
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, [fine, reduce]);

  if (!fine || reduce) return null;
  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden opacity-0 transition-opacity duration-300 lg:block">
      <div ref={h} className="absolute left-0 top-0 h-px w-full bg-signal/[0.07]" />
      <div ref={v} className="absolute left-0 top-0 h-full w-px bg-signal/[0.07]" />
      <div ref={ret} className="absolute left-0 top-0 h-7 w-7">
        <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-signal/70" />
        <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-signal/70" />
        <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-signal/70" />
        <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-signal/70" />
      </div>
      <div ref={txt} className="absolute left-0 top-0 font-mono text-[10px] text-signal/50" />
    </div>
  );
}
