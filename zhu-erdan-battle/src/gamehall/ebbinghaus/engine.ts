import { WordBook, WordItem } from '../types';

export interface WordMemoryState {
  wordId: string;
  stage: number; // 0 = 新学完成(5m后), 1..7 对应艾宾浩斯间隔, >= 8 视为已完全掌握
  nextReviewAt: number; // timestamp ms
  lastReviewedAt: number;
  correctStreak: number;
}

export interface EbbinghausProgress {
  dailyTarget: number;
  wordStates: Record<string, Record<string, WordMemoryState>>; // bookId -> wordId -> state
  dailyLogs: Record<string, { learnedCount: number; reviewedCount: number; seconds: number }>; // YYYY-MM-DD -> stats
  wrongBookIds: string[]; // 错题本词条 id 列表
}

const STORAGE_KEY = 'egh_ebbinghaus_v1';

// 艾宾浩斯抗遗忘复习间隔（毫秒）：5分钟、30分钟、12小时、1天、2天、4天、7天、15天
export const EBBINGHAUS_INTERVALS_MS = [
  5 * 60 * 1000,
  30 * 60 * 1000,
  12 * 60 * 60 * 1000,
  24 * 60 * 60 * 1000,
  2 * 24 * 60 * 60 * 1000,
  4 * 24 * 60 * 60 * 1000,
  7 * 24 * 60 * 60 * 1000,
  15 * 24 * 60 * 60 * 1000,
];

export const EBBINGHAUS_STAGE_LABELS = [
  '5分钟',
  '30分钟',
  '12小时',
  '1天',
  '2天',
  '4天',
  '7天',
  '15天',
];

export function formatDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadEbbinghausProgress(): EbbinghausProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<EbbinghausProgress>;
      return {
        dailyTarget: parsed.dailyTarget || 5,
        wordStates: parsed.wordStates || {},
        dailyLogs: parsed.dailyLogs || {},
        wrongBookIds: Array.isArray(parsed.wrongBookIds) ? parsed.wrongBookIds : [],
      };
    }
  } catch {
    // ignore
  }
  return { dailyTarget: 5, wordStates: {}, dailyLogs: {}, wrongBookIds: [] };
}

