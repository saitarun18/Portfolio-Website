import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <span className="absolute inset-0 animate-ping rounded-2xl bg-secondary/30" />
          <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow">
            <Sparkles className="h-6 w-6" />
          </span>
        </div>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-card-2">
          <span className="block h-full w-1/2 animate-[shimmer_1.2s_infinite] rounded-full bg-gradient-to-r from-transparent via-secondary to-transparent bg-[length:200%_100%]" />
        </div>
        <p className="text-sm text-muted">Loading experience…</p>
      </div>
    </div>
  );
}
