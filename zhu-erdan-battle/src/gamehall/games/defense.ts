import { GameRuntime, WordItem } from '../types';
import { calcStars, escapeHtml, shuffle } from '../utils/helpers';

export function mountDefenseGame(root: HTMLElement, rt: GameRuntime): () => void {
  const candidates = rt.words.filter((w) => /^[a-zA-Z]{2,9}$/.test(w.word));
  const queue: WordItem[] = shuffle(candidates.length ? candidates : rt.words).slice(0, 8);
  let wave = 0;
  let hp = 3;
  let score = 0;
  let correctCount = 0;
  let enemyProgress = 0;
  let typed = '';
  let keys: { id: number; ch: string; used: boolean }[] = [];
  let timerId: number | null = null;
  let ended = false;

  function loadWave() {
    if (wave >= queue.length || hp <= 0) {
      finish();
      return;
    }
    const word = queue[wave].word.toLowerCase();
    typed = '';
    enemyProgress = 0;
    const extras = 'aeioutrnsl'.split('').slice(0, 2);
    const chars = [...word.split(''), ...extras];
    keys = shuffle(chars.map((ch, i) => ({ id: i, ch, used: false })));
    rt.speak(word);
    render();
  }

  function finish() {
    if (ended) return;
    ended = true;
    if (timerId !== null) clearInterval(timerId);
    rt.finish({
      gameId: 'defense',
      score,
      stars: calcStars(correctCount, queue.length),
      correctCount,
      totalCount: queue.length,
      summary: hp > 0 ? `成功守卫城堡！拼写消灭 ${correctCount}/${queue.length} 波敌人。` : `城堡被攻破了，本局拼对 ${correctCount} 个单词！`,
    });
  }

  function inputLetter(ch: string, keyId?: number) {
    if (ended) return;
    const targetWord = queue[wave].word.toLowerCase();
    const expected = targetWord[typed.length];
    if (ch.toLowerCase() === expected) {
      typed += expected;
      if (keyId !== undefined) {
        const k = keys.find((x) => x.id === keyId);
        if (k) k.used = true;
      } else {
        const k = keys.find((x) => !x.used && x.ch === expected);
        if (k) k.used = true;
      }
      rt.sfx.click();
      if (typed === targetWord) {
        correctCount += 1;
        score += 20;
        rt.sfx.correct();
        wave += 1;
        render();
        window.setTimeout(loadWave, 380);
        return;
      }
      render();
    } else {
      rt.sfx.wrong();
    }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (/^[a-zA-Z]$/.test(e.key)) {
      inputLetter(e.key);
    }
  }

  function render() {
    const item = queue[Math.min(wave, queue.length - 1)];
    const word = item.word.toLowerCase();
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🛡️ 单词防守战</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${Math.min(wave + 1, queue.length)}/${queue.length} 波</span>
            <span class="hud-pill ok">得分 ${score}</span>
            <span class="hud-pill warn">${'🛡️'.repeat(hp)}${'💔'.repeat(3 - hp)}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="defense-lane">
            <div style="font-size:clamp(42px,4.5vw,56px)">🏰</div>
            <div style="flex:1;margin:0 20px;position:relative;height:56px;background:rgba(255,255,255,0.72);border-radius:999px;display:flex;align-items:center">
              <div style="position:absolute;right:${enemyProgress}%;font-size:clamp(38px,4vw,50px);transition:right 0.2s linear">👾</div>
            </div>
            <button class="btn btn-ghost" id="btn-speak">🔊 听发音</button>
          </div>

          <div class="panel" style="text-align:center">
            <div style="color:#64748b;font-size:clamp(16px,1.6vw,20px);font-weight:700">拼写以下中文对应的英文单词击退怪物：</div>
            <div style="font-size:clamp(28px,3.2vw,40px);font-weight:900;color:#b45309;margin-top:6px">${escapeHtml(item.meaning)}</div>

            <div class="spelling-boxes">
              ${word
                .split('')
                .map((ch, i) => {
                  const filled = i < typed.length;
                  return `<div class="letter-slot ${filled ? 'filled' : ''}">${filled ? escapeHtml(ch) : ''}</div>`;
                })
                .join('')}
            </div>

            <div class="letter-keys">
              ${keys
                .map(
                  (k) =>
                    `<button class="letter-key" data-kid="${k.id}" data-ch="${k.ch}" ${k.used ? 'disabled style="opacity:0.3"' : ''}>${escapeHtml(k.ch)}</button>`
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
    root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(word));
    root.querySelectorAll<HTMLButtonElement>('.letter-key').forEach((b) => {
      b.addEventListener('click', () => inputLetter(b.dataset.ch || '', Number(b.dataset.kid)));
    });
  }

  window.addEventListener('keydown', onKeyDown);
  timerId = window.setInterval(() => {
    if (ended) return;
    enemyProgress += 4;
    if (enemyProgress >= 88) {
      hp = Math.max(0, hp - 1);
      rt.sfx.wrong();
      wave += 1;
      loadWave();
      return;
    }
    const monster = root.querySelector('.defense-lane div div') as HTMLElement | null;
    if (monster) monster.style.right = `${enemyProgress}%`;
  }, 450);

  loadWave();

  return () => {
    ended = true;
    window.removeEventListener('keydown', onKeyDown);
    if (timerId !== null) clearInterval(timerId);
  };
}
