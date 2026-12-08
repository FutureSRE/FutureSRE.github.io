import { useEffect, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Radio, Building2, MapPin, Briefcase, ChevronDown } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import StatusDot from '../components/StatusDot';
import SimBadge from '../components/SimBadge';
import TechIcon, { brandMeta } from '../components/TechIcon';
import useTypewriter from '../hooks/useTypewriter';
import { useFinePointer } from '../hooks/useMediaQuery';
import { profile, heroTerminal, marqueeTools, experienceYears } from '../data/profile';
import { EASE, fadeUp, stagger } from '../animations/variants';

/* Monitored "defense layers" plotted on the radar (angle in deg, radius 0–1) */
const BLIPS = [
  { label: 'EDGE / CDN', a: 28, r: 0.86 },
  { label: 'WAF', a: 112, r: 0.7 },
  { label: 'APP TIER', a: 200, r: 0.52 },
  { label: 'K8S PODS', a: 262, r: 0.78 },
  { label: 'BATCH', a: 320, r: 0.38 },
];
const SWEEP_S = 4.5;

function Radar() {
  const reduce = useReducedMotion();
  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="rg" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFB300" stopOpacity="0.08" />
            <stop offset="1" stopColor="#FFB300" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#rg)" />
        {[190, 142, 95, 48].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#34404C" strokeWidth="1" strokeDasharray={r === 190 ? '0' : '3 5'} />
        ))}
        <line x1="10" y1="200" x2="390" y2="200" stroke="#232D37" />
        <line x1="200" y1="10" x2="200" y2="390" stroke="#232D37" />
        {Array.from({ length: 72 }).map((_, i) => {
          const a = (i * 5 * Math.PI) / 180;
          const len = i % 6 === 0 ? 10 : 4;
          return <line key={i} x1={200 + Math.cos(a) * 190} y1={200 + Math.sin(a) * 190} x2={200 + Math.cos(a) * (190 - len)} y2={200 + Math.sin(a) * (190 - len)} stroke="#4C6A86" strokeWidth="1" />;
        })}
      </svg>

      {!reduce && (
        <div className="absolute inset-[2.5%] animate-sweep">
          {/* mirrored so the fading trail sits behind the clockwise-moving beam */}
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: 'conic-gradient(from 90deg, rgba(255,179,0,0.32), rgba(255,179,0,0) 16%, transparent 100%)', transform: 'scaleY(-1)' }}
          />
          <div className="absolute left-1/2 top-1/2 h-px w-1/2 origin-left bg-signal/80 shadow-[0_0_8px_#FFB300]" />
        </div>
      )}

      {BLIPS.map((b) => {
        const rad = (b.a * Math.PI) / 180;
        const x = 50 + Math.cos(rad) * b.r * 47.5;
        const y = 50 + Math.sin(rad) * b.r * 47.5;
        const delay = (b.a / 360) * SWEEP_S;
        return (
          <div key={b.label} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
            <motion.span
              className="absolute -left-1.5 -top-1.5 block h-3 w-3 rounded-full bg-secure shadow-[0_0_12px_#2EE59D]"
              animate={reduce ? undefined : { opacity: [1, 0.25, 0.25], scale: [1.35, 1, 1] }}
              transition={{ duration: SWEEP_S, repeat: Infinity, delay, times: [0, 0.5, 1], ease: 'easeOut' }}
            />
            <span className="absolute left-3 top-1 whitespace-nowrap font-mono text-[9.5px] tracking-wider text-fg-mute sm:text-[10.5px]">{b.label}</span>
          </div>
        );
      })}
      <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-signal" />
    </div>
  );
}

const PAD = 21;
const toneClass = { neon: 'text-secure', cyan: 'text-signal', violet: 'text-steel' };

