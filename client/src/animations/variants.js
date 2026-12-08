export const EASE = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: i * 0.08 } }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: (i = 0) => ({ opacity: 1, transition: { duration: 0.8, ease: EASE, delay: i * 0.08 } }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94, y: 16 },
  show: (i = 0) => ({ opacity: 1, scale: 1, y: 0, transition: { duration: 0.65, ease: EASE, delay: i * 0.07 } }),
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const blurIn = {
  hidden: { opacity: 0, filter: 'blur(10px)', y: 14 },
  show: (i = 0) => ({ opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.8, ease: EASE, delay: i * 0.06 } }),
};

/** Common viewport config for scroll-triggered reveals. */
export const viewport = { once: true, amount: 0.2, margin: '0px 0px -60px 0px' };
