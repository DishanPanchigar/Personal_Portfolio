import { Reveal, SectionLabel } from "@/components/Reveal";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

const engineeringAreas = [
  "Processor & DSP architecture",
  "RTL-to-GDSII physical design",
  "Mixed-signal & analog IC",
  "Full-custom standard cells",
  "UVM & formal verification",
  "DRC / LVS & timing sign-off",
  "Embedded firmware & RF",
  "PCB & analog hardware",
];

export function EducationExperience() {
  const { ref, shown } = useReveal<HTMLDivElement>(0.2);

  return (
    <section
      id="education"
      className="relative border-t border-border bg-muted/40 py-24 md:py-32"
    >
      <div className="substrate absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-[1400px] gap-16 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionLabel index="05" title="Education" />
          </Reveal>

          <div ref={ref} className="mt-10">
            <div className="relative pl-10">
              <span className="absolute top-2 bottom-6 left-[9px] w-px bg-border" />
              <span
                className="absolute top-2 left-[9px] w-px bg-copper transition-all duration-[2200ms] ease-out"
                style={{ height: shown ? "calc(100% - 2rem)" : "0%" }}
              />
              <span className="absolute top-1 -left-0 h-[18px] w-[18px] border border-copper bg-background" />
              <span className="absolute top-[7px] left-[5px] h-2.5 w-2.5 animate-node bg-copper" />

              <p className="font-mono text-[0.7rem] tracking-[0.16em] text-copper uppercase">
                July 2024 — May 2028 · in progress
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-semibold text-navy">
                Vellore Institute of Technology
              </h3>
              <p className="mt-2 text-[0.98rem] text-muted-foreground">
                Bachelor of Technology — Electronics and Computer Engineering
              </p>

              <div className="mt-6 grid grid-cols-2 gap-px border border-border bg-border">
                {[
                  ["Degree", "B.Tech ECE"],
                  ["Status", "Pursuing"],
                  ["Year", "2024–2028"],
                  ["Base", "Chennai, India"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-background px-4 py-3">
                    <p className="label-mono">{k}</p>
                    <p className="mt-0.5 font-mono text-xs text-navy">{v}</p>
                  </div>
                ))}
              </div>

              <span className="absolute bottom-0 -left-0 h-[18px] w-[18px] border border-border bg-background" />
            </div>
          </div>
        </div>

        <div>
          <Reveal>
            <SectionLabel index="06" title="Engineering Practice" />
          </Reveal>
          <Reveal delay={60}>
            <h3 className="mt-8 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-tight font-semibold text-navy">
              Execution measured in verified silicon &amp; hardware
            </h3>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 text-[0.98rem] leading-[1.8] text-muted-foreground">
              Every project in this portfolio is carried through full verification and physical
              realization: DRC/LVS-clean GDSII tapeout flows on SKY130, post-layout Spectre
              characterization on 180 nm CMOS, formal and UVM testbenches, and bench-validated PCBs
              and wireless prototypes.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <ul className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
              {engineeringAreas.map((a, i) => (
                <li
                  key={a}
                  className={cn(
                    "bg-background px-4 py-3.5 font-mono text-[0.74rem] tracking-[0.06em] text-navy",
                  )}
                >
                  <span className="mr-2 text-copper">{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
