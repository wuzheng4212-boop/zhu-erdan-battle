// 角色定义（主控维护）。全部是本项目原创角色，不得改成任何现有游戏、动漫的角色。
// 立绘由 src/assets/chars/<id>-idle.svg（站姿）和 <id>-attack.svg（出招）提供。
import type { CharacterId } from './core/types';

import blazeIdle from './assets/chars/blaze-idle.svg';
import blazeAttack from './assets/chars/blaze-attack.svg';
import frostIdle from './assets/chars/frost-idle.svg';
import frostAttack from './assets/chars/frost-attack.svg';
import voltIdle from './assets/chars/volt-idle.svg';
import voltAttack from './assets/chars/volt-attack.svg';
import titanIdle from './assets/chars/titan-idle.svg';
import titanAttack from './assets/chars/titan-attack.svg';

export interface CharacterDef {
  id: CharacterId;
  nameZh: string; // 单字名，大字显示
  nameEn: string;
  title: string; // 英文小字称号
  color: string; // 主色（血条、面板描边、特效）
  glow: string; // 发光色
  element: 'fire' | 'ice' | 'thunder' | 'steel'; // 普通攻击特效的属性
  superZh: string; // 大招中文名
  superEn: string; // 大招英文名
  superLine: string; // 过场副标题
  idle: string; // 站姿立绘 URL
  attack: string; // 出招立绘 URL
}

export const CHARACTERS: Record<CharacterId, CharacterDef> = {
  blaze: {
    id: 'blaze',
    nameZh: '焰',
    nameEn: 'BLAZE',
    title: 'FLAME KNUCKLE',
    color: '#ff5a36',
    glow: '#ffb03a',
    element: 'fire',
    superZh: '爆炎连拳',
    superEn: 'INFERNO RUSH',
    superLine: '拳出如火 · 一口气打穿',
    idle: blazeIdle,
    attack: blazeAttack,
  },
  frost: {
    id: 'frost',
    nameZh: '霜',
    nameEn: 'FROST',
    title: 'GLACIER LANCER',
    color: '#2fc8ff',
    glow: '#b8f1ff',
    element: 'ice',
    superZh: '冰河千枪',
    superEn: 'GLACIER STORM',
    superLine: '千枪落雪 · 冻住全场',
    idle: frostIdle,
    attack: frostAttack,
  },
  volt: {
    id: 'volt',
    nameZh: '雷',
    nameEn: 'VOLT',
    title: 'THUNDER NINJA',
    color: '#ffd23f',
    glow: '#fff3a8',
    element: 'thunder',
    superZh: '万雷天降',
    superEn: 'THUNDER FALL',
    superLine: '雷光一闪 · 快到看不见',
    idle: voltIdle,
    attack: voltAttack,
  },
  titan: {
    id: 'titan',
    nameZh: '钢',
    nameEn: 'TITAN',
    title: 'IRON GUARDIAN',
    color: '#a78bff',
    glow: '#e2d8ff',
    element: 'steel',
    superZh: '钢铁重炮',
    superEn: 'TITAN CANNON',
    superLine: '全弹发射 · 一炮定胜负',
    idle: titanIdle,
    attack: titanAttack,
  },
};

export const CHARACTER_IDS: CharacterId[] = ['blaze', 'frost', 'volt', 'titan'];
