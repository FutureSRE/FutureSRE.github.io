import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Briefcase, Siren, ShieldCheck, Clock, Info, Search, Eye, Wrench, CheckCircle2, ScrollText } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SimBadge from '../components/SimBadge';
import StatusDot from '../components/StatusDot';
import useCountUp from '../hooks/useCountUp';
import { experienceYears } from '../data/profile';
import { fadeUp, scaleIn, stagger, viewport, EASE } from '../animations/variants';

const C = { signal: '#FFB300', secure: '#2EE59D', steel: '#7FA6C9', alert: '#FF4D4F' };

const rand = (seed) => { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); };
const seedSeries = (n, base, amp, seed) => { const r = rand(seed); return Array.from({ length: n }, (_, i) => base + Math.sin(i / 3) * amp * 0.5 + (r() - 0.5) * amp); };

/** Stepped (square-wave) path — reads like an instrument trace. */
function stepPath(data, w, h, min, max) {
  const step = w / (data.length - 1);
  const y = (v) => (h - ((v - min) / (max - min)) * h).toFixed(1);
  let d = `M0,${y(data[0])}`;
  for (let i = 1; i < data.length; i++) d += ` H${(i * step).toFixed(1)} V${y(data[i])}`;
  return d;
}

function useStream(initial, { base, amp, interval = 1300, active }) {
  const [data, setData] = useState(initial);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.max(base - amp, Math.min(base + amp, last + (Math.random() - 0.5) * amp * 0.7 + (base - last) * 0.15));
        return [...prev.slice(1), next];
      });
    }, interval);
    return () => clearInterval(id);
  }, [active, base, amp, interval]);
  return data;
}

/* ---------- KPI ---------- */

const Bars = memo(function Bars({ color, seed }) {
  const data = useMemo(() => seedSeries(20, 55, 50, seed), [seed]);
  return (
    <div className="flex h-8 items-end gap-[3px]" aria-hidden="true">
      {data.map((v, i) => (
        <motion.span key={i} className="flex-1 origin-bottom" style={{ background: color, opacity: 0.25 + (i / data.length) * 0.6, height: `${Math.max(12, Math.min(100, v))}%` }}
          initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03, duration: 0.5, ease: EASE }} />
      ))}
    </div>
  );
});

function Kpi({ icon: Icon, value, decimals = 0, suffix, label, code, color, seed, inView, raw, i }) {
  const n = useCountUp(value ?? 0, { start: inView, decimals, duration: 2.2 });
  return (
    <motion.article variants={scaleIn} custom={i} className="hud panel p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center border border-line-strong" style={{ color }}><Icon size={17} /></span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">{code}</span>
      </div>
      <p className="mt-5 font-display text-[2.6rem] font-bold leading-none tabular-nums text-fg">
        {raw ?? n}<span style={{ color }}>{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-fg-mute">{label}</p>
      <div className="mt-5"><Bars color={color} seed={seed} /></div>
    </motion.article>
  );
}

/* ---------- Throughput ---------- */

function Throughput({ active }) {
  const a = useStream(useMemo(() => seedSeries(36, 60, 26, 7), []), { base: 60, amp: 26, active });
  const b = useStream(useMemo(() => seedSeries(36, 22, 10, 3), []), { base: 22, amp: 10, active });
  const W = 600, H = 200;
  const last = a[a.length - 1];
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="label">requests / min · web tier</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-fg">{(last * 210).toFixed(0)} <span className="font-mono text-sm font-normal text-fg-dim">RPM</span></p>
        </div>
        <div className="flex gap-4 font-mono text-[11px] uppercase text-fg-mute">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 bg-signal" /> throughput</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 bg-steel" /> p95 latency</span>
        </div>
      </div>
      <div className="relative h-[200px] border-b border-l border-line-strong sm:h-[230px]">
        <div aria-hidden="true" className="absolute inset-0 grid-bg [background-size:40px_40px] opacity-70" />
        <div aria-hidden="true" className="absolute inset-x-0 top-[22%] border-t border-dashed border-alert/40">
          <span className="absolute -top-4 right-1 font-mono text-[9.5px] uppercase text-alert/70">alert threshold</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" role="img" aria-label="Simulated throughput and latency chart">
          <defs>
            <linearGradient id="tpf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C.signal} stopOpacity="0.22" /><stop offset="1" stopColor={C.signal} stopOpacity="0" /></linearGradient>
          </defs>
          <path d={`${stepPath(a, W, H, 0, 100)} V${H} H0 Z`} fill="url(#tpf)" />
          <path d={stepPath(a, W, H, 0, 100)} fill="none" stroke={C.signal} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d={stepPath(b, W, H, 0, 100)} fill="none" stroke={C.steel} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim" aria-hidden="true"><span>-60m</span><span>-45m</span><span>-30m</span><span>-15m</span><span>now</span></div>
    </div>
  );
}

