import { describe, expect, it } from 'vitest';
import { BUILTIN_BOOKS, parseWordLines, PHONICS_ITEMS } from '../src/data/curriculum';
import {
  EBBINGHAUS_INTERVALS_MS,
  getBookStats,
  recordWordAttempt,
  splitPhonicsChunks,
} from '../src/ebbinghaus/engine';
import { GAMES } from '../src/games/registry';
import { calcStars, tokenizeSentence } from '../src/utils/helpers';

describe('english-game-hall core', () => {
  it('registers all 10 mini-games', () => {
    expect(GAMES).toHaveLength(10);
    const ids = new Set(GAMES.map((g) => g.id));
    expect(ids.size).toBe(10);
  });

  it('provides built-in 2022 3A curriculum words and sentences', () => {
    const book = BUILTIN_BOOKS[0];
    expect(book.words.length).toBeGreaterThanOrEqual(50);
    expect(book.sentences.length).toBeGreaterThanOrEqual(15);
    expect(PHONICS_ITEMS.length).toBeGreaterThanOrEqual(20);
  });

  it('parses custom CSV word lines cleanly', () => {
    const parsed = parseWordLines('word,meaning\napple,苹果\nbanana\t香蕉\nbook|书本');
    expect(parsed).toHaveLength(3);
    expect(parsed[0]).toMatchObject({ word: 'apple', meaning: '苹果' });
    expect(parsed[1]).toMatchObject({ word: 'banana', meaning: '香蕉' });
    expect(parsed[2]).toMatchObject({ word: 'book', meaning: '书本' });
  });

  it('tokenizes sentences and calculates stars accurately', () => {
    expect(tokenizeSentence('Hello, my name is Mike.')).toEqual(['Hello,', 'my', 'name', 'is', 'Mike.']);
    expect(calcStars(9, 10)).toBe(3);
    expect(calcStars(6, 10)).toBe(2);
    expect(calcStars(3, 10)).toBe(1);
  });

  it('schedules Ebbinghaus reviews and splits phonics chunks', () => {
    const chunks = splitPhonicsChunks('name');
    expect(chunks.map((c) => c.text)).toEqual(['n', 'a', 'me']);
    expect(chunks[1].isVowel).toBe(true);

    const book = BUILTIN_BOOKS[0];
    const now = 1_700_000_000_000;
    const progress = { dailyTarget: 5, wordStates: {}, dailyLogs: {}, wrongBookIds: [] };
    const before = getBookStats(progress, book, now);
    expect(before.todayNewQueue).toHaveLength(5);
    expect(before.dueReviewWords).toHaveLength(0);

    recordWordAttempt(progress, book.id, book.words[0].id, 'know', true, now);
    const afterImmediate = getBookStats(progress, book, now + 1000);
    expect(afterImmediate.todayNewDone).toBe(1);
    expect(afterImmediate.dueReviewWords).toHaveLength(0);

    const afterInterval = getBookStats(progress, book, now + EBBINGHAUS_INTERVALS_MS[1] + 1000);
    expect(afterInterval.dueReviewWords).toHaveLength(1);
  });
});
