import { useId } from 'react';

interface LogoProps {
  /** Kantenlänge in Pixeln */
  size?: number;
  title?: string;
}

/**
 * MG-Logo als Vektorgrafik (Eckklammer-Rahmen + „MG“, Verlauf Türkis → Blauviolett).
 * Unter 64 px werden Linien verstärkt, damit die feine Schrift lesbar bleibt.
 */
export function Logo({ size = 36, title = 'MG Possible Lab' }: LogoProps) {
  const gradientId = useId().replace(/:/g, '');
  const bold = size < 64;
  const frame = bold ? 40 : 15;
  const stroke = bold ? 20 : 7;
  const h = frame / 2;
  const paint = `url(#${gradientId})`;
  const letterPaint = `url(#${gradientId}l)`; // Buchstaben haben im Original einen eigenen Verlauf (nur über ihre Höhe)
  return (
    <svg className="brand__mark" width={size} height={size} viewBox="0 0 621 621" role="img" aria-label={title}>
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="621">
          <stop offset="0" stopColor="#18e9d9" />
          <stop offset="1" stopColor="#5f79ea" />
        </linearGradient>
        <linearGradient id={`${gradientId}l`} gradientUnits="userSpaceOnUse" x1="0" y1="205" x2="0" y2="397">
          <stop offset="0" stopColor="#26d2dd" />
          <stop offset="1" stopColor="#5f79ea" />
        </linearGradient>
      </defs>
      <path d={`M ${h} 310 V ${h} H ${621 - h} V ${621 - h} H 310`} fill="none" stroke={paint} strokeWidth={frame} strokeMiterlimit={4} />
      <g fill="none" stroke={letterPaint} strokeWidth={stroke} strokeMiterlimit={4}>
        <path d="M 156 205 V 395" />
        <path d="M 156 205 L 221 352 L 287 205" />
        <path d="M 287 205 V 392 H 175" />
        <path d="M 471 241 C 460 218 440 205 414 205 C 377 205 354 233 354 285 V 318 C 354 372 380 397 414 397 C 450 397 471 378 471 350 V 307 H 433" />
      </g>
    </svg>
  );
}
