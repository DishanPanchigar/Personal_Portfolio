import { Reveal, SectionLabel } from "@/components/Reveal";
import { focusDomains } from "@/data/site";

export function TechnicalFocus() {
  return (
    <section id="focus" className="relative border-t border-border bg-muted/40 py-24 md:py-32">
      <div className="substrate absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel index="02" title="Technical Focus" />
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={60}>
            <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] font-semibold text-navy">
              Core Engineering Domains
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Six interconnected disciplines spanning silicon, verification, and physical hardware —
              where microarchitectural decisions meet timing closure, layout parasitics, and
              real-world constraints.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {focusDomains.map((d, i) => (
            <Reveal key={d.code} delay={i * 70}>
              <article className="group relative h-full bg-background p-7 transition-colors duration-500 hover:bg-card">
                <div className="flex items-start justify-between">
                  <span className="label-mono text-copper">{d.code}</span>
                  <NodeGlyph index={i} />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-navy">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {d.tags.map((t) => (
                    <li
                      key={t}
                      className="border border-border px-2 py-0.5 font-mono text-[0.64rem] tracking-[0.08em] text-slate uppercase"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-copper transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NodeGlyph({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 48 32" className="h-8 w-12 text-navy/35" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <path d="M2 16 H12" />
        <rect x="12" y="8" width="16" height="16" />
        <path d="M28 16 H46" />
        <path d={index % 2 ? "M20 8 V2 H40 V16" : "M20 24 V30 H40 V16"} />
      </g>
      <circle cx="46" cy="16" r="2.2" fill="var(--copper)" className="animate-node" />
    </svg>
  );
}
