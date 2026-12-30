// 英文单词/句子发音模块：优先使用本地离线 TTS 索引（./books/tts/index.json），其次本机英语 TTS 引擎降级

export interface SpeakOptions {
  muted?: boolean;
  rate?: number;
  onDone?: () => void;
}

let currentAudio: HTMLAudioElement | null = null;
const audioCache = new Map<string, string>();
let ttsIndexMap: Record<string, string> | null = null;
let ttsIndexPromise: Promise<Record<string, string> | null> | null = null;
let activeSpeakToken = 0;

function loadTtsIndex(): Promise<Record<string, string> | null> {
  if (ttsIndexMap) return Promise.resolve(ttsIndexMap);
  if (ttsIndexPromise) return ttsIndexPromise;
  if (typeof fetch !== 'function') return Promise.resolve(null);
  ttsIndexPromise = fetch('./books/tts/index.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && typeof data === 'object') {
        ttsIndexMap = data as Record<string, string>;
      }
      return ttsIndexMap;
    })
    .catch(() => null);
  return ttsIndexPromise;
}

// 预热离线语音索引（非阻塞）
try {
  if (typeof window !== 'undefined') void loadTtsIndex();
} catch {}

function clampRate(rate?: number): number {
  if (typeof rate !== 'number' || !Number.isFinite(rate)) return 0.92;
  return Math.min(1.8, Math.max(0.5, rate));
}

function getGlobalAudio(): {
  duckForSpeech?: (ms?: number) => void;
  unduckForSpeech?: () => void;
  isMuted?: () => boolean;
} | null {
  try {
    return (window as any).__zhuerdanAudio || null;
  } catch {
    return null;
  }
}

export function stopSpeech(): void {
  activeSpeakToken += 1;
  if (currentAudio) {
    try {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {}
    currentAudio = null;
  }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {}
  try {
    getGlobalAudio()?.unduckForSpeech?.();
  } catch {}
}

function speakWithTts(text: string, rate: number, token: number, onDone?: () => void): void {
  if (token !== activeSpeakToken) {
    onDone?.();
    return;
  }
  const finish = () => {
    if (token === activeSpeakToken) {
      getGlobalAudio()?.unduckForSpeech?.();
    }
    onDone?.();
  };
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      finish();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const enVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-us') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    let doneCalled = false;
    const doneOnce = () => {
      if (doneCalled) return;
      doneCalled = true;
      finish();
    };
    utter.onend = doneOnce;
    utter.onerror = doneOnce;
    window.speechSynthesis.speak(utter);
  } catch {
    finish();
  }
}

export function resolveLocalTtsFile(idx: Record<string, string> | null, cleanText: string): string | undefined {
  if (!idx) return undefined;
  const norm = cleanText.toLowerCase();
  if (idx[norm]) return idx[norm];
  const stripped = norm.replace(/[.!?]+$/, '').trim();
  if (stripped && idx[stripped]) return idx[stripped];
  // 兼容拼读/音标提示串（如 "A, apple" 或 "cat, bag, apple"）：优先匹配其中含 2 个及以上字母的例词
  if (norm.includes(',')) {
    const parts = norm.split(',').map((p) => p.replace(/[^a-z']/g, '').trim()).filter(Boolean);
    for (const p of parts) {
      if (p.length >= 2 && idx[p]) return idx[p];
    }
    for (const p of parts) {
      if (idx[p]) return idx[p];
    }
  }
  return undefined;
}

export function speakWord(
  word: string,
  mutedOrOpts: boolean | SpeakOptions = false,
  onDoneArg?: () => void,
): void {
  const opts: SpeakOptions =
    typeof mutedOrOpts === 'object' && mutedOrOpts !== null
      ? mutedOrOpts
      : { muted: mutedOrOpts, onDone: onDoneArg };
  const onDone = opts.onDone ?? onDoneArg;
  const muted = Boolean(opts.muted ?? getGlobalAudio()?.isMuted?.());
  const rate = clampRate(opts.rate);

  if (muted) {
    onDone?.();
    return;
  }

  const clean = word
    .replace(/\.{2,}/g, ' ')
    .replace(/[^A-Za-z0-9'\s,?!.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) {
    onDone?.();
    return;
  }

  stopSpeech();
  const token = activeSpeakToken;
  try {
    getGlobalAudio()?.duckForSpeech?.(6000);
  } catch {}

  const playUrl = (url: string, fallback: () => void) => {
    if (token !== activeSpeakToken) {
      onDone?.();
      return;
    }
    try {
      const audio = new Audio(url);
      audio.volume = 1;
      audio.playbackRate = rate;
      try {
        (audio as any).preservesPitch = true;
      } catch {}
      currentAudio = audio;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (currentAudio === audio) currentAudio = null;
        if (token === activeSpeakToken) {
          getGlobalAudio()?.unduckForSpeech?.();
        }
        onDone?.();
      };
      audio.onended = done;
      audio.onerror = () => {
        if (settled) return;
        settled = true;
        if (currentAudio === audio) currentAudio = null;
        fallback();
      };
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (settled) return;
          settled = true;
          if (currentAudio === audio) currentAudio = null;
          fallback();
        });
      }
    } catch {
      fallback();
    }
  };

  const runAfterIndex = (idx: Record<string, string> | null) => {
    if (token !== activeSpeakToken) {
      onDone?.();
      return;
    }
    const localFile = resolveLocalTtsFile(idx, clean);
    if (localFile) {
      playUrl(`./books/tts/${localFile}`, () => speakWithTts(clean, rate, token, onDone));
      return;
    }
    const isOnline = typeof navigator === 'undefined' ? false : navigator.onLine !== false;
    if (!isOnline || (typeof window !== 'undefined' && 'speechSynthesis' in window)) {
      speakWithTts(clean, rate, token, onDone);
      return;
    }
    let url = audioCache.get(clean);
    if (!url) {
      url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
      audioCache.set(clean, url);
    }
    playUrl(url, () => speakWithTts(clean, rate, token, onDone));
  };

  if (ttsIndexMap) {
    runAfterIndex(ttsIndexMap);
  } else {
    void loadTtsIndex().then(runAfterIndex);
  }
}
