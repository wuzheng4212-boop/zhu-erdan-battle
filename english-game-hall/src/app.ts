import { sfx, speakEnglish } from './audio/sfx';
import { mountEbbinghausView } from './ebbinghaus/view';
import {
  deleteCustomBook,
  getActiveBookId,
  loadAllBooks,
  parseWordLines,
  PHONICS_ITEMS,
  saveCustomBook,
  setActiveBookId,
} from './data/curriculum';
import { mountBalloonGame } from './games/balloon';
import { mountDefenseGame } from './games/defense';
import { mountFishingGame } from './games/fishing';
import { mountIslandGame } from './games/island';
import { mountMatchGame } from './games/match';
import { mountNinjaGame } from './games/ninja';
import { mountPkGame } from './games/pk';
import { mountPonyGame } from './games/pony';
import { GAMES } from './games/registry';
import { mountSpaceGame } from './games/space';
import { mountWhackGame } from './games/whack';
import { GameId, GameResult, GameRuntime, WordBook } from './types';
import { escapeHtml } from './utils/helpers';

const BEST_SCORE_KEY = 'egh_best_scores_v1';

interface BestRecord {
  score: number;
  stars: number;
}

function loadBestRecords(): Record<string, BestRecord> {
  try {
    const raw = localStorage.getItem(BEST_SCORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveBestRecord(res: GameResult): void {
  try {
    const all = loadBestRecords();
    const prev = all[res.gameId];
    if (!prev || res.score > prev.score || res.stars > prev.stars) {
      all[res.gameId] = {
        score: Math.max(prev?.score || 0, res.score),
        stars: Math.max(prev?.stars || 0, res.stars),
      };
      localStorage.setItem(BEST_SCORE_KEY, JSON.stringify(all));
    }
  } catch {
    // ignore
  }
}

export function mountApp(root: HTMLElement): void {
  let cleanupGame: (() => void) | null = null;
  let activeGame: GameId | null = null;
  let lastResult: GameResult | null = null;
  let showBookModal = false;

  function getActiveBook(): WordBook {
    const books = loadAllBooks();
    const id = getActiveBookId();
    return books.find((b) => b.id === id) || books[0];
  }

  function exitGame() {
    if (cleanupGame) {
      cleanupGame();
      cleanupGame = null;
    }
    activeGame = null;
    lastResult = null;
    renderHall();
  }

  function openEbbinghaus() {
    if (cleanupGame) {
      cleanupGame();
      cleanupGame = null;
    }
    activeGame = null;
    lastResult = null;
    cleanupGame = mountEbbinghausView(root, {
      getBook: getActiveBook,
      onSwitchBook: () => {
        exitGame();
        showBookModal = true;
        renderHall();
      },
      onExit: exitGame,
    });
  }

  function startGame(gameId: GameId) {
    if (cleanupGame) {
      cleanupGame();
      cleanupGame = null;
    }
    activeGame = gameId;
    lastResult = null;
    const book = getActiveBook();
    const rt: GameRuntime = {
      words: book.words,
      sentences: book.sentences,
      phonics: PHONICS_ITEMS,
      speak: speakEnglish,
      sfx,
      finish: (res) => {
        saveBestRecord(res);
        if (res.stars >= 2) sfx.win();
        else sfx.lose();
        lastResult = res;
        renderResultModal();
      },
      exit: exitGame,
    };

    const mounters: Record<GameId, (el: HTMLElement, r: GameRuntime) => () => void> = {
      match: mountMatchGame,
      pk: mountPkGame,
      ninja: mountNinjaGame,
      whack: mountWhackGame,
      pony: mountPonyGame,
      balloon: mountBalloonGame,
      fishing: mountFishingGame,
      island: mountIslandGame,
      defense: mountDefenseGame,
      space: mountSpaceGame,
    };

    cleanupGame = mounters[gameId](root, rt);
  }

  function renderResultModal() {
    if (!lastResult) return;
    const res = lastResult;
    const meta = GAMES.find((g) => g.id === res.gameId);
    const starsHtml = '⭐'.repeat(res.stars) + '☆'.repeat(3 - res.stars);

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card" style="text-align:center">
        <div style="font-size:44px">${meta?.icon || '🏆'}</div>
        <h2 style="margin:6px 0 0">${escapeHtml(meta?.title || '游戏结算')}</h2>
        <div class="stars-row">${starsHtml}</div>
        <div style="font-size:28px;font-weight:800;color:#4f46e5">得分：${res.score}</div>
        <p style="color:#475569;margin:10px 0 20px">${escapeHtml(res.summary)}</p>
        <div style="display:flex;gap:12px;justify-content:center">
          <button class="btn btn-ghost" id="res-back">返回大厅</button>
          <button class="btn btn-primary" id="res-replay">再玩一局</button>
        </div>
      </div>
    `;
    root.appendChild(modal);

    modal.querySelector('#res-back')?.addEventListener('click', () => {
      sfx.click();
      exitGame();
    });
    modal.querySelector('#res-replay')?.addEventListener('click', () => {
      sfx.click();
      if (activeGame) startGame(activeGame);
    });
  }

  function renderHall() {
    const book = getActiveBook();
    const books = loadAllBooks();
    const best = loadBestRecords();
    const totalStars = Object.values(best).reduce((acc, r) => acc + r.stars, 0);

    root.innerHTML = `
      <header class="hall-hero">
        <div class="hall-hero-inner">
          <div class="hall-title-wrap">
            <h1>🎮 英语游戏大厅</h1>
            <p>10 款趣味互动小游戏 · 词汇 / 句型 / 听音 / 拼写 / 描红全覆盖</p>
          </div>
          <div class="hall-toolbar">
            <span class="pill-btn">⭐ 已获星数 ${totalStars}/30</span>
            <button class="pill-btn solid" id="btn-ebbinghaus" style="background:#dcfce7;color:#15803d;border-color:#86efac">🧠 艾宾浩斯记忆法</button>
            <button class="pill-btn solid" id="btn-books">📚 词库管理 / 导入新版课件</button>
          </div>
        </div>
      </header>

      <main class="hall-main">
        <div class="book-banner">
          <div class="book-banner-info">
            <span class="book-badge">当前词库</span>
            <strong>${escapeHtml(book.name)}</strong>
            <span style="color:#64748b">(${book.words.length} 词 · ${book.sentences.length} 句)</span>
          </div>
          <button class="btn btn-ghost" id="btn-switch-book" style="padding:7px 14px;font-size:13px">切换 / 导入词库</button>
        </div>

        <section class="games-grid">
          ${GAMES.map((g) => {
            const rec = best[g.id];
            return `
              <button class="game-card" data-gid="${g.id}" style="background:${g.gradient}">
                <span class="game-card-tag">${escapeHtml(g.tag)}</span>
                <div class="game-card-icon">${g.icon}</div>
                <h3>${escapeHtml(g.title)}</h3>
                <p>${escapeHtml(g.subtitle)}</p>
                ${
                  rec
                    ? `<div style="margin-top:10px;font-size:12px;background:rgba(0,0,0,0.2);padding:3px 10px;border-radius:999px">${'⭐'.repeat(rec.stars)} 最高 ${rec.score} 分</div>`
                    : ''
                }
              </button>
            `;
          }).join('')}
        </section>
      </main>
    `;

    root.querySelector('#btn-ebbinghaus')?.addEventListener('click', () => {
      sfx.click();
      openEbbinghaus();
    });
    root.querySelector('#btn-books')?.addEventListener('click', () => {
      sfx.click();
      showBookModal = true;
      renderHall();
    });
    root.querySelector('#btn-switch-book')?.addEventListener('click', () => {
      sfx.click();
      showBookModal = true;
      renderHall();
    });
    root.querySelectorAll<HTMLButtonElement>('.game-card').forEach((card) => {
      card.addEventListener('click', () => {
        sfx.click();
        startGame(card.dataset.gid as GameId);
      });
    });

    if (showBookModal) {
      renderBookModal(books, book.id);
    }
  }

  function renderBookModal(books: WordBook[], activeId: string) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <h3 style="margin:0">📚 词库管理与新版课件导入</h3>
          <button class="btn btn-ghost" id="close-book" style="padding:6px 12px">关闭</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
          ${books
            .map(
              (b) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;border:2px solid ${b.id === activeId ? '#4f46e5' : '#e2e8f0'};background:${b.id === activeId ? '#eef2ff' : '#fff'}">
              <div>
                <div style="font-weight:700">${escapeHtml(b.name)} ${b.id === activeId ? '✅' : ''}</div>
                <div style="font-size:12px;color:#64748b">${escapeHtml(b.description)}</div>
              </div>
              <div style="display:flex;gap:6px">
                ${b.id !== activeId ? `<button class="btn btn-primary use-book" data-id="${b.id}" style="padding:6px 10px;font-size:12px">使用</button>` : ''}
                ${b.isCustom ? `<button class="btn btn-ghost del-book" data-id="${b.id}" style="padding:6px 10px;font-size:12px;color:#e11d48">删除</button>` : ''}
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <hr style="border:none;border-top:1px solid #e2e8f0;margin:14px 0" />
        <h4 style="margin:0 0 8px">➕ 导入新词表（支持新版课件 CSV / 文本粘贴）</h4>
        <input id="book-name" placeholder="词库名称（如：三年级上册新版 Unit 1）" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid #cbd5e1;margin-bottom:8px;font-size:14px" />
        <textarea id="book-text" rows="5" placeholder="每行一个单词和中文，用逗号、制表符或 | 分隔，例如：&#10;hello,你好&#10;friend,朋友&#10;apple,苹果" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid #cbd5e1;font-size:13px;font-family:inherit"></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;flex-wrap:wrap">
          <label class="btn btn-ghost" style="font-size:13px;padding:8px 12px">
            📄 选择 CSV/TXT 文件
            <input type="file" id="book-file" accept=".csv,.txt" style="display:none" />
          </label>
          <button class="btn btn-success" id="save-book">保存并使用</button>
        </div>
        <div id="book-msg" style="margin-top:8px;font-size:13px;color:#e11d48"></div>
      </div>
    `;
    root.appendChild(modal);

    modal.querySelector('#close-book')?.addEventListener('click', () => {
      showBookModal = false;
      renderHall();
    });

    modal.querySelectorAll<HTMLButtonElement>('.use-book').forEach((b) => {
      b.addEventListener('click', () => {
        setActiveBookId(b.dataset.id || '');
        showBookModal = false;
        renderHall();
      });
    });

    modal.querySelectorAll<HTMLButtonElement>('.del-book').forEach((b) => {
      b.addEventListener('click', () => {
        deleteCustomBook(b.dataset.id || '');
        renderHall();
      });
    });

    modal.querySelector('#book-file')?.addEventListener('change', async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const text = await file.text();
      const ta = modal.querySelector('#book-text') as HTMLTextAreaElement;
      const nameInput = modal.querySelector('#book-name') as HTMLInputElement;
      if (ta) ta.value = text;
      if (nameInput && !nameInput.value.trim()) {
        nameInput.value = file.name.replace(/\.(csv|txt)$/i, '');
      }
    });

    modal.querySelector('#save-book')?.addEventListener('click', () => {
      const name = (modal.querySelector('#book-name') as HTMLInputElement)?.value || '';
      const raw = (modal.querySelector('#book-text') as HTMLTextAreaElement)?.value || '';
      const words = parseWordLines(raw);
      if (words.length < 4) {
        const msg = modal.querySelector('#book-msg');
        if (msg) msg.textContent = '至少需要解析出 4 个有效单词（格式：word,中文释义）。';
        return;
      }
      saveCustomBook(name, words, []);
      showBookModal = false;
      renderHall();
    });
  }

  renderHall();
}
