import type { CSSProperties } from 'react';
import { formatNumber } from './format';
import { NumberField } from './NumberField';

interface RangeInputProps {
  id: string;
  min: number;
  max: number;
  step: number;
  decimals: number;
  unit: string;
  value: number;
  /** id eines sichtbaren Elements, das den Regler beschriftet (statt <label>) */
  labelledBy?: string;
  onChange: (value: number) => void;
}

/** Regler mit gefüllter Spur (Variable --fill) und Ansage „Zahl + Einheit“ für Screenreader. */
export function RangeInput({ id, min, max, step, decimals, unit, value, labelledBy, onChange }: RangeInputProps) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      style={{ '--fill': `${fill}%` } as CSSProperties}
      aria-labelledby={labelledBy}
      aria-valuetext={`${formatNumber(value, decimals)} ${unit}`}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

interface SliderFieldProps {
  id: string;
  label: string;
  symbol?: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  decimals: number;
  value: number;
  hint?: string;
  onChange: (value: number) => void;
}

/** Regler und Zahlenfeld bearbeiten denselben Wert und sind dadurch immer synchron. */
export function SliderField({ id, label, symbol, unit, min, max, step, decimals, value, hint, onChange }: SliderFieldProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {symbol && <span className="field__symbol"> ({symbol})</span>}
      </label>
      <div className="field__control">
        <RangeInput id={id} min={min} max={max} step={step} decimals={decimals} unit={unit} value={value} onChange={onChange} />
        <NumberField label={label} value={value} min={min} max={max} decimals={decimals} unit={unit} onCommit={onChange} />
      </div>
      {hint && <p className="field__hint">{hint}</p>}
    </div>
  );
}
