import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Building2, CalendarDays, ChevronDown, Globe, Plus, Minus } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import StatusDot from '../components/StatusDot';
import TechIcon from '../components/TechIcon';
import { experience, education } from '../data/profile';
import { fadeUp, stagger, viewport, EASE } from '../animations/variants';

const toolIcon = { Datadog: 'datadog', Splunk: 'splunk', Akamai: 'akamai', Linux: 'linux', Kubernetes: 'kubernetes', Jira: 'jira', ServiceNow: 'Workflow' };

function Runbook({ item, index, open, onToggle }) {
  const id = `rb-${index}`;
  return (
    <motion.li variants={fadeUp} className={`border transition-colors duration-300 ${open ? 'border-signal/60 bg-signal/[0.04]' : 'border-line bg-void-900/50 hover:border-line-strong'}`}>
      <h4>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left sm:px-5">
          <span className={`grid h-9 w-9 shrink-0 place-items-center border ${open ? 'border-signal text-signal' : 'border-line-strong text-fg-mute'}`}><TechIcon name={item.icon} size={16} /></span>
          <span className="flex-1">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">RB-{String(index + 1).padStart(2, '0')}</span>
            <span className="block font-display text-[16px] font-semibold uppercase text-fg">{item.title}</span>
          </span>
          <span className="grid h-7 w-7 place-items-center border border-line-strong text-fg-mute">{open ? <Minus size={14} /> : <Plus size={14} />}</span>
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
            <ul className="space-y-2 px-4 pb-4 sm:px-5">
              {item.points.map((p) => (
                <li key={p} className="flex gap-3 text-[14.5px] leading-relaxed text-fg-mute">
                  <span className="mt-[2px] font-mono text-signal">›</span>{p}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const [openSet, setOpenSet] = useState(() => new Set([0, 1]));
  const allOpen = openSet.size === experience.responsibilities.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const toggle = (i) => setOpenSet((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading id="experience-title" index="03" label="Professional experience" title="Where I've Made an" highlight="Impact." />

        <div ref={ref} className="relative pl-8 sm:pl-14">
          <div aria-hidden="true" className="absolute bottom-0 left-[11px] top-2 w-[2px] bg-line sm:left-[19px]" />
          <motion.div aria-hidden="true" style={{ scaleY: progress }} className="absolute bottom-0 left-[11px] top-2 w-[2px] origin-top bg-signal sm:left-[19px]" />

          <article className="relative">
            <span className="absolute -left-8 top-2 grid h-6 w-6 place-items-center border-2 border-signal bg-void sm:-left-14 sm:h-10 sm:w-10"><StatusDot size={8} square color="#FFB300" /></span>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="hud panel-raised p-5 sm:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 border border-secure/40 bg-secure/[0.07] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-secure"><StatusDot size={6} /> Active assignment</span>
                  <h3 className="mt-4 text-2xl font-bold uppercase text-fg sm:text-3xl">{experience.role}</h3>
                  <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-fg-mute">
                    <span className="inline-flex items-center gap-1.5"><Building2 size={15} className="text-signal" /> {experience.company}</span>
                    <span className="inline-flex items-center gap-1.5"><Globe size={15} className="text-steel" /> Client: {experience.client}</span>
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 self-start border border-line-strong bg-void-900 px-3.5 py-2 font-mono text-[12px] uppercase text-fg"><CalendarDays size={14} className="text-signal" /> {experience.duration}</span>
              </div>
              <p className="mt-6 max-w-3xl text-[15.5px] leading-relaxed text-fg-mute sm:text-base">{experience.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {experience.tools.map((t) => <span key={t} className="tag !text-fg"><TechIcon name={toolIcon[t]} size={13} /> {t}</span>)}
              </div>
              <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
                <p className="label">Runbook · {experience.responsibilities.length} responsibilities</p>
                <button type="button" onClick={() => setOpenSet(allOpen ? new Set() : new Set(experience.responsibilities.map((_, i) => i)))} className="inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[11px] uppercase text-signal hover:bg-signal/10">
                  <ChevronDown size={13} className={`transition-transform ${allOpen ? 'rotate-180' : ''}`} /> {allOpen ? 'collapse all' : 'expand all'}
                </button>
              </div>
              <motion.ul variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={viewport} className="mt-4 grid gap-3 lg:grid-cols-2 lg:items-start">
                {experience.responsibilities.map((r, i) => <Runbook key={r.title} item={r} index={i} open={openSet.has(i)} onToggle={() => toggle(i)} />)}
              </motion.ul>
            </motion.div>
          </article>

          <article className="relative mt-10">
            <span className="absolute -left-8 top-1 grid h-6 w-6 place-items-center border-2 border-steel bg-void sm:-left-14 sm:h-10 sm:w-10"><span className="h-2 w-2 bg-steel" /></span>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="border border-dashed border-line-strong p-5 sm:p-6">
              <p className="label">{education.duration} · Origin</p>
              <p className="mt-1.5 font-display text-lg font-semibold uppercase text-fg">{education.degree} – {education.field}</p>
              <p className="text-sm text-fg-mute">{education.university}</p>
            </motion.div>
          </article>
        </div>
      </div>
    </section>
  );
}
