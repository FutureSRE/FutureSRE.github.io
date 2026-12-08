import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import StatusLabel from '../components/StatusLabel';
import { roadmap } from '../data/roadmap';
import { fadeUp, stagger } from '../components/motion';

export default function LearningRoadmap() {
  const counts = roadmap.reduce((a, r) => ({ ...a, [r.status]: (a[r.status] || 0) + 1 }), {});
  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="section bg-stone/60">
      <div className="page-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="roadmap-title" number="06" eyebrow="Roadmap" title="Currently Learning &" italic="Exploring"
            intro="An honest view of where I am — updated as skills move from exploring, to learning, to everyday practice." className="!mb-8" />
          <ul className="flex flex-wrap gap-3" aria-label="Status summary">
            {['Practicing', 'Learning', 'Exploring'].map((s) => (
              <li key={s} className="flex items-center gap-2"><StatusLabel status={s} /><span className="text-[13px] text-mute">× {counts[s] || 0}</span></li>
            ))}
          </ul>
        </div>

        <motion.ol variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="relative">
          <span aria-hidden="true" className="absolute bottom-8 left-[19px] top-8 w-px bg-line" />
          {roadmap.map((r, i) => (
            <motion.li key={r.title} variants={fadeUp} className="relative flex gap-6 pb-4 last:pb-0">
              <span className={`relative z-10 mt-5 grid h-10 w-10 shrink-0 place-items-center rounded-full border font-mono text-[11px] ${r.status === 'Practicing' ? 'border-forest bg-forest text-ivory' : r.status === 'Learning' ? 'border-sage bg-ivory text-forest' : 'border-line bg-ivory text-mute'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="card card-hover flex flex-1 flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <h3 className="font-serif text-[1.35rem] leading-tight text-ink">{r.title}</h3>
                  <p className="mt-1 text-[14px] text-mute">{r.text}</p>
                </div>
                <StatusLabel status={r.status} className="self-start sm:self-center" />
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
