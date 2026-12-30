import type { MountFn } from '../../app';
import charYixuanWave from '../../assets/chars/libtv/char_yixuan_wave.webp';
import charHaoyuWave from '../../assets/chars/libtv/char_haoyu_wave.webp';
import { speakWord } from '../../audio/speech';
import { CHARACTERS } from '../../characters';
import { getAppVersionBadgeText } from '../../core/appInfo';
import { openSmartEduGs, SMARTEDU_GS_URL } from '../../core/externalLink';
import { getMergedMistakes } from '../../core/mistakes';
import { h, onTap } from '../common/dom';

const P1_QUOTES = [
  { en: 'Hello! Let us learn English!', zh: '你好！我们一起来学英语吧！' },
  { en: 'You are awesome! Keep going!', zh: '你真棒！继续加油！' },
  { en: 'Click a mode to start!', zh: '快点中间的模式开始闯关吧！' },
];

const P2_QUOTES = [
  { en: 'Hi! Ready for the battle?', zh: '嗨！准备好词汇大作战了吗？' },
  { en: 'Good job! You can do it!', zh: '干得好！你一定可以的！' },
  { en: 'Let us beat the word boss!', zh: '一起去打败词汇大魔王吧！' },
];

export const mountHome: MountFn = (root, ctx) => {
  root.classList.add('bg-stripes', 'sc-home');

  const p1 = CHARACTERS[ctx.settings.chars.p1];
  const p2 = CHARACTERS[ctx.settings.chars.p2];

  const muteBtn = h('button', { class: 'icon-btn', type: 'button', title: '静音' }, ctx.settings.muted ? '🔇' : '🔊');
  const bgmBtn = h('button', { class: 'icon-btn', type: 'button', title: '背景音乐与环境音开关', style: 'width:auto;padding:0 12px;font-size:16px;' }, ctx.settings.bgm ? '🎵 背景音:开' : '🎵 背景音:关');
  const fsBtn = h('button', { class: 'icon-btn', type: 'button', title: '全屏' }, '⛶');
  onTap(muteBtn, () => {
    const next = !ctx.settings.muted;
    if (next) ctx.audio.play('tap');
    ctx.updateSettings({ muted: next });
    if (!next) ctx.audio.play('tap');
    muteBtn.textContent = next ? '🔇' : '🔊';
  });
  onTap(bgmBtn, () => {
    ctx.audio.play('tap');
    const next = !ctx.settings.bgm;
    ctx.updateSettings({ bgm: next });
    bgmBtn.textContent = next ? '🎵 背景音:开' : '🎵 背景音:关';
  });
  onTap(fsBtn, () => {
    ctx.audio.play('tap');
    ctx.toggleFullscreen();
  });

  const smartEduIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  smartEduIcon.setAttribute('viewBox', '0 0 24 24');
  smartEduIcon.setAttribute('width', '20');
  smartEduIcon.setAttribute('height', '20');
  smartEduIcon.setAttribute('aria-hidden', 'true');
  smartEduIcon.setAttribute('fill', 'none');
  smartEduIcon.setAttribute('stroke', 'currentColor');
  smartEduIcon.setAttribute('stroke-width', '2');
  smartEduIcon.setAttribute('stroke-linecap', 'round');
  smartEduIcon.setAttribute('stroke-linejoin', 'round');
  smartEduIcon.innerHTML =
    '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h6"/>';

  const smartEduBtn = h(
    'button',
    {
      class: 'sc-smartedu-btn',
      type: 'button',
      title: `国家中小学智慧教育平台（甘肃频道）：${SMARTEDU_GS_URL}`,
      'aria-label': `国家中小学智慧教育平台（甘肃频道），在系统浏览器打开 ${SMARTEDU_GS_URL}`,
      'data-testid': 'smartedu-gs-btn',
      'data-url': SMARTEDU_GS_URL,
    },
    smartEduIcon,
    h('span', { class: 'sc-smartedu-label' }, '智慧教育 · 甘肃频道'),
  );
  onTap(smartEduBtn, () => {
    ctx.audio.play('tap');
    const res = openSmartEduGs();
    if (!res.opened && res.message) {
      window.alert(res.message);
    }
  });

  const rushCard = h('button', { class: 'sc-mode-card sc-mode-rush', type: 'button' },
    h('div', { class: 'sc-mode-badge' }, '模式一 · 跑酷斩怪'),
    h('div', { class: 'sc-mode-title cn-strong' }, '⚔️ 单人打怪闯关'),
    h('div', { class: 'sc-mode-desc' }, '森林跑酷 + 13波怪物Boss · 冀教版词汇'),
    h('div', { class: 'sc-mode-go' }, '开始闯关 →'),
  );

  const arenaCard = h('button', { class: 'sc-mode-card sc-mode-arena', type: 'button' },
    h('div', { class: 'sc-mode-badge' }, '模式二 · 双人PK'),
    h('div', { class: 'sc-mode-title cn-strong' }, '🏆 双人单词擂台'),
    h('div', { class: 'sc-mode-desc' }, '同屏双人对战 · 攒能量放大招 · 冀教版'),
    h('div', { class: 'sc-mode-go' }, '开始对战 →'),
  );

  const duoJijiaoCard = h('button', { class: 'sc-mode-card sc-mode-duo', type: 'button' },
    h('div', { class: 'sc-mode-badge' }, '模式三 · 多邻国互动'),
    h('div', { class: 'sc-mode-title cn-strong' }, '🦉 多邻国 · 冀教版'),
    h('div', { class: 'sc-mode-desc' }, '小学初中全册路径 · 拼词+选义+错题纠正'),
    h('div', { class: 'sc-mode-go' }, '开始学习 →'),
  );

  const duoClassicCard = h('button', { class: 'sc-mode-card sc-mode-classic', type: 'button' },
    h('div', { class: 'sc-mode-badge' }, '模式四 · 多邻国原版'),
    h('div', { class: 'sc-mode-title cn-strong' }, '🌍 多邻国 · 原版课程'),
    h('div', { class: 'sc-mode-desc' }, '经典入门到进阶课程 · 互动纠错闭环'),
    h('div', { class: 'sc-mode-go' }, '开始学习 →'),
  );

  const mistakeTotal = getMergedMistakes().length;
  const gameHallBtn = h('button', { class: 'btn btn-primary sc-home-subbtn', type: 'button', style: 'background:#4f46e5;border-color:#4338ca;' }, '🎮 趣味游戏大厅 (10合1)');
  const ebbinghausBtn = h('button', { class: 'btn btn-primary sc-home-subbtn', type: 'button', style: 'background:#16a34a;border-color:#15803d;' }, '🧠 艾宾浩斯记忆法');
  const readerBtn = h('button', { class: 'btn btn-primary sc-home-subbtn', type: 'button', style: 'background:#0ea5e9;border-color:#0284c7;' }, '📖 课本点读');
  const mistakesBtn = h('button', { class: 'btn btn-primary sc-home-subbtn', type: 'button' }, `📕 错词本汇总 (${mistakeTotal})`);
  const listsBtn = h('button', { class: 'btn btn-ghost sc-home-subbtn', type: 'button' }, '📚 词表管理');

  onTap(rushCard, () => {
    ctx.audio.play('tap');
    ctx.go('setup', { target: 'rush' });
  });
  onTap(arenaCard, () => {
    ctx.audio.play('tap');
    ctx.go('setup', { target: 'battle' });
  });
  onTap(duoJijiaoCard, () => {
    ctx.audio.play('tap');
    ctx.go('duolingo', { variant: 'jijiao' });
  });
  onTap(duoClassicCard, () => {
    ctx.audio.play('tap');
    ctx.go('duolingo', { variant: 'classic' });
  });
  onTap(gameHallBtn, () => {
    ctx.audio.play('tap');
    ctx.go('gamehall', { mode: 'hall' });
  });
  onTap(ebbinghausBtn, () => {
    ctx.audio.play('tap');
    ctx.go('gamehall', { mode: 'ebbinghaus' });
  });
  onTap(readerBtn, () => {
    ctx.audio.play('tap');
    ctx.go('readerHub');
  });
  onTap(mistakesBtn, () => {
    ctx.audio.play('tap');
    ctx.go('mistakes');
  });
  onTap(listsBtn, () => {
    ctx.audio.play('tap');
    ctx.go('lists');
  });

  const p1Crop = p1.id === 'volt' || p1.id === 'titan' ? ' sc-char-crop-' + p1.id : '';
  const p1Img = h('img', {
    class: 'sc-home-char-img' + p1Crop,
    src: p1.idle,
    alt: p1.nameZh,
    draggable: 'false',
  });
  p1Img.style.filter = 'drop-shadow(0 0 28px ' + p1.glow + ')';

  const p2Crop = p2.id === 'volt' || p2.id === 'titan' ? ' sc-char-crop-' + p2.id : '';
  const p2Img = h('img', {
    class: 'sc-home-char-img' + p2Crop,
    src: p2.idle,
    alt: p2.nameZh,
    draggable: 'false',
  });
  p2Img.style.filter = 'drop-shadow(0 0 28px ' + p2.glow + ')';

  const p1Bubble = h('div', { class: 'sc-char-bubble' });
  const p2Bubble = h('div', { class: 'sc-char-bubble sc-char-bubble-right' });

  const p1Box = h('div', { class: 'sc-home-char sc-home-char-p1', title: `点击和${p1.nameZh}互动` }, p1Bubble, h('div', { class: 'sc-home-char-viewport' }, p1Img));
  const p2Box = h('div', { class: 'sc-home-char sc-home-char-p2', title: `点击和${p2.nameZh}互动` }, p2Bubble, h('div', { class: 'sc-home-char-viewport' }, p2Img));

  ctx.audio.startBgm('lobby');
  let p1Idx = 0;
  let p2Idx = 0;
  let p1Timer = 0;
  let p2Timer = 0;

  onTap(p1Box, () => {
    ctx.audio.play('correct');
    const q = P1_QUOTES[p1Idx % P1_QUOTES.length];
    p1Idx += 1;
    p1Bubble.innerHTML = `<div class="sc-cb-en">${q.en}</div><div class="sc-cb-zh">${q.zh}</div>`;
    p1Bubble.classList.add('is-show');
    p1Box.classList.remove('is-poke');
    void p1Box.offsetWidth;
    p1Box.classList.add('is-poke');
    if (p1.id === 'blaze') p1Img.src = charYixuanWave;
    speakWord(q.en, ctx.settings.muted);
    if (p1Timer) window.clearTimeout(p1Timer);
    p1Timer = window.setTimeout(() => {
      p1Bubble.classList.remove('is-show');
      if (p1.id === 'blaze') p1Img.src = p1.idle;
    }, 2200);
  });

  onTap(p2Box, () => {
    ctx.audio.play('correct');
    const q = P2_QUOTES[p2Idx % P2_QUOTES.length];
    p2Idx += 1;
    p2Bubble.innerHTML = `<div class="sc-cb-en">${q.en}</div><div class="sc-cb-zh">${q.zh}</div>`;
    p2Bubble.classList.add('is-show');
    p2Box.classList.remove('is-poke');
    void p2Box.offsetWidth;
    p2Box.classList.add('is-poke');
    if (p2.id === 'frost') p2Img.src = charHaoyuWave;
    speakWord(q.en, ctx.settings.muted);
    if (p2Timer) window.clearTimeout(p2Timer);
    p2Timer = window.setTimeout(() => {
      p2Bubble.classList.remove('is-show');
      if (p2.id === 'frost') p2Img.src = p2.idle;
    }, 2200);
  });

  root.appendChild(
    h('div', { class: 'sc-home-version', 'data-testid': 'app-version-badge' }, getAppVersionBadgeText()),
  );
  root.appendChild(
    h('div', { class: 'sc-home-top-right' },
      h('div', { class: 'sc-home-tools' }, bgmBtn, muteBtn, fsBtn),
      smartEduBtn,
    ),
  );
  root.appendChild(p1Box);
  root.appendChild(p2Box);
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
      h('div', { class: 'sc-mode-grid' }, rushCard, arenaCard, duoJijiaoCard, duoClassicCard),
      h('div', { class: 'sc-home-actions' }, gameHallBtn, ebbinghausBtn, readerBtn, mistakesBtn, listsBtn),
    ),
  );
  root.appendChild(
    h('div', { class: 'sc-home-note' }, '四大模式 · 点击左右人物可语音互动 · 内置冀教版小学初中词库'),
  );

  return () => {
    if (p1Timer) window.clearTimeout(p1Timer);
    if (p2Timer) window.clearTimeout(p2Timer);
  };
};
