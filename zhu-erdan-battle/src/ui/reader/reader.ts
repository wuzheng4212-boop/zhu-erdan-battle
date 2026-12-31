import type { MountFn } from '../../app';
import { speakWord } from '../../audio/speech';
import { recordMistake } from '../../core/mistakes';
import {
  deleteBookCascade,
  deleteHotspot,
  ensureAllBuiltinBooks,
  ensureBuiltinManifestBook,
  ensureSampleBook,
  exportBookBackup,
  getAllProgress,
  getHotspotsByPage,
  getPagesByBook,
  listAudioAssets,
  listBooks,
  saveHotspot,
  savePage,
  saveProgress,
  type ReaderAsset,
  type ReaderBook,
  type ReaderHotspot,
  type ReaderPage,
} from '../../core/readerDb';
import {
  extractPdfHotspotsDraft,
  importAudioFiles,
  importImageBook,
  importPdfBook,
  ReaderAudioPlayer,
  renderPageImageUrl,
} from '../../core/readerImport';
import { importBooksZipBundle } from '../../core/zipBookImport';
import { makeOriginalBookCoverDataUrl } from '../../data/booksCatalogMeta';
import { JIJIAO_2022_IPA_MAP } from '../../data/jijiao2022IpaMap';
import { lookupWordLocal } from '../../data/wordDict';
import { h, onTap } from '../common/dom';

interface BookCueEntry {
  order: number;
  textEn: string;
  startMs: number;
  endMs: number;
  score?: number;
}
interface BookCuesData {
  bookId: string;
  pages: Record<string, { audioFile?: string; cues?: BookCueEntry[]; tracks?: Record<string, BookCueEntry[]> }>;
}

