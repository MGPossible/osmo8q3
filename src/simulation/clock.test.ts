import { describe, expect, it } from 'vitest';
import { FixedStepClock } from './clock';

function totalSteps(frameTimes: number[], speed = 1): number {
  const clock = new FixedStepClock(0.001);
  let total = 0;
  for (const dt of frameTimes) total += clock.advance(dt, speed);
  return total;
}

describe('FixedStepClock', () => {
  it('liefert bei 60, 144 und unregelmäßigen Frames dieselbe Zahl Schritte (±1) für 10 s', () => {
    const at60 = totalSteps(new Array(600).fill(1 / 60));
    const at144 = totalSteps(new Array(1440).fill(1 / 144));
    const jitter: number[] = [];
    let sum = 0;
    let i = 0;
    while (sum < 10) {
      const dt = 0.008 + ((i++ * 7) % 11) * 0.002; // 8 … 28 ms, deterministisch
      jitter.push(dt);
      sum += dt;
    }
    const expected = Math.floor(sum / 0.001);
    expect(Math.abs(at60 - 10000)).toBeLessThanOrEqual(1);
    expect(Math.abs(at144 - 10000)).toBeLessThanOrEqual(1);
    expect(Math.abs(totalSteps(jitter) - expected)).toBeLessThanOrEqual(1);
  });

  it('skaliert mit der Geschwindigkeit', () => {
    const frames = new Array(60).fill(1 / 60);
    expect(totalSteps(frames, 2)).toBeGreaterThanOrEqual(1999);
    expect(totalSteps(frames, 2)).toBeLessThanOrEqual(2001);
    expect(totalSteps(frames, 0.25)).toBeLessThanOrEqual(251);
  });

  it('kappt sehr lange Frames (Tab im Hintergrund)', () => {
    const clock = new FixedStepClock(0.001);
    expect(clock.advance(5, 1)).toBe(100); // 0,1 s Obergrenze
  });

  it('begrenzt die Schritte pro Frame und verwirft den Rückstand', () => {
    const clock = new FixedStepClock(0.001, 240);
    expect(clock.advance(0.1, 100)).toBe(240);
    expect(clock.advance(0.001, 1)).toBeLessThanOrEqual(1);
  });

  it('ignoriert ungültige Eingaben', () => {
    const clock = new FixedStepClock(0.001);
    expect(clock.advance(NaN, 1)).toBe(0);
    expect(clock.advance(0.016, NaN)).toBe(0);
    expect(clock.advance(-1, 1)).toBe(0);
    expect(clock.advance(0.016, 0)).toBe(0);
  });
});
