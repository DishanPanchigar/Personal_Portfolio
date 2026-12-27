import { Timer } from "lucide-react";

import logoArduino from "@/assets/tools/arduino.png";
import logoCadence from "@/assets/tools/cadence.svg";
import logoCpp from "@/assets/tools/cpp.svg";
import logoCst from "@/assets/tools/cst.png";
import logoDavinci from "@/assets/tools/davinci.svg";
import logoDigital from "@/assets/tools/digital.svg";
import logoExcel from "@/assets/tools/excel.svg";
import logoGdsfactory from "@/assets/tools/gdsfactory.png";
import logoGit from "@/assets/tools/git.svg";
import logoGtkwave from "@/assets/tools/gtkwave.png";
import logoIverilog from "@/assets/tools/iverilog.svg";
import logoKeil from "@/assets/tools/keil.png";
import logoKicad from "@/assets/tools/kicad.svg";
import logoKlayout from "@/assets/tools/klayout.png";
import logoLinux from "@/assets/tools/linux.svg";
import logoLogisim from "@/assets/tools/logisim.png";
import logoLtspice from "@/assets/tools/ltspice.svg";
import logoMagic from "@/assets/tools/magic.gif";
import logoNgspice from "@/assets/tools/ngspice.jpg";
import logoOpenram from "@/assets/tools/openram.svg";
import logoOpenroad from "@/assets/tools/openroad.png";
import logoPresentations from "@/assets/tools/presentations.svg";
import logoPython from "@/assets/tools/python.svg";
import logoQuartus from "@/assets/tools/quartus.png";
import logoSystemverilog from "@/assets/tools/systemverilog.svg";
import logoTexstudio from "@/assets/tools/texstudio.png";
import logoVerible from "@/assets/tools/verible.png";
import logoVerilator from "@/assets/tools/verilator.png";
import logoWord from "@/assets/tools/word.svg";
import logoXschem from "@/assets/tools/xschem.png";
import logoYosys from "@/assets/tools/yosys.png";

const toolLogos: Record<string, string> = {
  iverilog: logoIverilog,
  gtkwave: logoGtkwave,
  verilator: logoVerilator,
  verible: logoVerible,
  xschem: logoXschem,
  magic: logoMagic,
  klayout: logoKlayout,
  openroad: logoOpenroad,
  orfs: logoOpenroad,
  openram: logoOpenram,
  gdsfactory: logoGdsfactory,
  ngspice: logoNgspice,
  kicad: logoKicad,
  yosys: logoYosys,
  osscad: logoYosys,
  logisim: logoLogisim,
  digital: logoDigital,
  cadence: logoCadence,
  cst: logoCst,
  ltspice: logoLtspice,
  quartus: logoQuartus,
  keil: logoKeil,
  arduino: logoArduino,
  word: logoWord,
  excel: logoExcel,
  presentations: logoPresentations,
  davinci: logoDavinci,
  texstudio: logoTexstudio,
  git: logoGit,
  cpp: logoCpp,
  systemverilog: logoSystemverilog,
  python: logoPython,
  linux: logoLinux,
};

const subBadges: Record<string, string> = {
  orfs: "FLOW",
  osscad: "SUITE",
};

const cadenceBadge = (name?: string) => {
  if (!name) return undefined;
  if (name.includes("Virtuoso")) return "LAYOUT";
  if (name.includes("ADE")) return "ADE L";
  if (name.includes("Spectre")) return "SPICE";
  return undefined;
};

/**
 * Renders the official logo/icon for each EDA, embedded, or productivity tool.
 */
export function ToolIcon({ id, name }: { id: string; name?: string }) {
  const src = toolLogos[id];
  const badge = id === "cadence" ? cadenceBadge(name) : subBadges[id];

  if (!src) {
    return (
      <div className="flex h-16 w-full items-center justify-center">
        <div className="flex h-14 w-14 flex-col items-center justify-center rounded-md border border-border/80 bg-white/90 shadow-2xs">
          <Timer
            className="h-8 w-8 text-navy transition-colors duration-300 group-hover:text-copper"
            strokeWidth={1.7}
          />
          <span className="font-mono text-[0.5rem] font-semibold tracking-wider text-copper">
            STA
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-16 w-full items-center justify-center px-2">
      <div className="flex h-14 w-[86%] items-center justify-center rounded-md bg-white/95 px-2 py-1 shadow-2xs ring-1 ring-black/5">
        <img
          src={src}
          alt={name ? `${name} logo` : `${id} logo`}
          loading="lazy"
          className="max-h-11 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      {badge && (
        <span className="absolute right-2 bottom-0 border border-copper/40 bg-background/95 px-1.5 py-0.5 font-mono text-[0.52rem] font-semibold tracking-widest text-copper">
          {badge}
        </span>
      )}
    </div>
  );
}
