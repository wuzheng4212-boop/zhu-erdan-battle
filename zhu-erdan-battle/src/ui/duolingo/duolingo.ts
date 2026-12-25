import type { MountFn } from '../../app';
import { speakWord } from '../../audio/speech';
import { recordMistake, type GameModeKey } from '../../core/mistakes';
import { mulberry32, shuffle } from '../../core/rng';
import type { WordEntry } from '../../core/types';
import { CLASSIC_UNITS, getJijiaoUnits, type DuoUnit } from '../../data/duolingo';
import { h, onTap } from '../common/dom';
import { createVideoCompanion } from '../common/videoCompanion';

export interface DuolingoParams {
  variant: 'classic' | 'jijiao';
  customMistakeWords?: WordEntry[];
  title?: string;
}

type DuoQuestionKind = 'en2zh' | 'zh2en' | 'spell';

interface DuoQuestion {
  word: WordEntry;
  kind: DuoQuestionKind;
  options: string[];
  answerIndex: number;
  tiles: string[];
}

function buildLessonQuestions(words: WordEntry[], seed: number): DuoQuestion[] {
  const rng = mulberry32(seed);
  const picked = shuffle(words, rng).slice(0, Math.min(10, words.length));
  const kinds: DuoQuestionKind[] = ['en2zh', 'zh2en', 'spell'];
  return picked.map((word, idx) => {
    const canSpell = /^[A-Za-z][A-Za-z ]{1,14}$/.test(word.en) && !word.en.includes(' ');
    let kind = kinds[idx % 3];
    if (kind === 'spell' && !canSpell) kind = idx % 2 === 0 ? 'en2zh' : 'zh2en';

    const others = shuffle(
      words.filter((w) => w.en.toLowerCase() !== word.en.toLowerCase()),
      rng,
    ).slice(0, 3);
    const pool = shuffle([word, ...others], rng);

    if (kind === 'en2zh') {
      return {
        word,
        kind,
        options: pool.map((p) => p.zh),
        answerIndex: pool.findIndex((p) => p.en === word.en),
        tiles: [],
      };
    }
    if (kind === 'zh2en') {
      return {
        word,
        kind,
        options: pool.map((p) => p.en),
        answerIndex: pool.findIndex((p) => p.en === word.en),
        tiles: [],
      };
    }
    return {
      word,
      kind: 'spell',
      options: [],
      answerIndex: 0,
      tiles: shuffle(word.en.split(''), rng),
    };
  });
}

