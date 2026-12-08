import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ShieldCheck } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { navLinks, profile } from '../data/profile';
import useActiveSection from '../hooks/useActiveSection';
import StatusDot from './StatusDot';
import UtcClock from './UtcClock';
import { EASE } from '../animations/variants';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-line bg-void-950/85 backdrop-blur-md' : 'border-transparent bg-transparent'}`}
      >
        {/* status strip */}
        <div className="hidden border-b border-line/60 bg-void-950/70 md:block">
          <div className="container-x flex h-7 items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-fg-dim">
            <span className="flex items-center gap-2"><StatusDot size={6} /> Perimeter secure · all systems nominal</span>
            <span className="flex items-center gap-5">
              <span>Loc: Pune, IN</span>
              <UtcClock className="text-signal/80" />
            </span>
          </div>
        </div>
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label="Shyam Rajendra Wasankar – back to top">
            <span className="relative grid h-10 w-10 place-items-center border border-signal/60 bg-void-900 text-signal">
              <ShieldCheck size={20} strokeWidth={1.75} />
              <span className="absolute -bottom-px -right-px h-2 w-2 bg-signal" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-bold uppercase tracking-wide text-fg">Shyam Wasankar</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim group-hover:text-signal">SRE · DevOps · Sentinel</span>
            </span>
          </a>

          <ul className="hidden items-center lg:flex">
            {navLinks.map((l, i) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <a href={`#${l.id}`} aria-current={on ? 'true' : undefined} className={`relative block px-3 py-2 font-mono text-[12px] uppercase tracking-[0.12em] transition-colors ${on ? 'text-signal' : 'text-fg-mute hover:text-fg'}`}>
                    <span className="mr-1 text-fg-dim">0{i + 1}</span>{l.label}
                    {on && <motion.span layoutId="nav-bar" className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-signal" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.resume} download className="hidden min-h-[40px] items-center gap-2 border border-line-strong px-3.5 font-mono text-[12px] uppercase tracking-wider text-fg transition hover:border-signal hover:text-signal sm:inline-flex">
              <Download size={14} /> Resume
            </a>
            <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center border border-line-strong text-fg lg:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu">
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu" className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="absolute inset-0 bg-void-950" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.5, ease: EASE }} />
            <div className="absolute inset-0 grid-bg opacity-60" />
            <div className="relative flex h-full flex-col px-6 pb-8 pt-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal">// Navigation</span>
                <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center border border-line-strong" aria-label="Close menu" autoFocus>
                  <X size={20} />
                </button>
              </div>
              <div className="hazard mt-6 h-1.5 opacity-80" />
              <ul className="mt-6 flex flex-1 flex-col">
                {navLinks.map((l, i) => (
                  <motion.li key={l.id} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.45, ease: EASE }}>
                    <a href={`#${l.id}`} onClick={() => setOpen(false)} className={`flex items-baseline gap-4 border-b border-line py-4 font-display text-3xl font-bold uppercase ${active === l.id ? 'text-signal' : 'text-fg'}`}>
                      <span className="font-mono text-xs text-fg-dim">0{i + 1}</span>{l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="grid grid-cols-2 gap-3">
                <a href={profile.resume} download className="flex min-h-[48px] items-center justify-center gap-2 bg-signal font-mono text-sm font-semibold uppercase text-void-950"><Download size={16} /> Resume</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center justify-center gap-2 border border-line-strong font-mono text-sm uppercase text-fg"><FaLinkedinIn /> LinkedIn</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
