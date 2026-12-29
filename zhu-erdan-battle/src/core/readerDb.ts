import { BOOKS_CATALOG_META } from '../data/booksCatalogMeta';

// 课本点读专用 IndexedDB 数据层（遵循总架构师数据契约：books / pages / hotspots / assets / progress）

export interface ReaderUnitAudio {
  file: string;
  title: string;
  lesson: number;
  page: number;
}

export interface ReaderUnitInfo {
  unit: number;
  label: string;
  title: string;
  startPage: number;
  endPage: number;
  audios: ReaderUnitAudio[];
}

export interface ReaderBook {
  id: string;
  title: string;
  edition: string;
  grade: string;
  term: string;
  revision: string;
  sourceAssetId?: string;
  wordsStartPage?: number;
  units?: ReaderUnitInfo[];
  schemaVersion: number;
  createdAt: number;
  updatedAt: number;
}

export interface ReaderPageAudio {
  title: string;
  url: string;
  assetId?: string;
}

export interface ReaderPage {
  id: string;
  bookId: string;
  position: number;
  label: string;
  imageAssetId?: string;
  imageUrl?: string;
  lessonAudioUrl?: string;
  lessonAudioAssetId?: string;
  pageAudios?: ReaderPageAudio[];
  pdfPageNo?: number;
  width: number;
  height: number;
  rotation: number; // 0 | 90 | 180 | 270
}

export interface ReaderHotspot {
  id: string;
  pageId: string;
  x: number; // 0..1 归一化
  y: number;
  w: number;
  h: number;
  type: 'word' | 'sentence' | 'title';
  textEn: string;
  textZh: string;
  order: number;
  reviewStatus: 'draft' | 'verified';
  audioAssetId?: string;
  audioUrl?: string;
  startMs?: number;
  endMs?: number;
}

export interface ReaderAsset {
  id: string;
  type: 'image' | 'pdf' | 'audio' | 'tts-cache';
  mime: string;
  name: string;
  size: number;
  blob: Blob;
  source: 'user' | 'sample' | 'tts';
  createdAt: number;
}

export interface ReaderProgress {
  bookId: string;
  lastPageId: string;
  lastHotspotId?: string;
  updatedAt: number;
}

