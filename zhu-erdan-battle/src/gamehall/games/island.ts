import { GameRuntime, SentenceItem } from '../types';
import { calcStars, escapeHtml, shuffle, tokenizeSentence } from '../utils/helpers';

const ISLANDS = ['🌴 贝壳湾', '🌋 火山口', '🏰 城堡门', '🌈 彩虹桥', '👑 宝藏岛'];
const DECOY_WORDS: Array<{ word: string; zh: string }> = [
  { word: 'very', zh: '非常' },
  { word: 'always', zh: '总是' },
  { word: 'happy', zh: '开心的' },
  { word: 'book', zh: '书本' },
  { word: 'today', zh: '今天' },
];

export function mountIslandGame(root: HTMLElement, rt: GameRuntime): () => void {
  const queue: SentenceItem[] = shuffle(rt.sentences).slice(0, ISLANDS.length);
  let level = 0;
  let score = 0;
  let correctCount = 0;
  let pool: { id: number; text: string; used: boolean }[] = [];
  let slots: { id: number; text: string }[] = [];
  let feedback = '';
  let showHint = false;
  let currentDecoy = DECOY_WORDS[0];

  function pickDecoyFor(realWords: string[]): { word: string; zh: string } {
    const lowerSet = new Set(realWords.map((w) => w.toLowerCase()));
    const hit = DECOY_WORDS.find((d, i) => i >= level % DECOY_WORDS.length && !lowerSet.has(d.word));
    return hit || DECOY_WORDS.find((d) => !lowerSet.has(d.word)) || DECOY_WORDS[level % DECOY_WORDS.length];
  }

  function loadLevel() {
    const item = queue[level];
    const realWords = tokenizeSentence(item.en);
    currentDecoy = pickDecoyFor(realWords);
    const combined = [...realWords, currentDecoy.word];
    pool = shuffle(combined.map((text, i) => ({ id: i, text, used: false })));
    slots = [];
    feedback = '';
    showHint = false;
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
      showHint = true;
      feedback = '⚠️ 句子顺序有误或误选了干扰词，已为你展开正确解析提醒！';
      render();
    }
  }

  function render() {
    const item = queue[level];
    const realWords = tokenizeSentence(item.en);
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
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
              <div>
                <div style="font-size:clamp(15px,1.5vw,18px);opacity:0.92;font-weight:700">关卡任务（含 1 个干扰词，请勿选入）：</div>
                <div style="font-size:clamp(26px,2.8vw,36px);font-weight:900;margin-top:6px;line-height:1.3">${escapeHtml(item.zh)}</div>
              </div>
              <button class="pill-btn" id="btn-speak" style="font-size:18px;padding:12px 20px">🔊 句型提示</button>
            </div>
            <div class="sentence-slots" style="margin-top:18px">
              ${
                slots.length
                  ? slots.map((s, i) => `<button class="word-chip in-slot" data-pos="${i}">${escapeHtml(s.text)}</button>`).join('')
                  : '<span style="color:#64748b;font-size:clamp(17px,1.7vw,21px);font-weight:600">点击下方正确词块组成句子（不要选干扰词）...</span>'
              }
            </div>
            ${feedback ? `<div style="margin-top:12px;font-size:clamp(16px,1.7vw,20px);font-weight:800">${escapeHtml(feedback)}</div>` : ''}
          </div>

          <div class="panel">
            <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
              ${pool.map((w) => `<button class="word-chip ${w.used ? 'used' : ''}" data-wid="${w.id}">${escapeHtml(w.text)}</button>`).join('')}
            </div>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin-top:20px">
              <button class="btn btn-ghost" id="btn-reset">🔄 重置本关</button>
              <button class="btn" id="btn-hint" style="background:#fef3c7;color:#b45309;border:2px solid #f59e0b">💡 不会？看解析</button>
              <button class="btn btn-primary" id="btn-submit">✅ 登岛验证</button>
            </div>

            ${
              showHint
                ? `
              <div class="island-hint-box" id="island-hint-box">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
                  <div style="font-size:clamp(18px,1.9vw,22px);font-weight:900;color:#b45309">💡 正确解析提醒</div>
                  <button class="btn" id="btn-hint-speak" style="background:#4f46e5;color:#fff;min-height:44px;padding:8px 16px;font-size:16px">🔊 听正确读音</button>
                </div>
                <div style="margin-top:10px;font-size:clamp(21px,2.2vw,28px);font-weight:900;color:#1e293b">${escapeHtml(item.en)}</div>
                <div style="margin-top:4px;font-size:clamp(16px,1.6vw,20px);color:#475569;font-weight:700">中文意思：${escapeHtml(item.zh)}</div>
                <div style="margin-top:10px;font-size:clamp(15px,1.5vw,18px);color:#1d4ed8;font-weight:700">
                  语序结构：${realWords.map((w, i) => `<span style="display:inline-block;background:#dbeafe;padding:3px 10px;border-radius:8px;margin:3px 4px 3px 0">${i + 1}. ${escapeHtml(w)}</span>`).join('')}
                </div>
                <div style="margin-top:10px;font-size:clamp(15px,1.5vw,18px);color:#be123c;font-weight:800">
                  ⚠️ 本关干扰词是：「${escapeHtml(currentDecoy.word)}」（${escapeHtml(currentDecoy.zh)}），请勿选入句子中！
                </div>
              </div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-exit')?.addEventListener('click', () => {
      rt.sfx.click();
      rt.exit();
    });
    root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(item.en));
    root.querySelector('#btn-hint-speak')?.addEventListener('click', () => rt.speak(item.en));
    root.querySelector('#btn-reset')?.addEventListener('click', () => {
      rt.sfx.click();
      loadLevel();
    });
    root.querySelector('#btn-hint')?.addEventListener('click', () => {
      rt.sfx.click();
      showHint = !showHint;
      render();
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
