import {
  Activity,
  Cpu,
  FileSpreadsheet,
  FileText,
  Film,
  Grid2X2,
  Layers,
  MemoryStick,
  Presentation,
  Settings2,
  Terminal,
  Timer,
  Workflow,
  Wrench,
} from "lucide-react";

/**
 * Renders a recognizable, clean icon for each EDA, embedded, or productivity tool.
 */
export function ToolIcon({ id }: { id: string }) {
  const cls = "h-7 w-7 text-navy transition-colors duration-300 group-hover:text-copper";

  switch (id) {
    case "iverilog":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="4" y="6" width="24" height="20" rx="2" />
          <path d="M10 12v8M14 12l3 8 3-8M23 12v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "gtkwave":
      return <Activity className={cls} strokeWidth={1.75} />;
    case "verilator":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M6 8l7 16L20 8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 16h8M22 12l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "verible":
      return <Terminal className={cls} strokeWidth={1.75} />;
    case "xschem":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M3 12h6M3 20h6M23 16h6" strokeLinecap="round" />
          <path d="M9 8v16l14-8L9 8z" strokeLinejoin="round" />
        </svg>
      );
    case "magic":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="5" y="5" width="9" height="9" />
          <rect x="18" y="5" width="9" height="9" />
          <rect x="5" y="18" width="9" height="9" />
          <rect x="18" y="18" width="9" height="9" fill="currentColor" fillOpacity="0.18" />
        </svg>
      );
    case "klayout":
      return <Layers className={cls} strokeWidth={1.75} />;
    case "openroad":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="4" y="4" width="24" height="24" rx="2" />
          <path d="M10 10h5v5h-5zM17 17h5v5h-5z" />
          <path d="M15 12h5v5M12 15v5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "orfs":
      return <Workflow className={cls} strokeWidth={1.75} />;
    case "opensta":
      return <Timer className={cls} strokeWidth={1.75} />;
    case "openram":
      return <MemoryStick className={cls} strokeWidth={1.75} />;
    case "gdsfactory":
      return <Grid2X2 className={cls} strokeWidth={1.75} />;
    case "ngspice":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M3 20c3-10 6-10 9 0s6 10 9 0 5-10 8 0" strokeLinecap="round" />
          <path d="M3 26h26" strokeOpacity="0.4" />
        </svg>
      );
    case "kicad":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="5" y="5" width="22" height="22" rx="3" />
          <circle cx="11" cy="11" r="2" />
          <circle cx="21" cy="21" r="2" />
          <path d="M13 11h5l3 3v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "cadence":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="16" cy="16" r="11" />
          <path d="M21 11.5a7 7 0 1 0 0 9" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2" fill="currentColor" />
        </svg>
      );
    case "quartus":
      return <Cpu className={cls} strokeWidth={1.75} />;
    case "keil":
      return <Settings2 className={cls} strokeWidth={1.75} />;
    case "arduino":
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.75">
          <path
            d="M11 11c-2.8 0-5 2.2-5 5s2.2 5 5 5c3.5 0 6.5-10 10-10 2.8 0 5 2.2 5 5s-2.2 5-5 5c-3.5 0-6.5-10-10-10z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 16h3M21 14.5v3M19.5 16h3" strokeLinecap="round" />
        </svg>
      );
    case "word":
      return <FileText className={cls} strokeWidth={1.75} />;
    case "excel":
      return <FileSpreadsheet className={cls} strokeWidth={1.75} />;
    case "presentations":
      return <Presentation className={cls} strokeWidth={1.75} />;
    case "davinci":
      return <Film className={cls} strokeWidth={1.75} />;
    default:
      return <Wrench className={cls} strokeWidth={1.75} />;
  }
}
