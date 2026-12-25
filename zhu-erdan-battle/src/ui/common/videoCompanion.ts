// 双宝互动小剧场组件（WebP 动图版：100% 兼容 Android WebView，零播放占位符，秒开循环）
import { h, onTap } from './dom';
import zhuyixuanStatic from '../../assets/chars/zhuyixuan.png';

export type CompanionState =
  | 'idle'
  | 'speak'
  | 'guide'
  | 'correct'
  | 'encourage'
  | 'victory'
  | 'solo-yixuan'
  | 'solo-haoyu';

const WEBP_FILES: Record<CompanionState, () => string> = {
  idle: () => './videos/idle.webp',
  speak: () => './videos/speak.webp',
  guide: () => './videos/guide.webp',
  correct: () => './videos/correct.webp',
  encourage: () => './videos/encourage.webp',
  victory: () => (Math.random() < 0.5 ? './videos/win1.webp' : './videos/win2.webp'),
  'solo-yixuan': () => './videos/solo_yixuan.webp',
  'solo-haoyu': () => './videos/solo_haoyu.webp',
};

const DEFAULT_CAPTIONS: Record<CompanionState, string> = {
  idle: '朱逸轩 & 朱浩宇陪你背单词',
  speak: '仔细听，跟着我们一起读！',
  guide: '指一指，选出正确答案吧！',
  correct: '太棒啦！继续保持连击！',
  encourage: '没关系，记住它下次一定对！',
  victory: '耶！恭喜你全部闯关成功！',
  'solo-yixuan': '朱逸轩为你加油助威！',
  'solo-haoyu': '朱浩宇陪你一起闯关！',
};

export interface VideoCompanion {
  el: HTMLElement;
  setState(state: CompanionState, caption?: string, autoRevertMs?: number): void;
  setDefaultIdle(state: CompanionState): void;
  destroy(): void;
}

export function createVideoCompanion(
  variant: 'card' | 'mini' | 'victory' = 'card',
  initialIdle: CompanionState = 'idle',
): VideoCompanion {
  const img = document.createElement('img');
  img.className = 'vc-video';
  img.alt = '互动角色';
  img.draggable = false;

  let frozen = false;
  let defaultIdle: CompanionState = initialIdle;
  let currentState: CompanionState = initialIdle;

  const skipBtn = h('button', { class: 'vc-skip-btn', type: 'button', title: '静帧/恢复' }, '⏸');
  const captionEl = h('div', { class: 'vc-caption' }, DEFAULT_CAPTIONS[initialIdle]);
  const el = h('div', { class: `vc-box vc-${variant}` }, img, skipBtn, captionEl);

  let revertTimer = 0;

  const applyState = (state: CompanionState, caption?: string, autoRevertMs = 0) => {
    if (revertTimer) {
      window.clearTimeout(revertTimer);
      revertTimer = 0;
    }
    currentState = state;
    if (!frozen) {
      img.src = WEBP_FILES[state]();
    }
    el.dataset.state = state;
    captionEl.textContent = caption || DEFAULT_CAPTIONS[state];

    if (autoRevertMs > 0 && state !== defaultIdle && state !== 'victory') {
      revertTimer = window.setTimeout(() => {
        applyState(defaultIdle);
      }, autoRevertMs);
    }
  };

  onTap(skipBtn, (e) => {
    e.stopPropagation();
    frozen = !frozen;
    skipBtn.textContent = frozen ? '▶' : '⏸';
    img.src = frozen ? zhuyixuanStatic : WEBP_FILES[currentState]();
  });

  applyState(defaultIdle);

  return {
    el,
    setState: applyState,
    setDefaultIdle(state: CompanionState) {
      defaultIdle = state;
    },
    destroy() {
      if (revertTimer) window.clearTimeout(revertTimer);
    },
  };
}
