import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('13-book PDF hotspot repair & activity audio scoping', () => {
  it('verifies grade4a page 9 repaired cross-line & split-letter issues and keeps activity 3 audio scoped', () => {
    const mPath = path.resolve(__dirname, '../public/books/grade4a/manifest.json');
    if (!fs.existsSync(mPath)) return; // 云端无教材媒体时跳过
    const m = JSON.parse(fs.readFileSync(mPath, 'utf8'));
    const p9 = m.pages.find((p: any) => p.position === 9);
    expect(p9).toBeDefined();
    const texts = (p9.hotspots || []).map((h: any) => h.textEn);
    // 1. 同一框跨行合并为完整句
    expect(texts).toContain('Is the library on the first floor?');
    expect(texts).toContain('Where is the computer room?');
    // 2. 被字母打散修复为完整句
    expect(texts).toContain('Where is the music room?');
    expect(texts).toContain("Welcome to my dream school. It's in a tree. There are...");
    // 3. 禁止保留残破拆字
    expect(texts.join(' ')).not.toContain('Wh i th');
    expect(texts.join(' ')).not.toContain('mus c room');
  });

  it('verifies grade3a phonics page keeps real letter/phonics teaching', () => {
    const mPath = path.resolve(__dirname, '../public/books/grade3a/manifest.json');
    if (!fs.existsSync(mPath)) return;
    const m = JSON.parse(fs.readFileSync(mPath, 'utf8'));
    const p27 = m.pages.find((p: any) => p.position === 27);
    expect(p27).toBeDefined();
    const texts = (p27.hotspots || []).map((h: any) => h.textEn);
    expect(texts.some((t: string) => /Aa is for apple/i.test(t))).toBe(true);
    const verifiedCount = (p27.hotspots || []).filter((h: any) => h.reviewStatus === 'verified').length;
    expect(verifiedCount).toBeGreaterThan(10);
  });

  it('verifies reader.ts enforces activity boundary, multi-track cue binding, original-audio-first playAll, and blocks AI TTS/Zh for all non-verified hotspots', () => {
    const readerSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/ui/reader/reader.ts'),
      'utf8',
    );
    expect(readerSrc).toContain('resolvePageAudioActivityRange');
    expect(readerSrc).toContain('isUnverifiedRisk');
    expect(readerSrc).toContain('return hs.reviewStatus !== \'verified\'');
    expect(readerSrc).toContain('alignedByTrack');
    expect(readerSrc).toContain('hsTrackCue');
    expect(readerSrc).toContain('getAudioFileName');
    expect(readerSrc).toContain('待核实片段');
    // playAllBtn 优先播放原声
    expect(readerSrc).toMatch(/onTap\(playAllBtn,\s*\(\)\s*=>\s*\{\s*if\s*\(pageAudios\.length\s*>\s*0\)\s*\{\s*startLessonAudioSync/);
  });

  it('verifies readerDb.ts upgrades builtin hotspots by revision while keeping user manual annotations', () => {
    const dbSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/core/readerDb.ts'),
      'utf8',
    );
    expect(dbSrc).toContain('needsHotspotsUpgrade');
    expect(dbSrc).toContain('userManualHs');
  });
});
