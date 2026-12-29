import type { MountFn } from '../../app';
import { speakWord } from '../../audio/speech';
import {
  getAllWordProgress,
  getBookWords,
  getCurrentBookId,
  getWordProgress,
  recordWordAnswer,
  toggleFavoriteWord,
  toggleWrongWord,
  type StudyWordItem,
} from '../../core/studyPlan';
import { h, onTap } from '../common/dom';

export interface VocabStudyParams {
  bookId?: string;
  bookTitle?: string;
  initialTab?: 'list' | 'learn' | 'review' | 'dictation' | 'favorites' | 'wrong';
}

export const mountVocabStudy: MountFn = (root, ctx, rawParams?: VocabStudyParams) => {
  root.classList.add('sc-reader');

  const bookId = rawParams?.bookId || getCurrentBookId();
  const bookTitle = rawParams?.bookTitle || '当前教材';
  const allWords = getBookWords(bookId);
  let activeTab: NonNullable<VocabStudyParams['initialTab']> = rawParams?.initialTab || 'list';
  let activeUnit = 'all';

  const units = ['all', ...Array.from(new Set(allWords.map((w) => w.unit)))];

  const render = () => {
    root.innerHTML = '';

    const backBtn = h('button', { class: 'rd-btn', type: 'button' }, '← 返回点读首页');
    onTap(backBtn, () => {
      ctx.audio.play('tap');
      ctx.go('readerHub');
    });

    const tabs = [
      { key: 'list', label: '📋 单元词表' },
      { key: 'learn', label: '🌱 新学模式' },
      { key: 'review', label: '🔄 艾宾浩斯复习' },
      { key: 'dictation', label: '✍️ 听写模式' },
      { key: 'favorites', label: '⭐ 收藏本' },
      { key: 'wrong', label: '📕 错题本' },
    ] as const;

    const tabRow = h('div', { class: 'rd-top-group' });
    for (const t of tabs) {
      const btn = h(
        'button',
        { class: `rd-btn${activeTab === t.key ? ' rd-btn-primary' : ''}`, type: 'button' },
        t.label,
      );
      onTap(btn, () => {
        ctx.audio.play('tap');
        activeTab = t.key;
        render();
      });
      tabRow.appendChild(btn);
    }

    const topbar = h('div', { class: 'rd-topbar' },
      h('div', { class: 'rd-top-group' }, backBtn, h('div', { class: 'rd-title' }, `📖 ${bookTitle} · 单词学习`)),
      tabRow,
    );

    const body = h('div', { class: 'rd-shelf' });
    root.appendChild(topbar);
    root.appendChild(body);

    if (activeTab === 'list') {
      renderWordList(body);
    } else if (activeTab === 'favorites' || activeTab === 'wrong') {
      renderSavedList(body, activeTab);
    } else {
      renderPractice(body, activeTab);
    }
  };

  const renderWordList = (container: HTMLElement) => {
    const unitBar = h('div', { class: 'rd-import-bar' });
    for (const u of units) {
      const btn = h('button', { class: `rd-btn${activeUnit === u ? ' rd-btn-primary' : ''}`, type: 'button' }, u === 'all' ? '全部单元' : u);
      onTap(btn, () => {
        activeUnit = u;
        render();
      });
      unitBar.appendChild(btn);
    }
    container.appendChild(unitBar);

    const shown = allWords.filter((w) => activeUnit === 'all' || w.unit === activeUnit);
    const grid = h('div', { class: 'rd-book-grid' });

    for (const w of shown) {
      const prog = getWordProgress(bookId, w.en);
      const statusText = prog?.status === 'mastered' ? '已掌握' : prog?.status === 'learning' ? '学习中' : '新词';
      const statusColor = prog?.status === 'mastered' ? '#16a34a' : prog?.status === 'learning' ? '#0284c7' : '#64748b';

      const spkBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🔊 发音');
      const favBtn = h('button', { class: 'rd-btn', type: 'button' }, prog?.isFavorite ? '⭐ 已收藏' : '☆ 收藏');
      const wrgBtn = h('button', { class: 'rd-btn', type: 'button' }, prog?.isWrong ? '📕 已入错题' : '错题');

      onTap(spkBtn, () => speakWord(w.en, ctx.settings.muted));
      onTap(favBtn, () => {
        const next = toggleFavoriteWord(w);
        favBtn.textContent = next ? '⭐ 已收藏' : '☆ 收藏';
      });
      onTap(wrgBtn, () => {
        const next = toggleWrongWord(w);
        wrgBtn.textContent = next ? '📕 已入错题' : '错题';
      });

      grid.appendChild(
        h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
          h('div', { style: 'display:flex;justify-content:space-between;align-items:center;' },
            h('span', { class: 'rd-book-badge' }, w.unit),
            h('span', { style: `font-size:16px;font-weight:800;color:${statusColor};` }, statusText),
          ),
          h('div', { style: 'font-size:30px;font-weight:900;color:#0f172a;' },
            w.en,
            w.phonetic ? h('span', { style: 'font-size:19px;color:#0284c7;margin-left:10px;font-weight:600;' }, w.phonetic) : null,
          ),
          h('div', { style: 'font-size:20px;color:#475569;' }, w.zh),
          h('div', { class: 'rd-book-actions' }, spkBtn, favBtn, wrgBtn),
        ),
      );
    }
    container.appendChild(grid);
  };

  const renderSavedList = (container: HTMLElement, kind: 'favorites' | 'wrong') => {
    const records = getAllWordProgress().filter((r) => (kind === 'favorites' ? r.isFavorite : r.isWrong));
    if (!records.length) {
      container.appendChild(
        h('div', { style: 'text-align:center;padding:80px;font-size:28px;color:#64748b;' },
          kind === 'favorites' ? '暂无收藏单词，可在词表或点读中点击收藏' : '暂无错题记录，继续保持！',
        ),
      );
      return;
    }

    const grid = h('div', { class: 'rd-book-grid' });
    for (const r of records) {
      const item: StudyWordItem = { id: r.wordKey, bookId: r.bookId, unit: r.unit, en: r.en, phonetic: r.phonetic, zh: r.zh };
      const spkBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🔊 朗读');
      const remBtn = h('button', { class: 'rd-btn rd-btn-danger', type: 'button' }, '移除');
      onTap(spkBtn, () => speakWord(r.en, ctx.settings.muted));
      onTap(remBtn, () => {
        if (kind === 'favorites') toggleFavoriteWord(item);
        else toggleWrongWord(item);
        render();
      });

      grid.appendChild(
        h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
          h('div', { style: 'font-size:28px;font-weight:900;' }, r.en),
          h('div', { style: 'font-size:20px;color:#475569;' }, r.zh),
          h('div', { class: 'rd-book-actions' }, spkBtn, remBtn),
        ),
      );
    }
    container.appendChild(grid);
  };

  const renderPractice = (container: HTMLElement, mode: 'learn' | 'review' | 'dictation') => {
    const now = Date.now();
    let pool = allWords.filter((w) => {
      const rec = getWordProgress(bookId, w.en);
      if (mode === 'learn') return !rec || rec.status === 'new';
      if (mode === 'review') return rec && rec.status !== 'new' && rec.nextReviewAt <= now;
      return true;
    });
    if (!pool.length) pool = allWords.slice(0, 10);
    const queue = pool.slice(0, 10);
    let idx = 0;
    let correctCnt = 0;

    const card = h('div', { style: 'background:#fff;border-radius:24px;padding:36px;max-width:900px;margin:20px auto;width:100%;border:2px solid #e2e8f0;display:flex;flex-direction:column;gap:20px;' });
    container.appendChild(card);

    const showStep = () => {
      card.innerHTML = '';
      if (idx >= queue.length) {
        card.append(
          h('div', { style: 'font-size:40px;font-weight:900;text-align:center;' }, '🎉 本组练习完成！'),
          h('div', { style: 'font-size:24px;color:#475569;text-align:center;' }, `完成 ${queue.length} 词 · 答对 ${correctCnt} 词 · 首页统计已实时更新`),
          (() => {
            const btn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button', style: 'align-self:center;padding:14px 36px;font-size:24px;' }, '返回点读首页查看进度');
            onTap(btn, () => ctx.go('readerHub'));
            return btn;
          })(),
        );
        return;
      }

      const w = queue[idx];
      speakWord(w.en, ctx.settings.muted);

      const progLine = h('div', { style: 'font-size:20px;color:#64748b;font-weight:700;' }, `第 ${idx + 1} / ${queue.length} 词 · ${w.unit}`);
      const spkBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🔊 再听一遍');
      onTap(spkBtn, () => speakWord(w.en, ctx.settings.muted));
      card.append(h('div', { style: 'display:flex;justify-content:space-between;align-items:center;' }, progLine, spkBtn));

      if (mode === 'dictation') {
        const input = h('input', { class: 'rd-input', placeholder: '请听音拼写英文单词...', style: 'font-size:32px;padding:16px;' }) as HTMLInputElement;
        const hintEl = h('div', { style: 'font-size:22px;color:#475569;' }, `中文提示：${w.zh}`);
        const msgEl = h('div', { style: 'font-size:22px;font-weight:800;' }, '');
        const checkBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button', style: 'font-size:24px;padding:14px;' }, '检查拼写');

        let done = false;
        onTap(checkBtn, () => {
          if (!done) {
            done = true;
            const ok = input.value.trim().toLowerCase() === w.en.toLowerCase();
            recordWordAnswer(w, ok);
            if (ok) {
              correctCnt += 1;
              ctx.audio.play('correct');
              msgEl.style.color = '#16a34a';
              msgEl.textContent = `✓ 拼写正确！${w.en} ${w.phonetic}`;
            } else {
              ctx.audio.play('wrong');
              msgEl.style.color = '#dc2626';
              msgEl.textContent = `✕ 正确拼写：${w.en}（已加入错题本）`;
            }
            checkBtn.textContent = '下一词 →';
          } else {
            idx += 1;
            showStep();
          }
        });
        card.append(hintEl, input, msgEl, checkBtn);
      } else {
        // 新学 / 复习四选一
        const others = allWords.filter((x) => x.en !== w.en).slice(0, 20);
        const picks = [w];
        for (let k = 0; k < others.length && picks.length < 4; k++) {
          picks.push(others[(idx * 3 + k) % others.length]);
        }
        picks.sort((a, b) => a.en.localeCompare(b.en));

        card.append(
          h('div', { style: 'font-size:44px;font-weight:900;text-align:center;' },
            w.en,
            w.phonetic ? h('div', { style: 'font-size:22px;color:#0284c7;margin-top:6px;' }, w.phonetic) : null,
          ),
        );

        const optsGrid = h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:14px;' });
        const msgEl = h('div', { style: 'font-size:22px;font-weight:800;text-align:center;' }, '');
        let answered = false;

        for (const opt of picks) {
          const btn = h('button', { class: 'rd-btn', type: 'button', style: 'padding:18px;font-size:22px;text-align:left;' }, opt.zh);
          onTap(btn, () => {
            if (answered) return;
            answered = true;
            const ok = opt.en === w.en;
            recordWordAnswer(w, ok);
            if (ok) {
              correctCnt += 1;
              btn.classList.add('rd-btn-green');
              ctx.audio.play('correct');
              msgEl.style.color = '#16a34a';
              msgEl.textContent = '✓ 答对！已更新艾宾浩斯复习计划';
            } else {
              btn.classList.add('rd-btn-danger');
              ctx.audio.play('wrong');
              msgEl.style.color = '#dc2626';
              msgEl.textContent = `✕ 正确答案：${w.zh}（已加入错题本）`;
            }
            window.setTimeout(() => {
              idx += 1;
              showStep();
            }, 900);
          });
          optsGrid.appendChild(btn);
        }
        card.append(optsGrid, msgEl);
      }
    };

    showStep();
  };

  render();
};
