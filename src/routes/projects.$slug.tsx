import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import { FlowRail, FlowChain } from "@/components/FlowRail";
import { TechFigure } from "@/components/TechFigure";
import { ChipFloorplan } from "@/components/ChipFloorplan";
import { projectBySlug, projects } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found — Dishan Panchigar" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    const title = `${project.short} — Case Study | Dishan Panchigar`;
    const description = project.summary.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectMissing,
  component: ProjectCaseStudy,
});

function ProjectMissing() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="label-mono text-copper">404 / project</p>
      <h1 className="font-display text-3xl font-semibold text-navy">Case study not found</h1>
      <Link
        to="/"
        className="border border-navy/25 px-5 py-3 font-mono text-[0.7rem] tracking-[0.14em] text-navy uppercase hover:border-copper hover:text-copper"
      >
        Back to portfolio
      </Link>
    </main>
  );
}

function ProjectCaseStudy() {
  const { project } = Route.useLoaderData();
  const accent = `var(--${project.accent})`;
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <>
      <SiteNav />
      <main>
        <header className="relative overflow-hidden border-b border-border pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="substrate absolute inset-0 opacity-50" />
          <ChipFloorplan className="absolute -top-32 -right-32 h-[640px] w-[640px] opacity-40" />
          <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
            <Link
              to="/"
              hash="projects"
              className="label-mono transition-colors hover:text-copper"
            >
              ← All projects
            </Link>
            <div className="mt-8 flex items-center gap-3">
              <span className="font-mono text-[0.72rem] tracking-[0.16em]" style={{ color: accent }}>
                PROJECT {project.index}
              </span>
              <span className="h-px w-8" style={{ background: accent }} />
              <span className="label-mono">{project.category}</span>
            </div>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.1rem,5.2vw,4rem)] leading-[1.02] font-semibold text-navy">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-[1.05rem] leading-[1.8] text-muted-foreground">
              {project.summary}
            </p>

            <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
              {project.meta.map((m) => (
                <div key={m.label} className="bg-background px-4 py-3.5">
                  <dt className="label-mono">{m.label}</dt>
                  <dd className="mt-1 font-mono text-sm text-navy">{m.value}</dd>
                </div>
              ))}
            </dl>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 border border-navy/25 px-5 py-3 font-mono text-[0.7rem] tracking-[0.14em] text-navy uppercase transition-colors hover:border-copper hover:text-copper"
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[0.62fr_0.38fr]">
            <div className="space-y-14">
              <Section title="Problem / Motivation" body={project.problem} index="01" />
              <div>
                <Section title="Architecture" body={project.architecture} index="02" />
                {project.architectureFlow && (
                  <div className="mt-7">
                    <FlowChain steps={project.architectureFlow} accent={project.accent} />
                  </div>
                )}
              </div>
              <Section title="Implementation" body={project.implementation} index="03" />
              <Section title="Verification Methodology" body={project.verification} index="04" />

              <div>
                <Heading index="05" title="Results" />
                <ul className="mt-5 space-y-3">
                  {project.results.map((r) => (
                    <li key={r} className="rule-tick leading-relaxed text-muted-foreground">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Heading index="06" title="Engineering Significance" />
                <p className="mt-5 border-l-2 pl-5 text-[1.02rem] leading-[1.85] text-navy/85" style={{ borderColor: accent }}>
                  {project.significance}
                </p>
              </div>
            </div>

            <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
              <Panel title="Technical concepts">
                <ul className="flex flex-wrap gap-1.5">
                  {project.concepts.map((c) => (
                    <li
                      key={c}
                      className="border border-border px-2.5 py-1 font-mono text-[0.68rem] text-slate"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel title="Tools & technologies">
                <ul className="space-y-2">
                  {project.tools.map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2.5 font-mono text-[0.78rem] text-muted-foreground"
                    >
                      <span className="h-[3px] w-[3px]" style={{ background: accent }} />
                      {t}
                    </li>
                  ))}
                </ul>
              </Panel>
              {project.modes && (
                <Panel title="Operating modes">
                  <ol className="space-y-4">
                    {project.modes.map((m, i) => (
                      <li key={m.name}>
                        <p className="font-mono text-[0.74rem] tracking-[0.06em] text-navy">
                          <span className="mr-2" style={{ color: accent }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {m.name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {m.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Panel>
              )}
            </aside>
          </div>
        </div>

        {project.stages && (
          <section className="border-y border-border bg-muted/40 py-20 md:py-28">
            <div className="substrate absolute inset-0 -z-10 opacity-30" />
            <div className="mx-auto max-w-[1400px] px-5 md:px-10">
              <Heading index="07" title="Design journey" />
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Follow the design through each implementation stage — hover or tap a stage to read
                what happens there.
              </p>
              <div className="mt-10">
                <FlowRail stages={project.stages} accent={project.accent} />
              </div>
              <div className="mt-14 lg:hidden">
                <FlowRail stages={project.stages} orientation="vertical" accent={project.accent} />
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <Heading index="08" title="Figures & artefacts" />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Reserved slots for captured diagrams, tool screenshots and layout views. Each frame
            carries its own technical caption.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {project.figures.map((f) => (
              <Reveal key={f.id}>
                <TechFigure id={f.id} caption={f.caption} kind={f.kind} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-navy py-16 text-ivory">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <p className="font-mono text-[0.68rem] tracking-[0.16em] text-ivory/45 uppercase">
              Other case studies
            </p>
            <div className="mt-8 grid gap-px bg-ivory/10 md:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to="/projects/$slug"
                  params={{ slug: o.slug }}
                  className="group bg-navy p-6 transition-colors hover:bg-navy-deep"
                >
                  <span className="font-mono text-[0.66rem] tracking-[0.16em] text-copper">
                    {o.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-snug font-medium">{o.short}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/55">{o.tagline}</p>
                  <span className="mt-4 inline-block font-mono text-[0.66rem] tracking-[0.14em] text-ivory/60 uppercase transition-transform duration-300 group-hover:translate-x-1">
                    Read →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function Heading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="label-mono text-copper">{index}</span>
      <span className="h-px w-8 bg-copper/60" />
      <h2 className="font-mono text-[0.6875rem] tracking-[0.16em] text-slate uppercase">{title}</h2>
    </div>
  );
}

function Section({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <div>
      <Heading index={index} title={title} />
      <p className="mt-5 text-[1.02rem] leading-[1.85] text-muted-foreground">{body}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="die-frame border border-border bg-card p-6">
      <p className="label-mono mb-4">{title}</p>
      {children}
    </div>
  );
}
