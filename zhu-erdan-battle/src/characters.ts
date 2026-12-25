import type { CharacterId } from './core/types';

import zhuyixuanAnim from './assets/chars/zhuyixuan-anim.webp';
import zhuhaoyuAnim from './assets/chars/zhuhaoyu-anim.webp';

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
    idle: zhuyixuanAnim,
    attack: zhuyixuanAnim,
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
    idle: zhuhaoyuAnim,
    attack: zhuhaoyuAnim,
  },
  volt: {
    id: 'volt',
    nameZh: '朱逸轩·电',
    nameEn: 'YIXUAN VOLT',
    title: 'THUNDER KID',
    color: '#ffd23f',
    glow: '#fff3a8',
    element: 'thunder',
    superZh: '闪电连击',
    superEn: 'THUNDER FALL',
    superLine: '雷光一闪 · 快到看不见',
    idle: zhuyixuanAnim,
    attack: zhuyixuanAnim,
  },
  titan: {
    id: 'titan',
    nameZh: '朱浩宇·钢',
    nameEn: 'HAOYU TITAN',
    title: 'IRON GUARDIAN',
    color: '#a78bff',
    glow: '#e2d8ff',
    element: 'steel',
    superZh: '超级重拳',
    superEn: 'TITAN CANNON',
    superLine: '全弹发射 · 一击定胜负',
    idle: zhuhaoyuAnim,
    attack: zhuhaoyuAnim,
  },
};

export const CHARACTER_IDS: CharacterId[] = ['blaze', 'frost', 'volt', 'titan'];
