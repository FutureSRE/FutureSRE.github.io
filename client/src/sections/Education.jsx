import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, CalendarDays, Award, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TechIcon from '../components/TechIcon';
import useCountUp from '../hooks/useCountUp';
import { education, journey, statusMeta } from '../data/profile';
import { fadeUp, scaleIn, stagger, viewport } from '../animations/variants';

function ScoreGauge({ score }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const v = useCountUp(score, { start: inView, decimals: 2, duration: 2.2 });
  const ticks = 40, on = Math.round((score / 100) * ticks);
  return (
    <div ref={ref} className="relative mx-auto h-52 w-52">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {Array.from({ length: ticks }).map((_, i) => {
          const a = ((i / ticks) * 360 - 90) * (Math.PI / 180);
          return (
            <motion.line key={i} x1={100 + Math.cos(a) * 72} y1={100 + Math.sin(a) * 72} x2={100 + Math.cos(a) * 92} y2={100 + Math.sin(a) * 92}
              strokeWidth="5" initial={{ stroke: '#1A222A' }} animate={inView ? { stroke: i < on ? '#FFB300' : '#1A222A' } : {}} transition={{ delay: i * 0.035, duration: 0.15 }} />
          );
        })}
        <circle cx="100" cy="100" r="62" fill="none" stroke="#232D37" strokeDasharray="2 4" />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-4xl font-bold tabular-nums text-fg" aria-label={`Academic score ${score} percent`}>{v}<span className="text-xl text-signal">%</span></p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-fg-dim">Academic score</p>
        </div>
      </div>
    </div>
  );
}

export default function Education() {
  const current = journey.filter((j) => j.status !== 'exploring');
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-x">
        <SectionHeading id="education-title" index="07" label="Education" title="Academic" highlight="Foundation." />
        <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <motion.article variants={scaleIn} className="hud panel-raised relative overflow-hidden p-6 sm:p-9">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <span className="grid h-12 w-12 place-items-center border border-signal/50 bg-signal/10 text-signal"><GraduationCap size={22} /></span>
                <h3 className="mt-6 text-2xl font-bold uppercase text-fg sm:text-3xl">{education.degree}</h3>
                <p className="mt-1 text-lg font-medium text-signal">{education.field}</p>
                <dl className="mt-6 space-y-3 text-[15px] text-fg-mute">
                  <div className="flex items-center gap-3"><dt className="sr-only">University</dt><BookOpen size={16} className="text-steel" /><dd>{education.university}</dd></div>
                  <div className="flex items-center gap-3"><dt className="sr-only">Duration</dt><CalendarDays size={16} className="text-steel" /><dd>{education.duration}</dd></div>
                  <div className="flex items-center gap-3"><dt className="sr-only">Result</dt><Award size={16} className="text-secure" /><dd>Graduated with <span className="font-semibold text-fg">{education.score}%</span></dd></div>
                </dl>
              </div>
              <ScoreGauge score={education.score} />
            </div>
          </motion.article>
          <motion.aside variants={fadeUp} className="panel p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">&gt; training --continuous</p>
            <h3 className="mt-3 text-xl font-bold uppercase text-fg">Always in training</h3>
            <p className="mt-2 text-[15px] text-fg-mute">Learning didn't stop at graduation. Current hands-on focus:</p>
            <ul className="mt-6 space-y-2">
              {current.map((j) => (
                <li key={j.step} className="flex items-center justify-between gap-3 border border-line bg-void-900 px-4 py-3">
                  <span className="flex items-center gap-3 text-[14.5px] text-fg"><TechIcon name={j.icon} size={16} className="text-fg-mute" /> {j.title}</span>
                  <span className="font-mono text-[10px] uppercase" style={{ color: statusMeta[j.status].color }}>{statusMeta[j.status].label.replace('Currently ', '')}</span>
                </li>
              ))}
            </ul>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
