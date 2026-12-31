import type { CharacterId } from './core/types';

import animYixuanIdle from './assets/chars/libtv/anim_yixuan_idle.webp';
import animYixuanCorrect from './assets/chars/libtv/anim_yixuan_correct.webp';
import animHaoyuIdle from './assets/chars/libtv/anim_haoyu_idle.webp';
import animHaoyuCorrect from './assets/chars/libtv/anim_haoyu_correct.webp';
import momImg from './assets/chars/mom_front.webp';
import dadImg from './assets/chars/dad_front.webp';

export interface CharacterDef {
  id: CharacterId;
  nameZh: string;
  nameEn: string;
  title: string;
  color: string;
  glow: string;
  element: 'fire' | 'ice' | 'thunder' | 'steel';
  superZh: string;
  superEn: string;
  superLine: string;
  idle: string;
  attack: string;
}

export const CHARACTERS: Record<CharacterId, CharacterDef> = {
  blaze: {
    id: 'blaze',
    nameZh: '朱逸轩',
    nameEn: 'ZHU YIXUAN',
    title: 'STAR EXPLORER',
    color: '#ff5a36',
    glow: '#ffb03a',
    element: 'fire',
    superZh: '逸轩冲锋',
    superEn: 'YIXUAN RUSH',
    superLine: '全力以赴 · 一口气打穿',
    idle: animYixuanIdle,
    attack: animYixuanCorrect,
  },
  frost: {
    id: 'frost',
    nameZh: '朱浩宇',
    nameEn: 'ZHU HAOYU',
    title: 'BLUE BANDANA',
    color: '#2fc8ff',
    glow: '#b8f1ff',
    element: 'ice',
    superZh: '浩宇风暴',
    superEn: 'HAOYU STORM',
    superLine: '冷静出招 · 稳赢全场',
    idle: animHaoyuIdle,
    attack: animHaoyuCorrect,
  },
  volt: {
    id: 'volt',
    nameZh: '妈妈',
    nameEn: 'MOM',
    title: 'WARM GUARDIAN',
    color: '#f472b6',
    glow: '#fbcfe8',
    element: 'thunder',
    superZh: '爱心守护',
    superEn: 'WARM SHIELD',
    superLine: '温柔陪伴 · 稳扎稳打',
    idle: momImg,
    attack: momImg,
  },
  titan: {
    id: 'titan',
    nameZh: '爸爸',
    nameEn: 'DAD',
    title: 'STEADY CAPTAIN',
    color: '#38bdf8',
    glow: '#bae6fd',
    element: 'steel',
    superZh: '稳重重击',
    superEn: 'STEADY STRIKE',
    superLine: '全力支援 · 势不可挡',
    idle: dadImg,
    attack: dadImg,
  },
};

export const CHARACTER_IDS: CharacterId[] = ['blaze', 'frost', 'volt', 'titan'];