const DB_NAME = 'zhu-erdan-reader-v1';
const DB_VERSION = 1;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('books')) {
        db.createObjectStore('books', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('pages')) {
        const s = db.createObjectStore('pages', { keyPath: 'id' });
        s.createIndex('bookId', 'bookId', { unique: false });
      }
      if (!db.objectStoreNames.contains('hotspots')) {
        const s = db.createObjectStore('hotspots', { keyPath: 'id' });
        s.createIndex('pageId', 'pageId', { unique: false });
      }
      if (!db.objectStoreNames.contains('assets')) {
        db.createObjectStore('assets', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('progress')) {
        db.createObjectStore('progress', { keyPath: 'bookId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txGetAll<T>(db: IDBDatabase, store: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

function txGet<T>(db: IDBDatabase, store: string, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

function txPut(db: IDBDatabase, store: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function txDelete(db: IDBDatabase, store: string, key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function txByIndex<T>(db: IDBDatabase, store: string, indexName: string, key: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).index(indexName).getAll(key);
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

export async function listBooks(): Promise<ReaderBook[]> {
  const db = await openDb();
  const books = await txGetAll<ReaderBook>(db, 'books');
  return books.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveBook(book: ReaderBook): Promise<void> {
  const db = await openDb();
  await txPut(db, 'books', book);
}

export async function getPagesByBook(bookId: string): Promise<ReaderPage[]> {
  const db = await openDb();
  const pages = await txByIndex<ReaderPage>(db, 'pages', 'bookId', bookId);
  return pages.sort((a, b) => a.position - b.position);
}

export async function savePage(page: ReaderPage): Promise<void> {
  const db = await openDb();
  await txPut(db, 'pages', page);
}

export async function getHotspotsByPage(pageId: string): Promise<ReaderHotspot[]> {
  const db = await openDb();
  const list = await txByIndex<ReaderHotspot>(db, 'hotspots', 'pageId', pageId);
  return list.sort((a, b) => a.order - b.order);
}

export async function saveHotspot(h: ReaderHotspot): Promise<void> {
  const db = await openDb();
  await txPut(db, 'hotspots', h);
}

export async function deleteHotspot(id: string): Promise<void> {
  const db = await openDb();
  await txDelete(db, 'hotspots', id);
}

export async function getAsset(id: string): Promise<ReaderAsset | undefined> {
  const db = await openDb();
  return txGet<ReaderAsset>(db, 'assets', id);
}

export async function saveAsset(asset: ReaderAsset): Promise<void> {
  const db = await openDb();
  await txPut(db, 'assets', asset);
}

export async function listAudioAssets(): Promise<ReaderAsset[]> {
  const db = await openDb();
  const all = await txGetAll<ReaderAsset>(db, 'assets');
  return all.filter((a) => a.type === 'audio').sort((a, b) => b.createdAt - a.createdAt);
}

export async function getProgress(bookId: string): Promise<ReaderProgress | undefined> {
  const db = await openDb();
  return txGet<ReaderProgress>(db, 'progress', bookId);
}

export async function getAllProgress(): Promise<ReaderProgress[]> {
  const db = await openDb();
  const all = await txGetAll<ReaderProgress>(db, 'progress');
  return all.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveProgress(prog: ReaderProgress): Promise<void> {
  const db = await openDb();
  await txPut(db, 'progress', prog);
}

export async function deleteBookCascade(bookId: string): Promise<void> {
  const db = await openDb();
  const book = await txGet<ReaderBook>(db, 'books', bookId);
  const pages = await getPagesByBook(bookId);
  const assetIds = new Set<string>();
  if (book?.sourceAssetId) assetIds.add(book.sourceAssetId);

  for (const p of pages) {
    if (p.imageAssetId) assetIds.add(p.imageAssetId);
    const hs = await getHotspotsByPage(p.id);
    for (const h of hs) {
      await txDelete(db, 'hotspots', h.id);
    }
    await txDelete(db, 'pages', p.id);
  }
  for (const aid of assetIds) {
    await txDelete(db, 'assets', aid);
  }
  await txDelete(db, 'progress', bookId);
  await txDelete(db, 'books', bookId);
}

/** 从内置静态课件 manifest.json 一次性初始化进 IndexedDB（仅写入轻量元数据，图片/音频直接引用本地静态路径） */
export async function ensureBuiltinManifestBook(manifestUrl: string): Promise<void> {
  try {
    const res = await fetch(manifestUrl);
    if (!res.ok) return;
    const data = await res.json();
    const books = await listBooks();
    const baseDir = manifestUrl.replace(/\/[^/]+$/, '');
    const existingBook = books.find((b) => b.id === data.id);

    if (existingBook) {
      const existingPages = await getPagesByBook(data.id);
      if (existingPages.length > 0) {
        // 若旧版已初始化过但缺少单元分类或单元/课文音频映射，自动补全元数据而不覆盖用户热点
        const manifestUnits: ReaderUnitInfo[] | undefined = Array.isArray(data.units) ? data.units : undefined;
        const manifestWordsPage: number | undefined = typeof data.wordsStartPage === 'number' ? data.wordsStartPage : undefined;
        const existingUnitAudioCount = (existingBook.units || []).reduce((acc, u) => acc + (u.audios?.length || 0), 0);
        const manifestUnitAudioCount = (manifestUnits || []).reduce((acc, u) => acc + (u.audios?.length || 0), 0);
        if (
          (!existingBook.units && manifestUnits) ||
          (!existingBook.wordsStartPage && manifestWordsPage) ||
          existingUnitAudioCount !== manifestUnitAudioCount
        ) {
          existingBook.units = manifestUnits;
          existingBook.wordsStartPage = manifestWordsPage;
          await saveBook(existingBook);
        }

        const needsAudioSync =
          !existingPages.some((p) => Boolean(p.lessonAudioUrl)) &&
          (data.pages || []).some((p: any) => Boolean(p.lessonAudio));
        if (needsAudioSync) {
          const byPos = new Map<number, any>();
          for (const mp of data.pages || []) byPos.set(mp.position, mp);
          for (const ep of existingPages) {
            const mp = byPos.get(ep.position);
            if (mp && (mp.lessonAudio || (mp.audios && mp.audios.length))) {
              ep.lessonAudioUrl = mp.lessonAudio ? `${baseDir}/audio/${mp.lessonAudio}` : undefined;
              ep.pageAudios = Array.isArray(mp.audios)
                ? mp.audios.map((a: any) => ({ title: String(a.title || ''), url: `${baseDir}/audio/${a.file}` }))
                : undefined;
              await savePage(ep);
            }
          }
        }
        return;
      }
      // 1.0.1 占位册（0 页）升级为实册时，继续向下写入真实页图与音频映射
    }

    const now = Date.now();
    await saveBook({
      id: data.id,
      title: data.title,
      edition: data.edition || '冀教版',
      grade: data.grade || '三年级',
      term: data.term || '上册',
      revision: data.revision || '内置课件',
      wordsStartPage: typeof data.wordsStartPage === 'number' ? data.wordsStartPage : undefined,
      units: Array.isArray(data.units) ? data.units : undefined,
      schemaVersion: 1,
      createdAt: existingBook?.createdAt || now,
      updatedAt: now + 1000,
    });

    for (const p of data.pages || []) {
      const pageId = `${data.id}-p${p.position}`;
      const pageAudios: ReaderPageAudio[] | undefined = Array.isArray(p.audios)
        ? p.audios.map((a: any) => ({ title: String(a.title || ''), url: `${baseDir}/audio/${a.file}` }))
        : undefined;
      await savePage({
        id: pageId,
        bookId: data.id,
        position: p.position,
        label: p.label,
        imageUrl: `${baseDir}/${p.image}`,
        lessonAudioUrl: p.lessonAudio ? `${baseDir}/audio/${p.lessonAudio}` : undefined,
        pageAudios,
        width: p.width || 860,
        height: p.height || 1100,
        rotation: 0,
      });
      for (let i = 0; i < (p.hotspots || []).length; i++) {
        const h = p.hotspots[i];
        await saveHotspot({
          id: `${pageId}-h${i + 1}`,
          pageId,
          x: h.x,
          y: h.y,
          w: h.w,
          h: h.h,
          type: h.textEn.includes(' ') ? 'sentence' : 'word',
          textEn: h.textEn,
          textZh: h.textZh || '',
          order: h.order || i + 1,
          reviewStatus: 'draft',
        });
      }
    }
  } catch {
    // 忽略预置失败，不影响用户自行导入课件
  }
}

const EMPTY_BOOK_ID_MAP: Record<string, string> = {
  'builtin-2022-三年级上册': 'builtin-book-grade3a',
  'builtin-2022-三年级下册': 'builtin-book-grade3b',
  'builtin-2022-四年级上册': 'builtin-book-grade4a',
  'builtin-2022-四年级下册': 'builtin-book-grade4b',
  'builtin-2022-五年级上册': 'builtin-book-grade5a',
  'builtin-2022-五年级下册': 'builtin-book-grade5b',
  'builtin-2022-六年级上册': 'builtin-book-grade6a',
  'builtin-2022-六年级下册': 'builtin-book-grade6b',
  'builtin-2022-七年级上册': 'builtin-book-grade7a',
  'builtin-2022-七年级下册': 'builtin-book-grade7b',
  'builtin-2022-八年级上册': 'builtin-book-grade8a',
  'builtin-2022-八年级下册': 'builtin-book-grade8b',
  'builtin-2022-九年级上册': 'builtin-book-grade9a',
};

export async function migrateLegacyEmptyBooks(): Promise<void> {
  try {
    const books = await listBooks();
    for (const b of books) {
      const mapped = EMPTY_BOOK_ID_MAP[b.id];
      if (!mapped) continue;
      const pages = await getPagesByBook(b.id);
      if (pages.length === 0) {
        const db = await openDb();
        await txDelete(db, 'books', b.id);
      }
    }
    const curKey = 'zhu-erdan-reader-current-book-v1';
    const cur = localStorage.getItem(curKey);
    if (cur && EMPTY_BOOK_ID_MAP[cur]) {
      localStorage.setItem(curKey, EMPTY_BOOK_ID_MAP[cur]);
    }
    const progKey = 'zhu-erdan-reader-word-progress-v1';
    const rawProg = localStorage.getItem(progKey);
    if (rawProg) {
      const progMap = JSON.parse(rawProg) as Record<string, { bookId?: string }>;
      let changed = false;
      const nextMap: Record<string, any> = {};
      for (const [k, rec] of Object.entries(progMap)) {
        if (rec?.bookId && EMPTY_BOOK_ID_MAP[rec.bookId]) {
          const newBookId = EMPTY_BOOK_ID_MAP[rec.bookId];
          const newKey = k.replace(`${rec.bookId}::`, `${newBookId}::`);
          nextMap[newKey] = { ...rec, bookId: newBookId };
          changed = true;
        } else {
          nextMap[k] = rec;
        }
      }
      if (changed) localStorage.setItem(progKey, JSON.stringify(nextMap));
    }
  } catch {
    // 忽略迁移异常，保留旧数据
  }
}

/** 确保 13 册纯元数据占位书目存在（不含任何教材图片或音频），等待用户导入本地 ZIP */
export async function ensureCatalogMetadataBooks(): Promise<void> {
  const existing = await listBooks();
  const byId = new Map(existing.map((b) => [b.id, b]));
  const now = Date.now();
  for (let i = 0; i < BOOKS_CATALOG_META.length; i++) {
    const m = BOOKS_CATALOG_META[i];
    if (byId.has(m.id)) continue;
    await saveBook({
      id: m.id,
      title: m.title,
      edition: m.edition,
      grade: m.grade,
      term: m.term,
      revision: '待导入课件媒体',
      wordsStartPage: m.wordsStartPage,
      schemaVersion: 1,
      createdAt: now + i,
      updatedAt: now + i,
    });
  }
}

/** 从 books/index.json 批量初始化全部内置课件；若无内置媒体则初始化 13 册纯元数据 */
export async function ensureAllBuiltinBooks(indexUrl = './books/index.json'): Promise<void> {
  await migrateLegacyEmptyBooks();
  try {
    const res = await fetch(indexUrl);
    if (!res.ok) {
      await ensureCatalogMetadataBooks();
      return;
    }
    const data = await res.json();
    const list: Array<{ manifest?: string }> = Array.isArray(data?.books) ? data.books : [];
    if (!list.length) {
      await ensureCatalogMetadataBooks();
      return;
    }
    for (const item of list) {
      if (item.manifest) {
        await ensureBuiltinManifestBook(item.manifest);
      }
    }
  } catch {
    await ensureCatalogMetadataBooks();
  }
}

export async function ensureSampleBook(): Promise<void> {
  const existing = await listBooks();
  if (existing.some((b) => b.id === 'builtin-sample-3a')) return;

  // 创建原创合成示例页（不含任何第三方教材图片）
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 900, 1200);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 0, 900, 140);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px sans-serif';
  ctx.fillText('Unit 1  School Days (示例页)', 60, 88);

  const blocks = [
    { en: 'Hello! Nice to meet you.', zh: '你好！很高兴见到你。', y: 260 },
    { en: 'This is my school.', zh: '这是我的学校。', y: 470 },
    { en: 'What is your name?', zh: '你叫什么名字？', y: 680 },
    { en: 'My name is Zhu Yixuan.', zh: '我叫朱逸轩。', y: 890 },
  ];
  for (const b of blocks) {
    ctx.fillStyle = '#e0f2fe';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.fillRect(60, b.y, 780, 140);
    ctx.strokeRect(60, b.y, 780, 140);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(b.en, 95, b.y + 68);
    ctx.fillStyle = '#475569';
    ctx.font = '28px sans-serif';
    ctx.fillText(b.zh, 95, b.y + 114);
  }

  const blob: Blob = await new Promise((res) => canvas.toBlob((b) => res(b!), 'image/png'));
  const now = Date.now();
  const assetId = 'sample-page-asset-1';
  const bookId = 'sample-book-1';
  const pageId = 'sample-page-1';

  await saveAsset({
    id: assetId,
    type: 'image',
    mime: 'image/png',
    name: 'sample-page-1.png',
    size: blob.size,
    blob,
    source: 'sample',
    createdAt: now,
  });
  await saveBook({
    id: bookId,
    title: '点读体验示例课本（可导入自有PDF/图片）',
    edition: '示例版',
    grade: '三年级',
    term: '上册',
    revision: '示例',
    schemaVersion: 1,
    createdAt: now,
    updatedAt: now,
  });
  await savePage({
    id: pageId,
    bookId,
    position: 1,
    label: '第 1 页',
    imageAssetId: assetId,
    width: 900,
    height: 1200,
    rotation: 0,
  });
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    await saveHotspot({
      id: `sample-hs-${i + 1}`,
      pageId,
      x: 60 / 900,
      y: b.y / 1200,
      w: 780 / 900,
      h: 140 / 1200,
      type: 'sentence',
      textEn: b.en,
      textZh: b.zh,
      order: i + 1,
      reviewStatus: 'verified',
    });
  }
}

export async function exportBookBackup(bookId: string): Promise<string> {
  const db = await openDb();
  const book = await txGet<ReaderBook>(db, 'books', bookId);
  if (!book) throw new Error('教材不存在');
  const pages = await getPagesByBook(bookId);
  const hotspots: ReaderHotspot[] = [];
  for (const p of pages) {
    hotspots.push(...(await getHotspotsByPage(p.id)));
  }
  return JSON.stringify(
    {
      app: 'zhu-erdan-reader',
      schemaVersion: 1,
      exportedAt: Date.now(),
      book,
      pages,
      hotspots,
    },
    null,
    2,
  );
}
