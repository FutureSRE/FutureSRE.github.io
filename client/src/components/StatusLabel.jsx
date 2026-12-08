const styles = {
  Practicing: 'bg-forest text-ivory border-forest',
  Completed: 'bg-forest text-ivory border-forest',
  Learning: 'bg-sage/15 text-forest border-sage/40',
  'In Progress': 'bg-sage/15 text-forest border-sage/40',
  Exploring: 'bg-transparent text-mute border-line',
  Planned: 'bg-transparent text-mute border-line',
};

export default function StatusLabel({ status, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] ${styles[status] || styles.Planned} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
