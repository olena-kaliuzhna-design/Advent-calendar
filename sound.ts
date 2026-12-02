// Tiny WebAudio bell synth. Plays the four-note Shchedryk ostinato (Bb–A–Bb–G),
// a Ukrainian folk motif arranged by Mykola Leontovych (1916, public domain).
let ctx: AudioContext | null = null;
let loop: number | null = null;
const N = { G4: 392, A4: 440, Bb4: 466.16, D5: 587.33, G3: 196 };

function audio() {
  if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function bell(f: number, t: number, len = 1.4, vol = 0.12) {
  const c = audio();
  [1, 2, 3.01].forEach((m, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = i ? 'sine' : 'triangle'; o.frequency.value = f * m;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol / (i * 2 + 1), t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len / (i + 1));
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + len);
  });
}
export function chime() { try { const c = audio(); bell(N.D5, c.currentTime, 1.2, 0.06); } catch { /* blocked */ } }
export function startShchedryk() {
  try {
    const c = audio(); stopShchedryk();
    const beat = 0.42; let bar = 0; let next = c.currentTime + 0.1;
    const schedule = () => {
      while (next < c.currentTime + 1.2) {
        bell(N.Bb4, next); bell(N.A4, next + beat, 1, 0.1); bell(N.Bb4, next + beat * 1.5, 1, 0.1); bell(N.G4, next + beat * 2);
        if (bar % 4 === 0) bell(N.G3, next, 3, 0.07);
        next += beat * 3; bar++;
      }
    };
    schedule(); loop = window.setInterval(schedule, 300);
  } catch { /* blocked */ }
}
export function stopShchedryk() { if (loop) { clearInterval(loop); loop = null; } }
