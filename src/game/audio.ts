export type SfxName = "tap" | "open" | "close" | "correct" | "wrong" | "newEntry" | "locked" | "bell";

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;
let musicTimer: ReturnType<typeof setInterval> | null = null;
let chordStep = 0;

/** O navegador só libera áudio depois de um gesto do usuário: o botão COMEÇAR já cumpre isso. */
function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, at: number, dur: number, type: OscillatorType, vol: number, glideTo?: number, attack = 0.012): void {
  const c = ac();
  if (!c || !master) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, at + dur);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(vol, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

const SFX: Record<SfxName, (t: number) => void> = {
  tap: (t) => tone(620, t, 0.07, "triangle", 0.12),
  open: (t) => tone(380, t, 0.16, "sine", 0.12, 640),
  close: (t) => tone(520, t, 0.14, "sine", 0.1, 300),
  correct: (t) => {
    tone(659, t, 0.14, "triangle", 0.16);
    tone(880, t + 0.1, 0.24, "triangle", 0.16);
  },
  wrong: (t) => {
    tone(220, t, 0.2, "sine", 0.16, 165);
    tone(165, t + 0.12, 0.26, "sine", 0.14, 130);
  },
  newEntry: (t) => [1047, 1319, 1568].forEach((f, i) => tone(f, t + i * 0.07, 0.22, "sine", 0.1)),
  locked: (t) => tone(150, t, 0.12, "square", 0.05),
  bell: (t) => {
    tone(880, t, 0.9, "sine", 0.12);
    tone(1320, t + 0.02, 0.7, "sine", 0.06);
    tone(880, t + 0.5, 0.9, "sine", 0.1);
  },
};

export const sfx = {
  play(name: SfxName): void {
    const c = ac();
    if (c && master) SFX[name](c.currentTime);
  },
  setMuted(m: boolean): void {
    muted = m;
    if (master && ctx) master.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.05);
  },
};

// Progressão lo-fi: Cmaj7, Am7, Fmaj7, G7.
const CHORDS = [
  [261.63, 329.63, 392, 493.88],
  [220, 261.63, 329.63, 392],
  [174.61, 220, 261.63, 329.63],
  [196, 246.94, 293.66, 349.23],
];

function playChord(): void {
  const c = ac();
  if (!c || !master) return;
  const t = c.currentTime;
  const chord = CHORDS[chordStep++ % CHORDS.length];
  chord.forEach((f, i) => {
    tone(f / 2, t, 2.7, "sine", 0.035, undefined, 0.5);
    tone(f, t + i * 0.32, 1.8, "triangle", 0.016, undefined, 0.2);
  });
}

export const music = {
  start(): void {
    if (musicTimer) return;
    playChord();
    musicTimer = setInterval(playChord, 2400);
  },
  stop(): void {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  },
};
