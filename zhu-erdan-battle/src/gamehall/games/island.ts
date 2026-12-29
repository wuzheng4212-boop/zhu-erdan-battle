import { GameRuntime, SentenceItem } from '../types';
import { calcStars, escapeHtml, shuffle, tokenizeSentence } from '../utils/helpers';

const ISLANDS = ['🌴 贝壳湾', '🌋 火山口', '🏰 城堡门', '🌈 彩虹桥', '👑 宝藏岛'];
const DECOY_WORDS = ['very', 'always', 'happy', 'book', 'today'];

export function mountIslandGame(root: HTMLElement, rt: GameRuntime): () => void {
  const queue: SentenceItem[] = shuffle(rt.sentences).slice(0, ISLANDS.length);
  let level = 0;
  let score = 0;
  let correctCount = 0;
  let pool: { id: number; text: string; used: boolean }[] = [];
  let slots: { id: number; text: string }[] = [];
  let feedback = '';

  function loadLevel() {
    const item = queue[level];
    const realWords = tokenizeSentence(item.en);
    const decoy = DECOY_WORDS[level % DECOY_WORDS.length];
    const combined = [...realWords, decoy];
    pool = shuffle(combined.map((text, i) => ({ id: i, text, used: false })));
    slots = [];
    feedback = '';
    render();
  }

  function pickWord(id: number) {
    const w = pool.find((x) => x.id === id);
    if (!w || w.used) return;
    w.used = true;
    slots.push({ id: w.id, text: w.text });
    rt.sfx.click();
    rt.speak(w.text);
    feedback = '';
    render();
  }

  function removeSlot(pos: number) {
    const item = slots.splice(pos, 1)[0];
    if (!item) return;
    const w = pool.find((x) => x.id === item.id);
    if (w) w.used = false;
    rt.sfx.click();
    render();
  }

  function submit() {
    const item = queue[level];
    const target = tokenizeSentence(item.en).join(' ');
    const built = slots.map((s) => s.text).join(' ');
    if (built === target) {
      correctCount += 1;
      score += 25;
      rt.sfx.correct();
      rt.speak(item.en);
      feedback = `🎉 成功登顶 ${ISLANDS[level]}！`;
      render();
      window.setTimeout(() => {
        if (level + 1 < queue.length) {
          level += 1;
          loadLevel();
        } else {
          rt.finish({
            gameId: 'island',
            score,
            stars: calcStars(correctCount, queue.length),
            correctCount,
            totalCount: queue.length,
            summary: `奇幻句子岛全部通关！成功解锁 ${ISLANDS.length} 座岛屿。`,
          });
        }
      }, 900);
    } else {
      rt.sfx.wrong();
      feedback = '⚠️ 注意里面混入了一个干扰词哦，请检查句型结构！';
      render();
    }
  }

  function render() {
    const item = queue[level];
    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🏝️ 奇幻句子岛</div>
          <div class="game-hud">
            <span class="hud-pill">${ISLANDS[level]} (${level + 1}/${queue.length})</span>
            <span class="hud-pill ok">得分 ${score}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="panel" style="background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
              <div>
                <div style="font-size:13px;opacity:0.9">关卡任务（含 1 个干扰词）：</div>
                <div style="font-size:22px;font-weight:800;margin-top:4px">${escapeHtml(item.zh)}</div>
              </div>
              <button class="pill-btn" id="btn-speak">🔊 句型提示</button>
            </div>
            <div class="sentence-slots" style="margin-top:14px">
              ${
                slots.length
                  ? slots.map((s, i) => `<button class="word-chip in-slot" data-pos="${i}">${escapeHtml(s.text)}</button>`).join('')
                  : '<span style="color:#94a3b8;font-size:14px">选择正确词块组成句子（不要选干扰词）...</span>'
              }
            </div>
            ${feedback ? `<div style="margin-top:10px;font-weight:700">${escapeHtml(feedback)}</div>` : ''}
          </div>

          <div class="panel" style="margin-top:14px">
            <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
              ${pool.map((w) => `<button class="word-chip ${w.used ? 'used' : ''}" data-wid="${w.id}">${escapeHtml(w.text)}</button>`).join('')}
            </div>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:16px">
              <button class="btn btn-ghost" id="btn-reset">重置本关</button>
              <button class="btn btn-primary" id="btn-submit">登岛验证</button>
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
      loadLevel();
    });
    root.querySelector('#btn-submit')?.addEventListener('click', submit);
    root.querySelectorAll<HTMLButtonElement>('[data-wid]').forEach((b) => {
      b.addEventListener('click', () => pickWord(Number(b.dataset.wid)));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-pos]').forEach((b) => {
      b.addEventListener('click', () => removeSlot(Number(b.dataset.pos)));
    });
  }

  loadLevel();
  return () => {};
}
