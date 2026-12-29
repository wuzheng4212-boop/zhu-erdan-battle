import { GameRuntime } from '../types';
import { calcStars, escapeHtml, shuffle } from '../utils/helpers';

interface Tile {
  uid: string;
  pairId: string;
  text: string;
  kind: 'en' | 'zh';
  matched: boolean;
}

export function mountMatchGame(root: HTMLElement, rt: GameRuntime): () => void {
  const totalRounds = 2;
  const pairsPerRound = 6;
  let round = 1;
  let score = 0;
  let combo = 0;
  let mistakes = 0;
  let selectedUid: string | null = null;
  let locked = false;
  let tiles: Tile[] = [];
  let timerId: number | null = null;
  let seconds = 0;

  const pool = shuffle(rt.words);

  function buildRound() {
    const start = ((round - 1) * pairsPerRound) % Math.max(1, pool.length - pairsPerRound);
    const slice = pool.slice(start, start + pairsPerRound);
    const raw: Tile[] = [];
    slice.forEach((w) => {
      raw.push({ uid: `${w.id}-en`, pairId: w.id, text: w.word, kind: 'en', matched: false });
      raw.push({ uid: `${w.id}-zh`, pairId: w.id, text: w.meaning, kind: 'zh', matched: false });
    });
    tiles = shuffle(raw);
    selectedUid = null;
    locked = false;
    render();
  }

  function render() {
    const remaining = tiles.filter((t) => !t.matched).length / 2;
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🎮 单词消消乐</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${round}/${totalRounds} 轮</span>
            <span class="hud-pill ok">得分 ${score}</span>
            <span class="hud-pill warn">⏱️ ${seconds}s</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="panel" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <strong>玩法：</strong>点击一个<span style="color:#1d4ed8;font-weight:700">蓝色英文</span>和对应的<span style="color:#854d0e;font-weight:700">黄色中文</span>即可消除配对！
            </div>
            <div style="font-size:13px;color:#64748b">剩余配对：<b>${remaining}</b> 组 · 连击：<b>${combo}</b></div>
          </div>
          <div class="match-grid">
            ${tiles
              .map(
                (t) => `
              <button
                class="match-tile ${t.kind} ${t.matched ? 'matched' : ''} ${selectedUid === t.uid ? 'selected' : ''}"
                data-uid="${t.uid}"
              >${escapeHtml(t.text)}</button>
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

    root.querySelectorAll<HTMLButtonElement>('.match-tile').forEach((btn) => {
      btn.addEventListener('click', () => onTileClick(btn.dataset.uid || ''));
    });
  }

  function onTileClick(uid: string) {
    if (locked) return;
    const tile = tiles.find((t) => t.uid === uid);
    if (!tile || tile.matched) return;

    if (tile.kind === 'en') {
      rt.speak(tile.text);
    }

    if (!selectedUid) {
      rt.sfx.click();
      selectedUid = uid;
      render();
      return;
    }

    if (selectedUid === uid) {
      selectedUid = null;
      render();
      return;
    }

    const first = tiles.find((t) => t.uid === selectedUid);
    if (!first) return;

    if (first.kind === tile.kind) {
      rt.sfx.click();
      selectedUid = uid;
      render();
      return;
    }

    if (first.pairId === tile.pairId) {
      first.matched = true;
      tile.matched = true;
      combo += 1;
      score += 10 + Math.min(combo, 5) * 2;
      selectedUid = null;
      rt.sfx.correct();
      render();

      if (tiles.every((t) => t.matched)) {
        if (round < totalRounds) {
          round += 1;
          locked = true;
          window.setTimeout(buildRound, 450);
        } else {
          const totalPairs = totalRounds * pairsPerRound;
          const correctCount = Math.max(1, totalPairs - mistakes);
          rt.finish({
            gameId: 'match',
            score,
            stars: calcStars(correctCount, totalPairs),
            correctCount,
            totalCount: totalPairs,
            summary: `用时 ${seconds} 秒完成全部 ${totalPairs} 组英汉配对，失误 ${mistakes} 次！`,
          });
        }
      }
    } else {
      combo = 0;
      mistakes += 1;
      locked = true;
      rt.sfx.wrong();
      const el1 = root.querySelector(`[data-uid="${first.uid}"]`);
      const el2 = root.querySelector(`[data-uid="${tile.uid}"]`);
      el1?.classList.add('wrong');
      el2?.classList.add('wrong');
      window.setTimeout(() => {
        selectedUid = null;
        locked = false;
        render();
      }, 360);
    }
  }

  timerId = window.setInterval(() => {
    seconds += 1;
    const pill = root.querySelector('.hud-pill.warn');
    if (pill) pill.textContent = `⏱️ ${seconds}s`;
  }, 1000);

  buildRound();

  return () => {
    if (timerId !== null) clearInterval(timerId);
  };
}
