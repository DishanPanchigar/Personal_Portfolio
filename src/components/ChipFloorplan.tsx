import { cn } from "@/lib/utils";

/**
 * Animated die floorplan: macro blocks, routing tracks, propagating signals.
 * Purely decorative substrate for the hero and dark bands.
 */
export function ChipFloorplan({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const line = tone === "dark" ? "var(--ivory)" : "var(--navy)";
  const dim = tone === "dark" ? 0.16 : 0.13;

  const tracks = Array.from({ length: 26 }, (_, i) => 20 + i * 30);

  return (
    <svg
      viewBox="0 0 800 800"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="fp-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="70%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="fp-mask">
          <rect width="800" height="800" fill="url(#fp-fade)" />
        </mask>
      </defs>

      <g mask="url(#fp-mask)">
        {/* routing tracks */}
        <g stroke={line} strokeWidth="0.75" opacity={dim * 0.6}>
          {tracks.map((t) => (
            <line key={`v${t}`} x1={t} y1="0" x2={t} y2="800" />
          ))}
          {tracks.map((t) => (
            <line key={`h${t}`} x1="0" y1={t} x2="800" y2={t} />
          ))}
        </g>

        {/* die seal ring */}
        <rect
          x="40"
          y="40"
          width="720"
          height="720"
          fill="none"
          stroke={line}
          strokeWidth="1.25"
          opacity={dim * 2.2}
        />
        <rect
          x="58"
          y="58"
          width="684"
          height="684"
          fill="none"
          stroke={line}
          strokeWidth="0.75"
          strokeDasharray="6 6"
          opacity={dim * 1.6}
        />

        {/* macro blocks */}
        <g fill="none" stroke={line} strokeWidth="1" opacity={dim * 2.6}>
          <rect x="96" y="110" width="180" height="130" />
          <rect x="300" y="110" width="140" height="90" />
          <rect x="470" y="110" width="220" height="180" />
          <rect x="96" y="290" width="120" height="200" />
          <rect x="250" y="250" width="180" height="150" />
          <rect x="470" y="330" width="130" height="120" />
          <rect x="640" y="330" width="50" height="120" />
          <rect x="96" y="540" width="260" height="150" />
          <rect x="400" y="500" width="290" height="190" />
        </g>

        {/* standard-cell rows inside two blocks */}
        <g stroke={line} strokeWidth="0.6" opacity={dim * 1.4}>
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="404" y1={512 + i * 15} x2="686" y2={512 + i * 15} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`b${i}`} x1="100" y1={552 + i * 15} x2="352" y2={552 + i * 15} />
          ))}
        </g>

        {/* copper power/signal traces that draw themselves */}
        <g fill="none" strokeWidth="1.6" strokeLinecap="square">
          <path
            className="animate-trace"
            stroke="var(--copper)"
            opacity="0.75"
            d="M96 175 H300 V250 H430 V400 H545 V500"
          />
          <path
            className="animate-trace"
            style={{ animationDelay: "0.5s" }}
            stroke="var(--steel)"
            opacity="0.7"
            d="M690 200 H740 V620 H545 V690"
          />
          <path
            className="animate-trace"
            style={{ animationDelay: "1s" }}
            stroke="var(--sage)"
            opacity="0.7"
            d="M156 240 V540 M156 400 H250"
          />
        </g>

        {/* propagating signal pulses */}
        <g fill="none" strokeWidth="2.2" strokeLinecap="round">
          <path
            className="animate-signal"
            stroke="var(--copper)"
            d="M96 175 H300 V250 H430 V400 H545 V500"
          />
          <path
            className="animate-signal"
            style={{ animationDelay: "2s" }}
            stroke="var(--steel)"
            d="M690 200 H740 V620 H545 V690"
          />
        </g>

        {/* pads / vias */}
        <g fill="var(--copper)">
          {([
            [96, 175],
            [300, 250],
            [430, 400],
            [545, 500],
            [690, 200],
            [156, 540],
          ] as [number, number][]).map(([x, y], i) => (
            <rect
              key={i}
              x={x - 3}
              y={y - 3}
              width="6"
              height="6"
              className="animate-node"
              style={{ animationDelay: `${i * 0.45}s` }}
            />
          ))}
        </g>

        {/* io pads along top edge */}
        <g fill={line} opacity={dim * 2}>
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x={62 + i * 38} y="42" width="16" height="8" />
          ))}
        </g>
      </g>
    </svg>
  );
}

/** Small inline waveform, used for section ornaments. */
export function Waveform({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 32" aria-hidden="true" className={cn("h-6 w-40", className)}>
      <path
        d="M0 26 H16 V6 H40 V26 H64 V6 H72 V26 H104 V6 H128 V26 H152 V6 H176 V26 H200 V6 H240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
