import { GameRuntime } from '../types';
import { calcStars, escapeHtml, shuffle } from '../utils/helpers';

interface Balloon {
  uid: string;
  pairId: string;
  text: string;
  kind: 'en' | 'zh';
  color: string;
  x: number;
  y: number;
  phase: number;
  popped: boolean;
}

const COLORS = ['#ef4444', '#f97316', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

export function mountBalloonGame(root: HTMLElement, rt: GameRuntime): () => void {
  const totalRounds = 2;
  const pairsPerRound = 5;
  let round = 1;
  let score = 0;
  let mistakes = 0;
  let selectedUid: string | null = null;
  let balloons: Balloon[] = [];
  let rafId: number | null = null;
  let ended = false;

  const pool = shuffle(rt.words);

  function buildRound() {
    const start = ((round - 1) * pairsPerRound) % Math.max(1, pool.length - pairsPerRound);
    const slice = pool.slice(start, start + pairsPerRound);
    const raw: Omit<Balloon, 'x' | 'y' | 'phase'>[] = [];
    slice.forEach((w, i) => {
      const color = COLORS[i % COLORS.length];
      raw.push({ uid: `${w.id}-en`, pairId: w.id, text: w.word, kind: 'en', color, popped: false });
      raw.push({ uid: `${w.id}-zh`, pairId: w.id, text: w.meaning, kind: 'zh', color, popped: false });
    });

    const stageW = Math.max(320, (root.querySelector('#balloon-stage') as HTMLElement)?.clientWidth || 720);
    const cols = 5;
    balloons = shuffle(raw).map((b, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      return {
        ...b,
        x: 24 + ((stageW - 140) / (cols - 1)) * col,
        y: 46 + row * 175,
        phase: Math.random() * Math.PI * 2,
      };
    });
    selectedUid = null;
    renderBalloons();
    renderHeader();
  }

  function renderHeader() {
    const hud = root.querySelector('#balloon-hud');
    if (hud) {
      const left = balloons.filter((b) => !b.popped).length / 2;
      hud.innerHTML = `
        <span class="hud-pill">第 ${round}/${totalRounds} 轮</span>
        <span class="hud-pill ok">得分 ${score}</span>
        <span class="hud-pill warn">剩余 ${left} 组</span>
      `;
    }
  }

  function renderBalloons() {
    const layer = root.querySelector('#balloon-layer') as HTMLElement | null;
    if (!layer) return;
    const t = performance.now() / 600;
    layer.innerHTML = balloons
      .filter((b) => !b.popped)
      .map((b) => {
        const dy = Math.sin(t + b.phase) * 10;
        const isSel = selectedUid === b.uid;
        return `
          <div
            class="floating-item balloon-node"
            data-uid="${b.uid}"
            style="left:${b.x}px;top:${b.y + dy}px;background:${b.color};${isSel ? 'transform:scale(1.12);box-shadow:0 0 0 5px #fff,0 10px 20px rgba(0,0,0,0.25);' : ''}"
          >
            <span style="font-size:11px;opacity:0.85">${b.kind === 'en' ? 'EN' : '中文'}</span>
            <span>${escapeHtml(b.text)}</span>
          </div>
        `;
      })
      .join('');
  }

  function onBalloonClick(uid: string) {
    if (ended) return;
    const b = balloons.find((x) => x.uid === uid);
    if (!b || b.popped) return;
    if (b.kind === 'en') rt.speak(b.text);

    if (!selectedUid) {
      rt.sfx.click();
      selectedUid = uid;
      renderBalloons();
      return;
    }

    if (selectedUid === uid) {
      selectedUid = null;
      renderBalloons();
      return;
    }

    const first = balloons.find((x) => x.uid === selectedUid);
    if (!first) return;
    if (first.kind === b.kind) {
      rt.sfx.click();
      selectedUid = uid;
      renderBalloons();
      return;
    }

    if (first.pairId === b.pairId) {
      first.popped = true;
      b.popped = true;
      selectedUid = null;
      score += 15;
      rt.sfx.pop();
      renderHeader();
      renderBalloons();

      if (balloons.every((x) => x.popped)) {
        if (round < totalRounds) {
          round += 1;
          window.setTimeout(buildRound, 450);
        } else {
          ended = true;
          const total = totalRounds * pairsPerRound;
          const correctCount = Math.max(1, total - mistakes);
          rt.finish({
            gameId: 'balloon',
            score,
            stars: calcStars(correctCount, total),
            correctCount,
            totalCount: total,
            summary: `气球全部戳破！共完成 ${total} 组配对，失误 ${mistakes} 次。`,
          });
        }
      }
    } else {
      mistakes += 1;
      selectedUid = null;
      rt.sfx.wrong();
      renderBalloons();
    }
  }

  function tick() {
    if (ended) return;
    renderBalloons();
    rafId = requestAnimationFrame(tick);
  }

  root.innerHTML = `
    <div class="game-shell">
      <div class="game-topbar">
        <button class="back-btn" id="btn-exit">← 返回大厅</button>
        <div class="game-topbar-title">🎈 气球大作战</div>
        <div class="game-hud" id="balloon-hud"></div>
      </div>
      <div class="game-stage">
        <div class="panel" style="margin-bottom:12px">
          <strong>玩法：</strong>依次点击匹配的<b>英文气球</b>和<b>中文气球</b>，把它们全部戳破！
        </div>
        <div class="action-canvas-wrap balloon-bg" id="balloon-stage">
          <div id="balloon-layer" style="position:relative;width:100%;height:100%"></div>
        </div>
      </div>
    </div>
  `;

  root.querySelector('#btn-exit')?.addEventListener('click', () => {
    rt.sfx.click();
    rt.exit();
  });
  root.querySelector('#balloon-stage')?.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest('.balloon-node') as HTMLElement | null;
    if (el?.dataset.uid) onBalloonClick(el.dataset.uid);
  });

  buildRound();
  rafId = requestAnimationFrame(tick);

  return () => {
    ended = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}
