import { ChipFloorplan } from "@/components/ChipFloorplan";
import { Reveal } from "@/components/Reveal";
import { LINKS } from "@/data/site";
import profileAsset from "@/assets/dishan-profile.png";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="substrate absolute inset-0 opacity-60" />
      <ChipFloorplan className="absolute -top-24 -right-40 h-[820px] w-[820px] opacity-[0.55] md:-right-24" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />

      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="h-px w-10 bg-copper/60" />
              <span className="label-mono">Chennai, India</span>
              <span className="text-border">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] tracking-[0.12em] text-sage uppercase">
                <span className="h-1.5 w-1.5 animate-node bg-sage" />
                Open to VLSI &amp; Hardware Internships
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.95] font-semibold text-navy">
              Dishan
              <br />
              Panchigar<span className="text-copper">.</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-2xl font-mono text-[0.78rem] leading-relaxed tracking-[0.14em] text-navy/75 uppercase">
              Digital &amp; Mixed-Signal VLSI <span className="text-copper">|</span> Processor
              Architecture <span className="text-copper">|</span> Embedded Hardware
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-[1.75] text-muted-foreground">
              Electronics and Computer Engineering undergraduate building hardware end to end —
              from RISC-V and mixed-radix FFT RTL-to-GDSII flows, 16-bit mixed-signal ΔΣ
              ADC/DAC macros, and 180 nm custom standard cells to KiCad PCBs and bare-metal
              embedded systems.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 bg-navy px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-primary-foreground uppercase transition-colors hover:bg-navy-deep"
              >
                Explore Projects
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-navy/25 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-navy uppercase transition-colors hover:border-copper hover:text-copper"
              >
                View GitHub
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-navy/25 px-6 py-3.5 font-mono text-[0.72rem] tracking-[0.14em] text-navy uppercase transition-colors hover:border-copper hover:text-copper"
              >
                Connect on LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 border-l-2 border-copper/60 pl-4">
              <p className="label-mono">Target Roles</p>
              <p className="mt-1 font-mono text-[0.78rem] tracking-[0.06em] text-navy/85">
                RTL Design · Physical Design · Mixed-Signal IC · Embedded Hardware
              </p>
            </div>
          </Reveal>

        </div>

        <Reveal delay={180}>
          <ProfilePlate />
        </Reveal>
      </div>
    </section>
  );
}

function ProfilePlate() {
  return (
    <div className="die-frame relative mx-auto w-full max-w-sm border border-navy/20 bg-card p-3 lg:max-w-none">
      <div className="flex items-center justify-between border-b border-border pb-2.5">
        <span className="label-mono">profile / dp-0701</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-node bg-sage" />
          <span className="label-mono text-sage">active</span>
        </span>
      </div>

      <div className="relative mt-3 aspect-4/5 overflow-hidden bg-navy">
        <img
          src={profileAsset}
          alt="Dishan Panchigar"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-navy-deep/90 px-3 py-2">
          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-ivory/70 uppercase">
            B.Tech ECM · VIT CHENNAI
          </span>
          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-copper uppercase">
            2024–2028
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-px bg-border">
        {[
          ["Focus", "VLSI / Mixed-Signal"],
          ["Systems", "RTL / Embedded"],
        ].map(([k, v]) => (
          <div key={k} className="bg-card px-3 py-2.5">
            <p className="label-mono">{k}</p>
            <p className="mt-0.5 font-mono text-xs text-navy">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
