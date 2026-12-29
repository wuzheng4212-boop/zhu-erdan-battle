import { GameRuntime, PhonicsItem } from '../types';
import { calcStars, escapeHtml, pickRandom, shuffle } from '../utils/helpers';

export function mountFishingGame(root: HTMLElement, rt: GameRuntime): () => void {
  const totalRounds = 8;
  let round = 0;
  let score = 0;
  let correctCount = 0;
  let target: PhonicsItem = rt.phonics[0];
  let fishList: PhonicsItem[] = [];
  let feedback = '';

  function nextRound() {
    if (round >= totalRounds) {
      rt.finish({
        gameId: 'fishing',
        score,
        stars: calcStars(correctCount, totalRounds),
        correctCount,
        totalCount: totalRounds,
        summary: `小猫满载而归！共听音钓起 ${correctCount}/${totalRounds} 条字母音标鱼！`,
      });
      return;
    }
    round += 1;
    target = rt.phonics[Math.floor(Math.random() * rt.phonics.length)];
    const distractors = pickRandom(rt.phonics, 5, target);
    fishList = shuffle([target, ...distractors]);
    feedback = '';
    rt.speak(target.speakText, 0.86);
    render();
  }

  function catchFish(id: string) {
    const picked = fishList.find((f) => f.id === id);
    if (!picked) return;
    if (picked.id === target.id) {
      correctCount += 1;
      score += 15;
      rt.sfx.correct();
      feedback = `🐟 钓到啦！${target.symbol} — 例词 ${target.exampleWord}（${target.exampleMeaning}）`;
      render();
      window.setTimeout(nextRound, 950);
    } else {
      rt.sfx.wrong();
      feedback = `💦 这条鱼是 ${picked.symbol}，再听一次目标发音试试！`;
      rt.speak(target.speakText, 0.86);
      render();
    }
  }

  function render() {
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🎣 小猫钓鱼</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${round}/${totalRounds} 竿</span>
            <span class="hud-pill ok">得分 ${score}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="pond-scene">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:rgba(255,255,255,0.88);padding:12px 16px;border-radius:16px">
              <div>
                <div style="font-size:18px;font-weight:800;color:#be185d">🐱 小猫提示：请听发音，钓出「${escapeHtml(target.label)}」</div>
                <div style="font-size:13px;color:#64748b;margin-top:2px">例词提示：${escapeHtml(target.exampleMeaning)}</div>
              </div>
              <button class="btn btn-primary" id="btn-listen">🔊 播放发音</button>
            </div>

            ${feedback ? `<div style="background:rgba(255,255,255,0.94);padding:10px 14px;border-radius:12px;font-weight:700;text-align:center;margin-top:12px">${escapeHtml(feedback)}</div>` : ''}

            <div class="fish-grid">
              ${fishList
                .map(
                  (f) => `
                <button class="fish-card" data-id="${f.id}">
                  <span>🐟 ${escapeHtml(f.symbol)}</span>
                  <span style="font-size:12px;color:#64748b;font-weight:600">${f.kind === 'letter' ? '字母' : '音标'}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-exit')?.addEventListener('click', () => {
      rt.sfx.click();
      rt.exit();
    });
    root.querySelector('#btn-listen')?.addEventListener('click', () => rt.speak(target.speakText, 0.86));
    root.querySelectorAll<HTMLButtonElement>('.fish-card').forEach((b) => {
      b.addEventListener('click', () => catchFish(b.dataset.id || ''));
    });
  }

  nextRound();
  return () => {};
}
