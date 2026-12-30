import { GameRuntime, WordItem } from '../types';
import { calcStars, escapeHtml, pickRandom, shuffle } from '../utils/helpers';

interface Question {
  target: WordItem;
  options: WordItem[];
}

export function mountPkGame(root: HTMLElement, rt: GameRuntime): () => void {
  let mode: 'ai' | 'pvp' = 'ai';
  let p1Hp = 100;
  let p2Hp = 100;
  let p1Combo = 0;
  let p2Combo = 0;
  let p1Correct = 0;
  let totalAnswered = 0;
  let q1: Question = makeQuestion();
  let q2: Question = makeQuestion();
  let aiTimer: number | null = null;
  let ended = false;

  function makeQuestion(): Question {
    const target = rt.words[Math.floor(Math.random() * rt.words.length)];
    const distractors = pickRandom(rt.words, 3, target);
    return { target, options: shuffle([target, ...distractors]) };
  }

  function startAiLoop() {
    stopAiLoop();
    if (mode !== 'ai') return;
    aiTimer = window.setInterval(() => {
      if (ended) return;
      // AI 约 72% 正确率自动攻击 P1
      const hit = Math.random() < 0.72;
      if (hit) {
        p2Combo += 1;
        const dmg = 12 + Math.min(p2Combo, 3) * 3;
        p1Hp = Math.max(0, p1Hp - dmg);
        rt.sfx.wrong();
      } else {
        p2Combo = 0;
      }
      q2 = makeQuestion();
      checkEnd();
      render();
    }, 2600);
  }

  function stopAiLoop() {
    if (aiTimer !== null) {
      clearInterval(aiTimer);
      aiTimer = null;
    }
  }

  function resetMatch(newMode: 'ai' | 'pvp') {
    mode = newMode;
    p1Hp = 100;
    p2Hp = 100;
    p1Combo = 0;
    p2Combo = 0;
    p1Correct = 0;
    totalAnswered = 0;
    ended = false;
    q1 = makeQuestion();
    q2 = makeQuestion();
    startAiLoop();
    render();
  }

  function checkEnd() {
    if (ended) return;
    if (p1Hp <= 0 || p2Hp <= 0) {
      ended = true;
      stopAiLoop();
      const p1Win = p2Hp <= 0;
      const score = p1Correct * 15 + (p1Win ? 50 : 10);
      rt.finish({
        gameId: 'pk',
        score,
        stars: p1Win ? calcStars(p1Correct, Math.max(1, totalAnswered)) : 1,
        correctCount: p1Correct,
        totalCount: Math.max(1, totalAnswered),
        summary:
          mode === 'ai'
            ? p1Win
              ? `恭喜击败智能对手！共答对 ${p1Correct} 题。`
              : `遗憾落败，再接再厉！本局答对 ${p1Correct} 题。`
            : p1Win
              ? `左方 P1 获胜！共答对 ${p1Correct} 题。`
              : `右方 P2 获胜！精彩对决！`,
      });
    }
  }

  function handleAnswer(player: 1 | 2, wordId: string) {
    if (ended) return;
    if (player === 2 && mode === 'ai') return;

    const q = player === 1 ? q1 : q2;
    const isCorrect = wordId === q.target.id;
    if (player === 1) totalAnswered += 1;

    if (isCorrect) {
      rt.sfx.correct();
      rt.speak(q.target.word);
      if (player === 1) {
        p1Correct += 1;
        p1Combo += 1;
        const dmg = 14 + Math.min(p1Combo, 4) * 3;
        p2Hp = Math.max(0, p2Hp - dmg);
        q1 = makeQuestion();
      } else {
        p2Combo += 1;
        const dmg = 14 + Math.min(p2Combo, 4) * 3;
        p1Hp = Math.max(0, p1Hp - dmg);
        q2 = makeQuestion();
      }
    } else {
      rt.sfx.wrong();
      if (player === 1) {
        p1Combo = 0;
        p1Hp = Math.max(0, p1Hp - 6);
        q1 = makeQuestion();
      } else {
        p2Combo = 0;
        p2Hp = Math.max(0, p2Hp - 6);
        q2 = makeQuestion();
      }
    }

    checkEnd();
    render();
  }

  function render() {
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">⚡ 单词PK</div>
          <div class="game-hud">
            <button class="btn ${mode === 'ai' ? 'btn-primary' : 'btn-ghost'}" id="mode-ai" style="padding:6px 12px;font-size:13px">单人打AI</button>
            <button class="btn ${mode === 'pvp' ? 'btn-primary' : 'btn-ghost'}" id="mode-pvp" style="padding:6px 12px;font-size:13px">双人同屏PK</button>
          </div>
        </div>
        <div class="game-stage">
          <div class="pk-arena">
            <div class="pk-side p1">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>🔵 玩家 P1 ${p1Combo > 1 ? `🔥${p1Combo}连击` : ''}</strong>
                <b>HP ${p1Hp}/100</b>
              </div>
              <div class="hp-bar"><div class="hp-fill" style="width:${p1Hp}%"></div></div>
              <div style="text-align:center;padding:12px 0">
                <button class="pk-word-speak" data-speak-p="1" type="button" style="background:none;border:none;cursor:pointer;font-size:30px;font-weight:800;color:#1d4ed8">${escapeHtml(q1.target.word)} 🔊</button>
                <div style="font-size:13px;color:#64748b">${escapeHtml(q1.target.phonetic || '')}</div>
              </div>
              <div class="pk-options">
                ${q1.options
                  .map(
                    (o) => `<button class="opt-btn" data-p="1" data-id="${o.id}">${escapeHtml(o.meaning)}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="pk-side p2">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>🟣 ${mode === 'ai' ? '🤖 智能对手' : '玩家 P2'} ${p2Combo > 1 ? `🔥${p2Combo}连击` : ''}</strong>
                <b>HP ${p2Hp}/100</b>
              </div>
              <div class="hp-bar"><div class="hp-fill" style="width:${p2Hp}%"></div></div>
              <div style="text-align:center;padding:12px 0">
                <button class="pk-word-speak" data-speak-p="2" type="button" style="background:none;border:none;cursor:pointer;font-size:30px;font-weight:800;color:#7c3aed">${escapeHtml(q2.target.word)} 🔊</button>
                <div style="font-size:13px;color:#64748b">${mode === 'ai' ? 'AI 正在思考作答中...' : escapeHtml(q2.target.phonetic || '')}</div>
              </div>
              <div class="pk-options">
                ${q2.options
                  .map(
                    (o) =>
                      `<button class="opt-btn" data-p="2" data-id="${o.id}" ${mode === 'ai' ? 'disabled style="opacity:0.65;cursor:default"' : ''}>${escapeHtml(o.meaning)}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-exit')?.addEventListener('click', () => {
      rt.sfx.click();
      rt.exit();
    });
    root.querySelector('#mode-ai')?.addEventListener('click', () => {
      rt.sfx.click();
      resetMatch('ai');
    });
    root.querySelector('#mode-pvp')?.addEventListener('click', () => {
      rt.sfx.click();
      resetMatch('pvp');
    });
    root.querySelectorAll<HTMLButtonElement>('.pk-word-speak').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = Number(btn.dataset.speakP) as 1 | 2;
        rt.speak(p === 1 ? q1.target.word : q2.target.word);
      });
    });
    root.querySelectorAll<HTMLButtonElement>('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = Number(btn.dataset.p) as 1 | 2;
        handleAnswer(p, btn.dataset.id || '');
      });
    });
  }

  startAiLoop();
  render();

  return () => {
    stopAiLoop();
  };
}
