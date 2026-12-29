import { GameRuntime, WordItem } from '../types';
import { calcStars, escapeHtml, pickRandom, shuffle } from '../utils/helpers';

interface FlyingFruit {
  uid: string;
  word: string;
  isTarget: boolean;
  isBomb: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  slashed: boolean;
}

export function mountNinjaGame(root: HTMLElement, rt: GameRuntime): () => void {
  const totalQuestions = 10;
  let qIndex = 0;
  let lives = 3;
  let score = 0;
  let correctCount = 0;
  let target: WordItem = rt.words[0];
  let fruits: FlyingFruit[] = [];
  let rafId: number | null = null;
  let lastTime = performance.now();
  let pointerDown = false;
  let ended = false;

  function spawnWave() {
    if (qIndex >= totalQuestions || lives <= 0) {
      finishGame();
      return;
    }
    qIndex += 1;
    target = rt.words[Math.floor(Math.random() * rt.words.length)];
    rt.speak(target.word);

    const distractors = pickRandom(rt.words, 2, target);
    const items = shuffle([
      { word: target.word, isTarget: true, isBomb: false },
      ...distractors.map((d) => ({ word: d.word, isTarget: false, isBomb: false })),
      ...(Math.random() < 0.55 ? [{ word: '💣 炸弹', isTarget: false, isBomb: true }] : []),
    ]);

    const stageW = Math.max(300, (root.querySelector('.action-canvas-wrap') as HTMLElement)?.clientWidth || 640);
    fruits = items.map((item, idx) => ({
      uid: `f-${qIndex}-${idx}`,
      word: item.word,
      isTarget: item.isTarget,
      isBomb: item.isBomb,
      x: 40 + ((stageW - 160) / Math.max(1, items.length)) * idx + Math.random() * 35,
      y: 430 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 90,
      vy: -(390 + Math.random() * 90),
      slashed: false,
    }));
    renderHeader();
  }

  function finishGame() {
    if (ended) return;
    ended = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rt.finish({
      gameId: 'ninja',
      score,
      stars: calcStars(correctCount, totalQuestions),
      correctCount,
      totalCount: totalQuestions,
      summary: `斩词结束！共命中 ${correctCount}/${totalQuestions} 个目标词，剩余生命 ${lives}。`,
    });
  }

  function slashFruit(uid: string) {
    if (ended) return;
    const f = fruits.find((x) => x.uid === uid);
    if (!f || f.slashed) return;
    f.slashed = true;
    rt.sfx.slash();

    if (f.isTarget) {
      correctCount += 1;
      score += 20;
      rt.sfx.correct();
      window.setTimeout(spawnWave, 320);
    } else {
      lives = Math.max(0, lives - 1);
      rt.sfx.wrong();
      if (lives <= 0) {
        finishGame();
      } else if (f.isBomb) {
        window.setTimeout(spawnWave, 320);
      }
    }
    renderHeader();
  }

  function renderHeader() {
    const qEl = root.querySelector('#ninja-q');
    const hudEl = root.querySelector('#ninja-hud');
    if (qEl) {
      qEl.innerHTML = `目标释义：<span style="color:#e11d48;font-size:22px;font-weight:800">${escapeHtml(target.meaning)}</span>`;
    }
    if (hudEl) {
      hudEl.innerHTML = `
        <span class="hud-pill">第 ${qIndex}/${totalQuestions} 题</span>
        <span class="hud-pill ok">得分 ${score}</span>
        <span class="hud-pill warn">${'❤️'.repeat(lives)}${'🖤'.repeat(3 - lives)}</span>
      `;
    }
  }

  function tick(now: number) {
    if (ended) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const gravity = 320;
    const layer = root.querySelector('#ninja-layer') as HTMLElement | null;
    if (layer) {
      const w = layer.clientWidth || 640;
      let allFallen = true;
      fruits.forEach((f) => {
        if (f.slashed) return;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vy += gravity * dt;
        if (f.x < 10) {
          f.x = 10;
          f.vx = Math.abs(f.vx);
        }
        if (f.x > w - 125) {
          f.x = w - 125;
          f.vx = -Math.abs(f.vx);
        }
        if (f.y < 490) allFallen = false;
      });

      layer.innerHTML = fruits
        .filter((f) => !f.slashed && f.y < 500)
        .map(
          (f) =>
            `<div class="floating-item ninja-fruit ${f.isBomb ? 'bomb' : ''}" data-uid="${f.uid}" style="left:${f.x}px;top:${f.y}px">${escapeHtml(f.word)}</div>`
        )
        .join('');

      if (allFallen && !fruits.some((f) => f.isTarget && f.slashed)) {
        lives = Math.max(0, lives - 1);
        rt.sfx.wrong();
        if (lives <= 0) {
          finishGame();
          return;
        }
        spawnWave();
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  root.innerHTML = `
    <div class="game-shell">
      <div class="game-topbar">
        <button class="back-btn" id="btn-exit">← 返回大厅</button>
        <div class="game-topbar-title">⚔️ 斩词忍者</div>
        <div class="game-hud" id="ninja-hud"></div>
      </div>
      <div class="game-stage">
        <div class="panel" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
          <div id="ninja-q"></div>
          <button class="btn btn-ghost" id="btn-speak" style="padding:6px 12px">🔊 再听发音</button>
        </div>
        <div class="action-canvas-wrap ninja-bg" id="ninja-stage">
          <div id="ninja-layer" style="position:relative;width:100%;height:100%"></div>
        </div>
        <div style="text-align:center;color:#64748b;font-size:13px;margin-top:8px">
          提示：按住鼠标或手指划过词块（或直接点击）斩杀匹配词，避开干扰词与炸弹！
        </div>
      </div>
    </div>
  `;

  root.querySelector('#btn-exit')?.addEventListener('click', () => {
    rt.sfx.click();
    rt.exit();
  });
  root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(target.word));

  const stage = root.querySelector('#ninja-stage') as HTMLElement;
  stage.addEventListener('pointerdown', (e) => {
    pointerDown = true;
    const el = (e.target as HTMLElement).closest('.ninja-fruit') as HTMLElement | null;
    if (el?.dataset.uid) slashFruit(el.dataset.uid);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pointerDown) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.ninja-fruit') as HTMLElement | null;
    if (el?.dataset.uid) slashFruit(el.dataset.uid);
  });
  window.addEventListener('pointerup', () => {
    pointerDown = false;
  });

  spawnWave();
  lastTime = performance.now();
  rafId = requestAnimationFrame(tick);

  return () => {
    ended = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}
