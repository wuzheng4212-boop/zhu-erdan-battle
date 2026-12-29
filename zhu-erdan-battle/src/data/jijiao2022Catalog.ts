import type { WordList } from '../core/types';
import rawData from './jijiao-2022-units.json';

export interface CatalogWord {
  id: string;
  word: string;
  meaning: string;
  unit: string;
  gradeBook: string;
}

export interface CatalogSentence {
  id: string;
  en: string;
  zh: string;
  unit: string;
}

export interface UnitEntry {
  id: string;
  unitKey: string;
  title: string;
  words: CatalogWord[];
}

export interface GradeBook {
  id: string;
  name: string;
  stage: '小学' | '初中';
  units: UnitEntry[];
  allWords: CatalogWord[];
}

interface RawImportList {
  id: string;
  name: string;
  grade: '小学' | '初中' | '高中' | '其他';
  unit: string;
  words: Array<{ en: string; zh: string }>;
}

const BOOK_ORDER = [
  '三年级上册',
  '三年级下册',
  '四年级上册',
  '四年级下册',
  '五年级上册',
  '五年级下册',
  '六年级上册',
  '六年级下册',
  '七年级上册',
  '七年级下册',
  '八年级上册',
  '八年级下册',
  '九年级上册',
];

function parseUnitMeta(unitStr: string): { gradeBook: string; unitKey: string; title: string } {
  const m = unitStr.match(/^(.+?)\s+(Unit\s+\d+)\s*[·•]\s*(.+)$/i);
  if (m) {
    return { gradeBook: m[1].trim(), unitKey: m[2].trim(), title: `${m[2].trim()} · ${m[3].trim()}` };
  }
  const m2 = unitStr.match(/^(.+?)\s+(Unit\s+\d+.*)$/i);
  if (m2) {
    return { gradeBook: m2[1].trim(), unitKey: m2[2].trim(), title: m2[2].trim() };
  }
  return { gradeBook: '三年级上册', unitKey: unitStr, title: unitStr };
}

const rawLists = (rawData as { lists: RawImportList[] }).lists || [];

export const JIJIAO_2022_WORDLISTS: WordList[] = rawLists.map((item) => ({
  id: `builtin-${item.id}`,
  name: item.name,
  grade: item.grade,
  unit: item.unit,
  builtin: true,
  createdAt: 0,
  updatedAt: 0,
  words: item.words.map((w) => ({ en: w.en, zh: w.zh })),
}));

const bookMap = new Map<string, GradeBook>();

for (const item of rawLists) {
  const meta = parseUnitMeta(item.unit || item.name);
  let book = bookMap.get(meta.gradeBook);
  if (!book) {
    book = {
      id: `book-${meta.gradeBook}`,
      name: meta.gradeBook,
      stage: item.grade === '初中' ? '初中' : '小学',
      units: [],
      allWords: [],
    };
    bookMap.set(meta.gradeBook, book);
  }
  const words: CatalogWord[] = item.words.map((w, idx) => ({
    id: `${item.id}-w${idx}`,
    word: w.en,
    meaning: w.zh,
    unit: meta.title,
    gradeBook: meta.gradeBook,
  }));
  book.units.push({
    id: item.id,
    unitKey: meta.unitKey,
    title: meta.title,
    words,
  });
  book.allWords.push(...words);
}

export const JIJIAO_2022_GRADES: GradeBook[] = BOOK_ORDER
  .map((name) => bookMap.get(name))
  .filter((b): b is GradeBook => Boolean(b));

/**
 * 根据当前选中的单元词表动态生成配套连词成句练习（同时附带基础核心句型兜底）
 */
export function buildSentencesForWords(words: CatalogWord[]): CatalogSentence[] {
  const templates: Array<(w: CatalogWord) => CatalogSentence> = [
    (w) => ({ id: `s-${w.id}-1`, en: `I like ${w.word}.`, zh: `我喜欢（${w.meaning}）。`, unit: w.unit }),
    (w) => ({ id: `s-${w.id}-2`, en: `Look at the ${w.word}.`, zh: `看这个（${w.meaning}）。`, unit: w.unit }),
    (w) => ({ id: `s-${w.id}-3`, en: `This is my ${w.word}.`, zh: `这是我的（${w.meaning}）。`, unit: w.unit }),
    (w) => ({ id: `s-${w.id}-4`, en: `Do you know ${w.word}?`, zh: `你知道（${w.meaning}）吗？`, unit: w.unit }),
    (w) => ({ id: `s-${w.id}-5`, en: `Let us learn ${w.word} today.`, zh: `今天我们来学习（${w.meaning}）。`, unit: w.unit }),
  ];

  const usable = words.filter((w) => /^[a-zA-Z\s'-]{2,20}$/.test(w.word) && w.word.split(/\s+/).length <= 2);
  const picked = (usable.length ? usable : words).slice(0, 12);
  return picked.map((w, i) => templates[i % templates.length](w));
}
