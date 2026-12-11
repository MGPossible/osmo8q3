/**
 * Reproduzierbarer Zufall für Teilchen- und Monte-Carlo-Simulationen.
 * Gleicher Startwert (seed) → gleicher Ablauf: Voraussetzung für verlässliche Tests und Vergleichsläufe.
 * Math.random() ist dafür ungeeignet (nur für reine Optik erlaubt).
 */

/** mulberry32: kleiner, schneller 32-Bit-Generator, Werte in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Standardnormalverteilte Zufallszahl (Mittelwert 0, Varianz 1) nach Box-Muller. */
export function gaussian(rng: () => number): number {
  const u = 1 - rng(); // (0, 1] – vermeidet log(0)
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}