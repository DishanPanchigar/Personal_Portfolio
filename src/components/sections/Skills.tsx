import { Reveal, SectionLabel } from "@/components/Reveal";
import { skillGroups } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel index="04" title="Technical Capabilities" />
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={60}>
            <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] font-semibold text-navy">
              Tools, flows &amp; engineering stack
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Every discipline and EDA tool listed below is backed by verified silicon layouts,
              post-layout simulations, or physical hardware builds in this portfolio.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 70}>
              <article className="group relative flex h-full flex-col bg-background p-7 transition-colors duration-300 hover:bg-card">
                <div className="flex items-baseline justify-between border-b border-border pb-3">
                  <h3 className="font-display text-lg font-semibold text-navy">{g.title}</h3>
                  <span className="font-mono text-[0.62rem] tracking-[0.14em] text-copper">
                    {g.code}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{g.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="border border-border bg-muted/35 px-2.5 py-1 font-mono text-[0.72rem] text-navy/85 transition-colors group-hover:border-copper/35"
                    >
                      {it}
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
