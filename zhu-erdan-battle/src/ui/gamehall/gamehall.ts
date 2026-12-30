import type { MountFn } from '../../app';
import { buildSentencesForWords, JIJIAO_2022_GRADES } from '../../data/jijiao2022Catalog';
import { sfx, speakEnglish } from '../../gamehall/audio/sfx';
import { stopSpeech } from '../../audio/speech';
import { mountEbbinghausView } from '../../gamehall/ebbinghaus/view';
import { mountBalloonGame } from '../../gamehall/games/balloon';
import { mountDefenseGame } from '../../gamehall/games/defense';
import { mountFishingGame } from '../../gamehall/games/fishing';
import { mountIslandGame } from '../../gamehall/games/island';
import { mountMatchGame } from '../../gamehall/games/match';
import { mountNinjaGame } from '../../gamehall/games/ninja';
import { mountPkGame } from '../../gamehall/games/pk';
import { mountPonyGame } from '../../gamehall/games/pony';
import { GAMES } from '../../gamehall/games/registry';
import { mountSpaceGame } from '../../gamehall/games/space';
import { mountWhackGame } from '../../gamehall/games/whack';
import { PHONICS_ITEMS } from '../../gamehall/phonics';
import type { GameId, GameResult, GameRuntime, WordBook } from '../../gamehall/types';
import { escapeHtml } from '../../gamehall/utils/helpers';

const BEST_SCORE_KEY = 'egh_best_scores_v1';
const GRADE_KEY = 'egh_selected_grade_v1';
const UNIT_KEY = 'egh_selected_unit_v1';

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

