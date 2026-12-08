import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import TechIcon from '../components/TechIcon';
import { journey, statusMeta } from '../data/profile';
import { EASE, viewport } from '../animations/variants';

function Pill({ status }) {
  const m = statusMeta[status];
  return (
    <span className="inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[10px] uppercase tracking-wider" style={{ color: m.color, borderColor: `${m.color}55`, background: `${m.color}12` }}>
      <span className="h-1.5 w-1.5" style={{ background: m.color }} />{m.label}
    </span>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const counts = journey.reduce((a, j) => ({ ...a, [j.status]: (a[j.status] || 0) + 1 }), {});

  return (
    <section id="journey" aria-labelledby="journey-title" className="section">
      <div className="container-x">
        <SectionHeading id="journey-title" index="05" label="DevOps learning journey" title="From Application Support to" highlight="Site Reliability Engineering."
          description="An honest, living roadmap — eight levels, each labeled with where I actually am today." />

        {/* Legend + level meter */}
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} className="mb-10 flex flex-col gap-5 border border-line bg-void-900/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <ul className="flex flex-wrap gap-2" aria-label="Legend">
            {Object.keys(statusMeta).map((k) => <li key={k}><Pill status={k} /> <span className="ml-1 font-mono text-[11px] text-fg-dim">×{counts[k] || 0}</span></li>)}
          </ul>
          <div className="flex items-center gap-1" aria-hidden="true">
            {journey.map((j) => <span key={j.step} className="h-5 w-4 sm:w-6" style={{ background: statusMeta[j.status].color, opacity: j.status === 'exploring' ? 0.35 : j.status === 'learning' ? 0.7 : 1 }} />)}
          </div>
        </motion.div>

        <div ref={ref} className="relative">
          {/* track */}
          <div aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-line lg:hidden" />
          <motion.div aria-hidden="true" style={{ scaleY: scale }} className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-signal lg:hidden" />

          <ol className="relative grid gap-5 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-14 lg:pt-6">
            {journey.map((j, i) => {
              const m = statusMeta[j.status];
              return (
                <motion.li key={j.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: EASE, delay: (i % 4) * 0.08 }}
                  className="relative pl-14 lg:pl-0">
                  {/* desktop track: node + connector to next card in the row */}
                  <span aria-hidden="true" className="absolute -top-6 left-5 z-10 hidden h-3.5 w-3.5 border-2 bg-void lg:block" style={{ borderColor: m.color, boxShadow: `0 0 12px ${m.color}` }} />
                  {i % 4 !== 3 && (
                    <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 + (i % 4) * 0.15, ease: EASE }}
                      className="absolute -top-[18px] left-9 right-[-2.25rem] hidden h-[2px] origin-left lg:block" style={{ background: `linear-gradient(90deg, ${m.color}, ${statusMeta[journey[i + 1].status].color})` }} />
                  )}
                  <span className="absolute left-0 top-4 z-10 grid h-10 w-10 place-items-center border-2 bg-void font-mono text-[12px] font-semibold lg:hidden" style={{ borderColor: m.color, color: m.color }}>{j.step}</span>
                  <div className="hud panel group flex h-full flex-col p-5 transition-colors hover:border-line-strong">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-5xl font-bold leading-none text-void-600 transition-colors group-hover:text-fg-dim">{j.step}</span>
                      <span className="grid h-10 w-10 place-items-center border" style={{ color: m.color, borderColor: `${m.color}55` }}><TechIcon name={j.icon} size={18} /></span>
                    </div>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">Level {j.step}</p>
                    <h3 className="mt-1 text-lg font-bold uppercase leading-tight text-fg">{j.title}</h3>
                    <p className="mt-2 flex-1 text-[14px] leading-relaxed text-fg-mute">{j.text}</p>
                    <div className="mt-4"><Pill status={j.status} /></div>
                    <div className="mt-3 flex flex-wrap gap-1.5">{j.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: m.color, opacity: j.status === 'exploring' ? 0.4 : 1 }} />
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