/* ---------- Error budget (segmented) ---------- */

function ErrorBudget({ inView }) {
  const pct = 72;
  const v = useCountUp(pct, { start: inView, duration: 2 });
  const segs = 24;
  const on = Math.round((pct / 100) * segs);
  return (
    <div>
      <div className="flex items-end justify-between">
        <p className="font-display text-5xl font-bold tabular-nums text-fg">{v}<span className="text-2xl text-secure">%</span></p>
        <p className="pb-1 font-mono text-[11px] uppercase text-secure">burn: nominal</p>
      </div>
      <div className="mt-4 grid grid-cols-[repeat(24,1fr)] gap-[3px]" aria-hidden="true">
        {Array.from({ length: segs }).map((_, i) => (
          <motion.span key={i} className="h-7" initial={{ background: '#1A222A' }}
            animate={inView ? { background: i < on ? (i < on - 4 ? C.secure : C.signal) : '#1A222A' } : {}}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.2 }} />
        ))}
      </div>
      <p className="mt-4 text-[14px] text-fg-mute">Error budget remaining · 30-day window against a 99.9% availability SLO.</p>
    </div>
  );
}

/* ---------- Service health ---------- */

const services = [
  { name: 'storefront-web', v: 92, ok: true },
  { name: 'search-api', v: 78, ok: true },
  { name: 'checkout-svc', v: 85, ok: true },
  { name: 'cdn-edge', v: 96, ok: true },
  { name: 'batch-scheduler', v: 61, ok: false },
];

