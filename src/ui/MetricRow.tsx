import type { CSSProperties } from 'react';

interface MetricRowProps {
  label: string;
  /** Bereits formatierter Wert (Text ist die maßgebliche Information) */
  value: string;
  unit?: string;
  /** Optionaler Balken 0 … 1 – nur Veranschaulichung, der Zahlenwert steht daneben */
  fraction?: number;
  /** CSS-Farbe des Balkens, z. B. 'var(--mg-gold)' */
  color?: string;
}

/** Messwert-Zeile: Name links, Zahl mit Einheit rechts (Monospace), darunter optional ein dünner Balken. */
export function MetricRow({ label, value, unit, fraction, color }: MetricRowProps) {
  const pct = fraction === undefined || !Number.isFinite(fraction) ? undefined : Math.round(Math.min(1, Math.max(0, fraction)) * 100);
  return (
    <li className="metric-row">
      <div className="metric-row-top">
        <span>{label}</span>
        <strong>{unit ? `${value} ${unit}` : value}</strong>
      </div>
      {pct !== undefined && (
        <div className="metric-track" aria-hidden="true">
          <span style={{ width: `${pct}%`, '--c': color } as CSSProperties} />
        </div>
      )}
    </li>
  );
}
