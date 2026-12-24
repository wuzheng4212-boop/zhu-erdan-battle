// 全模式错词本持久化中心：每个模式独立存储，支持首页整合查看与一键巩固练习

export type GameModeKey = 'rush' | 'battle' | 'duo-jijiao' | 'duo-classic';

export interface MistakeRecord {
  en: string;
  zh: string;
  mode: GameModeKey;
  count: number;
  updatedAt: number;
}

export const MODE_LABELS: Record<GameModeKey, string> = {
  rush: '单人跑酷斩怪',
  battle: '双人单词擂台',
  'duo-jijiao': '多邻国·冀教版',
  'duo-classic': '多邻国·原版课程',
};

const STORAGE_KEY = 'zhu-erdan-mistakes-v1';

function readAll(): MistakeRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(items: MistakeRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function recordMistake(mode: GameModeKey, en: string, zh: string): void {
  const cleanEn = en.trim();
  const cleanZh = zh.trim();
  if (!cleanEn || !cleanZh) return;
  const list = readAll();
  const idx = list.findIndex((it) => it.mode === mode && it.en.toLowerCase() === cleanEn.toLowerCase());
  if (idx >= 0) {
    list[idx].count += 1;
    list[idx].zh = cleanZh;
    list[idx].updatedAt = Date.now();
  } else {
    list.unshift({
      en: cleanEn,
      zh: cleanZh,
      mode,
      count: 1,
      updatedAt: Date.now(),
    });
  }
  writeAll(list);
}

export function getMistakes(mode?: GameModeKey): MistakeRecord[] {
  const all = readAll().sort((a, b) => b.updatedAt - a.updatedAt);
  if (!mode) return all;
  return all.filter((it) => it.mode === mode);
}

export function getMergedMistakes(): Array<{ en: string; zh: string; count: number; modes: GameModeKey[] }> {
  const all = readAll();
  const map = new Map<string, { en: string; zh: string; count: number; modes: GameModeKey[]; updatedAt: number }>();
  for (const item of all) {
    const key = item.en.toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.count += item.count;
      if (!existing.modes.includes(item.mode)) existing.modes.push(item.mode);
      if (item.updatedAt > existing.updatedAt) existing.updatedAt = item.updatedAt;
    } else {
      map.set(key, {
        en: item.en,
        zh: item.zh,
        count: item.count,
        modes: [item.mode],
        updatedAt: item.updatedAt,
      });
    }
  }
  return Array.from(map.values())
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .map(({ en, zh, count, modes }) => ({ en, zh, count, modes }));
}

export function removeMistake(en: string, mode?: GameModeKey): void {
  const key = en.trim().toLowerCase();
  const next = readAll().filter((it) => {
    if (mode && it.mode !== mode) return true;
    return it.en.toLowerCase() !== key;
  });
  writeAll(next);
}

export function clearMistakes(mode?: GameModeKey): void {
  if (!mode) {
    writeAll([]);
    return;
  }
  writeAll(readAll().filter((it) => it.mode !== mode));
}
