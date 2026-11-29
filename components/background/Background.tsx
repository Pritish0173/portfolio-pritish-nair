/**
 * Quiet dark backdrop: a light from above, one soft glow, a thin horizon line
 * and fine film grain. Only the two glows move, and very slowly. Pure CSS, so it
 * ships no JavaScript. Styles are in app/globals.css.
 */
export function Background() {
  return (
    <div className="backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="backdrop-beam" />
      <div className="backdrop-glow" />
      <div className="backdrop-horizon" />
      <div className="backdrop-vignette" />
      <div className="backdrop-grain" />
    </div>
  );
}
