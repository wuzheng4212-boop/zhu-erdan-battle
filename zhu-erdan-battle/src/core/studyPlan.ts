// 课本点读外围：当前教材、单元词表、艾宾浩斯学习进度、收藏本与错题本数据层
import { recordMistake, removeMistake } from './mistakes';
import { JIJIAO_2022_GRADES } from '../data/jijiao2022Catalog';
import { SAMPLE_LISTS } from '../data/samples';
import { lookupWordLocal } from '../data/wordDict';

export interface StudyWordItem {
  id: string;
  bookId: string;
  unit: string;
  en: string;
  phonetic: string;
  zh: string;
}

export type WordLearnStatus = 'new' | 'learning' | 'mastered';

export interface WordProgressRecord {
  wordKey: string; // `${bookId}::${en.toLowerCase()}`
  bookId: string;
  en: string;
  zh: string;
  phonetic: string;
  unit: string;
  status: WordLearnStatus;
  reviewCount: number;
  streak: number;
  nextReviewAt: number;
  isFavorite: boolean;
  isWrong: boolean;
  updatedAt: number;
}

const CURRENT_BOOK_KEY = 'zhu-erdan-reader-current-book-v1';
const PROGRESS_KEY = 'zhu-erdan-reader-word-progress-v1';
const EBBINGHAUS_DAYS = [1, 2, 4, 7, 15, 30];

export function getCurrentBookId(): string {
  try {
    return localStorage.getItem(CURRENT_BOOK_KEY) || 'builtin-book-grade3a';
  } catch {
    return 'builtin-book-grade3a';
  }
}

export function setCurrentBookId(bookId: string): void {
  try {
    localStorage.setItem(CURRENT_BOOK_KEY, bookId);
  } catch {
    // ignore
  }
}

function readProgressMap(): Record<string, WordProgressRecord> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeProgressMap(map: Record<string, WordProgressRecord>): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

/** 获取指定教材的单词列表（优先匹配 2022 课标 13 册分单元词库，再回退旧版） */
export function getBookWords(bookId: string): StudyWordItem[] {
  const matched2022 = JIJIAO_2022_GRADES.find(
    (g) => bookId === `builtin-2022-${g.name}` || bookId.includes(g.name),
  );
  if (matched2022) {
    return matched2022.allWords.map((w, idx) => {
      const detail = lookupWordLocal(w.word);
      return {
        id: `${bookId}-${idx}`,
        bookId,
        unit: w.unit,
        en: w.word,
        phonetic: detail.phonetic,
        zh: w.meaning,
      };
    });
  }

  if (bookId.includes('grade3a') || bookId.includes('sample-3a')) {
    const g3a = JIJIAO_2022_GRADES[0];
    if (g3a) {
      return g3a.allWords.map((w, idx) => {
        const detail = lookupWordLocal(w.word);
        return {
          id: `${bookId}-${idx}`,
          bookId,
          unit: w.unit,
          en: w.word,
          phonetic: detail.phonetic,
          zh: w.meaning,
        };
      });
    }
  }

  const targetId = bookId.includes('8a') || bookId.includes('八年级上') ? 'builtin-jj-8a' : 'builtin-jj-3a';
  const list = SAMPLE_LISTS.find((l) => l.id === targetId) || SAMPLE_LISTS[0];
  return list.words.map((w, idx) => {
    const unitNum = Math.floor(idx / 15) + 1;
    const detail = lookupWordLocal(w.en);
    return {
      id: `${bookId}-${idx}`,
      bookId,
      unit: `Unit ${unitNum}`,
      en: w.en,
      phonetic: detail.phonetic,
      zh: w.zh,
    };
  });
}

export function getWordProgress(bookId: string, en: string): WordProgressRecord | null {
  const map = readProgressMap();
  return map[`${bookId}::${en.toLowerCase()}`] || null;
}

