import type { MountFn } from '../../app';
import { CHARACTERS } from '../../characters';
import { h, onTap } from '../common/dom';

export const mountHome: MountFn = (root, ctx) => {
  root.classList.add('bg-stripes', 'sc-home');

  const p1 = CHARACTERS[ctx.settings.chars.p1];
  const p2 = CHARACTERS[ctx.settings.chars.p2];

  const muteBtn = h('button', { class: 'icon-btn', type: 'button', title: '静音' }, ctx.settings.muted ? '🔇' : '🔊');
  const fsBtn = h('button', { class: 'icon-btn', type: 'button', title: '全屏' }, '⛶');
  onTap(muteBtn, () => {
    const next = !ctx.settings.muted;
    if (next) ctx.audio.play('tap');
    ctx.updateSettings({ muted: next });
    if (!next) ctx.audio.play('tap');
    muteBtn.textContent = next ? '🔇' : '🔊';
  });
  onTap(fsBtn, () => {
    ctx.audio.play('tap');
    ctx.toggleFullscreen();
  });

  const rushBtn = h('button', { class: 'btn btn-primary sc-home-start', type: 'button' }, '单人打怪闯关');
  const startBtn = h('button', { class: 'btn btn-primary sc-home-start', type: 'button' }, '双人单词擂台');
  const listsBtn = h('button', { class: 'btn btn-ghost sc-home-lists', type: 'button' }, '词表管理');
  onTap(rushBtn, () => {
    ctx.audio.play('tap');
    ctx.go('setup', { target: 'rush' });
  });
  onTap(startBtn, () => {
    ctx.audio.play('tap');
    ctx.go('setup', { target: 'battle' });
  });
  onTap(listsBtn, () => {
    ctx.audio.play('tap');
    ctx.go('lists');
  });

  const p1Img = h('img', {
    class: 'sc-home-char-img',
    src: p1.idle,
    alt: p1.nameZh,
    draggable: 'false',
  });
  p1Img.style.filter = 'drop-shadow(0 0 28px ' + p1.glow + ')';

  const p2Img = h('img', {
    class: 'sc-home-char-img',
    src: p2.idle,
    alt: p2.nameZh,
    draggable: 'false',
  });
  p2Img.style.filter = 'drop-shadow(0 0 28px ' + p2.glow + ')';

  root.appendChild(
    h('div', { class: 'sc-home-tools' }, muteBtn, fsBtn),
  );
  root.appendChild(
    h('div', { class: 'sc-home-char sc-home-char-p1' }, p1Img),
  );
  root.appendChild(
    h('div', { class: 'sc-home-char sc-home-char-p2' }, p2Img),
  );
  root.appendChild(
    h('div', { class: 'sc-halo' }, h('div', { class: 'sc-halo-spin' }), h('div', { class: 'sc-halo-ring' })),
  );
  root.appendChild(
    h('div', { class: 'sc-home-center' },
      h('div', { class: 'sc-logo-zh' },
        h('span', { class: 'sc-logo-shadow' }, '朱二蛋大作战'),
        h('span', { class: 'sc-logo-fill' }, '朱二蛋大作战'),
      ),
      h('div', { class: 'sc-logo-en display' },
        h('span', { class: 'sc-slash' }, '/'),
        'ZHU ERDAN BATTLE',
        h('span', { class: 'sc-slash' }, '/'),
      ),
      h('div', { class: 'sc-home-actions' }, rushBtn, startBtn, listsBtn),
    ),
  );
  root.appendChild(
    h('div', { class: 'sc-home-note' }, '双模式背单词 · 内置冀教版小学与初中词库 · 离线可用'),
  );
};
