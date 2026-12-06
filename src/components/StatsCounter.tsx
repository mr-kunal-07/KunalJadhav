import { STATS } from "@/data/about";
function Stat({ value, suffix, label }: (typeof STATS)[number]) {
  return (
    <div className="text-center">
      <div
        className="text-2xl font-bold text-foreground tabular-nums"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {value}
        {suffix}
      </div>
      <div className="text-[11px] text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
export default function StatsCounter({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`grid ${compact ? "grid-cols-2 mt-auto pt-4" : "grid-cols-2 sm:grid-cols-4 pt-4"} gap-3 border-t border-border`}
    >
      {(compact ? STATS.slice(0, 2) : STATS).map((stat) => (
        <Stat key={stat.label} {...stat} />
      ))}
    </div>
  );
}
