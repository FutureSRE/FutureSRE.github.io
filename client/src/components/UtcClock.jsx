import { useEffect, useState } from 'react';

export default function UtcClock({ className = '' }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <time className={className} dateTime={now.toISOString()}>{now.toISOString().slice(11, 19)} UTC</time>;
}
