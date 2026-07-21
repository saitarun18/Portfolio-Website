import { cn } from "@/lib/utils";

/**
 * Layered animated aurora + grid background. Pure CSS/GPU — no JS cost.
 * Render once near the root and let sections sit above it.
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {/* base grid */}
      <div className="absolute inset-0 bg-grid mask-radial-faded opacity-[0.4]" />

      {/* aurora blobs */}
      <div className="animate-aurora absolute -top-40 left-1/4 h-[38rem] w-[38rem] rounded-full bg-primary/20 blur-[120px]" />
      <div
        className="animate-aurora absolute -top-24 right-1/4 h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[120px]"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="animate-aurora absolute top-1/3 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-secondary/15 blur-[130px]"
        style={{ animationDelay: "-8s" }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--background)_95%)]" />
    </div>
  );
}
