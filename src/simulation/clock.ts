/**
 * Fester Zeitschritt mit Akkumulator: Die Zahl der Rechenschritte hängt nur von der
 * verstrichenen (Simulations-)Zeit ab, nicht von der Bildwiederholrate.
 */
export class FixedStepClock {
  private accumulator = 0;

  constructor(
    readonly dt: number,
    private readonly maxStepsPerFrame = 240,
    private readonly maxFrameSeconds = 0.1,
  ) {}

  /** Anzahl fester Schritte, die für diesen Frame auszuführen sind. */
  advance(frameSeconds: number, speed: number): number {
    if (!Number.isFinite(frameSeconds) || !Number.isFinite(speed) || frameSeconds <= 0 || speed <= 0) return 0;
    // Lange Frames (Tab im Hintergrund, Ruckler) werden gekappt, statt aufzuholen.
    this.accumulator += Math.min(frameSeconds, this.maxFrameSeconds) * speed;
    const steps = Math.floor(this.accumulator / this.dt);
    if (steps > this.maxStepsPerFrame) {
      // Schutz vor der „Spirale des Todes“: lieber Zeit verlieren als einfrieren.
      this.accumulator = 0;
      return this.maxStepsPerFrame;
    }
    this.accumulator -= steps * this.dt;
    return steps;
  }

  reset(): void {
    this.accumulator = 0;
  }
}
