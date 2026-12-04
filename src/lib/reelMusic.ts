/**
 * Background music for the "▶ Play Intro" highlight reel.
 *
 * By default it is an original ambient score synthesized with the Web Audio API: a slow, warm
 * four-chord loop with a soft bell motif. To use a track you own or have licensed instead, put the
 * file in public/assets/ and set `profile.introMusic` in src/data/portfolio.ts.
 *
 * Start it from a click (browsers block sound otherwise). Pause, resume and stop follow the reel.
 */
import { profile } from '../data/portfolio';
import { isMuted } from './introSound';

const VOLUME = 0.5;

// Dm9 → B♭maj7 → Fadd9 → C(sus) — every chord shares notes with the next, so it drifts rather than steps.
const CHORDS = [
  [73.42, 110.0, 146.83, 174.61, 220.0, 329.63],
  [58.27, 116.54, 146.83, 174.61, 220.0, 293.66],
  [87.31, 130.81, 174.61, 220.0, 261.63, 392.0],
  [65.41, 98.0, 130.81, 196.0, 261.63, 293.66],
];
const BELLS = [587.33, 698.46, 880.0, 783.99, 659.25, 587.33, 523.25, 587.33];
const BAR = 4.8; // seconds per chord

export type ReelMusic = { pause: () => void; resume: () => void; stop: (fade?: number) => void };

export function startReelMusic(): ReelMusic {
  return profile.introMusic ? fileMusic(profile.introMusic) : synthMusic();
}

function fileMusic(src: string): ReelMusic {
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = isMuted() ? 0 : VOLUME;
  audio.play().catch(() => {});
  let stopped = false;
  return {
    pause: () => audio.pause(),
    resume: () => {
      if (!stopped) audio.play().catch(() => {});
    },
    stop: (fade = 0.8) => {
      stopped = true;
      const from = audio.volume;
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / (fade * 1000));
        audio.volume = from * (1 - k);
        if (k < 1) requestAnimationFrame(step);
        else audio.pause();
      };
      step();
    },
  };
}

function synthMusic(): ReelMusic {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return { pause() {}, resume() {}, stop() {} };
  const ctx = new Ctx();

  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(isMuted() ? 0 : VOLUME, ctx.currentTime + 1.5);
  master.connect(ctx.destination);

  // Generated hall reverb shared by every voice.
  const len = Math.floor(ctx.sampleRate * 3.5);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  const hall = ctx.createConvolver();
  hall.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  hall.connect(wet).connect(master);

  const chordAt = (notes: number[], at: number) => {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(450, at);
    lp.frequency.linearRampToValueAtTime(1300, at + BAR * 0.6);
    lp.frequency.linearRampToValueAtTime(600, at + BAR + 1);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.055, at + 1.4);
    g.gain.setValueAtTime(0.055, at + BAR - 0.4);
    g.gain.linearRampToValueAtTime(0, at + BAR + 1.2);
    lp.connect(g);
    g.connect(master);
    g.connect(hall);
    notes.forEach((f) =>
      [-7, 7].forEach((cents) => {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = cents;
        o.connect(lp);
        o.start(at);
        o.stop(at + BAR + 1.3);
      }),
    );
    // Sub on the root.
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = notes[0] / 2;
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0, at);
    sg.gain.linearRampToValueAtTime(0.12, at + 1);
    sg.gain.linearRampToValueAtTime(0, at + BAR + 0.8);
    sub.connect(sg).connect(master);
    sub.start(at);
    sub.stop(at + BAR + 1);
  };

  const bellAt = (f: number, at: number) => {
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.05, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 2.2);
    o.connect(g);
    g.connect(hall);
    g.connect(master);
    o.start(at);
    o.stop(at + 2.3);
  };

  // Schedule a bar at a time, a little ahead of the clock.
  let bar = 0;
  let nextAt = ctx.currentTime + 0.1;
  const schedule = () => {
    while (nextAt < ctx.currentTime + BAR) {
      chordAt(CHORDS[bar % CHORDS.length], nextAt);
      // Bells from the second time round, two per bar, so the loop builds a little.
      if (bar >= CHORDS.length) {
        bellAt(BELLS[(bar * 2) % BELLS.length], nextAt + BAR * 0.25);
        bellAt(BELLS[(bar * 2 + 1) % BELLS.length], nextAt + BAR * 0.75);
      }
      bar++;
      nextAt += BAR;
    }
  };
  schedule();
  const timer = window.setInterval(schedule, 1000);

  let stopped = false;
  return {
    pause: () => {
      if (!stopped) ctx.suspend().catch(() => {});
    },
    resume: () => {
      if (!stopped) ctx.resume().catch(() => {});
    },
    stop: (fade = 0.8) => {
      if (stopped) return;
      stopped = true;
      clearInterval(timer);
      ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + fade);
      window.setTimeout(() => ctx.close().catch(() => {}), fade * 1000 + 200);
    },
  };
}
