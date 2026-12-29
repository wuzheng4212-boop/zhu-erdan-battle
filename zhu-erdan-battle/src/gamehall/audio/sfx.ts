let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) ctx = new AudioCtx();
  }
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.14, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function globalAudio(): { play?: (n: string) => void; duckForSpeech?: (ms?: number) => void } | null {
  try {
    return (window as any).__zhuerdanAudio || null;
  } catch {
    return null;
  }
}

export const sfx = {
  click() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('tap'); return; }
    tone(520, 0.06, 'triangle', 0.1);
  },
  correct() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('correct'); return; }
    tone(523.25, 0.1, 'sine', 0.14, 0);
    tone(659.25, 0.12, 'sine', 0.14, 0.07);
    tone(783.99, 0.18, 'sine', 0.16, 0.14);
  },
  wrong() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('wrong'); return; }
    tone(240, 0.14, 'sawtooth', 0.1, 0);
    tone(180, 0.2, 'sawtooth', 0.1, 0.11);
  },
  pop() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('pop'); return; }
    tone(680, 0.07, 'sine', 0.14, 0);
    tone(920, 0.06, 'sine', 0.1, 0.03);
  },
  slash() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('swipe'); return; }
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  },
  laser() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1100, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.15);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  },
  win() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('victory'); return; }
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      tone(f, 0.22, 'triangle', 0.15, idx * 0.1);
    });
  },
  lose() {
    const ga = globalAudio();
    if (ga?.play) { ga.play('roundEnd'); return; }
    [392, 349.23, 311.13, 261.63].forEach((f, idx) => {
      tone(f, 0.22, 'sawtooth', 0.08, idx * 0.12);
    });
  },
};

export function speakEnglish(text: string, rate = 0.92): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    globalAudio()?.duckForSpeech?.(2400);
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech synthesis errors on older webviews
  }
}
