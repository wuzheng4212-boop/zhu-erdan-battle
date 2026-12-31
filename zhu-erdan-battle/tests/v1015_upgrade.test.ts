import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHARACTERS } from '../src/characters';
import { buildSpaceRewardOptions } from '../src/gamehall/games/space';

describe('1.0.15 実机体验全面升级专项门禁', () => {
  it('uses standalone transparent front portraits for Mom and Dad without legacy clip-path crops', () => {
    expect(CHARACTERS.volt.idle).toContain('mom_front');
    expect(CHARACTERS.volt.attack).toContain('mom_front');
    expect(CHARACTERS.titan.idle).toContain('dad_front');
    expect(CHARACTERS.titan.attack).toContain('dad_front');

    const momFrontPath = path.resolve(__dirname, '../src/assets/chars/mom_front.webp');
    const dadFrontPath = path.resolve(__dirname, '../src/assets/chars/dad_front.webp');
    expect(fs.existsSync(momFrontPath)).toBe(true);
    expect(fs.existsSync(dadFrontPath)).toBe(true);

    const battleCss = fs.readFileSync(path.resolve(__dirname, '../src/styles/battle.css'), 'utf8');
    const screensCss = fs.readFileSync(path.resolve(__dirname, '../src/styles/screens.css'), 'utf8');
    expect(battleCss).not.toContain('bt-char-crop-volt');
    expect(battleCss).not.toContain('bt-char-crop-titan');
    expect(screensCss).not.toContain('sc-char-crop-volt');
    expect(screensCss).not.toContain('sc-char-crop-titan');
  });

  it('verifies space shooter 10-round mechanics, post-spell speech, and all 4 tactical reward types', () => {
    const spaceSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/gamehall/games/space.ts'),
      'utf8',
    );
    expect(spaceSrc).toContain('TOTAL_ROUNDS = 10');
    expect(spaceSrc).toContain('rt.speak(queue[round].word)');

    const seenKinds = new Set<string>();
    for (let i = 0; i < 40; i += 1) {
      for (const opt of buildSpaceRewardOptions()) {
        seenKinds.add(opt.kind);
        if (opt.kind === 'damage') {
          expect(opt.value).toBeGreaterThanOrEqual(5);
          expect(opt.value).toBeLessThanOrEqual(20);
        }
        if (opt.kind === 'lanes') {
          expect([1, 3]).toContain(opt.value);
        }
      }
    }
    expect(seenKinds).toEqual(new Set(['damage', 'wingman', 'clear', 'lanes']));
  });

  it('verifies island game provides hint button and structured answer explanation', () => {
    const islandSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/gamehall/games/island.ts'),
      'utf8',
    );
    expect(islandSrc).toContain('不会？看解析');
    expect(islandSrc).toContain('island-hint-box');
    expect(islandSrc).toContain('本关干扰词是');
  });

  it('verifies reader.css landscape/portrait rules and reader.ts bidirectional highlight sync', () => {
    const readerCss = fs.readFileSync(path.resolve(__dirname, '../src/styles/reader.css'), 'utf8');
    expect(readerCss).not.toMatch(/@media\s*\(max-aspect-ratio:\s*1\/1\),\s*\(max-width:\s*1024px\)/);
    expect(readerCss).toContain('@media (orientation: landscape)');
    expect(readerCss).toContain('@media (orientation: portrait)');
    expect(readerCss).toContain('width: fit-content');

    const readerTs = fs.readFileSync(path.resolve(__dirname, '../src/ui/reader/reader.ts'), 'utf8');
    expect(readerTs).toContain('highlightActiveHotspot(hs)');
    expect(readerTs).toContain('highlightActiveHotspot(active)');
    expect(readerTs).not.toContain('const seenTexts = new Set');
  });
});
