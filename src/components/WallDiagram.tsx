import { useMemo } from 'react';

export type DrawnWall = { id: number; label: number; w: number; h: number };

/** Round to a tidy label: whole numbers stay whole, others show up to 2 decimals. */
const fmtDim = (n: number) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100));

const PAD = 40; // room around the rectangle for the dimension lines and labels
const BASE = 150; // the longest side of the largest wall, in px, before responsive scaling

/**
 * To-scale 2D drawings of the walls the visitor entered, with the measurement
 * on each side. Pure SVG: no dependency, no image request, no animation, so it
 * adds nothing measurable to load time and causes no layout shift.
 *
 * All walls share one scale (px per unit), so their proportions are honest and
 * they are comparable with each other. Labels sit outside the rectangle; the
 * SVG is allowed to overflow its box so a label never gets clipped, and each
 * drawing scales down to fit narrow screens while staying crisp.
 */
export default function WallDiagram({ walls, unit }: { walls: DrawnWall[]; unit: string }) {
  const scale = useMemo(() => {
    const maxDim = Math.max(...walls.map((w) => Math.max(w.w, w.h)), 0);
    return maxDim > 0 ? BASE / maxDim : 1;
  }, [walls]);

  if (!walls.length) return null;

  return (
    <div className="flex flex-wrap justify-center gap-x-8 gap-y-6">
      {walls.map((wall) => {
        const rw = wall.w * scale;
        const rh = wall.h * scale;
        const svgW = rw + PAD * 2;
        const svgH = rh + PAD * 2;
        const x0 = PAD;
        const y0 = PAD;
        const wLabel = `${fmtDim(wall.w)} ${unit}`;
        const hLabel = `${fmtDim(wall.h)} ${unit}`;
        const gradId = `wall-grad-${wall.id}`;

        return (
          <figure key={wall.id} className="m-0 flex flex-col items-center">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              width={svgW}
              height={svgH}
              role="img"
              aria-label={`Wall ${wall.label}, ${wLabel} wide by ${hLabel} high`}
              className="h-auto max-w-full"
              style={{ overflow: 'visible' }}
            >
              {/* Shaded fill: a top-to-bottom gradient for depth (brand colours). */}
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3C6EA0" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#1B3A5C" stopOpacity={0.4} />
                </linearGradient>
              </defs>

              {/* The wall */}
              <rect
                x={x0}
                y={y0}
                width={rw}
                height={rh}
                fill={`url(#${gradId})`}
                className="stroke-brand-primary"
                strokeWidth={1.5}
              />

              {/* Faint vertical lines inside, suggesting a panelled wall surface. */}
              {[0.25, 0.5, 0.75].map((f) => (
                <line
                  key={f}
                  x1={x0 + rw * f}
                  y1={y0}
                  x2={x0 + rw * f}
                  y2={y0 + rh}
                  stroke="#2F5D8C"
                  strokeOpacity={0.12}
                  strokeWidth={1}
                />
              ))}

              {/* Width dimension line + ticks, above the wall */}
              <g className="stroke-brand-muted" strokeWidth={1}>
                <line x1={x0} y1={y0 - 14} x2={x0 + rw} y2={y0 - 14} />
                <line x1={x0} y1={y0 - 18} x2={x0} y2={y0 - 10} />
                <line x1={x0 + rw} y1={y0 - 18} x2={x0 + rw} y2={y0 - 10} />
              </g>
              <text
                x={x0 + rw / 2}
                y={y0 - 20}
                textAnchor="middle"
                fontSize={12}
                className="fill-brand-ink font-semibold"
              >
                {wLabel}
              </text>

              {/* Height dimension line + ticks, left of the wall */}
              <g className="stroke-brand-muted" strokeWidth={1}>
                <line x1={x0 - 14} y1={y0} x2={x0 - 14} y2={y0 + rh} />
                <line x1={x0 - 18} y1={y0} x2={x0 - 10} y2={y0} />
                <line x1={x0 - 18} y1={y0 + rh} x2={x0 - 10} y2={y0 + rh} />
              </g>
              <text
                x={x0 - 20}
                y={y0 + rh / 2}
                textAnchor="middle"
                fontSize={12}
                transform={`rotate(-90 ${x0 - 20} ${y0 + rh / 2})`}
                className="fill-brand-ink font-semibold"
              >
                {hLabel}
              </text>
            </svg>
            <figcaption className="mt-2 text-center text-xs text-brand-muted">
              Wall {wall.label}: {wLabel} × {hLabel}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
