import type { MountFn } from '../../app';
import { speakWord } from '../../audio/speech';
import {
  ensureAllBuiltinBooks,
  ensureSampleBook,
  getPagesByBook,
  listBooks,
  type ReaderBook,
} from '../../core/readerDb';
import { importImageBook, importPdfBook, renderPageImageUrl } from '../../core/readerImport';
import { importBooksZipBundle } from '../../core/zipBookImport';
import { makeOriginalBookCoverDataUrl } from '../../data/booksCatalogMeta';
import { getBookStudyStats, getCurrentBookId, setCurrentBookId } from '../../core/studyPlan';
import { h, onTap } from '../common/dom';
import { createVideoCompanion } from '../common/videoCompanion';

const PHONICS_ITEMS = [
  { ipa: '/iː/', sample: 'see', zh: '长元音，嘴角向两边拉开' },
  { ipa: '/ɪ/', sample: 'sit', zh: '短元音，短促有力' },
  { ipa: '/e/', sample: 'pen', zh: '嘴唇微张一指宽' },
  { ipa: '/æ/', sample: 'apple', zh: '梅花音，嘴巴张大' },
  { ipa: '/ɑː/', sample: 'car', zh: '口腔打开，声音浑厚' },
  { ipa: '/uː/', sample: 'blue', zh: '双唇收圆向前突出' },
  { ipa: '/eɪ/', sample: 'name', zh: '字母 A 本身音' },
  { ipa: '/aɪ/', sample: 'hi', zh: '字母 I 本身音' },
  { ipa: '/əʊ/', sample: 'hello', zh: '由 /ə/ 滑向 /ʊ/' },
  { ipa: '/θ/', sample: 'thank', zh: '轻咬舌尖轻吹气' },
  { ipa: '/ʃ/', sample: 'she', zh: '双唇略突出，像“嘘”' },
  { ipa: '/tʃ/', sample: 'teacher', zh: '舌尖抵上龈爆破' },
];

const DAILY_RULES = [
  { title: '连读规则：辅音 + 元音', desc: '如 "Look at it." 读作 /lʊk æt ɪt/，前后自然连起来。', ex: 'Look at it.' },
  { title: '一般疑问句语调上扬', desc: '用升调提问，如 "What is your name?" 句尾可轻柔上扬。', ex: 'How are you?' },
  { title: '缩写词常见读法', desc: "I'm = I am，What's = What is，日常对话优先读缩写更地道。", ex: "Hi! I'm Jenny." },
  { title: 'be 动词搭配口诀', desc: '我用 am，你用 are，is 连着他她它（he/she/it）。', ex: 'This is my school.' },
  { title: '名词复数 -s/-es', desc: '表示两个及以上物品时，词尾加 s 或 es。', ex: 'I have two books.' },
  { title: '礼貌用语黄金句型', desc: '收到帮助说 Thank you，回答别人说 You are welcome。', ex: 'Thank you very much.' },
];

