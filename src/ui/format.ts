/**
 * Zahlenformat für Anzeige und Eingabe (Deutsch).
 * Anzeige: Intl.NumberFormat('de-DE'). Eingabe: Komma UND Punkt als Dezimaltrenner.
 */

const formatters = new Map<string, Intl.NumberFormat>();

export function formatNumber(value: number, decimals = 2, grouping = false): string {
  if (!Number.isFinite(value)) return '–';
  const key = `${decimals}|${grouping}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat('de-DE', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: grouping,
    });
    formatters.set(key, formatter);
  }
  return formatter.format(value === 0 ? 0 : value); // vermeidet „-0“
}

/**
 * Liest eine Dezimalzahl aus Nutzereingaben.
 * Regeln: genau ein Trennzeichen (, oder .) = Dezimaltrenner; kommen beide vor, ist das letzte
 * der Dezimaltrenner; mehrfach vorkommende gleiche Trenner gelten nur als Tausendertrenner,
 * wenn sie in Dreiergruppen stehen. Gibt null zurück, wenn die Eingabe keine Zahl ist.
 */
export function parseDecimal(input: string): number | null {
  let s = input.trim().replace(/[\s\u00a0\u202f]/g, '').replace(/[\u2212\u2012\u2013]/g, '-');
  if (s === '') return null;

  const commas = s.split(',').length - 1;
  const dots = s.split('.').length - 1;

  if (commas > 0 && dots > 0) {
    const decimal = s.lastIndexOf(',') > s.lastIndexOf('.') ? ',' : '.';
    const group = decimal === ',' ? '.' : ',';
    if (s.split(decimal).length - 1 > 1) return null;
    s = s.split(group).join('').replace(decimal, '.');
  } else if (commas > 1 || dots > 1) {
    const sep = commas > 1 ? ',' : '.';
    const grouped = sep === ',' ? /^[+-]?\d{1,3}(,\d{3})+$/ : /^[+-]?\d{1,3}(\.\d{3})+$/;
    if (!grouped.test(s)) return null;
    s = s.split(sep).join('');
  } else if (commas === 1) {
    s = s.replace(',', '.');
  }

  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
