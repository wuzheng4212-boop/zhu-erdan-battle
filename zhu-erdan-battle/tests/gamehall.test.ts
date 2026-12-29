import { zipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { loadLists, loadSettings } from '../src/core/storage';
import { getBookWords } from '../src/core/studyPlan';
import { StreamingZipReader } from '../src/core/zipBookImport';
import { BOOKS_CATALOG_META, makeOriginalBookCoverDataUrl } from '../src/data/booksCatalogMeta';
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

  it('maps real reader book IDs (builtin-book-grade3a ~ grade9a) to 2022 unit words', () => {
    const g3a = getBookWords('builtin-book-grade3a');
    expect(g3a.length).toBe(87);
    expect(g3a[0].unit).toContain('Unit 1');
    const g9a = getBookWords('builtin-book-grade9a');
    expect(g9a.length).toBe(281);
  });

  it('registers all 10 mini-games and generates unit sentences', () => {
    expect(GAMES).toHaveLength(10);
    const firstUnit = JIJIAO_2022_GRADES[0].units[0];
    const sentences = buildSentencesForWords(firstUnit.words);
    expect(sentences.length).toBeGreaterThan(0);
    expect(splitPhonicsChunks('hello').length).toBeGreaterThan(0);
  });

  it('filters legacy one-start builtin IDs on upgrade while keeping user custom lists', () => {
    const mem: Record<string, string> = {
      'wordarena.lists.v1': JSON.stringify([
        { id: 'builtin-jj-1a', name: '旧一起点一上', grade: '小学', unit: '一年级上', words: [{ en: 'a', zh: '一' }] },
        { id: 'wl-custom-1', name: '我的自定义词表', grade: '其他', unit: '', words: [{ en: 'star', zh: '星星' }, { en: 'moon', zh: '月亮' }, { en: 'sun', zh: '太阳' }, { en: 'sky', zh: '天空' }] },
      ]),
      'wordarena.settings.v1': JSON.stringify({ lastListId: 'builtin-jj-1a' }),
    };
    (globalThis as any).localStorage = {
      getItem: (k: string) => (k in mem ? mem[k] : null),
      setItem: (k: string, v: string) => { mem[k] = v; },
    };

    const lists = loadLists();
    expect(lists.some((l) => l.id === 'builtin-jj-1a')).toBe(false);
    expect(lists.some((l) => l.id === 'wl-custom-1')).toBe(true);
    const settings = loadSettings();
    expect(settings.lastListId).toBe('builtin-jj2022-3a-all');
    expect(lists.find((l) => l.id === settings.lastListId)?.words.length).toBeGreaterThan(0);
  });

  it('provides 13-book pure metadata, original covers, and streaming ZIP slice reader', async () => {
    expect(BOOKS_CATALOG_META).toHaveLength(13);
    const cover = makeOriginalBookCoverDataUrl({
      title: '义务教育教科书·英语 三年级上册',
      grade: '三年级',
      term: '上册',
      imported: false,
    });
    expect(cover.startsWith('data:image/svg+xml')).toBe(true);

    const enc = new TextEncoder();
    const zipBytes = zipSync({
      'index.json': enc.encode(JSON.stringify({ books: [{ id: 'builtin-book-grade3a', manifest: './grade3a/manifest.json' }] })),
      'grade3a/manifest.json': enc.encode(JSON.stringify({ id: 'builtin-book-grade3a', title: '原创样例三上', pages: [{ position: 1, image: 'page_01.svg' }] })),
      'grade3a/page_01.svg': enc.encode('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"></svg>'),
    });
    const reader = new StreamingZipReader(new Blob([new Uint8Array(zipBytes)]));
    await reader.init();
    expect(reader.listNames()).toContain('index.json');
    const idxEntry = reader.findEntry(['index.json'])!;
    expect(JSON.parse(await reader.readText(idxEntry)).books).toHaveLength(1);
  });
});