export const mountGameHall: MountFn = (root, ctx, params?: { mode?: 'hall' | 'ebbinghaus' }) => {
  let selectedGradeName = localStorage.getItem(GRADE_KEY) || JIJIAO_2022_GRADES[0]?.name || '三年级上册';
  let selectedUnitId = localStorage.getItem(UNIT_KEY) || 'ALL';
  let cleanupSub: (() => void) | null = null;
  let activeGame: GameId | null = null;
  let showBookModal = false;

  function getGradeBook() {
    return JIJIAO_2022_GRADES.find((g) => g.name === selectedGradeName) || JIJIAO_2022_GRADES[0];
  }

  function getActiveWordBook(): WordBook {
    const gb = getGradeBook();
    const unit = selectedUnitId === 'ALL' ? null : gb.units.find((u) => u.id === selectedUnitId);
    const words = unit ? unit.words : gb.allWords;
    // 确保每个小游戏至少有 4 个词（极少数情况兜底到全册）
    const safeWords = words.length >= 4 ? words : gb.allWords;
    return {
      id: unit ? `jj2022-${unit.id}` : `jj2022-${gb.id}-all`,
      name: unit ? `${gb.name} · ${unit.title}` : `${gb.name} · 全册汇总`,
      description: `${gb.stage} · 冀教版2022课标 · ${safeWords.length} 个单词`,
      words: safeWords,
      sentences: buildSentencesForWords(safeWords),
    };
  }

  function clearSub() {
    stopSpeech();
    ctx.audio.stopAmbience();
    if (cleanupSub) {
      cleanupSub();
      cleanupSub = null;
    }
  }

  function exitToHall() {
    clearSub();
    activeGame = null;
    ctx.audio.startBgm('lobby');
    renderHall();
  }

  function openEbbinghaus() {
    clearSub();
    activeGame = null;
    ctx.audio.startBgm('puzzle');
    cleanupSub = mountEbbinghausView(root, {
      getBook: getActiveWordBook,
      onSwitchBook: () => {
        clearSub();
        showBookModal = true;
        renderHall();
      },
      onExit: exitToHall,
    });
  }

  function startGame(gameId: GameId) {
    clearSub();
    activeGame = gameId;
    if (gameId === 'match' || gameId === 'balloon' || gameId === 'island') {
      ctx.audio.startBgm('puzzle');
    } else {
      ctx.audio.startBgm('action');
    }
    if (gameId === 'fishing' || gameId === 'pony') {
      ctx.audio.startAmbience('water');
    } else if (gameId === 'space') {
      ctx.audio.startAmbience('space');
    }
    const book = getActiveWordBook();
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
        renderResultModal(res);
      },
      exit: exitToHall,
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

    cleanupSub = mounters[gameId](root, rt);
  }

  function renderResultModal(res: GameResult) {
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
      exitToHall();
    });
    modal.querySelector('#res-replay')?.addEventListener('click', () => {
      sfx.click();
      if (activeGame) startGame(activeGame);
    });
  }

  function renderHall() {
    const gb = getGradeBook();
    const book = getActiveWordBook();
    const best = loadBestRecords();
    const totalStars = Object.values(best).reduce((acc, r) => acc + r.stars, 0);

    root.innerHTML = `
      <header class="hall-hero">
        <div class="hall-hero-inner">
          <div class="hall-title-wrap">
            <h1>🎮 英语趣味游戏大厅</h1>
            <p>冀教版 2022 课标分年级分单元词库 · 10款小游戏 + 艾宾浩斯记忆法</p>
          </div>
          <div class="hall-toolbar">
            <button class="pill-btn" id="btn-home">🏠 返回主菜单</button>
            <span class="pill-btn">⭐ 星数 ${totalStars}/30</span>
            <button class="pill-btn solid" id="btn-ebbinghaus" style="background:#dcfce7;color:#15803d;border-color:#86efac">🧠 艾宾浩斯记忆法</button>
          </div>
        </div>
      </header>

      <main class="hall-main">
        <div class="gh-selector-bar">
          <div class="gh-filter-row">
            <span class="gh-filter-label">年级：</span>
            ${JIJIAO_2022_GRADES.map(
              (g) => `<button class="gh-chip ${g.name === gb.name ? 'active' : ''}" data-grade="${escapeHtml(g.name)}">${escapeHtml(g.name)}</button>`
            ).join('')}
          </div>
          <div class="gh-filter-row">
            <span class="gh-filter-label">单元：</span>
            <button class="gh-chip unit ${selectedUnitId === 'ALL' ? 'active' : ''}" data-unit="ALL">全册 (${gb.allWords.length}词)</button>
            ${gb.units
              .map(
                (u) => `<button class="gh-chip unit ${selectedUnitId === u.id ? 'active' : ''}" data-unit="${u.id}">${escapeHtml(u.title)} (${u.words.length})</button>`
              )
              .join('')}
          </div>
          <div style="font-size:13px;color:#64748b">
            当前已选：<b style="color:#4f46e5">${escapeHtml(book.name)}</b>（共 <b>${book.words.length}</b> 词，小游戏与艾宾浩斯记忆法均使用此单元词库）
          </div>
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

    root.querySelector('#btn-home')?.addEventListener('click', () => {
      sfx.click();
      ctx.go('home');
    });
    root.querySelector('#btn-ebbinghaus')?.addEventListener('click', () => {
      sfx.click();
      openEbbinghaus();
    });
    root.querySelectorAll<HTMLButtonElement>('[data-grade]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedGradeName = b.dataset.grade || selectedGradeName;
        selectedUnitId = 'ALL';
        localStorage.setItem(GRADE_KEY, selectedGradeName);
        localStorage.setItem(UNIT_KEY, selectedUnitId);
        sfx.click();
        renderHall();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-unit]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedUnitId = b.dataset.unit || 'ALL';
        localStorage.setItem(UNIT_KEY, selectedUnitId);
        sfx.click();
        renderHall();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('.game-card').forEach((card) => {
      card.addEventListener('click', () => {
        sfx.click();
        startGame(card.dataset.gid as GameId);
      });
    });

    if (showBookModal) {
      showBookModal = false;
    }
  }

  if (params?.mode === 'ebbinghaus') {
    openEbbinghaus();
  } else {
    renderHall();
  }

  return () => {
    clearSub();
  };
};
