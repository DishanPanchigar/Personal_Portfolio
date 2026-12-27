import type { FigureKind } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Technical figure frame. Renders a schematic representation of the artefact
 * (pipeline, waveform, floorplan, routing, timing, block, hardware, network)
 * and reserves the slot for the real captured screenshot.
 */
export function TechFigure({
  id,
  caption,
  kind,
  src,
  className,
}: {
  id: string;
  caption: string;
  kind: FigureKind;
  src?: string | undefined;
  className?: string | undefined;
}) {
  return (
    <figure className={cn("group", className)}>
      <div className="die-frame relative overflow-hidden border border-border bg-card">
        {src ? (
          <div className="relative aspect-16/10 w-full bg-background">
            <img
              src={src}
              alt={caption}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
        ) : (
          <>
            <div className="substrate absolute inset-0 opacity-50" />
            <div className="relative aspect-16/10 w-full p-5">
              <FigureArt kind={kind} />
            </div>
          </>
        )}
        <div className="relative flex items-center justify-between border-t border-border bg-muted/60 px-3 py-1.5">
          <span className="label-mono">{kindLabel[kind]}</span>
          <span className="label-mono text-copper">{src ? "repo artefact" : "awaiting capture"}</span>
        </div>
      </div>
      <figcaption className="mt-2.5 font-mono text-[0.7rem] leading-relaxed text-muted-foreground">
        <span className="text-foreground">Figure {id}</span> — {caption}
      </figcaption>
    </figure>
  );
}

const kindLabel: Record<FigureKind, string> = {
  pipeline: "pipeline diagram",
  waveform: "simulation waveform",
  floorplan: "floorplan view",
  routing: "routed layout",
  timing: "timing report",
  block: "block diagram",
  hardware: "hardware photograph",
  network: "system architecture",
};

