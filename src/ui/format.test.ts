import { describe, expect, it } from 'vitest';
import { clamp, formatNumber, parseDecimal } from './format';

describe('formatNumber (de-DE)', () => {
  it('nutzt das Komma als Dezimaltrenner', () => {
    expect(formatNumber(1.5, 2)).toBe('1,50');
    expect(formatNumber(-0.25, 2)).toBe('-0,25');
    expect(formatNumber(12, 0)).toBe('12');
  });
  it('zeigt „-0“ nicht an', () => {
    expect(formatNumber(-0, 1)).toBe('0,0');
  });
  it('gibt für ungültige Werte einen Gedankenstrich aus', () => {
    expect(formatNumber(NaN)).toBe('–');
    expect(formatNumber(Infinity)).toBe('–');
  });
  it('gruppiert nur auf Wunsch', () => {
    expect(formatNumber(1234.5, 1)).toBe('1234,5');
    expect(formatNumber(1234.5, 1, true)).toBe('1.234,5');
  });
});

describe('parseDecimal', () => {
  it('akzeptiert Komma und Punkt', () => {
    expect(parseDecimal('1,5')).toBe(1.5);
    expect(parseDecimal('1.5')).toBe(1.5);
    expect(parseDecimal(' 2 ')).toBe(2);
    expect(parseDecimal('-0,25')).toBe(-0.25);
    expect(parseDecimal('+3')).toBe(3);
  });
  it('erkennt Tausendertrenner, wenn beide Zeichen vorkommen', () => {
    expect(parseDecimal('1.234,5')).toBe(1234.5);
    expect(parseDecimal('1,234.5')).toBe(1234.5);
  });
  it('erkennt Gruppen aus Dreierblöcken, lehnt Unsinn ab', () => {
    expect(parseDecimal('1.234.567')).toBe(1234567);
    expect(parseDecimal('1,2,3')).toBeNull();
  });
  it('liest Exponentenschreibweise und das typografische Minus', () => {
    expect(parseDecimal('1,5e2')).toBe(150);
    expect(parseDecimal('1e-3')).toBe(0.001);
    expect(parseDecimal('\u22123,2')).toBe(-3.2);
  });
  it('gibt bei Nicht-Zahlen null zurück', () => {
    expect(parseDecimal('')).toBeNull();
    expect(parseDecimal('abc')).toBeNull();
    expect(parseDecimal('1,2,3,')).toBeNull();
    expect(parseDecimal('--1')).toBeNull();
  });
});

describe('clamp', () => {
  it('begrenzt auf [min, max]', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-5, 0, 3)).toBe(0);
    expect(clamp(2, 0, 3)).toBe(2);
  });
});