export const mountDuolingo: MountFn = (root, ctx, rawParams?: DuolingoParams) => {
  const variant: 'classic' | 'jijiao' = rawParams?.variant === 'classic' ? 'classic' : 'jijiao';
  const modeKey: GameModeKey = variant === 'classic' ? 'duo-classic' : 'duo-jijiao';
  root.classList.add('sc-duo');

  let gradeFilter: 'all' | '小学' | '初中' = 'all';
  const allUnits: DuoUnit[] = variant === 'classic' ? CLASSIC_UNITS : getJijiaoUnits();

  const renderPath = () => {
    root.innerHTML = '';

    const backBtn = h('button', { class: 'duo-btn-outline', type: 'button' }, '← 切换模式');
    onTap(backBtn, () => {
      ctx.audio.play('tap');
      ctx.go('home');
    });

    const mistakeBtn = h('button', { class: 'duo-btn-outline', type: 'button' }, '📕 本模式错词本');
    onTap(mistakeBtn, () => {
      ctx.audio.play('tap');
      ctx.go('mistakes');
    });

    const topbar = h('div', { class: 'duo-topbar' },
      h('div', { class: 'duo-brand' },
        '🦉',
        variant === 'classic' ? '多邻国 · 原版课程' : '多邻国 · 冀教版（小学/初中）',
      ),
      h('div', { class: 'duo-top-actions' }, mistakeBtn, backBtn),
    );

    const pathWrap = h('div', { class: 'duo-path-wrap' });

    if (variant === 'jijiao') {
      const filterRow = h('div', { class: 'duo-filter-row' });
      for (const f of ['all', '小学', '初中'] as const) {
        const chip = h(
          'button',
          { class: `duo-filter-chip${gradeFilter === f ? ' is-active' : ''}`, type: 'button' },
          f === 'all' ? '全部学段' : f,
        );
        onTap(chip, () => {
          ctx.audio.play('tap');
          gradeFilter = f;
          renderPath();
        });
        filterRow.appendChild(chip);
      }
      pathWrap.appendChild(filterRow);
    }

    const shownUnits = allUnits.filter((u) => gradeFilter === 'all' || u.gradeTag === gradeFilter);
    const grid = h('div', { class: 'duo-unit-grid' });
    for (const unit of shownUnits) {
      const startBtn = h('button', { class: 'duo-btn-green', type: 'button' }, '开始学习');
      onTap(startBtn, () => {
        ctx.audio.play('tap');
        startLesson(unit.title, unit.words);
      });
      grid.appendChild(
        h('div', { class: 'duo-unit-card' },
          h('div', { class: 'duo-unit-badge' }, unit.gradeTag),
          h('div', { class: 'duo-unit-title' }, unit.title),
          h('div', { class: 'duo-unit-sub' }, unit.subtitle),
          startBtn,
        ),
      );
    }
    pathWrap.appendChild(grid);

    root.appendChild(topbar);
    root.appendChild(pathWrap);
  };

  const startLesson = (lessonTitle: string, words: WordEntry[]) => {
    const queue = buildLessonQuestions(words, Date.now());
    const initialTotal = queue.length;
    let doneUnique = 0;
    let lives = 5;
    let qIdx = 0;
    let selectedIdx: number | null = null;
    let chosenTileIndices: number[] = [];
    let checkedState: 'pending' | 'correct' | 'wrong' = 'pending';
    const sessionMistakes: WordEntry[] = [];
    const sessionMistakeKeys = new Set<string>();
    const correctedWords = new Set<string>();
    const companion = createVideoCompanion('card');

    const renderQuestion = () => {
      root.innerHTML = '';
      if (qIdx >= queue.length) {
        companion.destroy();
        renderComplete(true);
        return;
      }
      const q = queue[qIdx];
      selectedIdx = null;
      chosenTileIndices = [];
      checkedState = 'pending';

      const exitBtn = h('button', { class: 'duo-btn-outline', type: 'button' }, '✕ 退出');
      onTap(exitBtn, () => {
        ctx.audio.play('tap');
        companion.destroy();
        if (rawParams?.customMistakeWords) ctx.go('mistakes');
        else renderPath();
      });

      const pct = Math.min(100, Math.round((doneUnique / initialTotal) * 100));
      const progFill = h('div', { class: 'duo-progress-fill' });
      progFill.style.width = pct + '%';

      const lessonTop = h('div', { class: 'duo-lesson-top' },
        exitBtn,
        h('div', { class: 'duo-progress-track' }, progFill),
        h('div', { class: 'duo-hearts' }, `❤️ ${lives}`),
      );

      const typeLabel =
        q.kind === 'en2zh'
          ? '选择正确的中文意思'
          : q.kind === 'zh2en'
            ? '听音并选出对应的英文'
            : '点击字母拼出正确的英文单词';

      const promptText = q.kind === 'en2zh' ? q.word.en : q.word.zh;
      const bubbleBtn = h('button', { class: 'duo-bubble', type: 'button' },
        h('span', {}, q.kind === 'en2zh' ? `🔊 ${promptText}` : `💬 ${promptText}`),
      );
      onTap(bubbleBtn, () => {
        speakWord(q.word.en, ctx.settings.muted);
        companion.setState('speak', `跟我读：${q.word.en}`, 2200);
      });
      if (q.kind === 'en2zh') {
        speakWord(q.word.en, ctx.settings.muted);
        companion.setState('speak', `听一听：${q.word.en}`, 2400);
      } else {
        companion.setState('guide', '指一指，找出正确答案！', 2400);
      }

      const body = h('div', { class: 'duo-lesson-body' },
        h('div', { class: 'duo-q-type' }, `${lessonTitle} · ${typeLabel}`),
        h('div', { class: 'duo-q-bubble-row' },
          companion.el,
          bubbleBtn,
        ),
      );

      const checkBtn = h('button', { class: 'duo-btn-green', type: 'button', disabled: 'true' }, '检查') as HTMLButtonElement;
      const feedbackMsg = h('div', { class: 'duo-feedback-msg' }, '请先作答');
      const footer = h('div', { class: 'duo-footer' }, feedbackMsg, checkBtn);

      const optionEls: HTMLElement[] = [];

      if (q.kind === 'en2zh' || q.kind === 'zh2en') {
        const optsGrid = h('div', { class: 'duo-options' });
        q.options.forEach((opt, i) => {
          const btn = h('button', { class: 'duo-opt', type: 'button' },
            h('span', { class: 'duo-opt-num' }, String(i + 1)),
            h('span', {}, opt),
          );
          onTap(btn, () => {
            if (checkedState !== 'pending') return;
            ctx.audio.play('tap');
            selectedIdx = i;
            optionEls.forEach((el, k) => el.classList.toggle('is-selected', k === i));
            checkBtn.disabled = false;
          });
          optionEls.push(btn);
          optsGrid.appendChild(btn);
        });
        body.appendChild(optsGrid);
      } else {
        const answerBar = h('div', { class: 'duo-spell-answer' });
        const bankBar = h('div', { class: 'duo-spell-bank' });

        const renderSpell = () => {
          answerBar.innerHTML = '';
          bankBar.innerHTML = '';
          chosenTileIndices.forEach((tileIdx, pos) => {
            const ansTile = h('button', { class: 'duo-tile', type: 'button' }, q.tiles[tileIdx]);
            onTap(ansTile, () => {
              if (checkedState !== 'pending') return;
              chosenTileIndices.splice(pos, 1);
              renderSpell();
            });
            answerBar.appendChild(ansTile);
          });
          q.tiles.forEach((ch, tileIdx) => {
            const used = chosenTileIndices.includes(tileIdx);
            const tileBtn = h('button', { class: 'duo-tile', type: 'button', ...(used ? { disabled: 'true' } : {}) }, ch);
            onTap(tileBtn, () => {
              if (checkedState !== 'pending' || used) return;
              ctx.audio.play('tap');
              chosenTileIndices.push(tileIdx);
              renderSpell();
            });
            bankBar.appendChild(tileBtn);
          });
          checkBtn.disabled = chosenTileIndices.length === 0;
        };

        renderSpell();
        body.appendChild(answerBar);
        body.appendChild(bankBar);
      }

      onTap(checkBtn, () => {
        if (checkedState === 'pending') {
          let isRight = false;
          if (q.kind === 'en2zh' || q.kind === 'zh2en') {
            isRight = selectedIdx === q.answerIndex;
            optionEls.forEach((el, k) => {
              el.classList.remove('is-selected');
              if (k === q.answerIndex) el.classList.add('is-correct');
              else if (k === selectedIdx && !isRight) el.classList.add('is-wrong');
            });
          } else {
            const typed = chosenTileIndices.map((idx) => q.tiles[idx]).join('').toLowerCase();
            isRight = typed === q.word.en.toLowerCase();
          }

          speakWord(q.word.en, ctx.settings.muted);
          if (isRight) {
            checkedState = 'correct';
            ctx.audio.play('correct');
            companion.setState('correct', `太棒了！${q.word.en} 答对啦！`);
            if (!correctedWords.has(q.word.en)) {
              correctedWords.add(q.word.en);
              doneUnique += 1;
            }
            footer.classList.add('is-correct');
            feedbackMsg.textContent = `✓ 太棒了！${q.word.en} — ${q.word.zh}`;
            checkBtn.textContent = '继续';
          } else {
            checkedState = 'wrong';
            lives = Math.max(0, lives - 1);
            ctx.audio.play('wrong');
            companion.setState('encourage', `别灰心！记住：${q.word.en}`);
            recordMistake(modeKey, q.word.en, q.word.zh);
            if (!sessionMistakeKeys.has(q.word.en)) {
              sessionMistakeKeys.add(q.word.en);
              sessionMistakes.push(q.word);
            }
            // 多邻国经典纠错闭环：答错的题追加到本课末尾重做
            queue.push(q);
            footer.classList.add('is-wrong');
            feedbackMsg.textContent = `✕ 正确答案：${q.word.en}（${q.word.zh}）`;
            checkBtn.textContent = lives <= 0 ? '查看结果' : '继续（稍后重做纠正）';
          }
        } else {
          if (lives <= 0) {
            companion.destroy();
            renderComplete(false);
          } else {
            qIdx += 1;
            renderQuestion();
          }
        }
      });

      root.appendChild(lessonTop);
      root.appendChild(body);
      root.appendChild(footer);
    };

    const renderComplete = (won: boolean) => {
      root.innerHTML = '';
      ctx.audio.play(won ? 'victory' : 'wrong');
      const winCompanion = createVideoCompanion('victory');
      winCompanion.setState(won ? 'victory' : 'encourage', won ? '耶！本课全部通关啦！' : '加油！再复习一次就能过关！');

      const againBtn = h('button', { class: 'duo-btn-green', type: 'button' }, won ? '继续下一课' : '重新挑战本课');
      onTap(againBtn, () => {
        ctx.audio.play('tap');
        winCompanion.destroy();
        if (rawParams?.customMistakeWords) startLesson(lessonTitle, words);
        else renderPath();
      });

      const mkBtn = h('button', { class: 'duo-btn-outline', type: 'button' }, '📕 查看错词本');
      onTap(mkBtn, () => {
        ctx.audio.play('tap');
        winCompanion.destroy();
        ctx.go('mistakes');
      });

      const missItems = sessionMistakes.length
        ? sessionMistakes.map((m) => h('div', { style: 'font-size:24px;padding:6px 0;' }, `${m.en} — ${m.zh}`))
        : [h('div', { style: 'font-size:24px;color:#15803d;' }, '本课全对，零错题！')];

      root.appendChild(
        h('div', { class: 'duo-lesson-body', style: 'justify-content:center;gap:18px;' },
          winCompanion.el,
          h('div', { style: 'font-size:44px;font-weight:900;' }, won ? '🎉 本课通关！错题已全部纠正' : '💔 红心已用完，下次再战！'),
          h('div', { style: 'font-size:26px;color:#475569;' }, `完成词数：${doneUnique} / ${initialTotal} · 本课错词已自动同步至错词本`),
          h('div', { style: 'background:#fff;border:2px solid #e2e8f0;border-radius:20px;padding:20px 32px;min-width:620px;max-height:280px;overflow-y:auto;' },
            h('div', { style: 'font-size:24px;font-weight:900;margin-bottom:8px;' }, `本课错词记录（${sessionMistakes.length}）`),
            ...missItems,
          ),
          h('div', { style: 'display:flex;gap:18px;' }, mkBtn, againBtn),
        ),
      );
    };

    renderQuestion();
  };

  if (rawParams?.customMistakeWords?.length) {
    startLesson(rawParams.title || '错词巩固练习', rawParams.customMistakeWords);
  } else {
    renderPath();
  }
};
