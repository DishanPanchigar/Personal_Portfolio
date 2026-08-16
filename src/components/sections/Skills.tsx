import { Reveal, SectionLabel } from "@/components/Reveal";
import { skillGroups } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel index="05" title="Technical Skills & Tools" />
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={60}>
            <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] font-semibold text-navy">
              Tools & competencies
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Organised by discipline rather than scored with percentages — every item below is
              something used in a real design, simulation or build.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 70}>
              <div className="h-full bg-background p-7">
                <div className="flex items-baseline justify-between border-b border-border pb-3">
                  <h3 className="font-display text-base font-semibold text-navy">{g.title}</h3>
                  <span className="font-mono text-[0.62rem] tracking-[0.14em] text-copper">
                    {g.code}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-2.5 font-mono text-[0.78rem] text-muted-foreground transition-colors hover:text-navy"
                    >
                      <span className="h-[3px] w-[3px] shrink-0 bg-copper" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
