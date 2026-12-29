import { GameRuntime, WordItem } from '../types';
import { calcStars, escapeHtml, pickRandom, shuffle } from '../utils/helpers';

interface HoleState {
  word: WordItem | null;
  up: boolean;
}

export function mountWhackGame(root: HTMLElement, rt: GameRuntime): () => void {
  const totalRounds = 10;
  let round = 0;
  let score = 0;
  let correctCount = 0;
  let target: WordItem = rt.words[0];
  let holes: HoleState[] = Array.from({ length: 9 }, () => ({ word: null, up: false }));
  let roundTimer: number | null = null;
  let ended = false;

  function nextRound() {
    if (ended) return;
    if (round >= totalRounds) {
      ended = true;
      rt.finish({
        gameId: 'whack',
        score,
        stars: calcStars(correctCount, totalRounds),
        correctCount,
        totalCount: totalRounds,
        summary: `打地鼠结束！共精准敲中 ${correctCount}/${totalRounds} 只目标词地鼠！`,
      });
      return;
    }

    round += 1;
    target = rt.words[Math.floor(Math.random() * rt.words.length)];
    rt.speak(target.word);

    const distractors = pickRandom(rt.words, 3, target);
    const chosen = shuffle([target, ...distractors]);
    const holeIndices = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, chosen.length);

    holes = Array.from({ length: 9 }, () => ({ word: null, up: false }));
    holeIndices.forEach((hIdx, i) => {
      holes[hIdx] = { word: chosen[i], up: true };
    });
    render();

    if (roundTimer !== null) clearTimeout(roundTimer);
    roundTimer = window.setTimeout(() => {
      nextRound();
    }, 4200);
  }

  function whack(index: number) {
    if (ended) return;
    const h = holes[index];
    if (!h.up || !h.word) return;
    h.up = false;

    if (h.word.id === target.id) {
      correctCount += 1;
      score += 15;
      rt.sfx.correct();
      if (roundTimer !== null) clearTimeout(roundTimer);
      render();
      window.setTimeout(nextRound, 320);
    } else {
      score = Math.max(0, score - 5);
      rt.sfx.wrong();
      render();
    }
  }

  function render() {
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🔨 打地鼠</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${round}/${totalRounds} 轮</span>
            <span class="hud-pill ok">得分 ${score}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="panel" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
            <div>请敲出中文 <strong style="color:#ea580c;font-size:22px">${escapeHtml(target.meaning)}</strong> 对应的英文地鼠！</div>
            <button class="btn btn-ghost" id="btn-speak" style="padding:6px 12px">🔊 读词提示</button>
          </div>
          <div class="whack-board">
            ${holes
              .map(
                (h, i) => `
              <div class="whack-hole">
                <div class="mole ${h.up ? 'up' : ''}" data-idx="${i}">
                  ${h.word ? `🐹 ${escapeHtml(h.word.word)}` : ''}
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-exit')?.addEventListener('click', () => {
      rt.sfx.click();
      rt.exit();
    });
    root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(target.word));
    root.querySelectorAll<HTMLElement>('.mole').forEach((el) => {
      el.addEventListener('click', () => whack(Number(el.dataset.idx)));
    });
  }

  nextRound();

  return () => {
    ended = true;
    if (roundTimer !== null) clearTimeout(roundTimer);
  };
}