export function saveEbbinghausProgress(progress: EbbinghausProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function toggleWrongBookWord(progress: EbbinghausProgress, wordId: string): boolean {
  const idx = progress.wrongBookIds.indexOf(wordId);
  let added = false;
  if (idx >= 0) {
    progress.wrongBookIds.splice(idx, 1);
  } else {
    progress.wrongBookIds.push(wordId);
    added = true;
  }
  saveEbbinghausProgress(progress);
  return added;
}

/**
 * 为单词生成自然拼读拆分片段（辅音/元音组合）用于彩色拼读卡片展示
 */
export function splitPhonicsChunks(word: string): { text: string; isVowel: boolean; sound: string }[] {
  const clean = word.trim();
  const chunks: { text: string; isVowel: boolean; sound: string }[] = [];
  const vowelPattern = /^(ee|ea|oo|ai|ay|oa|ou|ow|ir|er|ur|ar|or|[aeiouy])/i;
  const digraphPattern = /^(sh|ch|th|ph|wh|ck|ng|qu|me|le)/i;
  const soundMap: Record<string, string> = {
    a: '/æ/', e: '/e/', i: '/ɪ/', o: '/ɒ/', u: '/ʌ/',
    ee: '/iː/', ea: '/iː/', oo: '/uː/', ai: '/eɪ/', ay: '/eɪ/',
    sh: '/ʃ/', ch: '/tʃ/', th: '/θ/', ph: '/f/', ng: '/ŋ/',
    me: '/m/', le: '/l/',
  };

  let i = 0;
  while (i < clean.length) {
    const rest = clean.slice(i);
    const vm = rest.match(vowelPattern);
    if (vm) {
      const text = vm[0];
      const lower = text.toLowerCase();
      chunks.push({ text, isVowel: true, sound: soundMap[lower] || `/${lower}/` });
      i += text.length;
      continue;
    }
    const dm = rest.match(digraphPattern);
    if (dm) {
      const text = dm[0];
      const lower = text.toLowerCase();
      chunks.push({ text, isVowel: false, sound: soundMap[lower] || `/${lower}/` });
      i += text.length;
      continue;
    }
    const ch = rest[0];
    chunks.push({ text: ch, isVowel: false, sound: `/${ch.toLowerCase()}/` });
    i += 1;
  }
  return chunks;
}

export function getBookStats(progress: EbbinghausProgress, book: WordBook, now = Date.now()) {
  const states = progress.wordStates[book.id] || {};
  const totalWords = book.words.length;
  let masteredCount = 0;
  const dueReviewWords: WordItem[] = [];
  const newWords: WordItem[] = [];

  for (const w of book.words) {
    const st = states[w.id];
    if (!st) {
      newWords.push(w);
    } else {
      if (st.stage >= 3) {
        masteredCount += 1;
      }
      if (st.stage < EBBINGHAUS_INTERVALS_MS.length && st.nextReviewAt <= now) {
        dueReviewWords.push(w);
      }
    }
  }

  const todayKey = formatDateKey(new Date(now));
  const todayLog = progress.dailyLogs[todayKey] || { learnedCount: 0, reviewedCount: 0, seconds: 0 };
  const remainingNewTarget = Math.max(0, progress.dailyTarget - todayLog.learnedCount);
  const todayNewQueue = newWords.slice(0, remainingNewTarget);
  const estimatedDays = Math.max(1, Math.ceil((totalWords - masteredCount) / Math.max(1, progress.dailyTarget)));

  return {
    totalWords,
    masteredCount,
    todayNewQueue,
    todayNewTotal: progress.dailyTarget,
    todayNewDone: Math.min(progress.dailyTarget, todayLog.learnedCount),
    dueReviewWords,
    todayReviewedDone: todayLog.reviewedCount,
    todaySeconds: todayLog.seconds,
    estimatedDays,
  };
}

export function recordWordAttempt(
  progress: EbbinghausProgress,
  bookId: string,
  wordId: string,
  outcome: 'know' | 'fuzzy' | 'forget',
  isNew: boolean,
  now = Date.now()
): EbbinghausProgress {
  if (!progress.wordStates[bookId]) {
    progress.wordStates[bookId] = {};
  }
  const prev = progress.wordStates[bookId][wordId];
  let nextStage = prev ? prev.stage : 0;

  if (outcome === 'know') {
    nextStage = prev ? Math.min(EBBINGHAUS_INTERVALS_MS.length, prev.stage + 1) : 1;
  } else if (outcome === 'fuzzy') {
    nextStage = prev ? Math.max(0, prev.stage) : 0;
  } else {
    nextStage = 0;
  }

  const intervalIdx = Math.min(nextStage, EBBINGHAUS_INTERVALS_MS.length - 1);
  const nextReviewAt = now + EBBINGHAUS_INTERVALS_MS[intervalIdx];

  progress.wordStates[bookId][wordId] = {
    wordId,
    stage: nextStage,
    nextReviewAt,
    lastReviewedAt: now,
    correctStreak: outcome === 'know' ? (prev?.correctStreak || 0) + 1 : 0,
  };

  const todayKey = formatDateKey(new Date(now));
  const log = progress.dailyLogs[todayKey] || { learnedCount: 0, reviewedCount: 0, seconds: 0 };
  if (outcome === 'know') {
    if (isNew && !prev) {
      log.learnedCount += 1;
    } else if (!isNew) {
      log.reviewedCount += 1;
    }
  }
  progress.dailyLogs[todayKey] = log;
  saveEbbinghausProgress(progress);
  return progress;
}

export function addStudySeconds(progress: EbbinghausProgress, seconds: number, now = Date.now()): void {
  if (seconds <= 0) return;
  const todayKey = formatDateKey(new Date(now));
  const log = progress.dailyLogs[todayKey] || { learnedCount: 0, reviewedCount: 0, seconds: 0 };
  log.seconds += seconds;
  progress.dailyLogs[todayKey] = log;
  saveEbbinghausProgress(progress);
}

export function getWeekCalendar(progress: EbbinghausProgress, now = new Date()) {
  const day = now.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() + diffToMon);

  const labels = ['一', '二', '三', '四', '五', '六', '日'];
  const todayKey = formatDateKey(now);

  return labels.map((label, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = formatDateKey(d);
    const log = progress.dailyLogs[key];
    const checked = Boolean(log && (log.learnedCount > 0 || log.reviewedCount > 0));
    return {
      label: key === todayKey ? '今' : label,
      dateNum: d.getDate(),
      isToday: key === todayKey,
      checked,
    };
  });
}

export function getTotalAchievements(progress: EbbinghausProgress) {
  let masteredTotal = 0;
  for (const bookStates of Object.values(progress.wordStates)) {
    for (const st of Object.values(bookStates)) {
      if (st.stage >= 3) masteredTotal += 1;
    }
  }
  let checkInDays = 0;
  let totalSeconds = 0;
  for (const log of Object.values(progress.dailyLogs)) {
    if (log.learnedCount > 0 || log.reviewedCount > 0) checkInDays += 1;
    totalSeconds += log.seconds || 0;
  }
  return {
    masteredTotal,
    checkInDays,
    totalMinutes: Math.round(totalSeconds / 60),
  };
}
