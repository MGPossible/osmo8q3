import { useEffect, useId, useRef, useState } from 'react';
import { clamp, formatNumber, parseDecimal } from './format';

interface NumberFieldProps {
  /** Zugänglicher Name (wird mit der Einheit zusammengesetzt) */
  label: string;
  value: number;
  min: number;
  max: number;
  decimals: number;
  unit?: string;
  /** große Anzeige für den Hauptparameter */
  display?: boolean;
  onCommit: (value: number) => void;
}

/**
 * Zahlenfeld mit deutscher Darstellung. Übernimmt die Eingabe erst bei Enter oder Verlassen des Feldes,
 * akzeptiert Komma und Punkt, begrenzt auf [min, max]. Esc verwirft die Eingabe.
 * inputMode="decimal" zeigt auf dem iPad die Zahlentastatur.
 */
export function NumberField({ label, value, min, max, decimals, unit, display = false, onCommit }: NumberFieldProps) {
  const errorId = useId();
  const [text, setText] = useState(() => formatNumber(value, decimals));
  const [editing, setEditing] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const cancelled = useRef(false);

  useEffect(() => {
    if (!editing) setText(formatNumber(value, decimals));
  }, [value, decimals, editing]);

  function commit() {
    setEditing(false);
    if (cancelled.current) {
      cancelled.current = false;
      setInvalid(false);
      setText(formatNumber(value, decimals));
      return;
    }
    const parsed = parseDecimal(text);
    if (parsed === null) {
      setInvalid(true);
      setText(formatNumber(value, decimals));
      return;
    }
    const next = clamp(parsed, min, max);
    setInvalid(false);
    setText(formatNumber(next, decimals));
    onCommit(next);
  }

  return (
    <div className="numfield-wrap">
      <div className={display ? 'numfield numfield--display' : 'numfield'} data-invalid={invalid}>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          aria-label={unit ? `${label} in ${unit}` : label}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          value={text}
          onFocus={(e) => {
            setEditing(true);
            e.currentTarget.select();
          }}
          onChange={(e) => {
            setText(e.target.value);
            setInvalid(false);
          }}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur();
            if (e.key === 'Escape') {
              cancelled.current = true;
              e.currentTarget.blur();
            }
          }}
        />
        {unit && (
          <span className="numfield__unit" aria-hidden="true">
            {unit}
          </span>
        )}
      </div>
      {invalid && (
        <p id={errorId} className="numfield__error" role="alert">
          ⚠ Bitte eine Zahl zwischen {formatNumber(min, decimals)} und {formatNumber(max, decimals)} eingeben.
        </p>
      )}
    </div>
  );
}
