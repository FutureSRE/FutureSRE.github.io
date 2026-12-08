import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import TechIcon from '../components/TechIcon';
import { skillCategories } from '../data/profile';
import { fadeUp, viewport, EASE } from '../animations/variants';

const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const idx = skillCategories.findIndex((c) => c.id === activeId);
  const active = skillCategories[idx];

  const onKey = (e) => {
    if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const next = skillCategories[(idx + dir + skillCategories.length) % skillCategories.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-x">
        <SectionHeading id="skills-title" index="04" label="Technical skills" title="My Engineering" highlight="Arsenal."
          description="Tools and concepts I work with in production support and continue to deepen on the path to SRE & DevOps." />

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="grid border border-line bg-void-850/80 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Skill categories" aria-orientation="vertical" onKeyDown={onKey}
            className="flex overflow-x-auto border-b border-line [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r [&::-webkit-scrollbar]:hidden">
            {skillCategories.map((c, i) => {
              const on = c.id === activeId;
              return (
                <button key={c.id} id={`tab-${c.id}`} role="tab" type="button" aria-selected={on} aria-controls="skills-panel" tabIndex={on ? 0 : -1} onClick={() => setActiveId(c.id)}
                  className={`relative flex shrink-0 items-center gap-3 border-line px-4 py-3.5 text-left transition-colors lg:border-b ${on ? 'bg-signal/[0.08] text-fg' : 'text-fg-mute hover:bg-void-800 hover:text-fg'}`}>
                  {on && <motion.span layoutId="skill-tab" className="absolute bottom-0 left-0 h-[2px] w-full bg-signal lg:top-0 lg:h-full lg:w-[3px]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="font-mono text-[11px] text-fg-dim">{String(i + 1).padStart(2, '0')}</span>
                  <TechIcon name={c.icon} size={16} className={on ? 'text-signal' : ''} />
                  <span className="whitespace-nowrap text-[13.5px] font-medium uppercase tracking-wide lg:whitespace-normal">
                    <span className="lg:hidden">{c.short}</span><span className="hidden lg:inline">{c.label}</span>
                  </span>
                  <span className="ml-auto hidden font-mono text-[11px] text-fg-dim lg:inline">[{c.skills.length}]</span>
                </button>
              );
            })}
          </div>

          <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`} className="relative min-h-[420px] p-5 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.3, ease: EASE }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">&gt; inventory --category={active.id}</p>
                <h3 className="mt-2 text-2xl font-bold uppercase text-fg sm:text-3xl">{active.label}</h3>
                <p className="mt-2 max-w-xl text-[15px] text-fg-mute">{active.blurb}</p>
                <motion.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }} className="mt-8 grid grid-cols-1 gap-3 xs:grid-cols-2 xl:grid-cols-3">
                  {active.skills.map((s, i) => (
                    <motion.li key={s.name}
                      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } }}
                      className="hud group relative flex items-center gap-3.5 border border-line bg-void-900 px-4 py-3.5 transition-colors hover:border-signal/60">
                      <span className="grid h-10 w-10 shrink-0 place-items-center border border-line-strong bg-void-850 transition-transform duration-300 group-hover:scale-110">
                        <TechIcon name={s.icon} size={19} className="text-signal" />
                      </span>
                      <span className="text-[15px] font-medium text-fg">{s.name}</span>
                      <span className="ml-auto font-mono text-[10px] text-fg-dim">{String(i + 1).padStart(2, '0')}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          {skillCategories.length} categories · {total} tools &amp; concepts · no inflated proficiency bars.
        </p>
      </div>
    </section>
  );
}