export function getAllWordProgress(): WordProgressRecord[] {
  return Object.values(readProgressMap()).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function recordWordAnswer(item: StudyWordItem, isCorrect: boolean): WordProgressRecord {
  const map = readProgressMap();
  const key = `${item.bookId}::${item.en.toLowerCase()}`;
  const now = Date.now();
  const prev = map[key] || {
    wordKey: key,
    bookId: item.bookId,
    en: item.en,
    zh: item.zh,
    phonetic: item.phonetic,
    unit: item.unit,
    status: 'new' as WordLearnStatus,
    reviewCount: 0,
    streak: 0,
    nextReviewAt: 0,
    isFavorite: false,
    isWrong: false,
    updatedAt: now,
  };

  if (isCorrect) {
    prev.streak += 1;
    prev.reviewCount += 1;
    prev.status = prev.streak >= 2 ? 'mastered' : 'learning';
    const dayIdx = Math.min(prev.reviewCount - 1, EBBINGHAUS_DAYS.length - 1);
    prev.nextReviewAt = now + EBBINGHAUS_DAYS[dayIdx] * 86400 * 1000;
  } else {
    prev.streak = 0;
    prev.status = 'learning';
    prev.isWrong = true;
    prev.nextReviewAt = now + 86400 * 1000;
    recordMistake('duo-jijiao', item.en, item.zh);
  }
  prev.updatedAt = now;
  map[key] = prev;
  writeProgressMap(map);
  return prev;
}

export function toggleFavoriteWord(item: StudyWordItem): boolean {
  const map = readProgressMap();
  const key = `${item.bookId}::${item.en.toLowerCase()}`;
  const now = Date.now();
  const prev = map[key] || {
    wordKey: key,
    bookId: item.bookId,
    en: item.en,
    zh: item.zh,
    phonetic: item.phonetic,
    unit: item.unit,
    status: 'new' as WordLearnStatus,
    reviewCount: 0,
    streak: 0,
    nextReviewAt: 0,
    isFavorite: false,
    isWrong: false,
    updatedAt: now,
  };
  prev.isFavorite = !prev.isFavorite;
  prev.updatedAt = now;
  map[key] = prev;
  writeProgressMap(map);
  return prev.isFavorite;
}

export function toggleWrongWord(item: StudyWordItem): boolean {
  const map = readProgressMap();
  const key = `${item.bookId}::${item.en.toLowerCase()}`;
  const now = Date.now();
  const prev = map[key] || {
    wordKey: key,
    bookId: item.bookId,
    en: item.en,
    zh: item.zh,
    phonetic: item.phonetic,
    unit: item.unit,
    status: 'new' as WordLearnStatus,
    reviewCount: 0,
    streak: 0,
    nextReviewAt: 0,
    isFavorite: false,
    isWrong: false,
    updatedAt: now,
  };
  prev.isWrong = !prev.isWrong;
  prev.updatedAt = now;
  map[key] = prev;
  writeProgressMap(map);
  if (prev.isWrong) {
    recordMistake('duo-jijiao', item.en, item.zh);
  } else {
    removeMistake(item.en, 'duo-jijiao');
  }
  return prev.isWrong;
}

export interface BookStudyStats {
  totalWords: number;
  learnedCount: number;
  masteredCount: number;
  todayNewCount: number;
  todayReviewCount: number;
  favoriteCount: number;
  wrongCount: number;
}

export function getBookStudyStats(bookId: string): BookStudyStats {
  const words = getBookWords(bookId);
  const map = readProgressMap();
  const now = Date.now();

  let learnedCount = 0;
  let masteredCount = 0;
  let newPool = 0;
  let reviewPool = 0;

  for (const w of words) {
    const rec = map[`${bookId}::${w.en.toLowerCase()}`];
    if (!rec || rec.status === 'new') {
      newPool += 1;
    } else {
      learnedCount += 1;
      if (rec.status === 'mastered') masteredCount += 1;
      if (rec.nextReviewAt <= now) reviewPool += 1;
    }
  }

  const allRecs = Object.values(map);
  return {
    totalWords: words.length,
    learnedCount,
    masteredCount,
    todayNewCount: Math.min(10, newPool),
    todayReviewCount: reviewPool,
    favoriteCount: allRecs.filter((r) => r.isFavorite).length,
    wrongCount: allRecs.filter((r) => r.isWrong).length,
  };
}
