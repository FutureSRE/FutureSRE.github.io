/** Honest label for decorative / simulated visualizations. */
export default function SimBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-steel/30 bg-steel/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-steel ${className}`}
      title="Simulated data for portfolio presentation – not live infrastructure telemetry"
    >
      <span className="h-1.5 w-1.5 bg-steel" /> Simulated
    </span>
  );
}