function ServiceHealth({ inView }) {
  return (
    <ul className="space-y-3.5">
      {services.map((s, i) => (
        <li key={s.name} className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
          <StatusDot size={7} square color={s.ok ? C.secure : C.signal} />
          <div>
            <span className="font-mono text-[12px] text-fg">{s.name}</span>
            <div className="mt-1.5 h-1.5 bg-void-700">
              <motion.div className="h-full" style={{ background: s.ok ? C.secure : C.signal }} initial={{ width: 0 }} animate={inView ? { width: `${s.v}%` } : {}} transition={{ duration: 1.3, delay: 0.2 + i * 0.1, ease: EASE }} />
            </div>
          </div>
          <span className={`font-mono text-[10.5px] uppercase ${s.ok ? 'text-secure' : 'text-signal'}`}>{s.ok ? 'healthy' : 'degraded'}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Incident lifecycle ---------- */

const stages = [{ icon: Eye, label: 'Detect' }, { icon: Search, label: 'Triage' }, { icon: Wrench, label: 'Mitigate' }, { icon: CheckCircle2, label: 'Resolve' }, { icon: ScrollText, label: 'RCA' }];

function Lifecycle({ active }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % stages.length), 1500);
    return () => clearInterval(id);
  }, [active, reduce]);
  return (
    <ol className="space-y-2">
      {stages.map(({ icon: I, label }, i) => {
        const done = i < step, cur = i === step;
        return (
          <li key={label} className={`flex items-center gap-3 border px-3 py-2 transition-colors duration-300 ${cur ? 'border-signal bg-signal/10' : 'border-line'}`}>
            <I size={15} className={cur ? 'text-signal' : done ? 'text-secure' : 'text-fg-dim'} />
            <span className={`font-mono text-[12px] uppercase tracking-wider ${cur ? 'text-signal' : done ? 'text-fg' : 'text-fg-dim'}`}>{String(i + 1).padStart(2, '0')} · {label}</span>
            <span className="ml-auto font-mono text-[10px] uppercase">{cur ? <span className="text-signal">in progress</span> : done ? <span className="text-secure">done</span> : <span className="text-fg-dim">queued</span>}</span>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Event feed ---------- */

const EVENTS = [
  ['INFO', 'cdn-edge cache-hit ratio nominal'],
  ['WARN', 'bot traffic spike detected at edge'],
  ['INFO', 'rate-limit rule engaged · scrapers throttled'],
  ['INFO', 'pod restart investigated · OOM ruled out'],
  ['WARN', 'p95 latency above baseline · triage'],
  ['INFO', 'batch job completed · 0 failures'],
  ['INFO', '5xx rate back under threshold'],
  ['INFO', 'synthetic health checks passing'],
];
const lvl = { INFO: 'text-secure', WARN: 'text-signal' };

function EventFeed({ active }) {
  const reduce = useReducedMotion();
  const [head, setHead] = useState(0);
  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => setHead((h) => h + 1), 2200);
    return () => clearInterval(id);
  }, [active, reduce]);
  const rows = Array.from({ length: 5 }, (_, i) => ({ id: head + i, e: EVENTS[(head + i) % EVENTS.length] }));
  return (
    <ul className="space-y-1.5 overflow-hidden font-mono text-[11.5px]" style={{ height: 172 }}>
      <AnimatePresence initial={false}>
        {rows.map(({ id, e }) => (
          <motion.li key={id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4 }} className="flex gap-2 border-b border-line/60 pb-1.5">
            <span className={`${lvl[e[0]]} w-10 shrink-0`}>[{e[0]}]</span>
            <span className="truncate text-fg-mute">{e[1]}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

/* ---------- Section ---------- */

const Panel = ({ title, code, children, className = '', right }) => (
  <motion.div variants={fadeUp} className={`panel min-w-0 p-5 sm:p-6 ${className}`}>
    <div className="mb-5 flex items-center justify-between gap-3 border-b border-line pb-3">
      <h3 className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-fg">
        <span className="text-signal">{code}</span> {title}
      </h3>
      {right ?? <SimBadge />}
    </div>
    {children}
  </motion.div>
);

export default function Dashboard() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.1 });
  const seen = useInView(ref, { once: true, amount: 0.1 });
  const reduce = useReducedMotion();
  const years = experienceYears();

  const kpis = [
    { icon: Briefcase, value: years, decimals: years % 1 ? 1 : 0, suffix: '+', label: 'Years enterprise exp.', code: 'KPI-01', color: C.signal, seed: 11 },
    { icon: Siren, value: 100, suffix: '+', label: 'Incidents resolved', code: 'KPI-02', color: C.secure, seed: 23 },
    { icon: ShieldCheck, value: 99.9, decimals: 1, suffix: '%+', label: 'Target availability', code: 'KPI-03', color: C.steel, seed: 37 },
    { icon: Clock, raw: '24/7', suffix: '', label: 'Production support', code: 'KPI-04', color: C.signal, seed: 51 },
  ];

  return (
    <section id="dashboard" ref={ref} aria-labelledby="dashboard-title" className="section">
      <div className="container-x">
        <SectionHeading id="dashboard-title" index="01" label="Live engineering dashboard" title="Defense" highlight="Posture."
          description="A command-center view of the work I do — production support, incident response and the reliability targets I help defend." />

        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewport} className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k, i) => <Kpi key={k.label} {...k} i={i} inView={seen} />)}
        </motion.div>

        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="mt-4 grid gap-4 lg:grid-cols-3">
          <Panel code="MON-01" title="Throughput & latency" className="lg:col-span-2"><Throughput active={inView && !reduce} /></Panel>
          <Panel code="MON-02" title="Service health"><ServiceHealth inView={seen} /></Panel>
          <Panel code="SLO-01" title="Error budget"><ErrorBudget inView={seen} /></Panel>
          <Panel code="IR-01" title="Incident lifecycle"><Lifecycle active={inView} /></Panel>
          <Panel code="SEC-LOG" title="Event feed"><EventFeed active={inView} /></Panel>
        </motion.div>

        <p className="mt-5 flex items-start gap-2 font-mono text-[11px] leading-relaxed text-fg-dim">
          <Info size={13} className="mt-0.5 shrink-0 text-steel" />
          Panels marked “Simulated” are illustrative portfolio visualizations — not live production or client telemetry. Headline figures reflect my professional experience.
        </p>
      </div>
    </section>
  );
}
