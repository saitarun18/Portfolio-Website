import { contributionHeatmap } from "@/data/coding-profiles";

const levels = [
  "bg-card-2",
  "bg-secondary/25",
  "bg-secondary/45",
  "bg-secondary/70",
  "bg-secondary",
];

export function ContributionHeatmap() {
  return (
    <div className="space-y-3">
      <div className="flex gap-1 overflow-x-auto">
        {contributionHeatmap.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((intensity, di) => (
              <span
                key={di}
                title={`${intensity} contributions`}
                className={`h-3 w-3 rounded-[3px] ${levels[intensity] ?? levels[0]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end gap-1.5 text-xs text-muted">
        <span>Less</span>
        {levels.map((l, i) => (
          <span key={i} className={`h-3 w-3 rounded-[3px] ${l}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
