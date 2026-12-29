// 英文单词/句子发音模块：优先使用 HTTPS 在线标准美音（兼容安卓 WebView），失败/离线自动回退系统 TTS

let currentAudio: HTMLAudioElement | null = null;
const audioCache = new Map<string, string>();

function speakWithTts(text: string): void {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.9;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const enVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
  } catch {
    // 忽略部分 WebView 不支持 TTS 的异常
  }
}

export function speakWord(word: string, muted = false): void {
  if (muted) return;
  try {
    (window as any).__zhuerdanAudio?.duckForSpeech?.(2400);
  } catch {}
  const clean = word
    .replace(/\.{2,}/g, ' ')
    .replace(/[^A-Za-z0-9'\s,?!.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return;

  try {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    let url = audioCache.get(clean);
    if (!url) {
      url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
      audioCache.set(clean, url);
    }
    const audio = new Audio(url);
    audio.volume = 1;
    currentAudio = audio;
    audio.onerror = () => speakWithTts(clean);
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => speakWithTts(clean));
    }
  } catch {
    speakWithTts(clean);
  }
}
