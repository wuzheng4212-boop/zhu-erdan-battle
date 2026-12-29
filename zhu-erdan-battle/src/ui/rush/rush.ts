import type { MountFn } from '../../app';
import { CHARACTERS } from '../../characters';
import { speakWord } from '../../audio/speech';
import { recordMistake } from '../../core/mistakes';
import { QuestionDeck } from '../../core/questions';
import { mulberry32 } from '../../core/rng';
import type { BattleParams, WordEntry } from '../../core/types';
import { h, onTap } from '../common/dom';
import { createVideoCompanion } from '../common/videoCompanion';

interface MonsterWave {
  name: string;
  emoji: string;
  isBoss: boolean;
  maxHp: number;
  shields: number;
}

const WAVES: MonsterWave[] = [
  { name: '小方块怪', emoji: '👾', isBoss: false, maxHp: 100, shields: 0 },
  { name: '迷糊史莱姆', emoji: '🟢', isBoss: false, maxHp: 100, shields: 0 },
  { name: '贪睡小蝙蝠', emoji: '🦇', isBoss: false, maxHp: 100, shields: 0 },
  { name: '顽皮哥布林', emoji: '👺', isBoss: false, maxHp: 100, shields: 0 },
  { name: '暗影野狼', emoji: '🐺', isBoss: false, maxHp: 100, shields: 0 },
  { name: '骷髅斥候', emoji: '💀', isBoss: false, maxHp: 100, shields: 0 },
  { name: '寒冰幽灵', emoji: '👻', isBoss: false, maxHp: 100, shields: 0 },
  { name: '沙漠蝎卫', emoji: '🦂', isBoss: false, maxHp: 100, shields: 0 },
  { name: '石像守卫', emoji: '🗿', isBoss: false, maxHp: 100, shields: 0 },
  { name: '雷电狮鹫', emoji: '🦅', isBoss: false, maxHp: 100, shields: 0 },
  { name: '深渊巨章', emoji: '🐙', isBoss: false, maxHp: 100, shields: 0 },
  { name: '黑曜魔像', emoji: '🤖', isBoss: false, maxHp: 100, shields: 0 },
  { name: '词汇魔王 · Boss', emoji: '👹', isBoss: true, maxHp: 300, shields: 3 },
];

