import type { WordList } from '../core/types';
import { JIJIAO_2022_LISTS } from './jijiao-2022-units';

function toWordList(def: (typeof JIJIAO_2022_LISTS)[number]): WordList {
  return {
    id: def.id,
    name: def.name,
    grade: def.grade,
    unit: def.unit,
    builtin: true,
    createdAt: 0,
    updatedAt: 0,
    words: def.pairs.map((p) => ({ en: p[0], zh: p[1] })),
  };
}

/** 内置词表已彻底清空旧版一年级起点条目，仅保留冀教版 2022 课标三起 13 册（含 2 学段汇总 + 13 分册汇总 + 82 分单元，共 97 套） */
export const SAMPLE_LISTS: WordList[] = JIJIAO_2022_LISTS.map(toWordList);
