import { describe, expect, it } from 'vitest';
import { buildSentencesForWords, JIJIAO_2022_GRADES, JIJIAO_2022_WORDLISTS } from '../src/data/jijiao2022Catalog';
import { GAMES } from '../src/gamehall/games/registry';
import { splitPhonicsChunks } from '../src/gamehall/ebbinghaus/engine';

describe('zhu-erdan-battle gamehall & 2022 curriculum integration', () => {
  it('loads all 13 grade books and 82 units from 2022 curriculum', () => {
    expect(JIJIAO_2022_GRADES).toHaveLength(13);
    expect(JIJIAO_2022_WORDLISTS).toHaveLength(82);
    const totalWords = JIJIAO_2022_GRADES.reduce((sum, g) => sum + g.allWords.length, 0);
    expect(totalWords).toBe(2297);
  });

  it('registers all 10 mini-games and generates unit sentences', () => {
    expect(GAMES).toHaveLength(10);
    const firstUnit = JIJIAO_2022_GRADES[0].units[0];
    const sentences = buildSentencesForWords(firstUnit.words);
    expect(sentences.length).toBeGreaterThan(0);
    expect(splitPhonicsChunks('hello').length).toBeGreaterThan(0);
  });
});
