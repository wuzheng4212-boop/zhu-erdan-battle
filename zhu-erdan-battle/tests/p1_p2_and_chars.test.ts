import { describe, expect, it } from 'vitest';
import { CHARACTERS, CHARACTER_IDS } from '../src/characters';
import { createBattle } from '../src/core/engine';
import { mulberry32 } from '../src/core/rng';
import { loadSettings, saveSettings } from '../src/core/storage';
import { DEFAULT_CONFIG, type WordEntry } from '../src/core/types';

const WORDS_P1: WordEntry[] = [
  { en: 'apple', zh: '苹果' },
  { en: 'banana', zh: '香蕉' },
  { en: 'orange', zh: '橙子' },
  { en: 'grape', zh: '葡萄' },
  { en: 'pear', zh: '梨' },
];

const WORDS_P2: WordEntry[] = [
  { en: 'tiger', zh: '老虎' },
  { en: 'lion', zh: '狮子' },
  { en: 'panda', zh: '熊猫' },
  { en: 'monkey', zh: '猴子' },
  { en: 'zebra', zh: '斑马' },
];

describe('P1/P2 independent wordlists & Mom/Dad characters', () => {
  it('deals P1 and P2 questions from separate wordlists', () => {
    const e = createBattle(WORDS_P1, { ...DEFAULT_CONFIG, timePerQuestion: 0 }, mulberry32(42), WORDS_P2);
    e.start(100);
    const p1Set = new Set(WORDS_P1.map((w) => w.en));
    const p2Set = new Set(WORDS_P2.map((w) => w.en));
    for (let i = 0; i < 6; i++) {
      const q1 = e.state.players.p1.question!;
      const q2 = e.state.players.p2.question!;
      expect(p1Set.has(q1.word.en)).toBe(true);
      expect(p2Set.has(q2.word.en)).toBe(true);
      expect(p2Set.has(q1.word.en)).toBe(false);
      expect(p1Set.has(q2.word.en)).toBe(false);
      e.answer('p1', q1.answerIndex, 200 + i * 1000);
      e.answer('p2', q2.answerIndex, 200 + i * 1000);
      e.update(200 + i * 1000 + DEFAULT_CONFIG.feedbackMs + 10);
    }
  });

  it('maps volt and titan to Mom and Dad while keeping 4 character IDs', () => {
    expect(CHARACTER_IDS).toEqual(['blaze', 'frost', 'volt', 'titan']);
    expect(CHARACTERS.blaze.nameZh).toBe('朱逸轩');
    expect(CHARACTERS.frost.nameZh).toBe('朱浩宇');
    expect(CHARACTERS.volt.nameZh).toBe('妈妈');
    expect(CHARACTERS.titan.nameZh).toBe('爸爸');
  });

  it('persists lastListIdP2 in settings and migrates legacy one-start IDs', () => {
    const s = loadSettings();
    s.lastListId = 'builtin-jj2022-3a-all';
    s.lastListIdP2 = 'builtin-jj2022-4a-all';
    saveSettings(s);
    const reloaded = loadSettings();
    expect(reloaded.lastListId).toBe('builtin-jj2022-3a-all');
    expect(reloaded.lastListIdP2).toBe('builtin-jj2022-4a-all');

    s.lastListIdP2 = 'builtin-jj-1a';
    saveSettings(s);
    expect(loadSettings().lastListIdP2).toBe('builtin-jj2022-3a-all');
  });
});
