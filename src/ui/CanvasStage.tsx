import { useEffect, useRef } from 'react';
import { readCanvasTheme, type CanvasTheme } from './theme';

/** Wird pro Frame wiederverwendet (keine Allokation in der Animationsschleife). */
export interface FrameInfo {
  ctx: CanvasRenderingContext2D;
  /** Zeichenbreite in CSS-Pixeln */
  width: number;
  /** Zeichenhöhe in CSS-Pixeln */
  height: number;
  /** Zeit seit dem letzten Frame in s (auf 0,1 s begrenzt) */
  dt: number;
  theme: CanvasTheme;
}

interface CanvasStageProps {
  onFrame: (frame: FrameInfo) => void;
  /** Kurze Textbeschreibung für Screenreader */
  label: string;
  className?: string;
}

/**
 * Canvas mit eigener requestAnimationFrame-Schleife.
 * Kümmert sich um devicePixelRatio, Größenänderungen (ResizeObserver) und sauberes Aufräumen.
 * Die Größe kommt aus dem CSS (width/height des Containers), nie aus festen Pixelwerten.
 */
export function CanvasStage({ onFrame, label, className }: CanvasStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(onFrame);

  useEffect(() => {
    frameRef.current = onFrame;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const info: FrameInfo = { ctx, width: 1, height: 1, dt: 0, theme: readCanvasTheme() };
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let disposed = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2); // Obergrenze spart Speicher auf dem iPad
      info.width = Math.max(1, Math.round(rect.width));
      info.height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(info.width * dpr);
      canvas.height = Math.round(info.height * dpr);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const tick = (now: number) => {
      if (disposed) return;
      info.dt = Math.min(Math.max((now - last) / 1000, 0), 0.1);
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frameRef.current(info);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} role="img" aria-label={label} />;
}
