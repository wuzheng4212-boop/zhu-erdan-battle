import { sfx, speakEnglish } from '../audio/sfx';
import { WordBook, WordItem } from '../types';
import { escapeHtml, pickRandom, shuffle } from '../utils/helpers';
import {
  addStudySeconds,
  EBBINGHAUS_STAGE_LABELS,
  getBookStats,
  getTotalAchievements,
  getWeekCalendar,
  loadEbbinghausProgress,
  recordWordAttempt,
  saveEbbinghausProgress,
  splitPhonicsChunks,
  toggleWrongBookWord,
} from './engine';

export interface EbbinghausHost {
  getBook: () => WordBook;
  onSwitchBook: () => void;
  onExit: () => void;
}

const WORD_EMOJI: Record<string, string> = {
  hello: '👋', name: '🪪', friend: '🤝', ear: '👂', hand: '✋', eye: '👁️', mouth: '👄', arm: '💪',
  smile: '😊', listen: '🎧', help: '🫶', share: '🍪', mum: '👩', dad: '👨', grandma: '👵', grandpa: '👴',
  sister: '👧', brother: '👦', family: '👨‍👩‍👧‍👦', baby: '👶', dog: '🐶', cat: '🐱', bird: '🐦', fish: '🐟',
  rabbit: '🐰', fox: '🦊', panda: '🐼', monkey: '🐒', tiger: '🐯', lion: '🦁', apple: '🍎', banana: '🍌',
  orange: '🍊', grape: '🍇', tree: '🌳', flower: '🌸', grass: '🌿', water: '💧', sun: '☀️', air: '🌬️',
  red: '🟥', blue: '🟦', yellow: '🟨', green: '🟩', purple: '🟪', brown: '🟫', black: '⬛', white: '⬜',
  pink: '🩷', one: '1️⃣', two: '2️⃣', three: '3️⃣', four: '4️⃣', five: '5️⃣', six: '6️⃣', seven: '7️⃣',
  eight: '8️⃣', nine: '9️⃣', ten: '🔟', cake: '🎂',
};

function getWordVisual(word: string): string {
  return WORD_EMOJI[word.toLowerCase()] || '📖';
}

