const N = 21;

/** Deterministic module-pattern path for a given seed (pure; no render-time mutation). */
function patternPath(seed: number) {
  const cells: string[] = [];
  let s = seed;
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      if (inFinder(x, y)) continue;
      if (s / 0x7fffffff > 0.52) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  return cells.join("");
}

const finder = (x: number, y: number) =>
  `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
const FINDERS = `${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}`;

/**
 * A decorative, deterministic QR-style pattern for SAMPLE invoices only.
 * It is not a scannable code and is always labelled as a sample.
 */
export function SampleQr({ className = "", seed = 7 }: { className?: string; seed?: number }) {
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} className={className} aria-hidden="true" shapeRendering="crispEdges">
      <path fill="currentColor" fillRule="evenodd" d={FINDERS} />
      <path fill="currentColor" d={patternPath(seed)} />
    </svg>
  );
}
