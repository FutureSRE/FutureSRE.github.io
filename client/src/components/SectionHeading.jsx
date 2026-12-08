import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '../animations/variants';

/** Section header: [ SEC-03 ] LABEL ──── then a big title. */
export default function SectionHeading({ index, label, title, highlight, description, id }) {
  return (
    <motion.header variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="mb-12 max-w-3xl sm:mb-14">
      <motion.p variants={fadeUp} className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em]">
        <span className="whitespace-nowrap text-signal">[ SEC-{index} ]</span>
        <span className="text-fg-mute">{label}</span>
        <span className="hidden h-px w-16 bg-gradient-to-r from-signal/70 to-transparent sm:block" />
      </motion.p>
      <motion.h2 id={id} variants={fadeUp} className="mt-4 text-[2.15rem] font-bold uppercase leading-[1.02] text-fg xs:text-[2.5rem] sm:text-5xl lg:text-[3.5rem]">
        {title} {highlight && <span className="text-signal">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-relaxed text-fg-mute sm:text-lg">{description}</motion.p>
      )}
    </motion.header>
  );
}
