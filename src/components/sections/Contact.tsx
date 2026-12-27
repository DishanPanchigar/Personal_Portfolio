import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { ChipFloorplan } from "@/components/ChipFloorplan";
import { LINKS } from "@/data/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-navy-deep py-24 text-ivory md:py-32"
    >
      <div className="substrate-dark absolute inset-0 opacity-40" />
      <ChipFloorplan
        tone="dark"
        className="absolute -bottom-60 -left-40 h-[700px] w-[700px] rotate-180 opacity-30"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-copper uppercase">
              07
            </span>
            <span className="h-px w-8 bg-copper/60" />
            <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-ivory/60 uppercase">
              Contact
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <Reveal delay={60}>
              <h2 className="font-display text-[clamp(2.2rem,5.6vw,4.4rem)] leading-[1] font-semibold">
                Let&apos;s Build Hardware<span className="text-copper">.</span>
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p className="mt-6 max-w-2xl text-[1.02rem] leading-[1.8] text-ivory/65">
                Open to internships, research collaborations, and engineering roles in digital &amp;
                mixed-signal IC design, RTL verification, physical design, and embedded hardware.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`mailto:${LINKS.email}`}
                  className="group inline-flex items-center gap-3 bg-copper px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-accent-foreground uppercase transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Email Me
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 border border-ivory/25 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-ivory uppercase transition-colors hover:border-copper hover:text-copper"
                >
                  {copied ? "Email Copied ✓" : "Copy Email"}
                </button>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-ivory/25 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-ivory uppercase transition-colors hover:border-copper hover:text-copper"
                >
                  LinkedIn
                </a>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-ivory/25 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-ivory uppercase transition-colors hover:border-copper hover:text-copper"
                >
                  GitHub
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <dl className="divide-y divide-ivory/12 border border-ivory/15">
              {[
                ["Email", LINKS.email, `mailto:${LINKS.email}`],
                ["LinkedIn", "linkedin.com/in/dishan-panchigar", LINKS.linkedin],
                ["GitHub", "github.com/DishanPanchigar", LINKS.github],
                ["Location", LINKS.location, null],
              ].map(([k, v, href]) => (
                <div key={k as string} className="flex items-baseline justify-between gap-4 px-5 py-4">
                  <dt className="font-mono text-[0.66rem] tracking-[0.16em] text-ivory/45 uppercase">
                    {k}
                  </dt>
                  <dd className="text-right font-mono text-[0.78rem] break-all text-ivory/85">
                    {href ? (
                      <a
                        href={href as string}
                        target={String(href).startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="transition-colors hover:text-copper"
                      >
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ivory/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.66rem] tracking-[0.14em] text-ivory/40 uppercase">
            © {new Date().getFullYear()} Dishan Panchigar
          </p>
          <p className="font-mono text-[0.66rem] tracking-[0.14em] text-ivory/40 uppercase">
            architecture → rtl → synthesis → timing → physical design → gdsii
          </p>
        </div>
      </div>
    </section>
  );
}
