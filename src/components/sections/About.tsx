import { Reveal, SectionLabel } from "@/components/Reveal";
import { Waveform } from "@/components/ChipFloorplan";

const paragraphs = [
  "My engineering work spans the full hardware stack — from microarchitecture and transistor-level layout to physical PCBs and real-time embedded firmware. Rather than treating RTL, analog design, and physical implementation as separate silos, I build complete systems where architectural choices are validated directly against timing, area, and silicon parasitics.",
  "On the IC side, I have taken a 64-bit RV64I RISC-V processor and a 22-stage mixed-radix FFT engine through RTL-to-GDSII on SKY130HD, designed a 16-bit 160 MHz Sigma-Delta ADC/DAC mixed-signal macro with 18 µm substrate isolation on SKY130A, and characterized a 19-cell full-custom CMOS standard cell library in Cadence Virtuoso on gpdk180 — closing each design with PyUVM/Cocotb, SymbiYosys formal checks, OpenSTA, post-layout SPICE, and clean DRC/LVS.",
  "Beyond silicon, I carry the same systems discipline into board-level and embedded hardware: designing a continuous-time op-amp PID controller on a 2-layer KiCad PCB, engineering a 3-node frequency-hopping RF mesh from bit-banged SPI drivers, and building wireless multi-mode robotic control systems.",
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
                Engineering hardware from transistor to system.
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
