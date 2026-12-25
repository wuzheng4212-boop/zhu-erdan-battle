// 双宝互动小剧场组件：统一调度待机、说话带读、指认引导、答对庆祝、答错鼓励、通关庆祝 7 个动作视频
import { h, onTap } from './dom';

export type CompanionState = 'idle' | 'speak' | 'guide' | 'correct' | 'encourage' | 'victory';

const VIDEO_FILES: Record<CompanionState, () => string> = {
  idle: () => './videos/idle.mp4',
  speak: () => './videos/speak.mp4',
  guide: () => './videos/guide.mp4',
  correct: () => './videos/correct.mp4',
  encourage: () => './videos/encourage.mp4',
  victory: () => (Math.random() < 0.5 ? './videos/win1.mp4' : './videos/win2.mp4'),
};

const DEFAULT_CAPTIONS: Record<CompanionState, string> = {
  idle: '朱逸轩 & 朱浩宇陪你背单词',
  speak: '仔细听，跟着我们一起读！',
  guide: '指一指，选出正确答案吧！',
  correct: '太棒啦！继续保持连击！',
  encourage: '没关系，记住它下次一定对！',
  victory: '耶！恭喜你全部闯关成功！',
};

export interface VideoCompanion {
  el: HTMLElement;
  setState(state: CompanionState, caption?: string, autoRevertMs?: number): void;
  destroy(): void;
}

export function createVideoCompanion(variant: 'card' | 'mini' | 'victory' = 'card'): VideoCompanion {
  const video = document.createElement('video');
  video.className = 'vc-video';
  video.muted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  let frozen = false;
  const skipBtn = h('button', { class: 'vc-skip-btn', type: 'button', title: '静帧/恢复' }, '⏸');
  const captionEl = h('div', { class: 'vc-caption' }, DEFAULT_CAPTIONS.idle);
  const el = h('div', { class: `vc-box vc-${variant}` }, video, skipBtn, captionEl);

  let currentSrc = '';
  let revertTimer = 0;

  const applyVideo = (state: CompanionState, caption?: string, autoRevertMs = 0) => {
    if (revertTimer) {
      window.clearTimeout(revertTimer);
      revertTimer = 0;
    }
    const nextSrc = VIDEO_FILES[state]();
    if (currentSrc !== nextSrc) {
      currentSrc = nextSrc;
      video.src = nextSrc;
      video.load();
    }
    if (!frozen && !document.hidden) {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }

    el.dataset.state = state;
    captionEl.textContent = caption || DEFAULT_CAPTIONS[state];

    if (autoRevertMs > 0 && state !== 'idle' && state !== 'victory') {
      revertTimer = window.setTimeout(() => {
        applyVideo('idle');
      }, autoRevertMs);
    }
  };

  onTap(skipBtn, (e) => {
    e.stopPropagation();
    frozen = !frozen;
    skipBtn.textContent = frozen ? '▶' : '⏸';
    if (frozen) {
      video.pause();
    } else {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  });

  const onVisChange = () => {
    if (document.hidden) {
      video.pause();
    } else if (!frozen) {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  };
  document.addEventListener('visibilitychange', onVisChange);

  applyVideo('idle');

  return {
    el,
    setState: applyVideo,
    destroy() {
      document.removeEventListener('visibilitychange', onVisChange);
      if (revertTimer) window.clearTimeout(revertTimer);
      video.pause();
      video.removeAttribute('src');
      video.load();
    },
  };
}
