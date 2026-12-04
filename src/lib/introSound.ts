/**
 * Original cinematic intro score, synthesized live with the Web Audio API (no audio files).
 * Cues line up with the opening sequence: a low riser under the studio card, a deep hit as the
 * name lands, a shimmer for "THE SERIES", and a warm chord under the portrait reveal.
 *
 * To play your own audio file instead, set `profile.openingSound` in src/data/portfolio.ts.
 * Use `startOpeningSound()`, which picks the file or the built-in score.
 */
import { profile } from '../data/portfolio';

const MUTE_KEY = 'james-series-muted';

export function isMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    /* storage unavailable: the choice lasts for this visit only */
  }
  if (current) current.master.gain.setTargetAtTime(muted ? 0 : MASTER, current.ctx.currentTime, 0.08);
  if (currentAudio) currentAudio.volume = muted ? 0 : FILE_VOLUME;
}

const FILE_VOLUME = 0.8;
let currentAudio: HTMLAudioElement | null = null;

/**
 * Starts the opening sound: `profile.openingSound` if set, otherwise the built-in score.
 * `offset` (seconds) joins part-way through. Resolves false when the browser blocked sound
 * because the visitor hasn't clicked or pressed a key yet: call again after they do.
 */
export async function startOpeningSound(offset = 0): Promise<boolean> {
  if (!profile.openingSound) return playIntroScore(offset);
  stopIntroScore(0.1);
  const audio = new Audio(profile.openingSound);
  audio.volume = isMuted() ? 0 : FILE_VOLUME;
  audio.currentTime = offset;
  try {
    await audio.play();
  } catch {
    return false;
  }
  currentAudio = audio;
  return true;
}

const MASTER = 0.55;
let current: { ctx: AudioContext; master: GainNode } | null = null;

/** Fades out and closes whatever is playing. */
export function stopIntroScore(fade = 0.6) {
  if (currentAudio) {
    const audio = currentAudio;
    currentAudio = null;
    const from = audio.volume;
    const t0 = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / (fade * 1000));
      audio.volume = from * (1 - k);
      if (k < 1) requestAnimationFrame(step);
      else audio.pause();
    };
    step();
  }
  if (!current) return;
  const { ctx, master } = current;
  current = null;
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(0, now + fade);
  window.setTimeout(() => ctx.close().catch(() => {}), fade * 1000 + 100);
}

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

/** A simple generated hall reverb. */
function reverb(ctx: AudioContext, seconds = 3.2, decay = 2.4) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  const conv = ctx.createConvolver();
  conv.buffer = ir;
  return conv;
}

/**
 * Starts the score. `offset` (seconds) joins it part-way through, skipping cues already past,
 * so it stays in time with the animation when sound is only unlocked late.
 * Returns false when the browser blocked sound (no click or key press yet): try again after one.
 */
export function playIntroScore(offset = 0): boolean {
  stopIntroScore(0.1);
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return false;
  const ctx = new Ctx();
  if (ctx.state !== 'running') {
    ctx.close().catch(() => {});
    return false;
  }
  const master = ctx.createGain();
  master.gain.value = isMuted() ? 0 : MASTER;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);

  const hall = reverb(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.45;
  hall.connect(wet).connect(master);

  current = { ctx, master };
  const t0 = ctx.currentTime + 0.05 - offset;
  const now = ctx.currentTime;

  // 1) Riser under the studio card (0.3s → 1.9s): filtered noise sweeping up + sub swell.
  if (t0 + 0.3 >= now) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 2);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 6;
    bp.frequency.setValueAtTime(200, t0 + 0.3);
    bp.frequency.exponentialRampToValueAtTime(3200, t0 + 1.85);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t0 + 0.3);
    g.gain.linearRampToValueAtTime(0.22, t0 + 1.8);
    g.gain.linearRampToValueAtTime(0, t0 + 1.95);
    src.connect(bp).connect(g);
    g.connect(master);
    g.connect(hall);
    src.start(t0 + 0.3);
    src.stop(t0 + 2);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = 36.7; // D1
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0, t0 + 0.3);
    sg.gain.linearRampToValueAtTime(0.35, t0 + 1.85);
    sg.gain.linearRampToValueAtTime(0, t0 + 2.0);
    sub.connect(sg).connect(master);
    sub.start(t0 + 0.3);
    sub.stop(t0 + 2.1);
  }

  // 2) The hit as the name lands (1.9s): pitched-down sine boom + noise crack, big reverb tail.
  const hitAt = t0 + 1.9;
  if (hitAt >= now) {
    const boom = ctx.createOscillator();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(120, hitAt);
    boom.frequency.exponentialRampToValueAtTime(38, hitAt + 0.9);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.0001, hitAt);
    bg.gain.exponentialRampToValueAtTime(1.0, hitAt + 0.01);
    bg.gain.exponentialRampToValueAtTime(0.0001, hitAt + 2.2);
    boom.connect(bg);
    bg.connect(master);
    bg.connect(hall);
    boom.start(hitAt);
    boom.stop(hitAt + 2.3);

    const crack = ctx.createBufferSource();
    crack.buffer = noiseBuffer(ctx, 0.6);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(5000, hitAt);
    lp.frequency.exponentialRampToValueAtTime(300, hitAt + 0.5);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.5, hitAt);
    cg.gain.exponentialRampToValueAtTime(0.0001, hitAt + 0.5);
    crack.connect(lp).connect(cg);
    cg.connect(master);
    cg.connect(hall);
    crack.start(hitAt);
  }

  // 3) Shimmer for "THE SERIES" (2.7s): a rising arpeggio of soft bells into the reverb.
  if (t0 + 2.7 >= now) {
    const notes = [587.33, 880, 1174.66, 1318.51, 1760]; // D5 A5 D6 E6 A6
    notes.forEach((f, i) => {
      const at = t0 + 2.7 + i * 0.09;
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.09, at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 1.6);
      o.connect(g);
      g.connect(hall);
      g.connect(master);
      o.start(at);
      o.stop(at + 1.7);
    });
  }

  // 4) Warm chord under the portrait (3.4s → ~9s): detuned saws through a slowly opening filter.
  if (t0 + 8 >= now) {
    const chord = [73.42, 110, 146.83, 174.61, 220, 329.63]; // D2 A2 D3 F3 A3 E4 (Dm add9)
    // If sound was unlocked late, the chord still swells in from now rather than being skipped.
    const at = Math.max(t0 + 3.3, now + 0.05);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(300, at);
    lp.frequency.linearRampToValueAtTime(1800, at + 3);
    lp.frequency.linearRampToValueAtTime(700, at + 6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.09, at + 1.6);
    g.gain.setValueAtTime(0.09, at + 4);
    g.gain.linearRampToValueAtTime(0, at + 6.5);
    lp.connect(g);
    g.connect(master);
    g.connect(hall);
    chord.forEach((f) => {
      [-6, 6].forEach((cents) => {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = cents;
        o.connect(lp);
        o.start(at);
        o.stop(at + 6.6);
      });
    });
  }

  // Close the context once everything has rung out.
  window.setTimeout(() => {
    if (current?.ctx === ctx) {
      current = null;
      ctx.close().catch(() => {});
    }
  }, 11000);
  return true;
}
