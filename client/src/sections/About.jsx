import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import TechIcon from '../components/TechIcon';
import { aboutParagraphs, focusAreas, profile, experienceYears, education } from '../data/profile';
import { fadeUp, scaleIn, stagger, viewport } from '../animations/variants';

const accent = { signal: '#FFB300', secure: '#2EE59D', steel: '#7FA6C9' };

function Dossier() {
  const rows = [
    ['Name', profile.name],
    ['Role', 'Application Support & Maintenance Engineer'],
    ['Unit', 'Tata Consultancy Services'],
    ['Assignment', 'Grainger.com · enterprise e-commerce'],
    ['Service', `${experienceYears()}+ years · since Oct 2023`],
    ['Station', 'Pune / Buldhana, Maharashtra, IN'],
    ['Training', `B.E. Computer Science · ${education.score}%`],
  ];
  return (
    <div className="hud panel-raised relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-void-900 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em]">
        <span className="text-signal">Operator dossier</span>
        <span className="text-fg-dim">File #SRW-2023</span>
      </div>
      <dl className="divide-y divide-line/70 px-5">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[92px_1fr] gap-3 py-2.5 sm:grid-cols-[110px_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{k}</dt>
            <dd className="text-[14.5px] text-fg">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-1.5 border-t border-line px-5 py-4 pr-5 sm:pr-48">
        {['reliability', 'observability', 'incident-mgmt', 'linux', 'cloud-native'].map((l) => <span key={l} className="tag">#{l}</span>)}
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 1.6, rotate: -18 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 200, damping: 14 }}
        className="pointer-events-none absolute bottom-5 right-4 hidden border-2 sm:block border-secure/70 bg-void-800/80 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-secure/90"
      >
        Target: SRE / DevOps
      </motion.div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading id="about-title" index="02" label="About me" title="Behind the" highlight="Systems." />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="space-y-5">
            {aboutParagraphs.map((p, i) => (
              <motion.p key={i} variants={fadeUp} className={i === 0 ? 'text-xl leading-relaxed text-fg sm:text-[1.4rem]' : 'text-base leading-relaxed text-fg-mute sm:text-[17px]'}>{p}</motion.p>
            ))}
          </motion.div>
          <motion.div variants={scaleIn} initial="hidden" whileInView="show" viewport={viewport}><Dossier /></motion.div>
        </div>

        <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="mt-14 grid gap-4 md:grid-cols-3">
          {focusAreas.map((f, i) => {
            const c = accent[f.accent];
            return (
              <motion.div key={f.title} variants={scaleIn} custom={i}>
                <TiltCard className="hud panel h-full p-6 sm:p-7">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center border" style={{ color: c, borderColor: `${c}66`, background: `${c}12` }}><TechIcon name={f.icon} size={22} /></span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-dim">Layer 0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold uppercase text-fg">{f.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-fg-mute">{f.text}</p>
                  </div>
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-1/3" style={{ background: c }} />
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