export function mountEbbinghausView(root: HTMLElement, host: EbbinghausHost): () => void {
  let progress = loadEbbinghausProgress();
  let mode: 'dashboard' | 'quiz' | 'detail' = 'dashboard';
  let studyKind: 'new' | 'review' = 'new';
  let studyQueue: WordItem[] = [];
  let studyIdx = 0;
  let quizOptions: WordItem[] = [];
  let selectedOptionId: string | null = null;
  let lastAnswerCorrect = false;
  let detailTab: 'phrases' | 'forms' | 'roots' | 'synonyms' = 'phrases';
  let phonicsMode: 'phonics' | 'demo' = 'phonics';
  let sessionStartMs = 0;
  let showDetailModal = false;
  let showPlanModal = false;

  function render() {
    if (mode === 'quiz') {
      renderQuizStep();
    } else if (mode === 'detail') {
      renderDetailStep();
    } else {
      renderDashboard();
    }
  }

  function prepareQuiz(word: WordItem) {
    const book = host.getBook();
    const distractors = pickRandom(book.words, 3, word);
    quizOptions = shuffle([word, ...distractors]);
    selectedOptionId = null;
    lastAnswerCorrect = false;
    speakEnglish(word.word, 0.92);
  }

  function startSession(kind: 'new' | 'review') {
    const book = host.getBook();
    const stats = getBookStats(progress, book);
    const queue = kind === 'new' ? [...stats.todayNewQueue] : [...stats.dueReviewWords];
    if (!queue.length) return;

    studyKind = kind;
    studyQueue = queue;
    studyIdx = 0;
    sessionStartMs = Date.now();
    mode = 'quiz';
    prepareQuiz(studyQueue[0]);
    render();
  }

  function finishSession() {
    const elapsedSec = Math.max(10, Math.round((Date.now() - sessionStartMs) / 1000));
    addStudySeconds(progress, elapsedSec);
    progress = loadEbbinghausProgress();
    sfx.win();
    mode = 'dashboard';
    render();
  }

  function renderDashboard() {
    const book = host.getBook();
    const stats = getBookStats(progress, book);
    const week = getWeekCalendar(progress);
    const ach = getTotalAchievements(progress);
    const pct = stats.totalWords ? Math.round((stats.masteredCount / stats.totalWords) * 100) : 0;
    const estMinutes = Math.max(1, Math.ceil((stats.todayNewQueue.length + stats.dueReviewWords.length) * 0.5));
    const newLeft = stats.todayNewQueue.length;
    const reviewLeft = stats.dueReviewWords.length;

    root.innerHTML = `
      <div class="eb-page">
        <div class="eb-hero">
          <div class="eb-topbar">
            <button class="eb-back-btn" id="eb-exit">← 返回游戏大厅</button>
            <span style="font-size:14px;font-weight:700;opacity:0.95">错题本 (${progress.wrongBookIds.length})</span>
          </div>
          <h1 class="eb-title">艾宾浩斯记忆法</h1>
          <button class="eb-subtitle-pill" id="eb-detail-btn">
            高效背词 · 科学记忆 · 对抗遗忘 <span class="eb-qmark">?</span>
          </button>
        </div>

        <div class="eb-container">
          <div class="eb-card eb-book-card">
            <div class="eb-book-cover">
              <div style="font-size:12px;opacity:0.9">英语</div>
              <div style="font-size:16px;font-weight:800;margin-top:4px">词书</div>
            </div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <strong style="font-size:17px">${escapeHtml(book.name)}</strong>
                <button class="eb-switch-btn" id="eb-switch-book">⇄ 切换</button>
              </div>
              <div style="font-size:12px;color:#64748b;margin-top:4px">${escapeHtml(book.description)}</div>
              <div class="eb-progress-bar"><div class="eb-progress-fill" style="width:${pct}%"></div></div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#64748b;margin-top:6px">
                <span>已掌握 <b style="color:#16a34a">${stats.masteredCount}</b>/${stats.totalWords} 词</span>
                <span>预计 <b>${stats.estimatedDays}</b> 天完成</span>
              </div>
            </div>
          </div>

          <div class="eb-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
              <div style="display:flex;align-items:center;gap:8px">
                <strong style="font-size:17px">今日计划</strong>
                <span style="font-size:12px;color:#64748b">🕒 预计需要 <b style="color:#ea580c">${estMinutes}</b> 分钟</span>
              </div>
              <button class="eb-plan-btn" id="eb-edit-plan">📝 修改计划</button>
            </div>

            <div class="eb-plan-grid">
              <div class="eb-stat-box new">
                <div class="eb-stat-num">${newLeft}<span class="eb-stat-sub">/${stats.todayNewTotal}</span></div>
                <div class="eb-stat-label">待新学</div>
              </div>
              <div class="eb-stat-box review">
                <div class="eb-stat-num">${reviewLeft}<span class="eb-stat-sub">/${reviewLeft + stats.todayReviewedDone}</span></div>
                <div class="eb-stat-label">待复习</div>
              </div>
            </div>

            <div class="eb-plan-actions">
              <button class="eb-action-btn green" id="eb-start-new" ${newLeft === 0 ? 'disabled' : ''}>
                ${newLeft === 0 ? '今日新学已完成' : '学习'}
              </button>
              <button class="eb-action-btn orange" id="eb-start-review" ${reviewLeft === 0 ? 'disabled' : ''}>
                ${reviewLeft === 0 ? '复习完成' : `开始复习 (${reviewLeft})`}
              </button>
            </div>
          </div>

          <div class="eb-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
              <strong style="font-size:17px">本周打卡</strong>
              <span style="font-size:12px;color:#16a34a;font-weight:700">坚持每日背词</span>
            </div>
            <div class="eb-week-row">
              ${week
                .map(
                  (d) => `
                <div class="eb-day-col ${d.isToday ? 'today' : ''}">
                  <span class="eb-day-label">${d.label}</span>
                  <span class="eb-day-circle ${d.checked ? 'checked' : ''}">${d.checked ? '✓' : d.dateNum}</span>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="eb-today-summary">
              <div>
                <div style="font-size:18px;font-weight:800">${stats.todayNewDone + stats.todayReviewedDone} <span style="font-size:12px;font-weight:600">词</span></div>
                <div style="font-size:12px;color:#64748b">今日学习/复习</div>
              </div>
              <div style="width:1px;background:#e2e8f0"></div>
              <div>
                <div style="font-size:18px;font-weight:800">${Math.round(stats.todaySeconds / 60)} <span style="font-size:12px;font-weight:600">分钟</span></div>
                <div style="font-size:12px;color:#64748b">今日学习时长</div>
              </div>
            </div>
          </div>

          <div class="eb-card">
            <strong style="font-size:17px">学习成果</strong>
            <div class="eb-ach-grid">
              <div class="eb-ach-item">
                <div class="eb-ach-val">${ach.masteredTotal} <span>词</span></div>
                <div class="eb-ach-lbl">累计掌握</div>
              </div>
              <div class="eb-ach-item">
                <div class="eb-ach-val">${ach.checkInDays} <span>天</span></div>
                <div class="eb-ach-lbl">累计打卡</div>
              </div>
              <div class="eb-ach-item">
                <div class="eb-ach-val">${ach.totalMinutes} <span>分钟</span></div>
                <div class="eb-ach-lbl">累计学习</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#eb-exit')?.addEventListener('click', () => {
      sfx.click();
      host.onExit();
    });
    root.querySelector('#eb-switch-book')?.addEventListener('click', () => {
      sfx.click();
      host.onSwitchBook();
    });
    root.querySelector('#eb-detail-btn')?.addEventListener('click', () => {
      sfx.click();
      showDetailModal = true;
      renderDashboard();
    });
    root.querySelector('#eb-edit-plan')?.addEventListener('click', () => {
      sfx.click();
      showPlanModal = true;
      renderDashboard();
    });
    root.querySelector('#eb-start-new')?.addEventListener('click', () => {
      sfx.click();
      startSession('new');
    });
    root.querySelector('#eb-start-review')?.addEventListener('click', () => {
      sfx.click();
      startSession('review');
    });

    if (showDetailModal) renderDetailModal();
    if (showPlanModal) renderPlanModal();
  }

  function renderQuizStep() {
    const word = studyQueue[studyIdx];
    if (!word) {
      finishSession();
      return;
    }
    const inWrongBook = progress.wrongBookIds.includes(word.id);

    root.innerHTML = `
      <div class="eb-page" style="background:#f8fafc">
        <div class="eb-study-topbar">
          <button class="back-btn" id="eb-study-back">← 退出</button>
          <strong>背词计划 (${studyIdx + 1}/${studyQueue.length})</strong>
          <button class="eb-wrong-pill ${inWrongBook ? 'active' : ''}" id="eb-toggle-wrong">
            ${inWrongBook ? '✓ 已在错题本' : '+ 错题本'}
          </button>
        </div>

        <div class="eb-container" style="margin-top:10px;max-width:540px">
          <div style="display:flex;align-items:center;gap:6px;font-size:13px;color:#475569;font-weight:700">
            <span style="background:#ffedd5;color:#ea580c;padding:2px 6px;border-radius:6px">英汉互译</span>
            <span>请选择正确的释义</span>
          </div>

          <div class="eb-four-line-box">
            <div class="eb-four-line-word">${escapeHtml(word.word)}</div>
          </div>

          <div class="eb-audio-bar">
            <span class="eb-phonetic-pill">${escapeHtml(word.phonetic || `/${word.word}/`)}</span>
            <div class="eb-speed-group">
              <button class="eb-speed-btn" id="eb-speak-normal" title="正常语速">🔊</button>
              <span style="color:#cbd5e1">|</span>
              <button class="eb-speed-btn" id="eb-speak-slow" title="慢速朗读">🐢</button>
            </div>
          </div>

          <div class="eb-visual-grid">
            ${quizOptions
              .map((o) => {
                let cls = 'eb-visual-card';
                if (selectedOptionId) {
                  if (o.id === word.id) cls += ' ok';
                  else if (o.id === selectedOptionId) cls += ' bad';
                }
                return `
                  <button class="${cls}" data-oid="${o.id}">
                    <div class="eb-visual-emoji">${getWordVisual(o.word)}</div>
                    <div class="eb-visual-meaning">${escapeHtml(o.meaning)}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelector('#eb-study-back')?.addEventListener('click', exitStudyToDashboard);
    root.querySelector('#eb-speak-normal')?.addEventListener('click', () => speakEnglish(word.word, 0.92));
    root.querySelector('#eb-speak-slow')?.addEventListener('click', () => speakEnglish(word.word, 0.55));
    root.querySelector('#eb-toggle-wrong')?.addEventListener('click', () => {
      toggleWrongBookWord(progress, word.id);
      sfx.click();
      renderQuizStep();
    });

    root.querySelectorAll<HTMLButtonElement>('.eb-visual-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (selectedOptionId) return;
        const oid = btn.dataset.oid || '';
        selectedOptionId = oid;
        const book = host.getBook();
        if (oid === word.id) {
          lastAnswerCorrect = true;
          sfx.correct();
          progress = recordWordAttempt(progress, book.id, word.id, 'know', studyKind === 'new');
        } else {
          lastAnswerCorrect = false;
          sfx.wrong();
          progress = recordWordAttempt(progress, book.id, word.id, 'forget', studyKind === 'new');
          studyQueue.push(word);
        }
        renderQuizStep();
        window.setTimeout(() => {
          mode = 'detail';
          detailTab = 'phrases';
          render();
        }, 550);
      });
    });
  }

  function renderDetailStep() {
    const word = studyQueue[studyIdx];
    if (!word) {
      finishSession();
      return;
    }
    const chunks = splitPhonicsChunks(word.word);
    const inWrongBook = progress.wrongBookIds.includes(word.id);

    root.innerHTML = `
      <div class="eb-page" style="background:#f0fdf4;padding-bottom:84px">
        <div class="eb-study-topbar" style="background:transparent;border:none">
          <button class="back-btn" id="eb-study-back">← 退出</button>
          <strong>背词计划 (${studyIdx + 1}/${studyQueue.length})</strong>
          <span style="font-size:12px;font-weight:700;color:${lastAnswerCorrect ? '#16a34a' : '#e11d48'}">
            ${lastAnswerCorrect ? '✓ 回答正确' : '↺ 已加入本轮巩固'}
          </span>
        </div>

        <div class="eb-container" style="margin-top:6px;max-width:540px">
          <div class="eb-card" style="text-align:center">
            <div class="eb-four-line-box" style="margin-bottom:10px">
              <div class="eb-four-line-word">
                ${chunks
                  .map(
                    (c) =>
                      `<span style="color:${c.isVowel ? '#16a34a' : '#f97316'}">${escapeHtml(c.text)}</span>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="eb-audio-bar" style="margin-bottom:14px">
              <span class="eb-phonetic-pill">美⇌ ${escapeHtml(word.phonetic || `/${word.word}/`)}</span>
              <div class="eb-speed-group">
                <button class="eb-speed-btn" id="eb-speak-normal">🔊</button>
                <span style="color:#cbd5e1">|</span>
                <button class="eb-speed-btn" id="eb-speak-slow">🐢</button>
              </div>
            </div>

            <div class="eb-phonics-chips">
              ${chunks
                .map(
                  (c) => `
                <div class="eb-phonics-chip">
                  <div class="top">${escapeHtml(c.text)}</div>
                  <div class="bot">${escapeHtml(c.sound)}</div>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="eb-seg-toggle">
              <button class="${phonicsMode === 'phonics' ? 'active' : ''}" id="eb-mode-phonics">自然拼读</button>
              <button class="${phonicsMode === 'demo' ? 'active' : ''}" id="eb-mode-demo">示范朗读</button>
            </div>
          </div>

          <div class="eb-card">
            <span style="background:#f1f5f9;color:#475569;font-size:12px;font-weight:700;padding:3px 8px;border-radius:6px">释义</span>
            <div style="font-size:20px;font-weight:800;margin-top:8px;color:#0f172a">${escapeHtml(word.meaning)}</div>
          </div>

          <div class="eb-card">
            <div class="eb-detail-tabs">
              <button class="${detailTab === 'phrases' ? 'active' : ''}" data-tab="phrases">词组搭配</button>
              <button class="${detailTab === 'forms' ? 'active' : ''}" data-tab="forms">词态</button>
              <button class="${detailTab === 'roots' ? 'active' : ''}" data-tab="roots">词根</button>
              <button class="${detailTab === 'synonyms' ? 'active' : ''}" data-tab="synonyms">近义</button>
            </div>
            <div style="margin-top:12px;font-size:14px;color:#334155;line-height:1.7">
              ${renderDetailTabBody(word, detailTab)}
            </div>
          </div>
        </div>

        <div class="eb-bottom-bar">
          <button class="eb-wrong-btn ${inWrongBook ? 'active' : ''}" id="eb-bottom-wrong">
            <span>${inWrongBook ? '✅' : '☑️'}</span>
            <span>${inWrongBook ? '已加错题本' : '加入错题本'}</span>
          </button>
          <button class="eb-action-btn green" id="eb-continue" style="flex:1">继续</button>
        </div>
      </div>
    `;

    root.querySelector('#eb-study-back')?.addEventListener('click', exitStudyToDashboard);
    root.querySelector('#eb-speak-normal')?.addEventListener('click', () => speakEnglish(word.word, 0.92));
    root.querySelector('#eb-speak-slow')?.addEventListener('click', () => speakEnglish(word.word, 0.55));
    root.querySelector('#eb-mode-phonics')?.addEventListener('click', () => {
      phonicsMode = 'phonics';
      speakEnglish(chunks.map((c) => c.text).join(' '), 0.72);
      renderDetailStep();
    });
    root.querySelector('#eb-mode-demo')?.addEventListener('click', () => {
      phonicsMode = 'demo';
      speakEnglish(word.word, 0.92);
      renderDetailStep();
    });
    root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        detailTab = b.dataset.tab as typeof detailTab;
        renderDetailStep();
      });
    });
    root.querySelector('#eb-bottom-wrong')?.addEventListener('click', () => {
      toggleWrongBookWord(progress, word.id);
      sfx.click();
      renderDetailStep();
    });
    root.querySelector('#eb-continue')?.addEventListener('click', () => {
      sfx.click();
      if (studyIdx + 1 < studyQueue.length) {
        studyIdx += 1;
        mode = 'quiz';
        prepareQuiz(studyQueue[studyIdx]);
        render();
      } else {
        finishSession();
      }
    });
  }

  function renderDetailTabBody(word: WordItem, tab: typeof detailTab): string {
    if (tab === 'phrases') {
      return `
        <div><strong>my ${escapeHtml(word.word)}</strong><div style="color:#64748b;font-size:12px">我的${escapeHtml(word.meaning)}</div></div>
        <div style="margin-top:8px"><strong>a good ${escapeHtml(word.word)}</strong><div style="color:#64748b;font-size:12px">一个好的${escapeHtml(word.meaning)}</div></div>
      `;
    }
    if (tab === 'forms') {
      return `<div>原形：<b>${escapeHtml(word.word)}</b> · 复数/三单参考：<b>${escapeHtml(word.word)}s</b></div>`;
    }
    if (tab === 'roots') {
      return `<div>所属单元：<b>${escapeHtml(word.unit || '核心词汇')}</b> · 按音节拆分记忆更牢固</div>`;
    }
    return `<div>关联词义：<b>${escapeHtml(word.meaning)}</b>（建议结合例句朗读巩固）</div>`;
  }

  function exitStudyToDashboard() {
    const elapsedSec = Math.max(5, Math.round((Date.now() - sessionStartMs) / 1000));
    addStudySeconds(progress, elapsedSec);
    progress = loadEbbinghausProgress();
    mode = 'dashboard';
    render();
  }

  function renderDetailModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card">
        <h3 style="margin:0 0 10px;color:#15803d">🧠 艾宾浩斯抗遗忘记忆曲线</h3>
        <p style="font-size:14px;color:#475569;line-height:1.6">
          根据艾宾浩斯遗忘曲线规律，系统会在以下 <b>8 个黄金节点</b> 自动安排复习：
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">
          ${EBBINGHAUS_STAGE_LABELS.map(
            (lbl, i) => `<span style="background:#dcfce7;color:#15803d;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:700">第${i + 1}次：${lbl}后</span>`
          ).join('')}
        </div>
        <button class="btn btn-success" id="eb-close-detail" style="width:100%;margin-top:8px">我知道了</button>
      </div>
    `;
    root.appendChild(modal);
    modal.querySelector('#eb-close-detail')?.addEventListener('click', () => {
      showDetailModal = false;
      renderDashboard();
    });
  }

  function renderPlanModal() {
    const options = [5, 10, 15, 20, 30];
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card">
        <h3 style="margin:0 0 12px">📝 修改每日新学计划</h3>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px">
          ${options
            .map(
              (n) => `<button class="btn ${progress.dailyTarget === n ? 'btn-success' : 'btn-ghost'} plan-opt" data-n="${n}">${n} 词/天</button>`
            )
            .join('')}
        </div>
        <button class="btn btn-ghost" id="eb-close-plan" style="width:100%">取消</button>
      </div>
    `;
    root.appendChild(modal);
    modal.querySelector('#eb-close-plan')?.addEventListener('click', () => {
      showPlanModal = false;
      renderDashboard();
    });
    modal.querySelectorAll<HTMLButtonElement>('.plan-opt').forEach((b) => {
      b.addEventListener('click', () => {
        progress.dailyTarget = Number(b.dataset.n) || 5;
        saveEbbinghausProgress(progress);
        showPlanModal = false;
        sfx.click();
        renderDashboard();
      });
    });
  }

  render();
  return () => {};
}
