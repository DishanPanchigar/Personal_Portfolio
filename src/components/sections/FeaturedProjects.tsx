import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "vlsi" | "ams" | "embedded";

const filters: { key: FilterKey; label: string; slugs?: string[] }[] = [
  { key: "all", label: "All Projects" },
  { key: "vlsi", label: "Digital & VLSI", slugs: ["krearv64i", "variable-fft", "alu-1byte"] },
  {
    key: "ams",
    label: "Mixed-Signal & Analog",
    slugs: ["sky130-sd16-adc-dac", "custom-std-cell-lib", "analog-pid-controller"],
  },
  { key: "embedded", label: "Embedded & RF", slugs: ["robotic-arm", "fhhs-rf-network"] },
];

export function FeaturedProjects() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const activeFilter = filters.find((f) => f.key === filter);
  const visibleProjects = activeFilter?.slugs
    ? projects.filter((p) => activeFilter.slugs?.includes(p.slug))
    : projects;

  return (
    <section id="projects" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel index="03" title="Featured Projects" />
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={60}>
            <h2 className="max-w-3xl font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] font-semibold text-navy">
              Eight engineering case studies
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Complete, verified builds spanning RTL-to-GDSII silicon, mixed-signal macros, custom
              standard cells, analog PCBs, and embedded RF systems — each documented with
              architecture, verification, and artefacts.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => {
              const count = f.slugs ? f.slugs.length : projects.length;
              const isActive = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "inline-flex items-center gap-2 border px-4 py-2 font-mono text-[0.7rem] tracking-[0.12em] uppercase transition-colors",
                    isActive
                      ? "border-navy bg-navy text-primary-foreground"
                      : "border-border bg-card text-navy/80 hover:border-copper hover:text-copper",
                  )}
                >
                  <span>{f.label}</span>
                  <span className={cn("text-[0.62rem]", isActive ? "text-copper" : "text-muted-foreground")}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 space-y-16">
          {visibleProjects.map((p, i) => (
            <ProjectPanel key={p.slug} project={p} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({ project, reversed }: { project: Project; reversed: boolean }) {
  const [open, setOpen] = useState(false);
  const accent = `var(--${project.accent})`;

  return (
    <Reveal>
      <article className="die-frame border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 md:px-7">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.72rem] tracking-[0.16em]" style={{ color: accent }}>
              PROJECT {project.index}
            </span>
            <span className="h-px w-6" style={{ background: accent }} />
            <span className="label-mono">{project.category}</span>
          </div>
          <span className="label-mono">case study</span>
        </div>

        <div
          className={cn(
            "grid gap-10 p-5 md:p-9 lg:grid-cols-[1.05fr_0.95fr]",
            reversed && "lg:[&>*:first-child]:order-2",
          )}
        >
          <div>
            <h3 className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-tight font-semibold text-navy">
              {project.title}
            </h3>
            <p className="mt-3 font-mono text-[0.78rem] tracking-[0.06em] text-copper">
              {project.tagline}
            </p>
            <p className="mt-5 text-[0.98rem] leading-[1.8] text-muted-foreground">
              {project.summary}
            </p>

            <p className="mt-5 border-l-2 pl-4 text-sm leading-[1.85] text-muted-foreground" style={{ borderColor: accent }}>
              {project.significance}
            </p>

            <div
              className={cn(
                "grid overflow-hidden transition-all duration-500 ease-out",
                open ? "mt-7 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 space-y-6">
                <Block title="Problem / Motivation" body={project.problem} />
                <Block title="Implementation" body={project.implementation} />
                <Block title="Verification" body={project.verification} />
                <div>
                  <p className="label-mono mb-2.5">Results</p>
                  <ul className="space-y-2">
                    {project.results.map((r) => (
                      <li
                        key={r}
                        className="rule-tick text-sm leading-relaxed text-muted-foreground"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="group inline-flex items-center gap-3 bg-navy px-5 py-3 font-mono text-[0.7rem] tracking-[0.14em] text-primary-foreground uppercase transition-colors hover:bg-navy-deep"
              >
                Read case study
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-2 border border-navy/25 px-5 py-3 font-mono text-[0.7rem] tracking-[0.14em] text-navy uppercase transition-colors hover:border-copper hover:text-copper"
              >
                {open ? "Collapse detail" : "Quick detail"}
                <span className={cn("transition-transform duration-300", open && "rotate-180")}>
                  ↓
                </span>
              </button>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase underline-offset-4 transition-colors hover:text-copper hover:underline"
                >
                  GitHub ↗
                </a>
              ) : (
                <span className="font-mono text-[0.66rem] tracking-[0.12em] text-muted-foreground/75 uppercase">
                  Local Sign-Off Archive
                </span>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <figure className="border border-border bg-background">
              <img
                src={project.image}
                alt={`${project.title} — project visual`}
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full bg-muted/20 object-contain p-2"
              />
              <figcaption className="label-mono border-t border-border px-3 py-2">
                {project.category}
              </figcaption>
            </figure>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.slice(0, 8).map((t) => (
                <span
                  key={t}
                  className="border border-border px-2 py-0.5 font-mono text-[0.64rem] tracking-[0.06em] text-slate"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <p className="label-mono mb-2">{title}</p>
      <p className="text-sm leading-[1.8] text-muted-foreground">{body}</p>
    </div>
  );
}
