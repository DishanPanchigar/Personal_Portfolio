import { Timer } from "lucide-react";

import logoArduino from "@/assets/tools/arduino.png";
import logoCadence from "@/assets/tools/cadence.svg";
import logoDavinci from "@/assets/tools/davinci.svg";
import logoExcel from "@/assets/tools/excel.svg";
import logoGdsfactory from "@/assets/tools/gdsfactory.png";
import logoGtkwave from "@/assets/tools/gtkwave.png";
import logoIverilog from "@/assets/tools/iverilog.svg";
import logoKeil from "@/assets/tools/keil.svg";
import logoKicad from "@/assets/tools/kicad.svg";
import logoKlayout from "@/assets/tools/klayout.png";
import logoMagic from "@/assets/tools/magic.gif";
import logoNgspice from "@/assets/tools/ngspice.jpg";
import logoOpenram from "@/assets/tools/openram.svg";
import logoOpenroad from "@/assets/tools/openroad.png";
import logoPresentations from "@/assets/tools/presentations.svg";
import logoQuartus from "@/assets/tools/quartus.svg";
import logoVerible from "@/assets/tools/verible.png";
import logoVerilator from "@/assets/tools/verilator.png";
import logoWord from "@/assets/tools/word.svg";
import logoXschem from "@/assets/tools/xschem.png";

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
  cadence: logoCadence,
  quartus: logoQuartus,
  keil: logoKeil,
  arduino: logoArduino,
  word: logoWord,
  excel: logoExcel,
  presentations: logoPresentations,
  davinci: logoDavinci,
};

/**
 * Renders the official logo/icon for each EDA, embedded, or productivity tool.
 */
export function ToolIcon({ id, name }: { id: string; name?: string }) {
  const src = toolLogos[id];

  if (!src) {
    return (
      <div className="flex h-10 w-10 items-center justify-center">
        <Timer
          className="h-8 w-8 text-navy transition-colors duration-300 group-hover:text-copper"
          strokeWidth={1.75}
        />
      </div>
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center">
      <img
        src={src}
        alt={name ? `${name} logo` : `${id} logo`}
        loading="lazy"
        className="max-h-10 max-w-10 object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}
