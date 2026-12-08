export default function StatusDot({ color = '#2EE59D', size = 8, className = '', square = false }) {
  const shape = square ? '' : 'rounded-full';
  return (
    <span className={`relative inline-flex shrink-0 ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <span className={`absolute inline-flex h-full w-full animate-ping2 ${shape}`} style={{ background: color, opacity: 0.55 }} />
      <span className={`relative inline-flex h-full w-full ${shape}`} style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
    </span>
  );
}
