import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from './motion';

/** Editorial section header: numbered eyebrow, serif title (last word italic), optional intro. */
export default function SectionHeader({ id, number, eyebrow, title, italic, intro, align = 'left', className = '' }) {
  const center = align === 'center';
  return (
    <motion.header variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport}
      className={`mb-12 sm:mb-16 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <motion.p variants={fadeUp} className={`eyebrow ${center ? 'justify-center' : ''}`}>
        {number && <span className="font-mono text-mute">{number}</span>}
        {eyebrow}
      </motion.p>
      <motion.h2 id={id} variants={fadeUp} className="mt-5 text-[2.35rem] leading-[1.06] text-ink xs:text-[2.6rem] sm:text-5xl lg:text-[3.6rem]">
        {title} {italic && <em className="text-forest">{italic}</em>}
      </motion.h2>
      {intro && <motion.p variants={fadeUp} className="mt-5 text-[16.5px] leading-relaxed text-mute sm:text-lg">{intro}</motion.p>}
    </motion.header>
  );
}
