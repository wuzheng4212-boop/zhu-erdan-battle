import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('Offline TTS & GameHall speakEnglish regression', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.restoreAllMocks();
  });

  it('plays local ./books/tts/<mp3> with playbackRate and ducks/unducks BGM without speechSynthesis', async () => {
    const createdAudios: any[] = [];
    const duckCalls: number[] = [];
    let unduckCalls = 0;
    let muted = false;

    (globalThis as any).window = {
      __zhuerdanAudio: {
        duckForSpeech: (ms?: number) => duckCalls.push(ms ?? 2200),
        unduckForSpeech: () => {
          unduckCalls += 1;
        },
        isMuted: () => muted,
      },
    };
    vi.spyOn(globalThis, 'navigator', 'get').mockReturnValue({ onLine: false } as any);
    (globalThis as any).fetch = vi.fn(async (url: string) => {
      if (url.includes('books/tts/index.json')) {
        return {
          ok: true,
          json: async () => ({ hi: '49f68a5c8493.mp3', apple: '1f3870be274f.mp3' }),
        };
      }
      return { ok: false };
    });
    (globalThis as any).Audio = class MockAudio {
      src: string;
      volume = 1;
      playbackRate = 1;
      currentTime = 0;
      paused = false;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(src: string) {
        this.src = src;
        createdAudios.push(this);
      }
      play() {
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
    };

    const { speakEnglish } = await import('../src/gamehall/audio/sfx');
    const { stopSpeech } = await import('../src/audio/speech');

    // 1. 正常语速播放 hi
    speakEnglish('hi', 0.92);
    await new Promise((r) => setTimeout(r, 10));
    expect(createdAudios).toHaveLength(1);
    expect(createdAudios[0].src).toBe('./books/tts/49f68a5c8493.mp3');
    expect(createdAudios[0].playbackRate).toBeCloseTo(0.92, 2);
    expect(duckCalls.length).toBeGreaterThanOrEqual(1);

    // 播放结束自动恢复 BGM
    createdAudios[0].onended?.();
    expect(unduckCalls).toBeGreaterThanOrEqual(1);

    // 2. 慢速 0.55 复用同一离线 MP3 + playbackRate
    speakEnglish('hi', 0.55);
    await new Promise((r) => setTimeout(r, 10));
    expect(createdAudios).toHaveLength(2);
    expect(createdAudios[1].src).toBe('./books/tts/49f68a5c8493.mp3');
    expect(createdAudios[1].playbackRate).toBeCloseTo(0.55, 2);

    // 3. 高速连点不叠音：前一个音频被暂停且 stopSpeech 恢复 BGM
    speakEnglish('apple', 0.92);
    await new Promise((r) => setTimeout(r, 10));
    expect(createdAudios[1].paused).toBe(true);
    expect(createdAudios[2].src).toBe('./books/tts/1f3870be274f.mp3');

    stopSpeech();
    expect(createdAudios[2].paused).toBe(true);

    // 4. 全局静音时不发声
    muted = true;
    speakEnglish('hi', 0.92);
    await new Promise((r) => setTimeout(r, 10));
    expect(createdAudios).toHaveLength(3);
  });
});