export const mountRush: MountFn = (root, ctx, rawParams?: BattleParams) => {
  root.classList.add('sc-rush');

  const params: BattleParams = rawParams || {
    listId: 'demo',
    listName: '冀教版演示',
    words: [
      { en: 'apple', zh: '苹果' },
      { en: 'book', zh: '书' },
      { en: 'school', zh: '学校' },
      { en: 'friend', zh: '朋友' },
    ],
    config: { ...ctx.settings.config },
    chars: { ...ctx.settings.chars },
    names: { ...ctx.settings.names },
  };

  const hero = CHARACTERS[params.chars.p1];
  const heroName = (params.names.p1 || '').trim() || hero.nameZh;
  const rng = mulberry32(Date.now() ^ 0x51a7);
  const deck = new QuestionDeck(params.words, params.config.mode, rng);

  let lives = 5;
  const maxLives = 5;
  let waveIndex = 0;
  let bossHp = 300;
  let bossShields = 3;
  let combo = 0;
  let maxCombo = 0;
  let score = 0;
  let correctCount = 0;
  let totalAnswered = 0;
  let finished = false;
  let locked = false;
  let qId = 0;
  const startedAt = Date.now();
  const missedWords: WordEntry[] = [];
  const missedKeys = new Set<string>();
  const reviewQueue: WordEntry[] = [];

  const timeLimitSec = params.config.timePerQuestion > 0 ? params.config.timePerQuestion : 0;
  let questionDeadline = 0;
  let timerHandle = 0;
  let nextHandle = 0;

  // Top bar
  const heartsEl = h('div', { class: 'rush-hearts' });
  const stageEl = h('div', { class: 'rush-stage-pill' });
  const scoreEl = h('div', { class: 'rush-score-pill' });
  const quitBtn = h('button', { class: 'btn btn-ghost btn-sm', type: 'button' }, '切换模式');
  onTap(quitBtn, () => {
    ctx.audio.play('tap');
    ctx.go('home');
  });

  root.appendChild(
    h('div', { class: 'rush-topbar' },
      h('div', { class: 'rush-top-left' },
        heartsEl,
        h('div', { class: 'rush-book-tag' }, params.listName),
      ),
      h('div', { class: 'rush-top-right' },
        stageEl,
        scoreEl,
        quitBtn,
      ),
    ),
  );

  // 跑酷森林大舞台
  const heroImg = h('img', {
    class: 'rush-hero-img',
    src: hero.idle,
    alt: heroName,
    draggable: 'false',
  });
  heroImg.style.filter = 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.35))';
  const heroBox = h('div', { class: 'rush-actor rush-hero' },
    heroImg,
    h('div', { class: 'rush-actor-name' }, heroName),
  );

  const monsterSprite = h('div', { class: 'rush-monster-sprite' }, '👾');
  const monsterShieldsEl = h('div', { class: 'rush-shields' });
  const monsterHpFill = h('div', { class: 'rush-hp-fill' });
  const monsterNameEl = h('div', { class: 'rush-actor-name' }, '');
  const monsterBox = h('div', { class: 'rush-monster-box' },
    monsterShieldsEl,
    monsterSprite,
    h('div', { class: 'rush-hp-wrap' }, monsterHpFill),
    monsterNameEl,
  );

  const comboBurstEl = h('div', { class: 'rush-combo-burst' }, '');
  const soloState = params.chars.p1 === 'frost' || params.chars.p1 === 'titan' ? 'solo-haoyu' : 'solo-yixuan';
  const companion = createVideoCompanion('mini', soloState);

  const arenaEl = h('div', { class: 'rush-arena' },
    h('div', { class: 'rush-clouds' }, '☁️ ☁️ ☁️ ☁️ ☁️ ☁️'),
    h('div', { class: 'rush-mountains' }),
    h('div', { class: 'rush-trees' }, '🌲 🌳 🌲 🌳 🌲 🌳 🌲 🌳'),
    h('div', { class: 'rush-ground' }),
    companion.el,
    heroBox,
    monsterBox,
    comboBurstEl,
  );
  root.appendChild(arenaEl);

  // 中间格子进度条
  const progressStrip = h('div', { class: 'rush-progress-strip' });
  root.appendChild(progressStrip);

  // 底部答题区：左词卡 + 右四选一
  const timerFill = h('div', { class: 'rush-timer-fill' });
  const promptEl = h('div', { class: 'rush-prompt-text' }, '');
  const wordCard = h('button', { class: 'rush-word-card', type: 'button', title: '点击朗读单词' },
    promptEl,
    h('div', { class: 'rush-speak-hint' }, '(( 🔊 点此发音 ))'),
  );
  onTap(wordCard, () => {
    speakWord(currentQ.word.en, ctx.settings.muted);
    companion.setState('speak', `读一读：${currentQ.word.en}`, 2000);
  });

  const optionsEl = h('div', { class: 'rush-options' });

  root.appendChild(
    h('div', { class: 'rush-quiz' },
      h('div', { class: 'rush-timer-bar' }, timerFill),
      h('div', { class: 'rush-deck-row' },
        wordCard,
        optionsEl,
      ),
    ),
  );

  const floatDmg = (text: string, color = '#fde047') => {
    const el = h('div', { class: 'rush-float-dmg' }, text);
    el.style.color = color;
    arenaEl.appendChild(el);
    window.setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 680);
  };

  const renderHud = () => {
    heartsEl.innerHTML = '';
    for (let i = 0; i < maxLives; i++) {
      heartsEl.appendChild(
        h('span', { class: i < lives ? '' : 'rush-heart-lost' }, '❤️'),
      );
    }
    const wave = WAVES[Math.min(waveIndex, WAVES.length - 1)];
    stageEl.textContent = wave.isBoss
      ? '最终 BOSS 战'
      : `第 ${waveIndex + 1} / ${WAVES.length} 关`;
    scoreEl.textContent = `${score} 分`;
    comboBurstEl.textContent = combo >= 2 ? `x${combo}` : '';

    monsterSprite.textContent = wave.emoji;
    monsterNameEl.textContent = wave.name;
    monsterBox.classList.toggle('is-boss', wave.isBoss);
    monsterShieldsEl.innerHTML = '';
    if (wave.isBoss) {
      for (let s = 0; s < bossShields; s++) {
        monsterShieldsEl.appendChild(h('span', {}, '🛡️'));
      }
      monsterHpFill.style.width = Math.max(0, Math.round((bossHp / wave.maxHp) * 100)) + '%';
    } else {
      monsterHpFill.style.width = '100%';
    }

    progressStrip.innerHTML = '';
    for (let i = 0; i < WAVES.length; i++) {
      const cls = ['rush-prog-cell'];
      let txt = String(i + 1);
      if (i < waveIndex) {
        cls.push('is-done');
        txt = '✓';
      } else if (i === waveIndex) {
        cls.push('is-current');
      } else if (WAVES[i].isBoss) {
        cls.push('is-boss');
        txt = '👹';
      }
      progressStrip.appendChild(h('div', { class: cls.join(' ') }, txt));
    }
  };

  let currentQ = deck.next(undefined, ++qId);
  let optionButtons: HTMLButtonElement[] = [];

  const showResult = (won: boolean) => {
    finished = true;
    if (timerHandle) window.clearInterval(timerHandle);
    if (nextHandle) window.clearTimeout(nextHandle);
    const acc = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
    const sec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    let rank = 'C';
    if (won) {
      if (acc >= 95 && lives >= 4) rank = 'SSS';
      else if (acc >= 85) rank = 'S';
      else if (acc >= 70) rank = 'A';
      else rank = 'B';
    }

    ctx.audio.play(won ? 'ko' : 'wrong');
    const winCompanion = createVideoCompanion('victory');
    winCompanion.setState(won ? 'victory' : 'encourage', won ? '耶！打败大魔王啦！' : '别气馁，再来一局！');

    const missNode = missedWords.length === 0
      ? h('div', { style: 'color:#4ade80;font-size:24px;margin-top:8px;' }, '本局全对，零失误通关！')
      : h('div', { class: 'rush-miss-list' },
          ...missedWords.map((w) =>
            h('div', {},
              h('span', { style: 'color:#fde047;font-weight:700;' }, w.en),
              ' — ',
              h('span', { style: 'color:#cbd5e1;' }, w.zh),
            ),
          ),
        );

    const retryMissBtn = missedWords.length >= 4
      ? h('button', { class: 'btn btn-primary', type: 'button' }, '只练错词')
      : null;
    if (retryMissBtn) {
      onTap(retryMissBtn, () => {
        ctx.audio.play('tap');
        winCompanion.destroy();
        ctx.go('rush', {
          ...params,
          listName: `${params.listName} · 错词巩固`,
          words: [...missedWords],
        });
      });
    }

    const againBtn = h('button', { class: 'btn btn-primary', type: 'button' }, '再来一局');
    onTap(againBtn, () => {
      ctx.audio.play('tap');
      winCompanion.destroy();
      ctx.go('rush', params);
    });
    const homeBtn = h('button', { class: 'btn btn-ghost', type: 'button' }, '切换模式');
    onTap(homeBtn, () => {
      ctx.audio.play('tap');
      winCompanion.destroy();
      ctx.go('home');
    });

    root.appendChild(
      h('div', { class: 'rush-result-overlay' },
        h('div', { class: 'rush-result-card' },
          h('div', { class: 'rush-result-head' },
            h('div', { class: 'rush-result-title' }, won ? '闯关成功！击败词汇魔王' : '体力耗尽，继续加油！'),
            h('div', { class: 'rush-rank' }, rank),
          ),
          h('div', { style: 'display:flex;justify-content:center;' }, winCompanion.el),
          h('div', { class: 'rush-stats-row' },
            h('div', { class: 'rush-stat-box' },
              h('div', { class: 'rush-stat-val' }, `${acc}%`),
              h('div', { class: 'rush-stat-lab' }, '正确率'),
            ),
            h('div', { class: 'rush-stat-box' },
              h('div', { class: 'rush-stat-val' }, `${maxCombo}`),
              h('div', { class: 'rush-stat-lab' }, '最高连击'),
            ),
            h('div', { class: 'rush-stat-box' },
              h('div', { class: 'rush-stat-val' }, `${score}`),
              h('div', { class: 'rush-stat-lab' }, '总得分'),
            ),
            h('div', { class: 'rush-stat-box' },
              h('div', { class: 'rush-stat-val' }, `${sec}s`),
              h('div', { class: 'rush-stat-lab' }, '用时'),
            ),
          ),
          h('div', { class: 'rush-miss-box' },
            h('div', { style: 'font-size:24px;font-weight:800;color:#f8fafc;' }, `本局错词本（${missedWords.length} 个）`),
            missNode,
          ),
          h('div', { class: 'rush-result-actions' },
            homeBtn,
            retryMissBtn,
            againBtn,
          ),
        ),
      ),
    );
  };

  const handleAnswer = (chosenIndex: number) => {
    if (locked || finished) return;
    locked = true;
    if (timerHandle) window.clearInterval(timerHandle);

    totalAnswered += 1;
    const isCorrect = chosenIndex === currentQ.answerIndex;

    if (chosenIndex >= 0 && optionButtons[chosenIndex]) {
      optionButtons[chosenIndex].classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    }
    if (!isCorrect && optionButtons[currentQ.answerIndex]) {
      optionButtons[currentQ.answerIndex].classList.add('is-correct');
    }

    if (isCorrect) {
      correctCount += 1;
      combo += 1;
      if (combo > maxCombo) maxCombo = combo;
      const dmg = 100 + Math.min(combo - 1, 5) * 25;
      score += dmg;

      ctx.audio.play(combo >= 3 ? 'hit3' : combo === 2 ? 'hit2' : 'hit1');
      speakWord(currentQ.word.en, ctx.settings.muted);
      companion.setState('correct', combo >= 2 ? `漂亮！${combo} 连击！` : '答对啦！出招！', 1800);
      heroImg.src = hero.attack;
      heroBox.classList.add('is-attack');
      monsterBox.classList.add('is-hit');
      floatDmg(combo >= 2 ? `-${dmg} 连击x${combo}!` : `-${dmg}`);

      window.setTimeout(() => {
        heroImg.src = hero.idle;
        heroBox.classList.remove('is-attack');
        monsterBox.classList.remove('is-hit');
      }, 240);

      const wave = WAVES[waveIndex];
      if (wave.isBoss) {
        bossShields = Math.max(0, bossShields - 1);
        bossHp = Math.max(0, bossHp - 100);
        renderHud();
        if (bossHp <= 0) {
          nextHandle = window.setTimeout(() => showResult(true), 520);
          return;
        }
      } else {
        monsterHpFill.style.width = '0%';
        waveIndex += 1;
      }
    } else {
      combo = 0;
      lives = Math.max(0, lives - 1);
      ctx.audio.play('wrong');
      speakWord(currentQ.word.en, ctx.settings.muted);
      companion.setState('encourage', `记住：${currentQ.word.en}`, 2200);
      heroBox.classList.add('is-hurt');
      floatDmg(chosenIndex === -1 ? '超时! -1❤️' : '答错! -1❤️', '#f87171');
      window.setTimeout(() => heroBox.classList.remove('is-hurt'), 260);

      if (!missedKeys.has(currentQ.word.en)) {
        missedKeys.add(currentQ.word.en);
        missedWords.push(currentQ.word);
        reviewQueue.push(currentQ.word);
      }
      recordMistake('rush', currentQ.word.en, currentQ.word.zh);
      renderHud();
      if (lives <= 0) {
        nextHandle = window.setTimeout(() => showResult(false), 680);
        return;
      }
    }

    nextHandle = window.setTimeout(() => {
      loadNextQuestion();
    }, isCorrect ? 480 : 1050);
  };

  const loadNextQuestion = () => {
    if (finished) return;
    locked = false;
    const wave = WAVES[Math.min(waveIndex, WAVES.length - 1)];
    if (wave.isBoss && reviewQueue.length > 0 && params.words.length >= 4) {
      const reviewWord = reviewQueue.shift()!;
      const subPool = [reviewWord, ...params.words.filter((w) => w.en !== reviewWord.en).slice(0, 6)];
      const reviewDeck = new QuestionDeck(subPool, params.config.mode, rng);
      currentQ = reviewDeck.next(undefined, ++qId);
    } else {
      currentQ = deck.next(currentQ.word.en, ++qId);
    }

    renderHud();
    promptEl.textContent = currentQ.prompt;
    if (currentQ.mode === 'en2zh') {
      speakWord(currentQ.word.en, ctx.settings.muted);
      companion.setState('speak', `听发音：${currentQ.word.en}`, 2000);
    } else {
      companion.setState('guide', '选出对应的英文单词！', 2000);
    }
    optionsEl.innerHTML = '';
    optionButtons = [];

    for (let i = 0; i < currentQ.options.length; i++) {
      const idx = i;
      const btn = h('button', { class: 'rush-opt', type: 'button' },
        h('span', { class: 'rush-opt-idx' }, String(idx + 1)),
        h('span', {}, currentQ.options[idx]),
      ) as HTMLButtonElement;
      onTap(btn, () => handleAnswer(idx));
      optionButtons.push(btn);
      optionsEl.appendChild(btn);
    }

    if (timerHandle) window.clearInterval(timerHandle);
    if (timeLimitSec > 0) {
      const totalMs = timeLimitSec * 1000;
      questionDeadline = Date.now() + totalMs;
      timerFill.style.width = '100%';
      timerHandle = window.setInterval(() => {
        const left = Math.max(0, questionDeadline - Date.now());
        timerFill.style.width = Math.round((left / totalMs) * 100) + '%';
        if (left <= 0) {
          handleAnswer(-1);
        }
      }, 60);
    } else {
      timerFill.style.width = '100%';
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key >= '1' && e.key <= '4') {
      handleAnswer(Number(e.key) - 1);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  ctx.audio.startBgm('action');
  ctx.audio.startAmbience('forest');
  loadNextQuestion();

  return () => {
    companion.destroy();
    ctx.audio.stopBgm();
    ctx.audio.stopAmbience();
    if (timerHandle) window.clearInterval(timerHandle);
    if (nextHandle) window.clearTimeout(nextHandle);
    window.removeEventListener('keydown', onKeyDown);
  };
};
