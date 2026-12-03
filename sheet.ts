import type { Lang } from '../data/types';
import { DAYS } from '../data/days';

/* Paints one tear-off calendar sheet (deep teal paper, gold print) onto a canvas.
   day = 0 is the cover sheet. Sizes are in CSS pixels; the canvas is scaled for DPR. */

let noise: HTMLCanvasElement | null = null;
function noiseTile() {
  if (noise) return noise;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d')!, d = x.createImageData(128, 128);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 90;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 26;
  }
  x.putImageData(d, 0, 0);
  // a few paper fibres
  x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 0.6;
  for (let i = 0; i < 40; i++) { const a = Math.random() * 128, b = Math.random() * 128; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 6, b + Math.random() * 8, a + 10 + Math.random() * 10, b + Math.random() * 6); x.stroke(); }
  return (noise = c);
}
export function paperPattern(ctx: CanvasRenderingContext2D) { return ctx.createPattern(noiseTile(), 'repeat')!; }

const SERIF = '"Cormorant Garamond", "Playfair Display", Georgia, serif';
const SANS = 'Manrope, Inter, system-ui, sans-serif';
const GOLD = '#e2bd76';

function weekday(day: number, lang: Lang) {
  return new Date(Date.UTC(2026, 11, day)).toLocaleDateString(lang === 'en' ? 'en-GB' : 'uk-UA', { weekday: 'long', timeZone: 'UTC' });
}

/** Gold line-art: mountains and a fir forest along the bottom of the sheet. */
function landscape(x: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const base = h * 0.95, s = w / 400;
  let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  x.save();
  x.strokeStyle = 'rgba(226,189,118,.85)'; x.lineWidth = Math.max(0.8, 1.1 * s); x.lineJoin = 'round';
  // two mountain ridges
  const ridge = (y0: number, amp: number, n: number) => {
    x.beginPath(); x.moveTo(w * 0.04, y0);
    for (let i = 1; i <= n; i++) { const px = w * 0.04 + (w * 0.92 * i) / n; const py = y0 - (i % 2 ? amp * (0.55 + rnd() * 0.6) : amp * 0.15 * rnd()); x.lineTo(px, py); }
    x.stroke();
  };
  ridge(base - h * 0.055, h * 0.075, 9);
  x.globalAlpha = 0.55; ridge(base - h * 0.035, h * 0.045, 13); x.globalAlpha = 1;
  // fir trees
  for (let i = 0; i < 34; i++) {
    const tx = w * 0.05 + (w * 0.9 * i) / 33 + (rnd() - 0.5) * 6 * s;
    const th = h * (0.035 + rnd() * 0.05), ty = base;
    x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx, ty - th); x.stroke();
    for (let k = 1; k <= 4; k++) { const yy = ty - th + (th * k) / 5, ww = (th * k) / 10; x.beginPath(); x.moveTo(tx - ww, yy + ww * 0.6); x.lineTo(tx, yy); x.lineTo(tx + ww, yy + ww * 0.6); x.stroke(); }
  }
  x.restore();
}