function FigureArt({ kind }: { kind: FigureKind }) {
  const stroke = "currentColor";
  const common = "h-full w-full text-navy/45";

  if (kind === "waveform")
    return (
      <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r} transform={`translate(0 ${18 + r * 38})`}>
            <text x="0" y="10" className="fill-current font-mono" fontSize="7" opacity="0.7">
              {["clk", "pc[63:0]", "instr", "alu_out", "wb_en"][r]}
            </text>
            <path
              d={
                r === 0
                  ? "M52 16 H62 V2 H82 V16 H102 V2 H122 V16 H142 V2 H162 V16 H182 V2 H202 V16 H222 V2 H242 V16 H262 V2 H282 V16 H316"
                  : `M52 ${r % 2 ? 2 : 16} H${92 + r * 12} V${r % 2 ? 16 : 2} H${180 + r * 10} V${r % 2 ? 2 : 16} H316`
              }
              fill="none"
              stroke={stroke}
              strokeWidth="1.2"
            />
          </g>
        ))}
        <line x1="52" y1="8" x2="52" y2="196" stroke="var(--copper)" strokeWidth="0.8" strokeDasharray="3 3" />
      </svg>
    );

  if (kind === "timing")
    return (
      <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
        <line x1="30" y1="170" x2="310" y2="170" stroke={stroke} strokeWidth="1" />
        <line x1="30" y1="16" x2="30" y2="170" stroke={stroke} strokeWidth="1" />
        {[0.55, 0.8, 0.62, 0.95, 0.7, 0.45, 0.86, 0.6, 0.33, 0.72].map((h, i) => (
          <rect
            key={i}
            x={42 + i * 27}
            y={170 - h * 130}
            width="16"
            height={h * 130}
            fill={h > 0.9 ? "var(--copper)" : "currentColor"}
            opacity={h > 0.9 ? 0.85 : 0.4}
          />
        ))}
        <line x1="30" y1="48" x2="310" y2="48" stroke="var(--copper)" strokeWidth="0.8" strokeDasharray="4 3" />
        <text x="34" y="44" fontSize="7" className="fill-current font-mono" opacity="0.8">
          setup limit
        </text>
      </svg>
    );

  if (kind === "floorplan" || kind === "routing")
    return (
      <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
        <rect x="14" y="12" width="292" height="176" fill="none" stroke={stroke} strokeWidth="1.2" />
        <rect x="24" y="22" width="272" height="156" fill="none" stroke={stroke} strokeWidth="0.6" strokeDasharray="4 4" />
        {kind === "floorplan" ? (
          <g fill="none" stroke={stroke} strokeWidth="1">
            <rect x="36" y="34" width="84" height="60" />
            <rect x="132" y="34" width="60" height="42" />
            <rect x="204" y="34" width="80" height="86" />
            <rect x="36" y="106" width="120" height="60" />
            <rect x="168" y="90" width="52" height="76" />
            <rect x="232" y="132" width="52" height="34" />
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="0.6" opacity="0.55">
            {Array.from({ length: 20 }, (_, i) => (
              <line key={i} x1={28 + i * 14} y1="22" x2={28 + i * 14} y2="178" />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <line key={`h${i}`} x1="24" y1={28 + i * 13} x2="296" y2={28 + i * 13} />
            ))}
          </g>
        )}
        <g fill="none" strokeWidth="1.6">
          <path d="M42 60 H132 V120 H204 V160" stroke="var(--copper)" opacity="0.85" />
          <path d="M264 40 H288 V150 H180" stroke="var(--steel)" opacity="0.8" />
          <path d="M60 34 V166" stroke="var(--sage)" opacity="0.7" />
        </g>
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={28 + i * 20} y="14" width="10" height="5" fill={stroke} opacity="0.5" />
        ))}
      </svg>
    );

  if (kind === "pipeline")
    return (
      <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
        {["IF", "ID", "EX", "MEM", "WB"].map((s, i) => (
          <g key={s}>
            <rect x={12 + i * 60} y="72" width="46" height="56" fill="none" stroke={stroke} strokeWidth="1.1" />
            <text x={35 + i * 60} y="104" textAnchor="middle" fontSize="11" className="fill-current font-mono">
              {s}
            </text>
            {i < 4 && (
              <path
                d={`M${58 + i * 60} 100 H${72 + i * 60}`}
                stroke="var(--copper)"
                strokeWidth="1.4"
                markerEnd=""
              />
            )}
          </g>
        ))}
        <path d="M155 72 V40 H95 V72" fill="none" stroke="var(--steel)" strokeWidth="1.1" strokeDasharray="4 3" />
        <text x="112" y="34" fontSize="7" className="fill-current font-mono" opacity="0.8">
          forwarding
        </text>
        <path d="M215 128 V162 H95 V128" fill="none" stroke="var(--sage)" strokeWidth="1.1" strokeDasharray="4 3" />
        <text x="120" y="176" fontSize="7" className="fill-current font-mono" opacity="0.8">
          hazard / flush
        </text>
      </svg>
    );

  if (kind === "network")
    return (
      <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
        {[
          [30, "Sense"],
          [110, "MCU"],
          [190, "Link"],
          [268, "Act"],
        ].map(([x, l], i) => (
          <g key={i}>
            <rect x={Number(x)} y="78" width="52" height="44" fill="none" stroke={stroke} strokeWidth="1.1" />
            <text x={Number(x) + 26} y="104" textAnchor="middle" fontSize="9" className="fill-current font-mono">
              {String(l)}
            </text>
          </g>
        ))}
        <g stroke="var(--copper)" strokeWidth="1.4">
          <path d="M82 100 H110" />
          <path d="M162 100 H190" />
          <path d="M242 100 H268" />
        </g>
        <g stroke={stroke} strokeWidth="0.7" strokeDasharray="3 3" fill="none">
          <path d="M216 78 V40 H60 V78" />
        </g>
        <text x="120" y="34" fontSize="7" className="fill-current font-mono" opacity="0.8">
          telemetry / feedback
        </text>
      </svg>
    );

  if (kind === "hardware")
    return (
      <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
        <rect x="40" y="34" width="240" height="132" rx="3" fill="none" stroke={stroke} strokeWidth="1.2" />
        <rect x="118" y="76" width="84" height="52" fill="none" stroke={stroke} strokeWidth="1.1" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} stroke={stroke} strokeWidth="1">
            <line x1={118} y1={84 + i * 6} x2={106} y2={84 + i * 6} />
            <line x1={202} y1={84 + i * 6} x2={214} y2={84 + i * 6} />
          </g>
        ))}
        <g stroke="var(--copper)" strokeWidth="1.3" fill="none">
          <path d="M106 90 H70 V150 H180" />
          <path d="M214 108 H250 V60 H160" />
        </g>
        <circle cx="70" cy="60" r="8" fill="none" stroke={stroke} strokeWidth="1" />
        <rect x="232" y="130" width="34" height="22" fill="none" stroke={stroke} strokeWidth="1" />
      </svg>
    );

  return (
    <svg viewBox="0 0 320 200" className={common} aria-hidden="true">
      <g fill="none" stroke={stroke} strokeWidth="1.1">
        <rect x="20" y="28" width="80" height="44" />
        <rect x="20" y="112" width="80" height="44" />
        <rect x="132" y="70" width="66" height="46" />
        <rect x="230" y="28" width="70" height="44" />
        <rect x="230" y="112" width="70" height="44" />
      </g>
      <g stroke="var(--copper)" strokeWidth="1.3" fill="none">
        <path d="M100 50 H116 V93 H132" />
        <path d="M100 134 H116 V93" />
        <path d="M198 93 H214 V50 H230" />
        <path d="M214 93 V134 H230" />
      </g>
    </svg>
  );
}
