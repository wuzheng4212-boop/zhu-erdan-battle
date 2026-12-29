import { describe, expect, it, vi } from 'vitest';
import { ReaderAudioPlayer } from '../src/core/readerImport';
import type { ReaderHotspot } from '../src/core/readerDb';

function makeHs(id: string, textEn: string): ReaderHotspot {
  return {
    id,
    pageId: 'p1',
    x: 0.1,
    y: 0.1,
    w: 0.2,
    h: 0.1,
    type: 'sentence',
    textEn,
    textZh: '测试',
    order: 1,
    reviewStatus: 'verified',
  };
}

describe('ReaderAudioPlayer cancellation', () => {
  it('resolves prior playSequence immediately on stop without clearing new subtitle', async () => {
    const player = new ReaderAudioPlayer();
    const events: Array<string | null> = [];
    // stub window for Node vitest environment
    (globalThis as any).window = globalThis;

    const seqPromise = player.playSequence(
      [makeHs('h1', 'Hello'), makeHs('h2', 'World')],
      false,
      (hs) => events.push(hs ? hs.id : null),
    );

    // 切页/停止打断
    player.stop();
    await seqPromise;

    expect(events).toEqual(['h1']);
  });
});
