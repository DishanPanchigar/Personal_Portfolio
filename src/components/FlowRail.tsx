import { useState } from "react";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export type FlowStage = { name: string; detail: string };

/** Interactive engineering pipeline. Stages illuminate sequentially on reveal. */
export function FlowRail({
  stages,
  orientation = "horizontal",
  accent = "copper",
}: {
  stages: FlowStage[];
  orientation?: "horizontal" | "vertical";
  accent?: "copper" | "steel" | "sage";
}) {
  const [selected, setSelected] = useState(0);
  const { ref, shown } = useReveal<HTMLDivElement>(0.2);
  const accentVar = `var(--${accent})`;

  if (orientation === "vertical") {
    return (
      <div ref={ref} className="relative pl-8">
        <span className="absolute top-2 bottom-2 left-[7px] w-px bg-border" />
        <span
          className="absolute top-2 left-[7px] w-px transition-all duration-[2400ms] ease-out"
          style={{ background: accentVar, height: shown ? "calc(100% - 1rem)" : "0%" }}
        />
        <ol className="space-y-5">
          {stages.map((s, i) => (
            <li
              key={s.name}
              className="reveal group relative"
              style={{
                transitionDelay: `${i * 110}ms`,
                ...(shown ? { opacity: 1, transform: "none" } : {}),
              }}
            >
              <span
                className="absolute top-[7px] -left-8 h-[9px] w-[9px] -translate-x-[1px] border"
                style={{
                  borderColor: accentVar,
                  background: shown ? accentVar : "transparent",
                  transitionDelay: `${i * 110}ms`,
                  transition: "background 400ms ease",
                }}
              />
              <p className="font-mono text-[0.78rem] tracking-[0.1em] text-navy uppercase">
                {s.name}
              </p>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {s.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <ol className="flex min-w-max items-stretch gap-px bg-border">
          {stages.map((s, i) => {
            const active = i === selected;
            return (
              <li key={s.name} className="bg-background">
                <button
                  type="button"
                  onMouseEnter={() => setSelected(i)}
                  onFocus={() => setSelected(i)}
                  onClick={() => setSelected(i)}
                  className={cn(
                    "flex h-full min-w-[132px] flex-col items-start gap-3 px-4 py-4 text-left transition-colors duration-300",
                    active ? "bg-card" : "hover:bg-card/60",
                  )}
                >
                  <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={cn(
                      "font-mono text-[0.72rem] leading-snug tracking-[0.08em] uppercase transition-colors",
                      active ? "text-navy" : "text-muted-foreground",
                    )}
                  >
                    {s.name}
                  </span>
                  <span
                    className="mt-auto h-[3px] w-full transition-all duration-500"
                    style={{
                      background: active || shown ? accentVar : "transparent",
                      opacity: active ? 1 : 0.28,
                      transitionDelay: `${i * 120}ms`,
                    }}
                  />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="mt-5 border-l-2 pl-4" style={{ borderColor: accentVar }}>
        <p className="label-mono">
          stage {String(selected + 1).padStart(2, "0")} / {stages[selected]?.name}
        </p>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {stages[selected]?.detail}
        </p>
      </div>
    </div>
  );
}

/** Compact arrow chain used for architecture summaries. */
export function FlowChain({ steps, accent = "copper" }: { steps: string[]; accent?: string }) {
  return (
    <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <div className="flex min-w-max items-center gap-2.5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2.5">
            <span className="border border-border bg-card px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.08em] text-navy uppercase">
              {s}
            </span>
            {i < steps.length - 1 && (
              <span style={{ color: `var(--${accent})` }} className="font-mono text-xs">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
