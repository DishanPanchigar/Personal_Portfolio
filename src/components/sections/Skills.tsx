import { Reveal, SectionLabel } from "@/components/Reveal";
import { ToolIcon } from "@/components/ToolIcon";
import { toolCategories } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel index="04" title="Toolset" />
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={60}>
            <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] font-semibold text-navy">
              Tools I work with:
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Open-source and commercial EDA, hardware, embedded, and documentation tools used
              across my projects.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-12">
          {toolCategories.map((cat) => (
            <Reveal key={cat.title}>
              <div>
                <div className="flex items-center gap-3 border-b border-border pb-3">
                  <span className="font-mono text-[0.7rem] tracking-[0.16em] text-copper">
                    {cat.code}
                  </span>
                  <span className="h-px w-6 bg-copper/60" />
                  <h3 className="font-display text-xl font-semibold text-navy">{cat.title}</h3>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {cat.items.map((tool) => (
                    <div
                      key={`${cat.code}-${tool.name}`}
                      className="group flex flex-col items-center justify-center gap-3.5 border border-border bg-card px-4 py-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-copper/60 hover:bg-background"
                    >
                      <ToolIcon id={tool.id} name={tool.name} />
                      <span className="font-mono text-[0.78rem] font-medium leading-snug text-navy/90">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
