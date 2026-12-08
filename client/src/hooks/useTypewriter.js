import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Types an array of lines character-by-character.
 * Returns the lines typed so far (last one may be partial) and a done flag.
 */
export default function useTypewriter(lines, { speed = 22, lineDelay = 260, startDelay = 400, enabled = true } = {}) {
  const reduce = useReducedMotion();
  const [state, setState] = useState({ line: 0, char: 0 });

  useEffect(() => {
    if (!enabled || reduce) return;
    let line = 0;
    let char = 0;
    let timer;
    const tick = () => {
      if (line >= lines.length) return;
      const current = lines[line];
      if (char < current.length) {
        char += 1;
        setState({ line, char });
        timer = setTimeout(tick, speed + Math.random() * speed * 0.8);
      } else {
        line += 1;
        char = 0;
        setState({ line, char });
        timer = setTimeout(tick, lineDelay);
      }
    };
    timer = setTimeout(tick, startDelay);
    return () => clearTimeout(timer);
  }, [lines, speed, lineDelay, startDelay, enabled, reduce]);

  if (reduce) return { typed: lines, done: true, activeLine: lines.length };

  const typed = lines.slice(0, state.line).concat(state.line < lines.length ? [lines[state.line].slice(0, state.char)] : []);
  return { typed, done: state.line >= lines.length, activeLine: state.line };
}
