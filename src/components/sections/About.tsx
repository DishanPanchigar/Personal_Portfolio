import { Reveal, SectionLabel } from "@/components/Reveal";
import { Waveform } from "@/components/ChipFloorplan";

const paragraphs = [
  "Digital hardware, VLSI, ASIC design, processor architecture, embedded systems, and IoT form the core of my engineering interests, with a focus on understanding and building hardware across different levels of abstraction.",
  "My work spans processor design, RTL development, Verilog, RTL synthesis, static timing analysis, and RTL-to-GDSII implementation using open-source EDA tools. I am particularly interested in how a digital design progresses from architecture and RTL through synthesis, timing analysis, and physical implementation toward realizable hardware.",
  "Alongside VLSI and digital IC design, I work with embedded and IoT platforms such as Arduino and ESP32, integrating sensors, communication interfaces, actuators, and custom control logic into functional real-world systems. PCB design further extends this work into hardware integration, allowing me to work across the hardware–software boundary.",
  "This combination of semiconductor-oriented design and hands-on embedded development drives my interest in building complete hardware systems — from processor and digital logic design to connected embedded devices and physical hardware.",
  "I am particularly interested in digital IC design, processor architecture, RTL development, ASIC implementation, embedded hardware, IoT, and hardware-centric system design, while continuing to explore practical approaches to modern hardware development.",
];

export function About() {
  return (
    <section id="about" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel index="01" title="About" />
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <Reveal delay={60}>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06] font-semibold text-navy">
                Understanding hardware across every level of abstraction.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <Waveform className="mt-8 w-48 text-copper/70" />
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-8 border-l border-copper/50 pl-5">
                <p className="label-mono">Working definition</p>
                <p className="mt-2 font-mono text-[0.82rem] leading-relaxed text-navy/80">
                  architecture → rtl → verification → synthesis → timing → physical design →
                  silicon-oriented implementation
                </p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={80 + i * 60}>
                <p className="text-[1.02rem] leading-[1.85] text-muted-foreground">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
