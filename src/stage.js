import { measure } from './physics.js';

export default function fit() {
  const w = window.innerWidth, h = window.innerHeight;
  const desk = w >= 1100 && w > h * 1.1;
  const scale = desk ? Math.max(0.85, Math.min(w / 1440, h / 900, 1.6)) : Math.min(w / 390, h / 660);
  const width = Math.round(w / scale), height = Math.round(h / scale);
  const compact = !desk && height < 760;
  measure(width, height - (desk ? 184 : compact ? 56 : 72), desk ? 120 : compact ? 72 : 92);
  return { desk, compact, row: compact ? 140 : 178, scale, width, height, shift: Math.round((width - (desk ? 1440 : 390)) / 2) };
}
