import { GameRuntime, WordItem } from '../types';
import { calcStars, escapeHtml, shuffle } from '../utils/helpers';

export function mountSpaceGame(root: HTMLElement, rt: GameRuntime): () => void {
  const candidates = rt.words.filter((w) => /^[a-zA-Z]{2,8}$/.test(w.word));
  const queue: WordItem[] = shuffle(candidates.length ? candidates : rt.words).slice(0, 6);
  let idx = 0;
  let score = 0;
  let correctCount = 0;
  let strokeLength = 0;
  let drawing = false;
  let lastPt: { x: number; y: number } | null = null;
  let laserEffect = false;

  function render() {
    const item = queue[idx];
    const minNeeded = Math.max(120, item.word.length * 45);
    const pct = Math.min(100, Math.round((strokeLength / minNeeded) * 100));

    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🚀 太空机战</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${idx + 1}/${queue.length} 架敌机</span>
            <span class="hud-pill ok">得分 ${score}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="space-arena">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div style="font-size:36px">🚀 战机就绪</div>
              <div style="text-align:center">
                <div style="font-size:13px;color:#c7d2fe">目标单词释义</div>
                <div style="font-size:22px;font-weight:800;color:#fde047">${escapeHtml(item.meaning)}</div>
              </div>
              <div style="font-size:38px">${laserEffect ? '💥' : '🛸'}</div>
            </div>

            <div class="trace-wrap">
              <div class="trace-guide">${escapeHtml(item.word)}</div>
              <canvas class="trace-canvas" id="trace-canvas"></canvas>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
              <div style="font-size:14px">描写充能：<b id="charge-pct">${pct}%</b>（描完单词即可发射激光）</div>
              <div style="display:flex;gap:10px">
                <button class="pill-btn" id="btn-speak">🔊 听发音</button>
                <button class="pill-btn" id="btn-clear">🧹 重写</button>
                <button class="btn btn-primary" id="btn-fire">⚡ 发射激光</button>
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
    root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(item.word));
    root.querySelector('#btn-clear')?.addEventListener('click', () => {
      rt.sfx.click();
      strokeLength = 0;
      render();
    });
    root.querySelector('#btn-fire')?.addEventListener('click', fireLaser);

    setupCanvas(minNeeded);
  }

  function setupCanvas(minNeeded: number) {
    const canvas = root.querySelector('#trace-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    canvas.width = canvas.clientWidth || 600;
    canvas.height = canvas.clientHeight || 220;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#38bdf8';

    const getPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      lastPt = getPos(e);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !lastPt) return;
      const pt = getPos(e);
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      strokeLength += Math.hypot(pt.x - lastPt.x, pt.y - lastPt.y);
      lastPt = pt;
      const pctEl = root.querySelector('#charge-pct');
      if (pctEl) pctEl.textContent = `${Math.min(100, Math.round((strokeLength / minNeeded) * 100))}%`;
    });
    const stop = () => {
      drawing = false;
      lastPt = null;
    };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
  }

  function fireLaser() {
    const item = queue[idx];
    const minNeeded = Math.max(120, item.word.length * 45);
    if (strokeLength < minNeeded * 0.65) {
      rt.sfx.wrong();
      const pctEl = root.querySelector('#charge-pct');
      if (pctEl) pctEl.textContent = '请先描红单词充能到 65% 以上！';
      return;
    }

    rt.sfx.laser();
    rt.speak(item.word);
    laserEffect = true;
    correctCount += 1;
    score += 20;
    render();

    window.setTimeout(() => {
      laserEffect = false;
      if (idx + 1 < queue.length) {
        idx += 1;
        strokeLength = 0;
        rt.speak(queue[idx].word);
        render();
      } else {
        rt.finish({
          gameId: 'space',
          score,
          stars: calcStars(correctCount, queue.length),
          correctCount,
          totalCount: queue.length,
          summary: `太空机战大捷！成功描写并击落全部 ${queue.length} 架词汇敌机！`,
        });
      }
    }, 550);
  }

  rt.speak(queue[0].word);
  render();
  return () => {};
}
