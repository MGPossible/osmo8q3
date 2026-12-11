import { describe, expect, it } from 'vitest';
import { PARTICLE_SPECIES, ParticleSystem, type ParticleBox } from './particles';
import { gaussian, mulberry32 } from './random';

function box(membrane: number | null, volL = 90, volR = 90): ParticleBox {
  const surf = (v: number) => 600 - (v / 180) * 510;
  return {
    width: 1000,
    height: 620,
    membraneX: membrane,
    region: (x: number) => {
      const yMin = surf(x < 500 ? volL : volR) + 4;
      return { yMin, yMax: 598 };
    },
  };
}

function make(capacity = 400, seed = 1, membrane: number | null = 500): ParticleSystem {
  return new ParticleSystem({ capacity, seed, thermalSpeed: 26, box: box(membrane) });
}

describe('Zufall', () => {
  it('ist bei gleichem Seed identisch und liegt in [0, 1)', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    for (let i = 0; i < 1000; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v >= 0 && v < 1).toBe(true);
    }
  });

  it('liefert standardnormalverteilte Werte (Mittelwert ≈ 0, Varianz ≈ 1)', () => {
    const rng = mulberry32(7);
    let sum = 0;
    let sumSq = 0;
    const n = 50000;
    for (let i = 0; i < n; i++) {
      const g = gaussian(rng);
      sum += g;
      sumSq += g * g;
    }
    expect(Math.abs(sum / n)).toBeLessThan(0.02);
    expect(Math.abs(sumSq / n - 1)).toBeLessThan(0.03);
  });
});

describe('Teilchensystem', () => {
  it('hält alle Teilchen in Box, Flüssigkeit und hinter der Membran', () => {
    const sys = make(600, 3);
    for (let i = 0; i < sys.count; i++) sys.add(2, i % 2 === 0 ? 0 : 1);
    for (let s = 0; s < 200; s++) sys.step(1 / 60, 1);
    for (let i = 0; i < sys.count; i++) {
      const reg = sys.box.region(sys.x[i]);
      expect(sys.x[i] >= 0 && sys.x[i] <= 1000).toBe(true);
      expect(sys.y[i] >= reg.yMin - 0.001 && sys.y[i] <= reg.yMax + 0.001).toBe(true);
      if (sys.species[i] !== 0 && sys.species[i] !== 1) {
        // impermeable bleiben auf ihrer Seite
        expect(sys.x[i] < 490 || sys.x[i] > 510).toBe(true);
      }
    }
  });

  it('lässt permeable Sorten die Membran passieren, undichte nicht', () => {
    const sys = new ParticleSystem({ capacity: 600, seed: 5, thermalSpeed: 60, box: box(500) });
    for (let i = 0; i < 200; i++) sys.add(1, 0); // Glycerin links
    for (let i = 0; i < 200; i++) sys.add(2, 0); // Glucose links
    // Glycerin näher an die Membran bringen, damit die Permeation im Testzeitraum sichtbar wird
    for (let i = 0; i < sys.count; i++) {
      if (sys.species[i] === 1) {
        sys.x[i] = 440 + (i % 7) * 7;
        sys.y[i] = 150 + ((i * 13) % 350);
      }
    }
    for (let s = 0; s < 900; s++) sys.step(1 / 60, 1);
    let glyRight = 0;
    let gluRight = 0;
    for (let i = 0; i < sys.count; i++) {
      if (sys.x[i] > 500) {
        if (sys.species[i] === 1) glyRight++;
        if (sys.species[i] === 2) gluRight++;
      }
    }
    expect(glyRight).toBeGreaterThan(20);
    expect(gluRight).toBe(0);
  });

  it('erhält bei Stößen Impuls und kinetische Energie', () => {
    const sys = make(4, 11, null);
    sys.n = 2;
    sys.species[0] = 1;
    sys.species[1] = 1;
    sys.x[0] = 490;
    sys.y[0] = 300;
    sys.x[1] = 502; // überlappen (r = 8+8)
    sys.y[1] = 300;
    sys.vx[0] = 30;
    sys.vy[0] = 0;
    sys.vx[1] = -10;
    sys.vy[1] = 5;
    const m = PARTICLE_SPECIES[1].mass;
    const pBefore = m * (sys.vx[0] + sys.vx[1]);
    const eBefore = 0.5 * m * (sys.vx[0] ** 2 + sys.vy[0] ** 2 + sys.vx[1] ** 2 + sys.vy[1] ** 2);
    sys.resolveCollisions();
    const pAfter = m * (sys.vx[0] + sys.vx[1]);
    const eAfter = 0.5 * m * (sys.vx[0] ** 2 + sys.vy[0] ** 2 + sys.vx[1] ** 2 + sys.vy[1] ** 2);
    expect(pAfter).toBeCloseTo(pBefore, 6);
    expect(eAfter).toBeCloseTo(eBefore, 6);
  });

  it('trennt überlappende Teilchen wieder (Kollisionen sichtbar)', () => {
    const sys = make(800, 13, null);
    for (let i = 0; i < 500; i++) sys.add(0, i % 2 === 0 ? 0 : 1);
    for (let s = 0; s < 120; s++) sys.step(1 / 60, 1);
    let overlaps = 0;
    for (let i = 0; i < sys.count; i++) {
      for (let j = i + 1; j < sys.count; j++) {
        const ri = PARTICLE_SPECIES[sys.species[i]].radius;
        const rj = PARTICLE_SPECIES[sys.species[j]].radius;
        const dx = sys.x[i] - sys.x[j];
        const dy = sys.y[i] - sys.y[j];
        if (dx * dx + dy * dy < (ri + rj - 1.5) ** 2) overlaps++;
      }
    }
    expect(overlaps).toBe(0);
  });

  it('verteilt Geschwindigkeiten thermal (Gleichverteilung ⟨v²⟩ ≈ v_therm²)', () => {
    const sys = make(400, 17, null);
    for (let i = 0; i < 300; i++) sys.add(0, i % 2 === 0 ? 0 : 1);
    for (let s = 0; s < 400; s++) sys.step(1 / 60, 1);
    let v2 = 0;
    for (let i = 0; i < sys.count; i++) v2 += sys.vx[i] ** 2 + sys.vy[i] ** 2;
    v2 /= sys.count;
    expect(Math.abs(v2 - 26 ** 2) / 26 ** 2).toBeLessThan(0.1);
  });

  it('ist bei gleichem Seed reproduzierbar', () => {
    const a = make(200, 9);
    const b = make(200, 9);
    for (let i = 0; i < 100; i++) a.add(0, 0);
    for (let i = 0; i < 100; i++) b.add(0, 0);
    for (let s = 0; s < 60; s++) {
      a.step(1 / 60, 1);
      b.step(1 / 60, 1);
    }
    expect(Array.from(a.x)).toEqual(Array.from(b.x));
    expect(Array.from(a.y)).toEqual(Array.from(b.y));
  });

  it('wandert Wasserpunkte bei Fluss von einer Seite zur anderen', () => {
    const sys = make(400, 21, 500);
    for (let i = 0; i < 50; i++) sys.add(0, 0);
    const beforeLeft = sys.countOf(0, 0);
    const moved = sys.migrateWater(0, 1, 10);
    expect(moved).toBe(10);
    expect(sys.countOf(0, 0)).toBe(beforeLeft - 10);
    expect(sys.countOf(0, 1)).toBe(10);
  });
});