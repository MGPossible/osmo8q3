import type { ReactNode } from 'react';

/** Kennzeichnung nach Art der Aussage – immer mit Symbol UND Text, nie nur über Farbe. */
export type ModelKind = 'exakt' | 'annahme' | 'naeherung' | 'didaktik';

const KIND: Record<ModelKind, { symbol: string; text: string }> = {
  exakt: { symbol: '=', text: 'exakt' },
  annahme: { symbol: '◇', text: 'Modellannahme' },
  naeherung: { symbol: '≈', text: 'numerische Näherung' },
  didaktik: { symbol: '✎', text: 'didaktische Vereinfachung' },
};

export function Badge({ kind }: { kind: ModelKind }) {
  const { symbol, text } = KIND[kind];
  return (
    <span className={`badge badge--${kind}`}>
      <span aria-hidden="true">{symbol}</span> {text}
    </span>
  );
}

/** Aufklappbarer Informationsbereich (native <details>: tastatur- und screenreaderfreundlich). */
export function InfoSection({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="info-section" open={defaultOpen}>
      <summary>
        {title}
        <span aria-hidden="true">+</span>
      </summary>
      <div className="info-content">{children}</div>
    </details>
  );
}
