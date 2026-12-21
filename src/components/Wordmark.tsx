import type { CSSProperties } from "react";
import { bar, noon, rest } from "@/lib/nameGlyphs";

// Font units above the baseline, and total height including the descender.
const TOP = 860;
const HEIGHT = 1140;

// The noon's advance includes empty space after its last stroke. Cropping the box to the
// visible ink lets the letter touch the container edge.
const NOON_INK = Math.ceil(noon.bounds[2]);

// The name ناصر with its connecting stroke (kashida) stretched to the full width.
// The stroke thickness comes from the font, so the joins are seamless.
export function Wordmark() {
  const glyph = (g: { d: string }, width: number, cls: string) => (
    <svg className={cls} viewBox={`0 ${-TOP} ${width} ${HEIGHT}`} style={{ width: `${width / 1000}em` }}>
      <path d={g.d} />
    </svg>
  );
  const thickness = -bar.bounds[1];
  const ends = { "--rest": `${rest.width / 1000}em`, "--ends": `${(NOON_INK + rest.width) / 1000}em` } as CSSProperties;
  return (
    <div className="wordmark" aria-hidden="true" style={ends}>
      {glyph(rest, rest.width, "wm-rest")}
      <svg className="wm-bar" viewBox={`0 ${-TOP} 100 ${HEIGHT}`} preserveAspectRatio="none">
        <rect y={-thickness} width="100" height={thickness} />
      </svg>
      {glyph(noon, NOON_INK, "wm-noon")}
    </div>
  );
}
