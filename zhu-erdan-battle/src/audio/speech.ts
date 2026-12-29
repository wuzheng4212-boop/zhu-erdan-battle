// 英文单词/句子发音模块：优先使用本地离线 TTS 索引（./books/tts/index.json），其次本地系统 TTS，联网时按需回退在线美音

let currentAudio: HTMLAudioElement | null = null;
const audioCache = new Map<string, string>();
let ttsIndexMap: Record<string, string> | null = null;
let ttsIndexPromise: Promise<Record<string, string> | null> | null = null;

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

export function stopSpeech(): void {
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
}

function speakWithTts(text: string, onDone?: () => void): void {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onDone?.();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.9;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const enVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    let doneCalled = false;
    const finish = () => {
      if (doneCalled) return;
      doneCalled = true;
      onDone?.();
    };
    utter.onend = finish;
    utter.onerror = finish;
    window.speechSynthesis.speak(utter);
  } catch {
    onDone?.();
  }
}

export function speakWord(word: string, muted = false, onDone?: () => void): void {
  if (muted) {
    onDone?.();
    return;
  }
  try {
    (window as any).__zhuerdanAudio?.duckForSpeech?.(2400);
  } catch {}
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
  const normKey = clean.toLowerCase();

  const playUrl = (url: string, fallback: () => void) => {
    try {
      const audio = new Audio(url);
      audio.volume = 1;
      currentAudio = audio;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        onDone?.();
      };
      audio.onended = done;
      audio.onerror = () => {
        if (settled) return;
        settled = true;
        fallback();
      };
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (settled) return;
          settled = true;
          fallback();
        });
      }
    } catch {
      fallback();
    }
  };

  const runAfterIndex = (idx: Record<string, string> | null) => {
    const localFile = idx?.[normKey];
    if (localFile) {
      playUrl(`./books/tts/${localFile}`, () => speakWithTts(clean, onDone));
      return;
    }
    const isOnline = typeof navigator === 'undefined' ? false : navigator.onLine !== false;
    if (!isOnline || (typeof window !== 'undefined' && 'speechSynthesis' in window)) {
      speakWithTts(clean, onDone);
      return;
    }
    let url = audioCache.get(clean);
    if (!url) {
      url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
      audioCache.set(clean, url);
    }
    playUrl(url, () => speakWithTts(clean, onDone));
  };

  if (ttsIndexMap) {
    runAfterIndex(ttsIndexMap);
  } else {
    void loadTtsIndex().then(runAfterIndex);
  }
}
