import type { ReactNode } from "react";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  as: _as,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: never;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", shown && "revealed", className)}
    >
      {children}
    </div>
  );
}

export function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="label-mono text-copper">{index}</span>
      <span className="h-px w-8 bg-copper/60" />
      <span className="label-mono">{title}</span>
    </div>
  );
}
