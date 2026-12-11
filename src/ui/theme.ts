/** Liest die Design-Tokens (CSS-Variablen) einmalig für Canvas-Zeichnungen aus – eine Quelle der Wahrheit: styles.css. */
export interface CanvasTheme {
  surface: string;
  line: string;
  lineStrong: string;
  text: string;
  muted: string;
  teal: string;
  gold: string;
  coral: string;
  blue: string;
  lime: string;
  violet: string;
  gray: string;
  fontMono: string;
  fontBody: string;
}

export function readCanvasTheme(): CanvasTheme {
  const style = getComputedStyle(document.documentElement);
  const token = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    surface: token('--mg-panel-2', '#182832'),
    line: token('--mg-line', 'rgba(219, 232, 234, 0.1)'),
    lineStrong: token('--mg-line-strong', 'rgba(219, 232, 234, 0.22)'),
    text: token('--mg-text', '#edf1ed'),
    muted: token('--mg-muted', '#91a3ad'),
    teal: token('--mg-teal', '#67d4cb'),
    gold: token('--mg-gold', '#efc16f'),
    coral: token('--mg-coral', '#ff8c68'),
    blue: token('--mg-blue', '#72bfff'),
    lime: token('--mg-lime', '#a8efa0'),
    violet: token('--mg-violet', '#c4a5ff'),
    gray: token('--mg-gray', '#c7d1d8'),
    fontMono: token('--mg-mono', 'monospace'),
    fontBody: token('--mg-font', 'sans-serif'),
  };
}