let cuesIndexPromise: Promise<Record<string, unknown> | null> | null = null;
function getCuesIndex(): Promise<Record<string, unknown> | null> {
  if (cuesIndexPromise) return cuesIndexPromise;
  cuesIndexPromise = fetch('./books/cues/index.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d && typeof d.books === 'object' ? (d.books as Record<string, unknown>) : null))
    .catch(() => null);
  return cuesIndexPromise;
}

const bookCuesCache = new Map<string, BookCuesData | null>();
async function loadBookCues(bookId: string): Promise<BookCuesData | null> {
  if (bookCuesCache.has(bookId)) return bookCuesCache.get(bookId) || null;
  try {
    const idx = await getCuesIndex();
    if (!idx || !idx[bookId]) {
      bookCuesCache.set(bookId, null);
      return null;
    }
    const res = await fetch(`./books/cues/${encodeURIComponent(bookId)}.json`);
    if (!res.ok) {
      bookCuesCache.set(bookId, null);
      return null;
    }
    const data = (await res.json()) as BookCuesData;
    bookCuesCache.set(bookId, data);
    return data;
  } catch {
    bookCuesCache.set(bookId, null);
    return null;
  }
}

function formatMs(ms: number): string {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const KEY_READER_SHOW_ZH = 'zhu-erdan-reader-show-zh-v1';
function loadShowZh(): boolean {
  try {
    return localStorage.getItem(KEY_READER_SHOW_ZH) !== '0';
  } catch {
    return true;
  }
}
function saveShowZh(v: boolean): void {
  try {
    localStorage.setItem(KEY_READER_SHOW_ZH, v ? '1' : '0');
  } catch {}
}

function isUnverifiedRisk(hs: ReaderHotspot): boolean {
  return hs.reviewStatus !== 'verified';
}

function getAudioFileName(url?: string): string {
  if (!url) return '';
  const clean = url.split('?')[0].split('#')[0];
  const parts = clean.split('/');
  return parts[parts.length - 1] || '';
}

interface ActivityRange {
  matched: boolean;
  label: string;
  yMin: number;
  yMax: number;
}

function resolvePageAudioActivityRange(audioTitle: string, hotspots: ReaderHotspot[]): ActivityRange {
  const actMatch = /_(\d+)\s+([A-Za-z][^_]*)$/.exec(audioTitle.trim()) || /^(\d+)\s+([A-Za-z].*)$/.exec(audioTitle.trim());
  if (!actMatch) return { matched: false, label: audioTitle, yMin: 0, yMax: 1 };
  const targetNum = actMatch[1];
  const headers = hotspots
    .filter((h) => /^\d+\s+[A-Z][a-z]+/.test(h.textEn.trim()))
    .slice()
    .sort((a, b) => a.y - b.y);
  const idx = headers.findIndex((h) => h.textEn.trim().startsWith(`${targetNum} `));
  if (idx < 0) return { matched: false, label: audioTitle, yMin: 0, yMax: 1 };
  const cur = headers[idx];
  const next = headers[idx + 1];
  return {
    matched: true,
    label: cur.textEn.trim(),
    yMin: Math.max(0, cur.y - 0.015),
    yMax: next ? Math.max(cur.y + 0.02, next.y - 0.008) : 0.94,
  };
}

function isOcrNoise(text: string): boolean {
  const t = text.trim();
  if (!t || !/[A-Za-z]{2,}/.test(t)) return true;
  if (/^(page\s*)?\d+$/i.test(t)) return true;
  return false;
}

type HotspotTextKind = 'word' | 'sentence' | 'fragment';
function classifyHotspotText(text: string): HotspotTextKind {
  const en = text.replace(/\s+/g, ' ').trim();
  const words = en.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
  if (words.length === 1 && /^[A-Za-z]+(?:'[A-Za-z]+)?[.!?]?$/.test(en)) return 'word';
  if (words.length >= 2 && en.length <= 120 && (/[.?!]$/.test(en) || /^[A-Z]/.test(en))) return 'sentence';
  return 'fragment';
}

interface SentenceZhStore {
  reviewed: Record<string, string>;
  drafts: Record<string, string>;
}
let sentenceZhCache: SentenceZhStore | null = null;
function loadSentenceZhMap(): Promise<SentenceZhStore | null> {
  if (sentenceZhCache) return Promise.resolve(sentenceZhCache);
  if (typeof fetch !== 'function') return Promise.resolve(null);
  return fetch('./books/zh/index.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && typeof d === 'object') {
        if ('reviewed' in d && typeof (d as any).reviewed === 'object') {
          sentenceZhCache = {
            reviewed: (d as any).reviewed || {},
            drafts: (d as any).drafts || {},
          };
        } else {
          sentenceZhCache = { reviewed: d as Record<string, string>, drafts: {} };
        }
      }
      return sentenceZhCache;
    })
    .catch(() => null);
}

function extractKeyWordsForSentence(sentence: string): Array<{ en: string; ipa: string; zh: string }> {
  const tokens = sentence.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
  const seen = new Set<string>();
  const out: Array<{ en: string; ipa: string; zh: string }> = [];
  for (const raw of tokens) {
    const k = raw.toLowerCase();
    if (k.length < 2 || seen.has(k)) continue;
    seen.add(k);
    const ipaHit = JIJIAO_2022_IPA_MAP[k];
    if (ipaHit) {
      out.push({ en: ipaHit.w || raw, ipa: ipaHit.ipa, zh: ipaHit.zh });
    } else {
      const local = lookupWordLocal(raw);
      if (local.zh && local.zh !== '暂无释义') {
        out.push({ en: raw, ipa: local.phonetic || '', zh: local.zh });
      }
    }
    if (out.length >= 6) break;
  }
  return out;
}

export const mountReader: MountFn = (root, ctx) => {
  root.classList.add('sc-reader');
  const player = new ReaderAudioPlayer();

  let flipEnabled = true;
  let editMode = false;
  let zoomed = false;
  let showBilingualPanel = true;
  let showZhTranslation = loadShowZh();
  void loadSentenceZhMap();
  let currentObjectUrl: string | null = null;
  let statusMsg = '';
  type ShelfGrade = 'all' | '三年级' | '四年级' | '五年级' | '六年级' | '七年级' | '八年级' | '九年级';
  let shelfFilter: 'all' | '小学' | '初中' | 'custom' = 'all';
  let shelfGrade: ShelfGrade = 'all';

  const GRADE_ORDER = ['三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级'];
  const GRADE_CHIPS: Array<{ key: ShelfGrade; label: string; stage?: '小学' | '初中' }> = [
    { key: 'all', label: '全部年级' },
    { key: '三年级', label: '三年级', stage: '小学' },
    { key: '四年级', label: '四年级', stage: '小学' },
    { key: '五年级', label: '五年级', stage: '小学' },
    { key: '六年级', label: '六年级', stage: '小学' },
    { key: '七年级', label: '七年级', stage: '初中' },
    { key: '八年级', label: '八年级', stage: '初中' },
    { key: '九年级', label: '九年级', stage: '初中' },
  ];
  const getStageTag = (grade: string): '小学' | '初中' | 'custom' => {
    if (['三年级', '四年级', '五年级', '六年级'].includes(grade)) return '小学';
    if (['七年级', '八年级', '九年级'].includes(grade)) return '初中';
    return 'custom';
  };
  const sortBooksForShelf = (books: ReaderBook[], lastBookId?: string): ReaderBook[] => {
    return books.slice().sort((a, b) => {
      if (a.id === lastBookId) return -1;
      if (b.id === lastBookId) return 1;
      const aBuiltin = a.id.startsWith('builtin-book-');
      const bBuiltin = b.id.startsWith('builtin-book-');
      if (aBuiltin !== bBuiltin) return aBuiltin ? -1 : 1;
      if (aBuiltin && bBuiltin) {
        const ga = GRADE_ORDER.indexOf(a.grade);
        const gb = GRADE_ORDER.indexOf(b.grade);
        if (ga !== gb) return (ga < 0 ? 99 : ga) - (gb < 0 ? 99 : gb);
        if (a.term !== b.term) return a.term === '上册' ? -1 : 1;
      }
      return b.updatedAt - a.updatedAt;
    });
  };

  const revokeCurrentUrl = () => {
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
  };

  const renderShelf = async () => {
    player.stop();
    revokeCurrentUrl();
    await ensureAllBuiltinBooks('./books/index.json');
    await ensureSampleBook();
    const progresses = await getAllProgress();
    const audioAssets = await listAudioAssets();
    const lastBookId = progresses[0]?.bookId;
    const allBooks = sortBooksForShelf(await listBooks(), lastBookId);
    const books = allBooks.filter((b) => {
      if (shelfFilter === 'custom') return !b.id.startsWith('builtin-book-');
      if (shelfFilter !== 'all' && getStageTag(b.grade) !== shelfFilter) return false;
      if (shelfGrade !== 'all' && b.grade !== shelfGrade) return false;
      return true;
    });

    root.innerHTML = '';

    const homeBtn = h('button', { class: 'rd-btn', type: 'button' }, '← 返回首页');
    onTap(homeBtn, () => {
      ctx.audio.play('tap');
      ctx.go('home');
    });

    const topbar = h('div', { class: 'rd-topbar' },
      h('div', { class: 'rd-top-group' },
        homeBtn,
        h('div', { class: 'rd-title' }, '📖 课本点读 · 我的书架'),
      ),
      h('div', { class: 'rd-top-group' },
        h('span', { style: 'font-size:18px;color:#64748b;font-weight:700;' }, `已存配套语音包：${audioAssets.length} 个`),
      ),
    );

    const statusEl = h('div', { class: 'rd-status' }, statusMsg);

    // 隐藏文件选择器
    const zipInput = document.createElement('input');
    zipInput.type = 'file';
    zipInput.accept = '.zip,application/zip,application/x-zip-compressed';
    zipInput.style.display = 'none';
    const pdfInput = document.createElement('input');
    pdfInput.type = 'file';
    pdfInput.accept = 'application/pdf,.pdf';
    const imgInput = document.createElement('input');
    imgInput.type = 'file';
    imgInput.accept = 'image/*';
    imgInput.multiple = true;
    const audioInput = document.createElement('input');
    audioInput.type = 'file';
    audioInput.accept = 'audio/*,.mp3,.wav,.m4a';
    audioInput.multiple = true;

    const zipBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '📦 导入本地课件 ZIP 包');
    const pdfBtn = h('button', { class: 'rd-btn', type: 'button' }, '+ 上传 PDF 课本');
    const imgBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '+ 上传课本图片集');
    const audBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, '🎵 上传配套 MP3 语音包');

    onTap(zipBtn, () => zipInput.click());
    onTap(pdfBtn, () => pdfInput.click());
    onTap(imgBtn, () => imgInput.click());
    onTap(audBtn, () => audioInput.click());

    zipInput.onchange = async () => {
      const f = zipInput.files?.[0];
      if (!f) return;
      try {
        statusEl.textContent = `正在按需解析本地课件包 ${f.name}...`;
        const res = await importBooksZipBundle(f, (msg) => {
          statusEl.textContent = msg;
        });
        statusMsg = `批量导入成功：${res.importedBooks} 册、${res.importedPages} 页、${res.importedAudios} 段音频（离线可用）`;
        await renderShelf();
      } catch (err) {
        statusEl.textContent = '导入 ZIP 课件包失败：' + String(err);
      }
    };

    pdfInput.onchange = async () => {
      const f = pdfInput.files?.[0];
      if (!f) return;
      try {
        const book = await importPdfBook(
          f,
          { title: f.name.replace(/\.pdf$/i, ''), edition: '冀教版', grade: '小学/初中', term: '', revision: '自传课件' },
          (msg) => { statusEl.textContent = msg; },
        );
        statusMsg = `已导入《${book.title}》`;
        await openBook(book);
      } catch (err) {
        statusEl.textContent = '导入 PDF 失败：' + String(err);
      }
    };

    imgInput.onchange = async () => {
      const files = Array.from(imgInput.files || []);
      if (!files.length) return;
      statusEl.textContent = `正在导入 ${files.length} 张课本页图...`;
      const book = await importImageBook(files, {
        title: `自传课本 (${files.length}页)`,
        edition: '自定义',
        grade: '小学/初中',
        term: '',
        revision: '图片集',
      });
      statusMsg = `已导入《${book.title}》`;
      await openBook(book);
    };

    audioInput.onchange = async () => {
      const files = Array.from(audioInput.files || []);
      if (!files.length) return;
      const saved = await importAudioFiles(files);
      statusMsg = `成功存入 ${saved.length} 个配套语音文件，可在标注模式绑定到课文！`;
      await renderShelf();
    };

    const grid = h('div', { class: 'rd-book-grid' });
    for (const b of books) {
      const isLast = b.id === lastBookId;
      const openBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, isLast ? '继续点读 →' : '打开点读');
      const expBtn = h('button', { class: 'rd-btn', type: 'button' }, '导出备份');
      const delBtn = h('button', { class: 'rd-btn rd-btn-danger', type: 'button' }, '删除');

      onTap(openBtn, () => {
        ctx.audio.play('tap');
        openBook(b);
      });
      onTap(expBtn, async () => {
        const json = await exportBookBackup(b.id);
        const blob = new Blob([json], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${b.title}-点读备份.json`;
        a.click();
        statusEl.textContent = '已导出热区标注备份 JSON';
      });
      onTap(delBtn, async () => {
        await deleteBookCascade(b.id);
        statusMsg = `已删除《${b.title}》`;
        await renderShelf();
      });

      const unitCnt = b.units?.length || 0;
      const audCnt = b.units ? b.units.reduce((acc, u) => acc + (u.audios?.length || 0), 0) : 0;
      const isImported = b.revision !== '待导入课件媒体';
      const isSample = b.id === 'builtin-sample-3a';
      const metaText = !isImported
        ? `${b.grade}${b.term} · 尚未导入本地页图与音频，请点击上方“📦 导入本地课件 ZIP 包”`
        : unitCnt > 0
          ? `${b.grade}${b.term} · ${unitCnt} 个单元 · ${audCnt > 0 ? `${audCnt} 段配套音频` : '暂无配套音频（支持 AI 点读）'}`
          : `版本：${b.revision || '标准'} · 创建于 ${new Date(b.createdAt).toLocaleDateString()}`;

      const thumb = document.createElement('img');
      thumb.className = 'rd-book-cover';
      thumb.style.cssText = 'width:100px;height:132px;object-fit:cover;border-radius:12px;flex-shrink:0;';
      thumb.alt = b.title;
      thumb.src = makeOriginalBookCoverDataUrl({
        title: b.title,
        grade: b.grade,
        term: b.term,
        edition: b.edition,
        imported: isImported,
        audioCount: audCnt,
      });
      if (isImported) {
        getPagesByBook(b.id)
          .then(async (ps) => {
            if (ps[0]) {
              const url = await renderPageImageUrl(b, ps[0]);
              if (url) thumb.src = url;
            }
          })
          .catch(() => {});
      }

      grid.appendChild(
        h('div', { class: 'rd-book-card', style: 'flex-direction:row;align-items:center;gap:14px;' },
          thumb,
          h('div', { style: 'flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;' },
            h('div', { class: 'rd-book-badge' }, isSample ? '示例课本（单列）' : isLast ? `最近在学 · ${b.grade}${b.term}` : `${b.edition} · ${b.grade}${b.term}`),
            h('div', { class: 'rd-book-title' }, b.title),
            h('div', { class: 'rd-book-meta' }, metaText),
            h('div', { class: 'rd-book-actions' }, openBtn, expBtn, delBtn),
          ),
        ),
      );
    }

    const filterBar = h('div', { class: 'rd-filter-bar' });
    const filterDefs: Array<{ key: 'all' | '小学' | '初中' | 'custom'; label: string }> = [
      { key: 'all', label: `全部课件 (${allBooks.length})` },
      { key: '小学', label: '小学 3-6 年级' },
      { key: '初中', label: '初中 7-9 年级' },
      { key: 'custom', label: '自传 / 示例课件' },
    ];
    for (const fd of filterDefs) {
      const chip = h(
        'button',
        { class: `rd-filter-chip${shelfFilter === fd.key ? ' is-active' : ''}`, type: 'button' },
        fd.label,
      );
      onTap(chip, () => {
        ctx.audio.play('tap');
        shelfFilter = fd.key;
        renderShelf();
      });
      filterBar.appendChild(chip);
    }

    const visibleGradeChips = GRADE_CHIPS.filter((g) => !g.stage || shelfFilter === 'all' || g.stage === shelfFilter);
    if (!visibleGradeChips.some((g) => g.key === shelfGrade)) shelfGrade = 'all';
    const gradeBar = shelfFilter === 'custom' ? null : h('div', { class: 'rd-filter-bar rd-grade-bar' });
    if (gradeBar) {
      for (const gc of visibleGradeChips) {
        const chip = h(
          'button',
          { class: `rd-filter-chip rd-grade-chip${shelfGrade === gc.key ? ' is-active' : ''}`, type: 'button' },
          gc.label,
        );
        onTap(chip, () => {
          ctx.audio.play('tap');
          shelfGrade = gc.key;
          renderShelf();
        });
        gradeBar.appendChild(chip);
      }
    }

    const gradeNote = (shelfGrade === '九年级' || shelfFilter === '初中')
      ? h('div', { style: 'font-size:16px;color:#b45309;font-weight:700;padding:6px 12px;background:#fef3c7;border-radius:10px;' }, '提示：九年级下册暂缺课件，当前提供三年级上册至九年级上册共 13 册（其中五下、六下为旧版三起且无音频，七下为新版但无音频）。')
      : null;

    const shelf = h('div', { class: 'rd-shelf' },
      h('div', { class: 'rd-import-bar' }, zipBtn, zipInput, pdfBtn, imgBtn, audBtn, statusEl),
      filterBar,
      gradeBar,
      ...(gradeNote ? [gradeNote] : []),
      grid,
    );

    root.appendChild(topbar);
    root.appendChild(shelf);
  };

  const openBook = async (book: ReaderBook) => {
    let pages = await getPagesByBook(book.id);
    if (!pages.length && book.id.startsWith('builtin-book-')) {
      const slug = book.id.replace('builtin-book-', '');
      await ensureBuiltinManifestBook(`./books/${slug}/manifest.json`);
      pages = await getPagesByBook(book.id);
    }
    if (!pages.length) {
      statusMsg = `《${book.title}》尚未导入本地课件媒体，请点击“📦 导入本地课件 ZIP 包”选择整理好的课件包一次导入！`;
      await renderShelf();
      return;
    }

    const prog = (await getAllProgress()).find((p) => p.bookId === book.id);
    let pageIndex = prog ? Math.max(0, pages.findIndex((p) => p.id === prog.lastPageId)) : 0;
    let hotspots: ReaderHotspot[] = [];
    let selectedHotspot: ReaderHotspot | null = null;
    let audioAssets: ReaderAsset[] = await listAudioAssets();
    let flipDir: 'next' | 'prev' | null = null;
    let showUnitAudioDrawer = false;
    let pendingAutoAudio: { file: string; title: string } | null = null;
    let autoPlayLessonOnEnter = true;
    const bookBaseDir = pageUrlBase(pages[0]);
    const bookCues = await loadBookCues(book.id);

    function pageUrlBase(p?: ReaderPage): string {
      if (p?.imageUrl) {
        return p.imageUrl.replace(/\/[^/]+$/, '');
      }
      return '';
    }

    const renderPageView = async () => {
      player.stop();
      revokeCurrentUrl();
      root.innerHTML = '';

      const page: ReaderPage = pages[pageIndex];
      await saveProgress({ bookId: book.id, lastPageId: page.id, updatedAt: Date.now() });
      hotspots = await getHotspotsByPage(page.id);
      const pageAudios = page.pageAudios && page.pageAudios.length > 0
        ? page.pageAudios
        : (page.lessonAudioUrl || page.lessonAudioAssetId)
          ? [{ title: '本课原声', url: page.lessonAudioUrl || '', assetId: page.lessonAudioAssetId }]
          : [];
      const pageCueData = bookCues?.pages?.[String(page.position)];
      const rawTracks: Record<string, BookCueEntry[]> = pageCueData?.tracks
        ? pageCueData.tracks
        : (pageCueData?.audioFile && pageCueData?.cues?.length ? { [pageCueData.audioFile]: pageCueData.cues } : {});

      const alignedByTrack = new Map<string, Array<ReaderHotspot & { startMs: number; endMs: number }>>();
      const hsTrackCue = new Map<string, { audioFile: string; startMs: number; endMs: number }>();

      for (const [trackFile, cueList] of Object.entries(rawTracks)) {
        if (!cueList?.length) continue;
        const matchedAu = pageAudios.find((au) => getAudioFileName(au.url) === trackFile);
        if (!matchedAu) continue;
        const actRange = resolvePageAudioActivityRange(matchedAu.title || '', hotspots);
        const cuesByOrder = new Map<number, BookCueEntry>();
        for (const c of cueList) cuesByOrder.set(c.order, c);
        const trackAligned: Array<ReaderHotspot & { startMs: number; endMs: number }> = [];
        for (const hs of hotspots) {
          if (isUnverifiedRisk(hs)) continue;
          if (actRange.matched && (hs.y < actRange.yMin || hs.y >= actRange.yMax)) continue;
          const matched = cuesByOrder.get(hs.order);
          if (matched && matched.endMs > matched.startMs) {
            const alignedHs = { ...hs, startMs: matched.startMs, endMs: matched.endMs };
            trackAligned.push(alignedHs);
            if (!hsTrackCue.has(hs.id)) {
              hsTrackCue.set(hs.id, { audioFile: trackFile, startMs: matched.startMs, endMs: matched.endMs });
            }
          }
        }
        if (trackAligned.length > 0) {
          alignedByTrack.set(trackFile, trackAligned);
        }
      }
      if (selectedHotspot && !hotspots.some((x) => x.id === selectedHotspot?.id)) {
        selectedHotspot = null;
      }

      // 顶部栏
      const backShelfBtn = h('button', { class: 'rd-btn', type: 'button' }, '← 书架');
      onTap(backShelfBtn, () => {
        ctx.audio.play('tap');
        player.stop();
        renderShelf();
      });

      const playAllBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '🔊 连续朗读本页');

      let seekSliderEl: HTMLInputElement | null = null;
      let syncTimeEl: HTMLElement | null = null;
      let syncPauseBtn: HTMLButtonElement | null = null;

      const highlightActiveHotspot = (activeHs: ReaderHotspot | null, opts?: { scrollPanel?: boolean }) => {
        selectedHotspot = activeHs;
        let activeBoxEl: HTMLElement | null = null;
        hotspotLayer.querySelectorAll<HTMLElement>('.rd-hotspot').forEach((el) => {
          const match = Boolean(activeHs && el.dataset.hsId === activeHs.id);
          el.classList.toggle('is-active', match);
          if (match) activeBoxEl = el;
        });
        if (zoomed && activeBoxEl) {
          (activeBoxEl as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
        const isLandscape = window.matchMedia?.('(orientation: landscape)').matches ?? true;
        const shouldScrollPanel = opts?.scrollPanel ?? isLandscape;
        if (bilingualPanelEl) {
          let activeRow: HTMLElement | null = null;
          bilingualPanelEl.querySelectorAll<HTMLElement>('.rd-sentence-item').forEach((el) => {
            const match = Boolean(activeHs && el.dataset.hsId === activeHs.id);
            el.classList.toggle('is-active', match);
            if (match) activeRow = el;
          });
          if (activeRow && shouldScrollPanel) {
            (activeRow as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
        if (activeHs) {
          subEnEl.textContent = activeHs.textEn;
          const normEn = activeHs.textEn.replace(/\s+/g, ' ').trim().toLowerCase();
          const revZh = sentenceZhCache?.reviewed?.[normEn] || '';
          const draftZh = sentenceZhCache?.drafts?.[normEn] || '';
          subZhEl.textContent = isUnverifiedRisk(activeHs)
            ? '待核实片段（未复核，暂不生成或播放 AI 发音与译文）'
            : (activeHs.textZh?.trim() || revZh || (draftZh ? `AI草译：${draftZh}` : '正在播放同步句'));
        }
      };

      const playSingleHotspotPreferLesson = (hs: ReaderHotspot) => {
        if (isUnverifiedRisk(hs)) {
          player.stop();
          subEnEl.textContent = hs.textEn;
          subZhEl.textContent = '待核实片段（未复核，暂不生成或播放 AI 发音与译文）';
          return;
        }
        const boundCue = hsTrackCue.get(hs.id);
        const boundAu = boundCue
          ? pageAudios.find((au) => getAudioFileName(au.url) === boundCue.audioFile)
          : undefined;
        if (!hs.audioUrl && !hs.audioAssetId && boundCue && boundAu) {
          void player.playHotspot(
            {
              ...hs,
              startMs: boundCue.startMs,
              endMs: boundCue.endMs,
              audioUrl: boundAu.url || undefined,
              audioAssetId: boundAu.assetId || (boundAu.url ? undefined : `${book.id}-aud-${boundAu.title}`),
            },
            ctx.settings.muted,
          );
          return;
        }
        void player.playHotspot(hs, ctx.settings.muted);
      };

      let lessonDurationMs = 0;
      let activeTrackAligned: Array<ReaderHotspot & { startMs: number; endMs: number }> =
        (pageAudios[0]?.url ? alignedByTrack.get(getAudioFileName(pageAudios[0].url)) : undefined) || [];
      const startLessonAudioSync = (au: { title: string; url: string; assetId?: string }, idx = 0) => {
        const actRange = resolvePageAudioActivityRange(au.title || '', hotspots);
        const auFile = getAudioFileName(au.url);
        const scopedAligned = (auFile ? alignedByTrack.get(auFile) : undefined) || [];
        activeTrackAligned = scopedAligned;
        subEnEl.textContent = au.title || page.label;
        subZhEl.textContent = scopedAligned.length > 0
          ? `正在播放原声（${actRange.matched ? actRange.label + ' · ' : ''}句级同步 ${scopedAligned.length} 句）`
          : `正在播放原声（${actRange.matched ? actRange.label + ' · ' : ''}课级联动 · 未句级对齐）`;
        if (syncPauseBtn) syncPauseBtn.textContent = '⏸ 暂停';
        void player.playLessonWithSync(
          au.url || undefined,
          au.assetId || (au.url ? undefined : `${book.id}-aud-${au.title}`),
          ctx.settings.muted,
          (curMs, durMs) => {
            if (durMs > 0) lessonDurationMs = durMs;
            if (seekSliderEl && lessonDurationMs > 0) {
              seekSliderEl.value = String(Math.min(1000, Math.round((curMs / lessonDurationMs) * 1000)));
            }
            if (syncTimeEl) {
              syncTimeEl.textContent = `${formatMs(curMs)} / ${formatMs(lessonDurationMs)}`;
            }
            if (scopedAligned.length > 0) {
              let hit = scopedAligned.find((hs) => curMs >= (hs.startMs || 0) && curMs <= (hs.endMs || 0)) || null;
              if (!hit) {
                // 句间极短停顿（<450ms）平滑衔接上一句高亮，避免闪烁丢失
                for (let si = 0; si < scopedAligned.length - 1; si += 1) {
                  const prev = scopedAligned[si];
                  const next = scopedAligned[si + 1];
                  const gap = (next.startMs || 0) - (prev.endMs || 0);
                  if (gap > 0 && gap < 450 && curMs > (prev.endMs || 0) && curMs < (next.startMs || 0)) {
                    hit = prev;
                    break;
                  }
                }
              }
              if (hit?.id !== selectedHotspot?.id) {
                highlightActiveHotspot(hit);
              }
            }
          },
          () => {
            if (seekSliderEl) seekSliderEl.value = '0';
            if (syncTimeEl) syncTimeEl.textContent = `00:00 / ${formatMs(lessonDurationMs)}`;
            if (syncPauseBtn) syncPauseBtn.textContent = '▶ 播放';
            highlightActiveHotspot(null);
          },
        );
      };

      let audioPickerEl: HTMLElement | null = null;
      if (pageAudios.length === 1) {
        const only = pageAudios[0];
        const btn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🎵 播放本课原声');
        onTap(btn, () => startLessonAudioSync(only, 0));
        audioPickerEl = btn;
      } else if (pageAudios.length > 1) {
        const wrap = h('div', { class: 'rd-audio-group' });
        pageAudios.forEach((au, idx) => {
          const shortTitle = au.title.replace(/^Unit\s*\d+_(?:Lesson\s*\d+|Unit\s*review)_/i, '').slice(0, 14);
          const btn = h(
            'button',
            { class: 'rd-btn rd-btn-primary', type: 'button', title: au.title },
            `🎵 原声${idx + 1}${shortTitle ? '·' + shortTitle : ''}`,
          );
          onTap(btn, () => startLessonAudioSync(au, idx));
          wrap.appendChild(btn);
        });
        audioPickerEl = wrap;
      } else {
        const noAudioBadge = h(
          'span',
          { class: 'rd-btn', style: 'opacity:0.65;cursor:default;', title: '当前页未配置配套原声，可点击单元音频或使用系统朗读' },
          '🔇 无原声（离线句TTS）',
        );
        audioPickerEl = noAudioBadge;
      }
      const lessonAudioBtn = audioPickerEl;
      const stopBtn = h('button', { class: 'rd-btn', type: 'button' }, '⏹ 停止');
      const zoomBtn = h('button', { class: 'rd-btn', type: 'button' }, zoomed ? '🔍 还原大小' : '🔍 放大');
      const flipBtn = h('button', { class: 'rd-btn', type: 'button' }, flipEnabled ? '✨ 翻页动效:开' : '✨ 翻页动效:关');
      const unitAudioBtn = book.units?.length
        ? h('button', { class: `rd-btn${showUnitAudioDrawer ? ' rd-btn-amber' : ''}`, type: 'button' }, '🎧 单元音频')
        : null;
      const bilingualBtn = h(
        'button',
        { class: `rd-btn${!editMode && !showUnitAudioDrawer && showBilingualPanel ? ' rd-btn-primary' : ''}`, type: 'button' },
        '📝 中英对照',
      );
      const editBtn = h('button', { class: `rd-btn${editMode ? ' rd-btn-amber' : ''}`, type: 'button' }, editMode ? '✓ 完成标注' : '✏️ 家长标注');

      if (unitAudioBtn) {
        onTap(unitAudioBtn, () => {
          showUnitAudioDrawer = !showUnitAudioDrawer;
          renderPageView();
        });
      }
      onTap(bilingualBtn, () => {
        showUnitAudioDrawer = false;
        editMode = false;
        showBilingualPanel = !showBilingualPanel;
        renderPageView();
      });
      onTap(zoomBtn, () => {
        zoomed = !zoomed;
        stageEl.classList.toggle('is-zoomed', zoomed);
        zoomBtn.textContent = zoomed ? '🔍 还原大小' : '🔍 放大';
      });
      onTap(flipBtn, () => {
        flipEnabled = !flipEnabled;
        flipBtn.textContent = flipEnabled ? '✨ 翻页动效:开' : '✨ 翻页动效:关';
      });
      onTap(editBtn, () => {
        editMode = !editMode;
        if (editMode) showUnitAudioDrawer = false;
        renderPageView();
      });
      onTap(stopBtn, () => {
        autoPlayLessonOnEnter = false;
        player.stop();
        highlightActiveHotspot(null);
      });

      const bgmBtn = h(
        'button',
        { class: `rd-btn${ctx.settings.bgm ? ' rd-btn-primary' : ''}`, type: 'button' },
        ctx.settings.bgm ? '🎵 背景音:开' : '🎵 背景音:关',
      );
      onTap(bgmBtn, () => {
        ctx.audio.play('tap');
        const next = !ctx.settings.bgm;
        ctx.updateSettings({ bgm: next });
        bgmBtn.textContent = next ? '🎵 背景音:开' : '🎵 背景音:关';
        bgmBtn.className = `rd-btn${next ? ' rd-btn-primary' : ''}`;
      });

      const topbar = h('div', { class: 'rd-topbar' },
        h('div', { class: 'rd-top-group' },
          backShelfBtn,
          h('div', { class: 'rd-title' }, `${book.title} (${pageIndex + 1}/${pages.length})`),
        ),
        h('div', { class: 'rd-top-group' }, lessonAudioBtn, playAllBtn, stopBtn, unitAudioBtn, bilingualBtn, zoomBtn, flipBtn, bgmBtn, editBtn),
      );

      // 单元分类导航条（目录 + Unit 1..N + 单词表）
      const unitBar = book.units?.length ? h('div', { class: 'rd-unit-bar' }) : null;
      const curPos = page.position;
      const activeUnit = book.units?.find((u) => curPos >= u.startPage && curPos <= u.endPage);
      if (unitBar && book.units) {
        const tocBtn = h(
          'button',
          { class: `rd-unit-chip${curPos < book.units[0].startPage ? ' is-active' : ''}`, type: 'button' },
          '📖 目录',
        );
        onTap(tocBtn, () => {
          pageIndex = Math.min(pages.length - 1, 3);
          renderPageView();
        });
        unitBar.appendChild(tocBtn);

        for (const u of book.units) {
          const isAct = activeUnit?.unit === u.unit;
          const cntText = u.audios?.length ? ` (${u.audios.length}音)` : '';
          const chip = h(
            'button',
            { class: `rd-unit-chip${isAct ? ' is-active' : ''}`, type: 'button', title: `${u.label} · ${u.title}` },
            `${u.label} ${u.title}${cntText}`,
          );
          onTap(chip, () => {
            const targetIdx = pages.findIndex((p) => p.position >= u.startPage);
            if (targetIdx >= 0) {
              pageIndex = targetIdx;
              renderPageView();
            }
          });
          unitBar.appendChild(chip);
        }

        if (book.wordsStartPage) {
          const wBtn = h(
            'button',
            { class: `rd-unit-chip${curPos >= book.wordsStartPage ? ' is-active' : ''}`, type: 'button' },
            '📝 单词表',
          );
          onTap(wBtn, () => {
            const targetIdx = pages.findIndex((p) => p.position >= (book.wordsStartPage || 1));
            if (targetIdx >= 0) {
              pageIndex = targetIdx;
              renderPageView();
            }
          });
          unitBar.appendChild(wBtn);
        }
      }

      // 中央书页舞台
      const leaf = h('div', { class: 'rd-book-leaf' });
      if (flipEnabled && flipDir === 'next') leaf.classList.add('is-flip-next');
      if (flipEnabled && flipDir === 'prev') leaf.classList.add('is-flip-prev');
      flipDir = null;

      const img = document.createElement('img');
      img.className = 'rd-page-img';
      img.alt = page.label;
      img.draggable = false;

      const hotspotLayer = h('div', { class: 'rd-hotspot-layer' });
      leaf.appendChild(img);
      leaf.appendChild(hotspotLayer);

      const prevArrow = h('button', { class: 'rd-nav-arrow rd-nav-prev', type: 'button' }, '‹');
      const nextArrow = h('button', { class: 'rd-nav-arrow rd-nav-next', type: 'button' }, '›');
      onTap(prevArrow, () => {
        if (pageIndex > 0) {
          flipDir = 'prev';
          pageIndex -= 1;
          renderPageView();
        }
      });
      onTap(nextArrow, () => {
        if (pageIndex < pages.length - 1) {
          flipDir = 'next';
          pageIndex += 1;
          renderPageView();
        }
      });

      const stageEl = h('div', { class: `rd-stage${zoomed ? ' is-zoomed' : ''}` }, prevArrow, leaf, nextArrow);

      // 滑动翻页手势（仅非放大且非标注模式，且横向位移显著大于纵向位移，避免干扰竖屏下滑）
      let swipeStartX = 0;
      let swipeStartY = 0;
      leaf.addEventListener('pointerdown', (e) => {
        if (!editMode && !zoomed) {
          swipeStartX = e.clientX;
          swipeStartY = e.clientY;
        }
      });
      leaf.addEventListener('pointerup', (e) => {
        if (!editMode && !zoomed && swipeStartX) {
          const dx = e.clientX - swipeStartX;
          const dy = e.clientY - swipeStartY;
          swipeStartX = 0;
          swipeStartY = 0;
          if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            if (dx < 0 && pageIndex < pages.length - 1) {
              flipDir = 'next';
              pageIndex += 1;
              renderPageView();
            } else if (dx > 0 && pageIndex > 0) {
              flipDir = 'prev';
              pageIndex -= 1;
              renderPageView();
            }
          }
        }
      });

      // 底部中英字幕条
      const subEnEl = h('div', { class: 'rd-sub-en' }, '点击课本上的英文区域即可发音点读');
      const subZhEl = h('div', { class: 'rd-sub-zh' }, editMode ? '当前为家长标注模式：可在课本上拖拽框选新热区，或点「提取本页草稿」' : '提示：左右滑动或点两侧箭头可仿真翻页');
      const subSpeakBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🔊 重读');
      const subMistakeBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, '📕 加入错词本');
      const subBar = h('div', { class: 'rd-subtitle-bar' },
        h('div', { class: 'rd-sub-texts' }, subEnEl, subZhEl),
        h('div', { class: 'rd-sub-actions' }, subSpeakBtn, subMistakeBtn),
      );

      onTap(subSpeakBtn, () => {
        if (selectedHotspot) playSingleHotspotPreferLesson(selectedHotspot);
      });
      onTap(subMistakeBtn, () => {
        if (!selectedHotspot) return;
        recordMistake('duo-jijiao', selectedHotspot.textEn, selectedHotspot.textZh || '课本点读生词');
        subMistakeBtn.textContent = '✓ 已加入错词本';
      });

      const renderHotspots = () => {
        hotspotLayer.innerHTML = '';
        for (const hs of hotspots) {
          const isActive = selectedHotspot?.id === hs.id;
          const box = h('div', { class: `rd-hotspot${isActive ? ' is-active' : ''}`, 'data-hs-id': hs.id },
            editMode ? h('div', { class: 'rd-hotspot-idx' }, String(hs.order)) : null,
          );
          box.style.left = `${hs.x * 100}%`;
          box.style.top = `${hs.y * 100}%`;
          box.style.width = `${hs.w * 100}%`;
          box.style.height = `${hs.h * 100}%`;
          onTap(box, (e) => {
            e.stopPropagation();
            subMistakeBtn.textContent = '📕 加入错词本';
            if (editMode) {
              selectedHotspot = hs;
              subEnEl.textContent = hs.textEn;
              subZhEl.textContent = isUnverifiedRisk(hs)
                ? '待核实片段（未复核，暂不生成或播放 AI 发音与译文）'
                : (hs.textZh || '（待补中文翻译）');
              renderHotspots();
              renderEditor();
            } else {
              highlightActiveHotspot(hs);
              playSingleHotspotPreferLesson(hs);
            }
          });
          hotspotLayer.appendChild(box);
        }
      };

      onTap(playAllBtn, () => {
        if (pageAudios.length > 0) {
          startLessonAudioSync(pageAudios[0], 0);
          return;
        }
        const playable = hotspots.filter((hs) => !isUnverifiedRisk(hs));
        if (!playable.length) {
          subZhEl.textContent = '本页暂无已核实可朗读内容';
          return;
        }
        player.playSequence(playable, ctx.settings.muted, (active) => {
          highlightActiveHotspot(active);
        });
      });

      // 家长标注侧栏
      const editorEl = h('div', { class: 'rd-editor' });
      const renderEditor = () => {
        editorEl.innerHTML = '';
        const extractBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '✨ 提取 PDF 本页英文草稿');
        onTap(extractBtn, async () => {
          extractBtn.textContent = '正在提取...';
          hotspots = await extractPdfHotspotsDraft(book, page);
          if (hotspots.length > 0) selectedHotspot = hotspots[0];
          renderHotspots();
          renderEditor();
        });

        const rotBtn = h('button', { class: 'rd-btn', type: 'button' }, '🔄 顺时针旋转90°');
        onTap(rotBtn, async () => {
          page.rotation = (page.rotation + 90) % 360;
          await savePage(page);
          img.style.transform = `rotate(${page.rotation}deg)`;
        });

        editorEl.appendChild(h('div', { style: 'font-size:24px;font-weight:900;' }, '✏️ 家长热区标注与配音'));
        editorEl.appendChild(h('div', { style: 'font-size:16px;color:#64748b;' }, '在左侧课本上按住拖拽即可画新热区'));
        if (book.sourceAssetId) editorEl.appendChild(extractBtn);
        editorEl.appendChild(rotBtn);

        if (!selectedHotspot) {
          editorEl.appendChild(h('div', { style: 'margin-top:20px;color:#94a3b8;font-size:18px;' }, '请点击或画一个热区进行编辑'));
          return;
        }
        const hs = selectedHotspot;
        const enInput = h('input', { class: 'rd-input', value: hs.textEn }) as HTMLInputElement;
        const zhInput = h('input', { class: 'rd-input', value: hs.textZh }) as HTMLInputElement;
        const orderInput = h('input', { class: 'rd-input', type: 'number', value: String(hs.order) }) as HTMLInputElement;

        const audSel = document.createElement('select');
        audSel.className = 'rd-select';
        audSel.appendChild(h('option', { value: '' }, 'AI / TTS 自动发音（无配套录音）'));
        for (const a of audioAssets) {
          const opt = h('option', { value: a.id }, `🎵 ${a.name}`) as HTMLOptionElement;
          if (hs.audioAssetId === a.id) opt.selected = true;
          audSel.appendChild(opt);
        }

        const startInput = h('input', { class: 'rd-input', type: 'number', placeholder: '开始毫秒 (可选, 如 0)', value: hs.startMs ? String(hs.startMs) : '' }) as HTMLInputElement;
        const endInput = h('input', { class: 'rd-input', type: 'number', placeholder: '结束毫秒 (可选, 如 3500)', value: hs.endMs ? String(hs.endMs) : '' }) as HTMLInputElement;

        const saveHsBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '保存并试听');
        const delHsBtn = h('button', { class: 'rd-btn rd-btn-danger', type: 'button' }, '删除该热区');

        onTap(saveHsBtn, async () => {
          hs.textEn = enInput.value.trim();
          hs.textZh = zhInput.value.trim();
          hs.order = Number(orderInput.value) || 1;
          hs.audioAssetId = audSel.value || undefined;
          hs.startMs = startInput.value ? Number(startInput.value) : undefined;
          hs.endMs = endInput.value ? Number(endInput.value) : undefined;
          hs.reviewStatus = 'verified';
          await saveHotspot(hs);
          hotspots = await getHotspotsByPage(page.id);
          renderHotspots();
          player.playHotspot(hs, ctx.settings.muted);
        });

        onTap(delHsBtn, async () => {
          await deleteHotspot(hs.id);
          selectedHotspot = null;
          hotspots = await getHotspotsByPage(page.id);
          renderHotspots();
          renderEditor();
        });

        editorEl.append(
          h('div', { class: 'rd-field-label' }, '英文内容'),
          enInput,
          h('div', { class: 'rd-field-label' }, '中文翻译'),
          zhInput,
          h('div', { class: 'rd-field-label' }, '朗读顺序'),
          orderInput,
          h('div', { class: 'rd-field-label' }, '绑定语音（无语音包自动用 AI 发音）'),
          audSel,
          h('div', { class: 'rd-field-label' }, '截取片段起止时间（毫秒，可选）'),
          startInput,
          endInput,
          h('div', { style: 'display:flex;gap:10px;margin-top:8px;' }, saveHsBtn, delHsBtn),
        );
      };

      // 拖拽画框新建热区
      let drawStart: { x: number; y: number } | null = null;
      let drawPreview: HTMLElement | null = null;
      hotspotLayer.addEventListener('pointerdown', (e) => {
        if (!editMode || e.target !== hotspotLayer) return;
        const rect = hotspotLayer.getBoundingClientRect();
        drawStart = { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
        drawPreview = h('div', { class: 'rd-draw-preview' });
        hotspotLayer.appendChild(drawPreview);
      });
      hotspotLayer.addEventListener('pointermove', (e) => {
        if (!editMode || !drawStart || !drawPreview) return;
        const rect = hotspotLayer.getBoundingClientRect();
        const curX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const curY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        drawPreview.style.left = `${Math.min(drawStart.x, curX) * 100}%`;
        drawPreview.style.top = `${Math.min(drawStart.y, curY) * 100}%`;
        drawPreview.style.width = `${Math.abs(curX - drawStart.x) * 100}%`;
        drawPreview.style.height = `${Math.abs(curY - drawStart.y) * 100}%`;
      });
      hotspotLayer.addEventListener('pointerup', async (e) => {
        if (!editMode || !drawStart) return;
        const rect = hotspotLayer.getBoundingClientRect();
        const curX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const curY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        const w = Math.abs(curX - drawStart.x);
        const hh = Math.abs(curY - drawStart.y);
        if (drawPreview && drawPreview.parentNode) drawPreview.parentNode.removeChild(drawPreview);
        drawPreview = null;
        const x = Math.min(drawStart.x, curX);
        const y = Math.min(drawStart.y, curY);
        drawStart = null;
        if (w < 0.03 || hh < 0.02) return;

        const newHs: ReaderHotspot = {
          id: `hs-${Date.now().toString(36)}`,
          pageId: page.id,
          x,
          y,
          w,
          h: hh,
          type: 'sentence',
          textEn: 'New sentence',
          textZh: '请填写中文翻译',
          order: hotspots.length + 1,
          reviewStatus: 'draft',
        };
        await saveHotspot(newHs);
        hotspots = await getHotspotsByPage(page.id);
        selectedHotspot = newHs;
        renderHotspots();
        renderEditor();
      });

      // 单元分类音频抽屉面板（按 Unit 1..N 分类列出所有配套音频，点击跳页并播放）
      let audioDrawerEl: HTMLElement | null = null;
      if (!editMode && showUnitAudioDrawer && book.units?.length) {
        audioDrawerEl = h('div', { class: 'rd-editor rd-audio-drawer' });
        audioDrawerEl.appendChild(
          h('div', { style: 'font-size:24px;font-weight:900;margin-bottom:6px;' }, '🎧 单元配套音频分类'),
        );
        for (const u of book.units) {
          const isCur = activeUnit?.unit === u.unit;
          const sec = h('div', { class: `rd-unit-aud-group${isCur ? ' is-cur' : ''}` },
            h('div', { class: 'rd-unit-aud-title' }, `${u.label} · ${u.title} (P${u.startPage}-${u.endPage})`),
          );
          if (!u.audios || u.audios.length === 0) {
            sec.appendChild(h('div', { class: 'rd-unit-aud-empty' }, '本单元暂无配套 MP3（点击页面热区可 AI 发音）'));
          } else {
            for (const au of u.audios) {
              const cleanTitle = au.title.replace(/^Unit\s*\d+_/i, '').replace(/_/g, ' · ');
              const itemBtn = h(
                'button',
                { class: `rd-unit-aud-btn${au.page === page.position ? ' is-here' : ''}`, type: 'button' },
                `P${au.page} · ${cleanTitle}`,
              );
              onTap(itemBtn, () => {
                const targetIdx = pages.findIndex((p) => p.position === au.page);
                if (targetIdx >= 0 && targetIdx !== pageIndex) {
                  pendingAutoAudio = { file: au.file, title: au.title };
                  pageIndex = targetIdx;
                  renderPageView();
                } else {
                  startLessonAudioSync(
                    {
                      title: au.title,
                      url: bookBaseDir ? `${bookBaseDir}/audio/${au.file}` : '',
                      assetId: bookBaseDir ? undefined : `${book.id}-aud-${au.file}`,
                    },
                    0,
                  );
                }
              });
              sec.appendChild(itemBtn);
            }
          }
          audioDrawerEl.appendChild(sec);
        }
      }

      // 右侧：本页中英文句子列表（带持久化中文注释开关、每句重点词+IPA+独立发音）
      let bilingualPanelEl: HTMLElement | null = null;
      const renderBilingualPanel = () => {
        if (!bilingualPanelEl) return;
        bilingualPanelEl.innerHTML = '';
        const zhToggleBtn = h(
          'button',
          { class: `rd-btn rd-zh-toggle${showZhTranslation ? ' rd-btn-primary' : ''}`, type: 'button', style: 'padding:6px 12px;font-size:16px;' },
          showZhTranslation ? '中文注释：开' : '中文注释：关',
        );
        onTap(zhToggleBtn, () => {
          showZhTranslation = !showZhTranslation;
          saveShowZh(showZhTranslation);
          renderBilingualPanel();
        });
        const sorted = hotspots.slice().sort((a, b) => a.order - b.order);
        // 保留本页所有非页码噪声热区，使同页重复出现台词各自拥有唯一对应的联动高亮行
        const cleanList = sorted.filter((hs) => !isOcrNoise(hs.textEn));
        bilingualPanelEl.appendChild(
          h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;' },
            h('strong', { style: 'font-size:21px;color:#0f172a;' }, `📝 本页中英文 (${cleanList.length})`),
            zhToggleBtn,
          ),
        );
        const listWrap = h('div', { class: 'rd-bilingual-list' });
        if (!cleanList.length) {
          listWrap.appendChild(h('div', { class: 'rd-unit-aud-empty' }, '本页暂无点读文本热区，可点击上方“✏️ 家长标注”添加或播放整课原声。'));
        } else {
          for (const hs of cleanList) {
            const unverifiedFrag = isUnverifiedRisk(hs);
            const isSel = selectedHotspot?.id === hs.id;
            const kind = classifyHotspotText(hs.textEn);
            const isSingleWord = hs.type === 'word' || kind === 'word';
            const normEn = hs.textEn.replace(/\s+/g, ' ').trim().toLowerCase();
            const dictEntry = !unverifiedFrag && isSingleWord ? JIJIAO_2022_IPA_MAP[normEn.replace(/[.!?]+$/, '')] : undefined;
            const dictZh = !unverifiedFrag && isSingleWord ? (dictEntry?.zh || lookupWordLocal(hs.textEn).zh) : '';
            const revZh = !unverifiedFrag && !isSingleWord && kind === 'sentence' ? (sentenceZhCache?.reviewed?.[normEn] || '') : '';
            const draftZh = !unverifiedFrag && !isSingleWord && kind === 'sentence' && !revZh ? (sentenceZhCache?.drafts?.[normEn] || '') : '';
            const isAiDraft = !unverifiedFrag && !hs.textZh?.trim() && !revZh && Boolean(draftZh);
            const resolvedZh = unverifiedFrag ? '' : (hs.textZh?.trim() || revZh || draftZh || (isSingleWord && dictZh !== '暂无释义' ? dictZh : ''));
            const missingZh = !resolvedZh;
            const missingLabel = unverifiedFrag || kind === 'fragment'
              ? '待核实（疑似拆字/残句，暂不播AI音/译）'
              : (isSingleWord ? '暂无词条释义' : '暂无整句译文（待校对）');
            const displayZh = missingZh ? missingLabel : (isAiDraft ? `AI草译：${resolvedZh}` : resolvedZh);

            const keyWords = unverifiedFrag || isSingleWord ? [] : extractKeyWordsForSentence(hs.textEn);
            const wordChipsEl = keyWords.length
              ? h(
                  'div',
                  { class: 'rd-word-chips' },
                  ...keyWords.map((kw) => {
                    const chip = h(
                      'button',
                      { class: 'rd-word-chip', type: 'button', title: `点击单独朗读 ${kw.en}` },
                      h('span', { class: 'rd-word-en' }, kw.en),
                      kw.ipa ? h('span', { class: 'rd-word-ipa' }, kw.ipa) : null,
                      showZhTranslation && kw.zh ? h('span', { class: 'rd-word-zh' }, kw.zh) : null,
                      h('span', { class: 'rd-word-spk' }, '🔊'),
                    );
                    onTap(chip, (e) => {
                      e.stopPropagation();
                      player.stop();
                      subEnEl.textContent = kw.ipa ? `${kw.en}  ${kw.ipa}` : kw.en;
                      subZhEl.textContent = showZhTranslation ? (kw.zh || '暂无词条释义') : '';
                      speakWord(kw.en, ctx.settings.muted);
                    });
                    return chip;
                  }),
                )
              : null;

            const playBtn = h('button', {
              class: `rd-btn ${unverifiedFrag ? '' : 'rd-btn-primary'}`,
              type: 'button',
              disabled: unverifiedFrag ? 'true' : undefined,
              style: `padding:6px 12px;font-size:16px;flex-shrink:0;${unverifiedFrag ? 'opacity:0.45;cursor:not-allowed;' : ''}`,
              title: unverifiedFrag ? '待核实片段暂不播放 AI 发音' : '点击朗读',
            }, unverifiedFrag ? '⚠️' : '🔊');
            const row = h(
              'div',
              { class: `rd-sentence-item${isSel ? ' is-active' : ''}`, 'data-hs-id': hs.id },
              h('div', { style: 'flex:1;min-width:0;' },
                h('div', { class: 'rd-sentence-en' }, hs.textEn, isSingleWord && dictEntry?.ipa ? h('span', { class: 'rd-word-ipa', style: 'margin-left:8px;' }, dictEntry.ipa) : null),
                ...(showZhTranslation
                  ? [h('div', { class: `rd-sentence-zh${missingZh ? ' is-missing' : ''}${isAiDraft ? ' is-draft' : ''}` }, displayZh)]
                  : []),
                wordChipsEl,
              ),
              playBtn,
            );
            const triggerPlay = () => {
              highlightActiveHotspot(hs, { scrollPanel: false });
              playSingleHotspotPreferLesson(hs);
            };
            onTap(playBtn, (e) => {
              e.stopPropagation();
              triggerPlay();
            });
            onTap(row, triggerPlay);
            listWrap.appendChild(row);
          }
        }
        bilingualPanelEl.appendChild(listWrap);
      };

      if (!editMode && !showUnitAudioDrawer && showBilingualPanel) {
        bilingualPanelEl = h('div', { class: 'rd-editor rd-bilingual-panel' });
        renderBilingualPanel();
      }

      let lessonSyncBarEl: HTMLElement | null = null;
      if (pageAudios.length > 0 && !editMode) {
        const badgeText = activeTrackAligned.length > 0
          ? `🎵 原声同步 · 已对齐 ${activeTrackAligned.length} 句`
          : '🎵 原声播放 · 课级联动（未句级对齐）';
        const badgeEl = h(
          'span',
          { class: `rd-sync-badge${activeTrackAligned.length === 0 ? ' is-coarse' : ''}` },
          badgeText,
        );
        syncPauseBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button', style: 'padding:4px 12px;font-size:15px;' }, '▶ 播放') as HTMLButtonElement;
        onTap(syncPauseBtn, () => {
          if (player.isPaused() && lessonDurationMs === 0) {
            startLessonAudioSync(pageAudios[0], 0);
            return;
          }
          const paused = player.togglePause();
          if (syncPauseBtn) syncPauseBtn.textContent = paused ? '▶ 继续' : '⏸ 暂停';
        });
        seekSliderEl = h('input', {
          class: 'rd-seek-slider',
          type: 'range',
          min: '0',
          max: '1000',
          value: '0',
        }) as HTMLInputElement;
        seekSliderEl.addEventListener('input', () => {
          if (!seekSliderEl || lessonDurationMs <= 0) return;
          const targetMs = Math.round((Number(seekSliderEl.value) / 1000) * lessonDurationMs);
          player.seekTo(targetMs);
          if (syncTimeEl) syncTimeEl.textContent = `${formatMs(targetMs)} / ${formatMs(lessonDurationMs)}`;
          if (activeTrackAligned.length > 0) {
            const hit = activeTrackAligned.find((hs) => targetMs >= hs.startMs && targetMs <= hs.endMs) || null;
            highlightActiveHotspot(hit);
          }
        });
        syncTimeEl = h('span', { class: 'rd-sync-time' }, '00:00 / 00:00');
        lessonSyncBarEl = h('div', { class: 'rd-lesson-sync-bar' }, badgeEl, syncPauseBtn, seekSliderEl, syncTimeEl);
      }

      const rightPanelEl = editMode ? editorEl : (showUnitAudioDrawer ? audioDrawerEl : bilingualPanelEl);
      const workspace = h('div', { class: 'rd-workspace' }, stageEl, rightPanelEl);
      root.appendChild(topbar);
      if (unitBar) root.appendChild(unitBar);
      root.appendChild(workspace);
      if (lessonSyncBarEl) root.appendChild(lessonSyncBarEl);
      root.appendChild(subBar);

      try {
        currentObjectUrl = await renderPageImageUrl(book, page);
        img.src = currentObjectUrl;
        if (page.rotation) img.style.transform = `rotate(${page.rotation}deg)`;
        // 如果是 PDF 且暂无热区，自动尝试提取本页英文草稿
        if (book.sourceAssetId && hotspots.length === 0) {
          hotspots = await extractPdfHotspotsDraft(book, page);
        }
        renderHotspots();
        if (editMode) renderEditor();
        if (pendingAutoAudio) {
          const playItem = pendingAutoAudio;
          pendingAutoAudio = null;
          startLessonAudioSync(
            {
              title: playItem.title,
              url: `${bookBaseDir}/audio/${playItem.file}`,
            },
            0,
          );
        } else if (autoPlayLessonOnEnter && pageAudios.length > 0 && !editMode && !ctx.settings.muted) {
          autoPlayLessonOnEnter = false;
          startLessonAudioSync(pageAudios[0], 0);
        }
      } catch (err) {
        subEnEl.textContent = '页面渲染失败';
        subZhEl.textContent = String(err);
      }
    };

    await renderPageView();
  };

  renderShelf();

  return () => {
    player.stop();
    revokeCurrentUrl();
  };
};