function Sitrep() {
  const lines = useMemo(() => heroTerminal.map((r) => `${r.key.padEnd(PAD, '.')} ${r.value}`), []);
  const { typed, activeLine } = useTypewriter(lines, { speed: 12, lineDelay: 120, startDelay: 900 });
  return (
    <div className="border border-line bg-void-950/80 p-4 font-mono text-[12px] leading-[1.75] sm:text-[12.5px]" aria-label="Infrastructure status report">
      <ul className="sr-only">{heroTerminal.map((r) => <li key={r.key}>{r.key}: {r.value}</li>)}</ul>
      <div aria-hidden="true" className="min-h-[132px]">
        {typed.map((text, i) => {
          const row = heroTerminal[i];
          const done = i < activeLine;
          return (
            <p key={i} className="whitespace-pre">
              <span className={done ? 'text-secure' : 'text-fg-dim'}>{done ? '■ ' : '□ '}</span>
              <span className="text-fg-mute">{text.slice(0, PAD)}</span>
              <span className={`font-semibold uppercase ${toneClass[row.tone]}`}>{text.slice(PAD)}</span>
              {activeLine === i && <span className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] animate-blink bg-signal" />}
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const years = experienceYears();

  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 }), sy = useSpring(my, { stiffness: 50, damping: 18 });
  const px = useTransform(sx, [-1, 1], [-12, 12]);
  const py = useTransform(sy, [-1, 1], [-10, 10]);
  const rx = useTransform(sy, [-1, 1], [4, -4]);
  const ry = useTransform(sx, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (!fine || reduce) return;
    const onMove = (e) => { mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1); };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [fine, reduce, mx, my]);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center pb-24 pt-28 md:pt-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <motion.div variants={stagger(0.09, 0.05)} initial="hidden" animate="show" className="relative z-10">
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 border border-secure/40 bg-secure/[0.07] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-secure">
              <StatusDot size={6} /> Operator on duty
            </span>
            <span className="tag"><Building2 size={12} /> TCS · {profile.client}</span>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 font-mono text-[13px] uppercase tracking-[0.2em] text-fg-mute">Hi, I&apos;m</motion.p>
          <motion.h1 id="hero-title" variants={fadeUp} className="mt-2 text-[2.7rem] font-bold uppercase leading-[0.95] text-fg xs:text-[3.2rem] sm:text-7xl xl:text-[5.4rem]">
            Shyam <span className="block">Rajendra</span> <span className="block text-signal">Wasankar</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 border-l-2 border-signal pl-4 font-display text-xl font-semibold uppercase leading-snug text-fg sm:text-2xl">
            Engineering Reliability. <span className="text-signal">Building Resilience.</span>
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 font-mono text-[13px] leading-relaxed text-steel sm:text-sm">
            Application Support Engineer <span className="text-fg-dim">//</span> Aspiring SRE &amp; DevOps Engineer
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-fg-mute sm:text-base">
            Passionate about production reliability, infrastructure monitoring, incident management, and building resilient systems.
            Experienced in enterprise production environments and continuously evolving towards modern SRE and DevOps engineering.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <MagneticButton href="#about" variant="primary">Explore My Journey <ArrowRight size={16} /></MagneticButton>
            <MagneticButton href={profile.resume} download variant="secondary"><Download size={16} /> Download Resume</MagneticButton>
            <MagneticButton href="#contact" variant="ghost"><Radio size={16} /> Let&apos;s Connect</MagneticButton>
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-10 grid max-w-lg grid-cols-3 border border-line bg-void-900/60">
            {[
              { icon: Briefcase, k: 'Experience', v: `${years}+ yrs` },
              { icon: Building2, k: 'Company', v: 'TCS' },
              { icon: MapPin, k: 'Based in', v: 'Pune, IN' },
            ].map(({ icon: I, k, v }, i) => (
              <div key={k} className={`px-3 py-3.5 sm:px-4 ${i ? 'border-l border-line' : ''}`}>
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim"><I size={11} /> {k}</dt>
                <dd className="mt-1 font-display text-base font-bold uppercase text-fg">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE, delay: 0.3 }} className="relative z-10 [perspective:1200px]">
          <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className="hud panel-raised p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="flex items-center gap-2 text-signal"><span className="h-2 w-2 animate-flicker bg-signal" /> Perimeter monitor</span>
              <SimBadge />
            </div>
            <motion.div style={reduce ? undefined : { x: px, y: py }} className="mx-auto max-w-[400px]">
              <Radar />
            </motion.div>
            <div className="mt-5"><Sitrep /></div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-fg-dim">
              <span>Threat level: <span className="text-secure">low</span></span>
              <span>SLO target: <span className="text-signal">99.9%+</span></span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 hidden overflow-hidden border-y border-line bg-void-950/70 py-3 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] md:block">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {[...marqueeTools, ...marqueeTools].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-fg-dim">
              <TechIcon name={t} size={15} colored={false} className="text-fg-mute" /> {brandMeta[t]?.label}
            </span>
          ))}
        </div>
      </div>

      <a href="#dashboard" aria-label="Scroll to dashboard" className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-fg-dim hover:text-signal lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
