import { Reveal, SectionLabel } from "@/components/Reveal";
import { useReveal } from "@/lib/useReveal";

const coursework = [
  "Digital Logic & Computer Architecture",
  "VLSI System Design",
  "Analog Electronic Circuits",
  "Microcontrollers & Embedded Systems",
];

const milestones = [
  {
    tag: "Parallax 2026",
    title: "FHHS 3-Node RF Mesh Prototype",
    detail: "Built a custom 8-channel frequency-hopping store-and-forward ESP32/nRF24L01 mesh with bit-banged SPI and XTEA/CRC32.",
  },
  {
    tag: "Silicon & Custom IC",
    title: "End-to-End SKY130 & gpdk180 Flows",
    detail: "Completed RV64I, 22-stage FFT, 16-bit ΔΣ ADC/DAC, and 19-cell standard library through DRC/LVS & Spectre sign-off.",
  },
  {
    tag: "Hardware & Robotics",
    title: "PCB & Real-Time Control Builds",
    detail: "Designed 2-layer KiCad PCBs (Analog PID) and Wi-Fi/TCP multi-mode robotic arm control systems.",
  },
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
                  ["Degree", "B.Tech ECM"],
                  ["Status", "Pursuing (2024–2028)"],
                  ["Institution", "VIT Chennai"],
                  ["Location", "Chennai, India"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-background px-4 py-3">
                    <p className="label-mono">{k}</p>
                    <p className="mt-0.5 font-mono text-xs text-navy">{v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="label-mono mb-2.5">Relevant Coursework</p>
                <div className="flex flex-wrap gap-1.5">
                  {coursework.map((c) => (
                    <span
                      key={c}
                      className="border border-border bg-background px-2.5 py-1 font-mono text-[0.7rem] text-navy/85"
                    >
                      {c}
                    </span>
                  ))}
                </div>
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
              Milestones &amp; verified deliverables
            </h3>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-6 space-y-4">
              {milestones.map((m) => (
                <div key={m.title} className="border border-border bg-background p-5">
                  <p className="font-mono text-[0.66rem] tracking-[0.14em] text-copper uppercase">
                    {m.tag}
                  </p>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-navy">
                    {m.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