export function drawSheet(c: HTMLCanvasElement, w: number, h: number, day: number, lang: Lang) {
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  const x = c.getContext('2d')!; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1f5f63'); g.addColorStop(0.55, '#185054'); g.addColorStop(1, '#123f43');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = paperPattern(x); x.fillRect(0, 0, w, h);
  const v = x.createRadialGradient(w * 0.45, h * 0.35, w * 0.2, w * 0.5, h * 0.5, w * 0.85);
  v.addColorStop(0, 'rgba(255,255,255,.05)'); v.addColorStop(1, 'rgba(0,0,0,.28)');
  x.fillStyle = v; x.fillRect(0, 0, w, h);
  // fine gold frame
  x.strokeStyle = 'rgba(226,189,118,.45)'; x.lineWidth = 1; x.strokeRect(w * 0.045, h * 0.04, w * 0.91, h * 0.92);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const sp = (t: string, px: number) => { x.font = `600 ${px}px ${SANS}`; return t.split('').join(String.fromCharCode(8202)); };
  x.fillStyle = '#d7c6a3';
  if (day === 0) {
    // the title cover: your journey begins here
    x.font = `600 ${h * 0.034}px ${SANS}`; x.fillText(sp(lang === 'en' ? 'DECEMBER · 2026' : 'ГРУДЕНЬ · 2026', h * 0.034), w / 2, h * 0.13);
    x.fillStyle = '#f2ede2'; x.font = `500 ${h * 0.115}px ${SERIF}`; x.fillText(lang === 'en' ? 'Discover' : 'Відкрий', w / 2, h * 0.29);
    const gg = x.createLinearGradient(0, h * 0.3, 0, h * 0.42); gg.addColorStop(0, '#f3dca2'); gg.addColorStop(1, '#c99d58');
    x.fillStyle = gg; x.shadowColor = 'rgba(230,192,124,.35)'; x.shadowBlur = 20;
    x.font = `italic 500 ${h * 0.125}px ${SERIF}`; x.fillText(lang === 'en' ? 'Ukraine.' : 'Україну.', w / 2, h * 0.41); x.shadowBlur = 0;
    x.strokeStyle = 'rgba(226,189,118,.6)'; x.beginPath(); x.moveTo(w * 0.42, h * 0.465); x.lineTo(w * 0.58, h * 0.465); x.stroke();
    x.fillStyle = '#d7c6a3'; x.font = `600 ${h * 0.03}px ${SANS}`; x.fillText(sp(lang === 'en' ? '31 DAYS · 31 STORIES' : '31 ДЕНЬ · 31 ІСТОРІЯ', h * 0.03), w / 2, h * 0.525);
    x.fillStyle = 'rgba(242,237,226,.85)'; x.font = `italic 500 ${h * 0.05}px ${SERIF}`; x.fillText(lang === 'en' ? 'Your journey begins here' : 'Твоя подорож починається тут', w / 2, h * 0.61);
    x.fillStyle = GOLD; x.font = `600 ${h * 0.026}px ${SANS}`; x.fillText(sp(lang === 'en' ? 'TEAR OFF TO OPEN DAY 1' : 'ВІДІРВИ — І ВІДКРИЄТЬСЯ ДЕНЬ 1', h * 0.026), w / 2, h * 0.69);
  } else {
    const d = DAYS[day - 1];
    x.font = `600 ${h * 0.036}px ${SANS}`; x.fillText(sp(lang === 'en' ? 'DECEMBER · 2026' : 'ГРУДЕНЬ · 2026', h * 0.036), w / 2, h * 0.13);
    x.font = `600 ${h * 0.36}px ${SERIF}`;
    const gg = x.createLinearGradient(0, h * 0.18, 0, h * 0.5); gg.addColorStop(0, '#f6e2ad'); gg.addColorStop(1, '#c99d58');
    x.fillStyle = gg; x.shadowColor = 'rgba(230,192,124,.35)'; x.shadowBlur = 26; x.fillText(String(day), w / 2, h * 0.47); x.shadowBlur = 0;
    x.fillStyle = '#f2ede2'; x.font = `italic 500 ${h * 0.062}px ${SERIF}`; x.fillText(weekday(day, lang), w / 2, h * 0.565);
    x.strokeStyle = 'rgba(226,189,118,.6)'; x.beginPath(); x.moveTo(w * 0.42, h * 0.6); x.lineTo(w * 0.58, h * 0.6); x.stroke();
    x.fillStyle = '#d7c6a3'; x.font = `600 ${h * 0.032}px ${SANS}`; x.fillText(sp(d.destination[lang].toUpperCase(), h * 0.032), w / 2, h * 0.655);
    x.fillStyle = 'rgba(242,237,226,.75)'; x.font = `italic 500 ${h * 0.042}px ${SERIF}`;
    const t = lang === 'en' ? d.titleEN : d.titleUA; x.fillText(t.length > 38 ? t.slice(0, 36) + '…' : t, w / 2, h * 0.705);
  }
  landscape(x, w, h, day + 3);
}