export const mountReaderHub: MountFn = (root, ctx) => {
  root.classList.add('sc-reader');

  let activeModal: 'none' | 'daily' | 'phonics' = 'none';
  let activeCompanion: ReturnType<typeof createVideoCompanion> | null = null;

  const render = async () => {
    if (activeCompanion) {
      activeCompanion.destroy();
      activeCompanion = null;
    }
    await ensureAllBuiltinBooks('./books/index.json');
    await ensureSampleBook();
    const books = await listBooks();
    let curId = getCurrentBookId();
    let curBook: ReaderBook | undefined =
      books.find((b) => b.id === curId) ||
      books.find((b) => b.id === 'builtin-book-grade3a') ||
      books[0];
    if (curBook && curBook.id !== curId) {
      setCurrentBookId(curBook.id);
      curId = curBook.id;
    }

    const stats = getBookStudyStats(curId);
    root.innerHTML = '';

    // 1. 顶部搜索与导航栏
    const homeBtn = h('button', { class: 'rd-btn', type: 'button' }, '← 游戏首页');
    onTap(homeBtn, () => {
      ctx.audio.play('tap');
      ctx.go('home');
    });

    const searchInput = h('input', {
      class: 'rd-input',
      placeholder: '搜索书名 / 版本（如：冀教版）/ 年级（如：三年级）',
      style: 'width:420px;font-size:18px;',
    }) as HTMLInputElement;
    const searchBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🔍 搜索教材');
    const shelfBtn = h('button', { class: 'rd-btn', type: 'button' }, `📚 全部书架 (${books.length})`);

    onTap(searchBtn, () => {
      ctx.audio.play('tap');
      const kw = searchInput.value.trim();
      if (/九.*下|九下|9b/i.test(kw)) {
        window.alert('九年级下册暂缺课件，当前提供三年级上册至九年级上册共 13 册实册课件。');
        return;
      }
      ctx.go('reader', { mode: 'shelf', keyword: kw });
    });
    onTap(shelfBtn, () => {
      ctx.audio.play('tap');
      ctx.go('reader', { mode: 'shelf' });
    });

    const topbar = h('div', { class: 'rd-topbar' },
      h('div', { class: 'rd-top-group' }, homeBtn, h('div', { class: 'rd-title' }, '📖 课本点读 · 学习驾驶舱')),
      h('div', { class: 'rd-top-group' }, searchInput, searchBtn, shelfBtn),
    );

    const body = h('div', { class: 'rd-shelf' });

    // 2. 第一行：当前教材卡 + 计划学习卡 + 学情报告卡
    const row1 = h('div', { style: 'display:grid;grid-template-columns:1.45fr 1fr 1fr;gap:20px;' });

    // 当前教材卡
    const coverImg = document.createElement('img');
    coverImg.className = 'rd-book-cover';
    const isImported = Boolean(curBook && curBook.revision !== '待导入课件媒体');
    coverImg.src = makeOriginalBookCoverDataUrl({
      title: curBook?.title || '暂无教材',
      grade: curBook?.grade || '三年级',
      term: curBook?.term || '上册',
      edition: curBook?.edition,
      imported: isImported,
    });
    coverImg.alt = curBook?.title || '教材封面';
    if (curBook && isImported) {
      getPagesByBook(curBook.id)
        .then(async (ps) => {
          if (ps[0]) {
            const url = await renderPageImageUrl(curBook!, ps[0]);
            if (url) coverImg.src = url;
          }
        })
        .catch(() => {});
    }

    const zipBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, '📦 导入课件ZIP');
    const zipInput = document.createElement('input');
    zipInput.type = 'file';
    zipInput.accept = '.zip,application/zip,application/x-zip-compressed';
    zipInput.style.display = 'none';
    onTap(zipBtn, () => zipInput.click());
    zipInput.onchange = async () => {
      const f = zipInput.files?.[0];
      if (!f) return;
      zipBtn.textContent = '导入中...';
      try {
        await importBooksZipBundle(f, (msg) => {
          zipBtn.textContent = msg.slice(0, 14);
        });
        await render();
      } catch (err) {
        zipBtn.textContent = '导入失败，重试';
        window.alert('导入 ZIP 课件包失败：' + String(err));
      }
    };

    const readNowBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, isImported ? '📖 开始点读' : '📖 查看书架');
    const wordStudyBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '📝 单词学习');
    onTap(readNowBtn, () => {
      ctx.audio.play('tap');
      if (curBook && isImported) ctx.go('reader', { mode: 'book', bookId: curBook.id });
      else ctx.go('reader', { mode: 'shelf' });
    });
    onTap(wordStudyBtn, () => {
      ctx.audio.play('tap');
      ctx.go('readerVocab', { bookId: curId, bookTitle: curBook?.title, initialTab: 'list' });
    });

    const gradeSelect = document.createElement('select');
    gradeSelect.className = 'rd-input';
    gradeSelect.style.cssText = 'font-size:16px;padding:6px 10px;max-width:240px;margin-top:4px;';
    books.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = b.title;
      if (b.id === curId) opt.selected = true;
      gradeSelect.appendChild(opt);
    });
    gradeSelect.addEventListener('change', () => {
      setCurrentBookId(gradeSelect.value);
      ctx.audio.play('tap');
      render();
    });

    const curCard = h('div', { class: 'rd-book-card' },
      h('div', { class: 'rd-book-info' },
        h('div', { class: 'rd-book-badge' }, `当前教材 · ${curBook?.edition || '冀教版'}`),
        h('div', { class: 'rd-book-title' }, curBook?.title || '暂无教材'),
        gradeSelect,
        h('div', { class: 'rd-book-meta' }, `总词数 ${stats.totalWords} · 已学习 ${stats.learnedCount} · 已掌握 ${stats.masteredCount}`),
        h('div', { style: 'height:12px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin:4px 0;' },
          (() => {
            const fill = h('div', { style: 'height:100%;background:#22c55e;transition:width 0.3s;' });
            const pct = stats.totalWords > 0 ? Math.round((stats.learnedCount / stats.totalWords) * 100) : 0;
            fill.style.width = `${pct}%`;
            return fill;
          })(),
        ),
        h('div', { class: 'rd-book-actions' }, readNowBtn, wordStudyBtn, zipBtn, zipInput),
      ),
      coverImg,
    );

    // 计划学习卡
    const newBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, `新学 (${stats.todayNewCount}词)`);
    const revBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, `复习 (${stats.todayReviewCount}词)`);
    onTap(newBtn, () => ctx.go('readerVocab', { bookId: curId, bookTitle: curBook?.title, initialTab: 'learn' }));
    onTap(revBtn, () => ctx.go('readerVocab', { bookId: curId, bookTitle: curBook?.title, initialTab: 'review' }));

    const planCard = h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
      h('div', { class: 'rd-book-badge' }, '📅 今日计划学习'),
      h('div', { class: 'rd-book-title' }, `今日待办 ${stats.todayNewCount + stats.todayReviewCount} 词`),
      h('div', { class: 'rd-book-meta' }, `需新学 ${stats.todayNewCount} 词 · 艾宾浩斯待复习 ${stats.todayReviewCount} 词`),
      h('div', { class: 'rd-book-actions' }, newBtn, revBtn),
    );

    // 学情报告卡
    const favBtn = h('button', { class: 'rd-btn', type: 'button' }, `⭐ 收藏本 (${stats.favoriteCount})`);
    const wrgBtn = h('button', { class: 'rd-btn rd-btn-danger', type: 'button' }, `📕 错题本 (${stats.wrongCount})`);
    onTap(favBtn, () => ctx.go('readerVocab', { bookId: curId, bookTitle: curBook?.title, initialTab: 'favorites' }));
    onTap(wrgBtn, () => ctx.go('readerVocab', { bookId: curId, bookTitle: curBook?.title, initialTab: 'wrong' }));

    const reportCard = h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
      h('div', { class: 'rd-book-badge' }, '📊 学情报告'),
      h('div', { class: 'rd-book-title' }, `已掌握 ${stats.masteredCount} / ${stats.totalWords} 词`),
      h('div', { class: 'rd-book-meta' }, '阅读器与单词页均可随时收藏和标记错题'),
      h('div', { class: 'rd-book-actions' }, favBtn, wrgBtn),
    );

    row1.append(curCard, planCard, reportCard);

    // 3. 第二行：天天跟读 + 趣味音标 + 拍照点读
    const row2 = h('div', { style: 'display:grid;grid-template-columns:repeat(3, 1fr);gap:20px;' });

    const dailyBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '进入天天跟读 →');
    onTap(dailyBtn, () => {
      activeModal = 'daily';
      render();
    });
    const dailyCard = h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
      h('div', { class: 'rd-book-badge' }, '🎙️ 拓展训练'),
      h('div', { class: 'rd-book-title' }, '天天跟读（规则/语法/视频）'),
      h('div', { class: 'rd-book-meta' }, '包含发音规则、小学语法、每日听读与双宝跟读'),
      h('div', { class: 'rd-book-actions' }, dailyBtn),
    );

    const phonicsBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '打开音标卡片 →');
    onTap(phonicsBtn, () => {
      activeModal = 'phonics';
      render();
    });
    const phonicsCard = h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
      h('div', { class: 'rd-book-badge' }, '🔤 自然拼读'),
      h('div', { class: 'rd-book-title' }, '趣味音标点读'),
      h('div', { class: 'rd-book-meta' }, '点击元音/辅音音标与示范单词即时跟读发音'),
      h('div', { class: 'rd-book-actions' }, phonicsBtn),
    );

    const photoInput = document.createElement('input');
    photoInput.type = 'file';
    photoInput.accept = 'image/*,application/pdf,.pdf';
    photoInput.multiple = true;
    const photoBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, '📷 选择课本照片 / PDF');
    onTap(photoBtn, () => photoInput.click());
    photoInput.onchange = async () => {
      const files = Array.from(photoInput.files || []);
      if (!files.length) return;
      if (files.length === 1 && files[0].name.toLowerCase().endsWith('.pdf')) {
        const b = await importPdfBook(files[0], { title: files[0].name.replace(/\.pdf$/i, ''), edition: '自传', grade: '自定义', term: '', revision: '拍照PDF' });
        setCurrentBookId(b.id);
        ctx.go('reader', { mode: 'book', bookId: b.id });
      } else {
        const b = await importImageBook(files, { title: `拍照点读课本 (${files.length}页)`, edition: '自拍', grade: '自定义', term: '', revision: '自拍' });
        setCurrentBookId(b.id);
        ctx.go('reader', { mode: 'book', bookId: b.id });
      }
    };
    const photoCard = h('div', { class: 'rd-book-card', style: 'flex-direction:column;' },
      h('div', { class: 'rd-book-badge' }, '📷 自制课件'),
      h('div', { class: 'rd-book-title' }, '拍照 / PDF 生成点读'),
      h('div', { class: 'rd-book-meta' }, '上传课本照片或 PDF，自动提取英文热区并支持手动框选'),
      h('div', { class: 'rd-book-actions' }, photoBtn),
    );

    row2.append(dailyCard, phonicsCard, photoCard);
    body.append(row1, row2);

    // 4. 拓展弹窗（天天跟读 / 趣味音标）
    if (activeModal !== 'none') {
      const closeBtn = h('button', { class: 'rd-btn rd-btn-danger', type: 'button' }, '✕ 关闭');
      onTap(closeBtn, () => {
        activeModal = 'none';
        render();
      });

      const modalCard = h('div', { style: 'background:#fff;border-radius:24px;padding:28px 34px;border:3px solid #38bdf8;display:flex;flex-direction:column;gap:18px;' });

      if (activeModal === 'phonics') {
        modalCard.append(
          h('div', { style: 'display:flex;justify-content:space-between;align-items:center;' },
            h('div', { style: 'font-size:32px;font-weight:900;' }, '🔤 趣味音标点读（点击卡片发音）'),
            closeBtn,
          ),
        );
        const grid = h('div', { style: 'display:grid;grid-template-columns:repeat(4,1fr);gap:14px;' });
        for (const p of PHONICS_ITEMS) {
          const btn = h('button', { class: 'rd-btn', type: 'button', style: 'padding:16px;text-align:left;display:flex;flex-direction:column;gap:6px;' },
            h('div', { style: 'font-size:30px;font-weight:900;color:#0284c7;' }, `${p.ipa} · ${p.sample}`),
            h('div', { style: 'font-size:16px;color:#475569;font-weight:600;' }, p.zh),
          );
          onTap(btn, () => speakWord(p.sample, ctx.settings.muted));
          grid.appendChild(btn);
        }
        modalCard.appendChild(grid);
      } else {
        activeCompanion = createVideoCompanion('card', 'speak');
        modalCard.append(
          h('div', { style: 'display:flex;justify-content:space-between;align-items:center;' },
            h('div', { style: 'font-size:32px;font-weight:900;' }, '🎙️ 天天跟读（发音规则 · 语法 · 每日跟读）'),
            closeBtn,
          ),
          h('div', { style: 'display:flex;gap:24px;align-items:flex-start;' },
            activeCompanion.el,
            (() => {
              const list = h('div', { style: 'flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12px;' });
              for (const r of DAILY_RULES) {
                const playEx = h('button', { class: 'rd-btn rd-btn-primary', type: 'button', style: 'margin-top:8px;padding:6px 12px;font-size:16px;' }, `🔊 跟读：${r.ex}`);
                onTap(playEx, () => {
                  speakWord(r.ex, ctx.settings.muted);
                  activeCompanion?.setState('speak', `跟读：${r.ex}`, 2200);
                });
                list.appendChild(
                  h('div', { style: 'background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:14px;' },
                    h('div', { style: 'font-size:20px;font-weight:900;color:#0f172a;' }, r.title),
                    h('div', { style: 'font-size:16px;color:#475569;margin-top:4px;' }, r.desc),
                    playEx,
                  ),
                );
              }
              return list;
            })(),
          ),
        );
      }
      body.appendChild(modalCard);
    }

    root.append(topbar, body);
  };

  render();

  return () => {
    if (activeCompanion) activeCompanion.destroy();
  };
};
