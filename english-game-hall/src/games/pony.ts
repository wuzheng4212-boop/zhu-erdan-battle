import { GameRuntime, SentenceItem } from '../types';
import { calcStars, escapeHtml, shuffle, tokenizeSentence } from '../utils/helpers';

export function mountPonyGame(root: HTMLElement, rt: GameRuntime): () => void {
  const queue: SentenceItem[] = shuffle(rt.sentences).slice(0, 6);
  let idx = 0;
  let score = 0;
  let correctCount = 0;
  let tokens: { id: number; text: string; used: boolean }[] = [];
  let chosen: { id: number; text: string }[] = [];
  let feedback = '';

  function loadSentence() {
    const item = queue[idx];
    const words = tokenizeSentence(item.en);
    tokens = shuffle(words.map((text, i) => ({ id: i, text, used: false })));
    chosen = [];
    feedback = '';
    render();
  }

  function pickToken(id: number) {
    const t = tokens.find((x) => x.id === id);
    if (!t || t.used) return;
    t.used = true;
    chosen.push({ id: t.id, text: t.text });
    rt.sfx.click();
    rt.speak(t.text, 1.0);
    feedback = '';
    render();
  }

  function removeChosen(pos: number) {
    const removed = chosen.splice(pos, 1)[0];
    if (!removed) return;
    const t = tokens.find((x) => x.id === removed.id);
    if (t) t.used = false;
    rt.sfx.click();
    feedback = '';
    render();
  }

  function checkSentence() {
    const item = queue[idx];
    const built = chosen.map((c) => c.text).join(' ');
    if (built === tokenizeSentence(item.en).join(' ')) {
      correctCount += 1;
      score += 20;
      rt.sfx.correct();
      rt.speak(item.en);
      feedback = '✅ 搭桥成功！小马向前迈进一大步！';
      render();
      window.setTimeout(() => {
        if (idx + 1 < queue.length) {
          idx += 1;
          loadSentence();
        } else {
          rt.finish({
            gameId: 'pony',
            score,
            stars: calcStars(correctCount, queue.length),
            correctCount,
            totalCount: queue.length,
            summary: `成功护送小马过河！共完成 ${correctCount}/${queue.length} 句连词成句。`,
          });
        }
      }, 900);
    } else {
      rt.sfx.wrong();
      feedback = '❌ 语序还不太对哦，点击上方词块可以撤回调整！';
      render();
    }
  }

  function render() {
    const item = queue[idx];
    const stones = queue.map((_, i) => (i < idx ? '🟩' : i === idx ? '🐴' : '🪨')).join(' ');
    renderUI(item, stones);
  }

  function renderUI(item: SentenceItem, stones: string) {
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🐴 小马过河</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${idx + 1}/${queue.length} 步</span>
            <span class="hud-pill ok">得分 ${score}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="river-scene">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
              <strong>🌲 左岸</strong>
              <span style="font-size:22px;letter-spacing:4px">${stones}</span>
              <strong>🏡 对岸</strong>
            </div>
            <div class="pony-track">
              <div>
                <div style="font-size:13px;opacity:0.9">请把下面的中文连成英文句子为小马搭桥：</div>
                <div style="font-size:22px;font-weight:800;margin-top:4px">${escapeHtml(item.zh)}</div>
              </div>
              <button class="pill-btn" id="btn-speak">🔊 听整句</button>
            </div>
            <div class="sentence-slots">
              ${
                chosen.length
                  ? chosen
                      .map(
                        (c, i) =>
                          `<button class="word-chip in-slot" data-pos="${i}">${escapeHtml(c.text)}</button>`
                      )
                      .join('')
                  : '<span style="color:#94a3b8;font-size:14px">点击下方词块依次填入这里...</span>'
              }
            </div>
            ${feedback ? `<div style="margin-top:10px;font-weight:700;background:rgba(15,23,42,0.35);padding:8px 12px;border-radius:10px">${feedback}</div>` : ''}
          </div>

          <div class="panel" style="margin-top:14px">
            <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
              ${tokens
                .map(
                  (t) =>
                    `<button class="word-chip ${t.used ? 'used' : ''}" data-tid="${t.id}">${escapeHtml(t.text)}</button>`
                )
                .join('')}
            </div>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:16px">
              <button class="btn btn-ghost" id="btn-reset">清空重排</button>
              <button class="btn btn-success" id="btn-check">搭桥确认</button>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-exit')?.addEventListener('click', () => {
      rt.sfx.click();
      rt.exit();
    });
    root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(item.en));
    root.querySelector('#btn-reset')?.addEventListener('click', () => {
      rt.sfx.click();
      loadSentence();
    });
    root.querySelector('#btn-check')?.addEventListener('click', checkSentence);
    root.querySelectorAll<HTMLButtonElement>('[data-tid]').forEach((b) => {
      b.addEventListener('click', () => pickToken(Number(b.dataset.tid)));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-pos]').forEach((b) => {
      b.addEventListener('click', () => removeChosen(Number(b.dataset.pos)));
    });
  }

  loadSentence();
  return () => {};
}
