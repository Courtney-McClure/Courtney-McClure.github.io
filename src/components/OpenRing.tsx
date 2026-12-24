/*
 * The one drawn figure: sixteen places round a circle, twelve with a stroke, four left open at the right, toward the door.
 * It stands where a photograph would. The same geometry as the placeholder mark (brand-assets/scripts/draw-hours.py).
 */
const PLACES = 16;
const DRAWN = Array.from({ length: 12 }, (_, n) => n);
const INNER = 46;
const REACH = 62;

function stroke(n: number): string {
  const angle = ((n + 2.5) * 2 * Math.PI) / PLACES;
  const far = INNER + REACH * (0.42 + 0.58 * Math.sin((Math.PI * (n + 0.5)) / 12));
  const at = (r: number) => `${(r * Math.cos(angle)).toFixed(2)} ${(r * Math.sin(angle)).toFixed(2)}`;
  return `M${at(INNER)}L${at(far)}`;
}

export default function OpenRing() {
  return (
    <svg viewBox="-112 -112 208 224" className="open-ring" aria-hidden="true" focusable="false">
      {DRAWN.map((n) => (
        <path key={n} d={stroke(n)} />
      ))}
    </svg>
  );
}
