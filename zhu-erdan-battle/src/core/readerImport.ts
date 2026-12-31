// 课本点读导入与 PDF 按需渲染 / 文字层草稿提取 / 语音队列播放器
import type * as PdfjsType from 'pdfjs-dist';
import { speakWord, stopSpeech } from '../audio/speech';
import {
  getAsset,
  getHotspotsByPage,
  saveAsset,
  saveBook,
  saveHotspot,
  savePage,
  type ReaderAsset,
  type ReaderBook,
  type ReaderHotspot,
  type ReaderPage,
} from './readerDb';

let pdfjsPromise: Promise<typeof PdfjsType> | null = null;
async function getPdfjs(): Promise<typeof PdfjsType> {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist/legacy/build/pdf.mjs').then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = './pdf.worker.min.mjs';
      return lib as unknown as typeof PdfjsType;
    });
  }
  return pdfjsPromise;
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// 缓存已打开的 PDF 文档，避免翻页时重复解析 90MB 大 PDF
const pdfDocCache = new Map<string, PdfjsType.PDFDocumentProxy>();

async function getPdfDocument(assetId: string): Promise<PdfjsType.PDFDocumentProxy> {
  const cached = pdfDocCache.get(assetId);
  if (cached) return cached;
  const asset = await getAsset(assetId);
  if (!asset) throw new Error('找不到 PDF 原件资源');
  const pdfjsLib = await getPdfjs();
  const buf = await asset.blob.arrayBuffer();
  const doc = await pdfjsLib.getDocument({ data: buf }).promise;
  pdfDocCache.set(assetId, doc);
  return doc;
}

export async function importPdfBook(
  file: File,
  meta: { title: string; edition: string; grade: string; term: string; revision: string },
  onProgress?: (msg: string) => void,
): Promise<ReaderBook> {
  const now = Date.now();
  const sourceAssetId = uid('pdf');
  onProgress?.('正在保存 PDF 课件...');
  await saveAsset({
    id: sourceAssetId,
    type: 'pdf',
    mime: file.type || 'application/pdf',
    name: file.name,
    size: file.size,
    blob: file,
    source: 'user',
    createdAt: now,
  });

  onProgress?.('正在读取 PDF 目录页数...');
  const doc = await getPdfDocument(sourceAssetId);
  const numPages = doc.numPages;

  const book: ReaderBook = {
    id: uid('book'),
    title: meta.title.trim() || file.name.replace(/\.pdf$/i, ''),
    edition: meta.edition || '冀教版',
    grade: meta.grade || '三年级',
    term: meta.term || '上册',
    revision: meta.revision || '新版',
    sourceAssetId,
    schemaVersion: 1,
    createdAt: now,
    updatedAt: now,
  };
  await saveBook(book);

  // 为每页创建元数据（图像按需渲染，避免百兆 PDF 一次性爆内存）
  for (let i = 1; i <= numPages; i++) {
    await savePage({
      id: uid('page'),
      bookId: book.id,
      position: i,
      label: `第 ${i} 页`,
      pdfPageNo: i,
      width: 900,
      height: 1200,
      rotation: 0,
    });
  }
  onProgress?.(`导入完成，共 ${numPages} 页`);
  return book;
}

export async function importImageBook(
  files: File[],
  meta: { title: string; edition: string; grade: string; term: string; revision: string },
): Promise<ReaderBook> {
  const sorted = files.slice().sort((a, b) => a.name.localeCompare(b.name, 'zh-CN', { numeric: true }));
  const now = Date.now();
  const book: ReaderBook = {
    id: uid('book'),
    title: meta.title.trim() || '自传课本图片集',
    edition: meta.edition || '自定义',
    grade: meta.grade || '小学',
    term: meta.term || '上册',
    revision: meta.revision || '自制',
    schemaVersion: 1,
    createdAt: now,
    updatedAt: now,
  };
  await saveBook(book);

  for (let i = 0; i < sorted.length; i++) {
    const f = sorted[i];
    const assetId = uid('img');
    await saveAsset({
      id: assetId,
      type: 'image',
      mime: f.type || 'image/png',
      name: f.name,
      size: f.size,
      blob: f,
      source: 'user',
      createdAt: now,
    });
    const dims = await readImageSize(f);
    await savePage({
      id: uid('page'),
      bookId: book.id,
      position: i + 1,
      label: `第 ${i + 1} 页`,
      imageAssetId: assetId,
      width: dims.width,
      height: dims.height,
      rotation: 0,
    });
  }
  return book;
}

function readImageSize(blob: Blob): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth || 900, height: img.naturalHeight || 1200 });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ width: 900, height: 1200 });
    };
    img.src = url;
  });
}

export async function importAudioFiles(files: File[]): Promise<ReaderAsset[]> {
  const saved: ReaderAsset[] = [];
  const now = Date.now();
  for (const f of files) {
    const asset: ReaderAsset = {
      id: uid('aud'),
      type: 'audio',
      mime: f.type || 'audio/mpeg',
      name: f.name,
      size: f.size,
      blob: f,
      source: 'user',
      createdAt: now,
    };
    await saveAsset(asset);
    saved.push(asset);
  }
  return saved;
}

/** 按需渲染 PDF 某页为高清图片 URL（并自动缓存 imageAssetId 到 IndexedDB，后续翻页秒开） */
export async function renderPageImageUrl(book: ReaderBook, page: ReaderPage): Promise<string> {
  if (page.imageUrl) {
    return page.imageUrl;
  }
  if (page.imageAssetId) {
    const asset = await getAsset(page.imageAssetId);
    if (asset) return URL.createObjectURL(asset.blob);
  }
  if (!book.sourceAssetId || !page.pdfPageNo) {
    throw new Error('页面缺少图像和 PDF 来源');
  }
  const doc = await getPdfDocument(book.sourceAssetId);
  const pdfPage = await doc.getPage(page.pdfPageNo);
  const viewport = pdfPage.getViewport({ scale: 1.8 });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext('2d')!;
  await pdfPage.render({ canvasContext: ctx, viewport, canvas }).promise;

  const blob: Blob = await new Promise((res) => canvas.toBlob((b) => res(b!), 'image/jpeg', 0.88));
  const assetId = uid('pgimg');
  await saveAsset({
    id: assetId,
    type: 'image',
    mime: 'image/jpeg',
    name: `page-${page.pdfPageNo}.jpg`,
    size: blob.size,
    blob,
    source: 'user',
    createdAt: Date.now(),
  });
  page.imageAssetId = assetId;
  page.width = canvas.width;
  page.height = canvas.height;
  await savePage(page);

  return URL.createObjectURL(blob);
}

/** 尝试从 PDF 文字层提取本页英文文本行作为热区草稿 */
export async function extractPdfHotspotsDraft(book: ReaderBook, page: ReaderPage): Promise<ReaderHotspot[]> {
  if (!book.sourceAssetId || !page.pdfPageNo) return [];
  const existing = await getHotspotsByPage(page.id);
  if (existing.length > 0) return existing;

  const doc = await getPdfDocument(book.sourceAssetId);
  const pdfPage = await doc.getPage(page.pdfPageNo);
  const viewport = pdfPage.getViewport({ scale: 1 });
  const textContent = await pdfPage.getTextContent();

  // 按行聚合含英文字母的文本块
  const lines: Array<{ text: string; x0: number; y0: number; x1: number; y1: number }> = [];
  for (const item of textContent.items as Array<{ str?: string; transform?: number[]; width?: number; height?: number }>) {
    const str = (item.str || '').trim();
    if (!str || !/[A-Za-z]{2,}/.test(str) || !item.transform) continue;
    const x = item.transform[4];
    const yBottom = viewport.height - item.transform[5];
    const h = Math.max(12, item.height || 16);
    const w = Math.max(20, item.width || str.length * 8);
    const yTop = yBottom - h;

    const sameLine = lines.find((l) => Math.abs(l.y0 - yTop) < 10 && x - l.x1 < 36 && x > l.x0 - 20);
    if (sameLine) {
      sameLine.text = `${sameLine.text} ${str}`.replace(/\s+/g, ' ');
      sameLine.x0 = Math.min(sameLine.x0, x);
      sameLine.x1 = Math.max(sameLine.x1, x + w);
      sameLine.y0 = Math.min(sameLine.y0, yTop);
      sameLine.y1 = Math.max(sameLine.y1, yBottom);
    } else {
      lines.push({ text: str, x0: x, y0: yTop, x1: x + w, y1: yBottom });
    }
  }

  const created: ReaderHotspot[] = [];
  let order = 1;
  for (const l of lines) {
    if (l.text.length < 2) continue;
    const hs: ReaderHotspot = {
      id: uid('hs'),
      pageId: page.id,
      x: Math.max(0, Math.min(0.95, l.x0 / viewport.width)),
      y: Math.max(0, Math.min(0.95, l.y0 / viewport.height)),
      w: Math.max(0.05, Math.min(0.95, (l.x1 - l.x0) / viewport.width)),
      h: Math.max(0.03, Math.min(0.25, (l.y1 - l.y0) / viewport.height)),
      type: l.text.includes(' ') ? 'sentence' : 'word',
      textEn: l.text,
      textZh: '待补中文翻译',
      order: order++,
      reviewStatus: 'draft',
    };
    await saveHotspot(hs);
    created.push(hs);
  }
  return created;
}

/** 单一语音播放队列：带 playToken 防竞态，支持配套录音（ontimeupdate 精准截止）与设备/AI 发音 */
export class ReaderAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private currentUrl: string | null = null;
  private playToken = 0;
  private pendingResolve: (() => void) | null = null;
  private syncTimer = 0;

  private duckBgm(ms = 60000): void {
    try {
      (window as any).__zhuerdanAudio?.duckForSpeech?.(ms);
    } catch {}
  }

  private unduckBgm(): void {
    try {
      (window as any).__zhuerdanAudio?.unduckForSpeech?.();
    } catch {}
  }

  stop(): void {
    this.playToken += 1;
    if (this.syncTimer) {
      window.clearInterval(this.syncTimer);
      this.syncTimer = 0;
    }
    if (this.audioEl) {
      this.audioEl.ontimeupdate = null;
      this.audioEl.onended = null;
      this.audioEl.onerror = null;
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    if (this.currentUrl) {
      URL.revokeObjectURL(this.currentUrl);
      this.currentUrl = null;
    }
    stopSpeech();
    this.unduckBgm();
    if (this.pendingResolve) {
      const res = this.pendingResolve;
      this.pendingResolve = null;
      res();
    }
  }

  isPaused(): boolean {
    return this.audioEl ? this.audioEl.paused : true;
  }

  togglePause(): boolean {
    if (!this.audioEl) return true;
    if (this.audioEl.paused) {
      this.duckBgm(60000);
      void this.audioEl.play().catch(() => {});
      return false;
    }
    this.audioEl.pause();
    this.unduckBgm();
    return true;
  }

  seekTo(ms: number): void {
    if (!this.audioEl) return;
    const dur = Number.isFinite(this.audioEl.duration) ? this.audioEl.duration : 0;
    const targetSec = Math.max(0, dur > 0 ? Math.min(dur, ms / 1000) : ms / 1000);
    this.audioEl.currentTime = targetSec;
  }

  async playLessonWithSync(
    urlArg: string | undefined,
    assetId: string | undefined,
    muted: boolean,
    onTick: (currentMs: number, durationMs: number) => void,
    onEnded?: () => void,
  ): Promise<void> {
    this.stop();
    const token = this.playToken;
    if (muted) {
      onEnded?.();
      return;
    }
    let url = urlArg || null;
    if (!url && assetId) {
      const asset = await getAsset(assetId);
      if (token !== this.playToken) return;
      if (asset) {
        url = URL.createObjectURL(asset.blob);
        this.currentUrl = url;
      }
    }
    if (!url || token !== this.playToken) {
      onEnded?.();
      return;
    }

    const audio = new Audio(url);
    this.audioEl = audio;
    this.duckBgm(60000);

    const emitTick = () => {
      if (token !== this.playToken) return;
      const curMs = Math.round((audio.currentTime || 0) * 1000);
      const durMs = Number.isFinite(audio.duration) ? Math.round(audio.duration * 1000) : 0;
      onTick(curMs, durMs);
    };

    this.syncTimer = window.setInterval(emitTick, 80);

    await new Promise<void>((resolve) => {
      this.pendingResolve = resolve;
      let started = false;
      const finish = () => {
        if (this.syncTimer) {
          window.clearInterval(this.syncTimer);
          this.syncTimer = 0;
        }
        if (this.pendingResolve === resolve) this.pendingResolve = null;
        if (token === this.playToken) {
          this.unduckBgm();
          onEnded?.();
        }
        resolve();
      };
      const tryStart = () => {
        if (started || token !== this.playToken) return;
        started = true;
        emitTick();
        audio.play().catch(() => {
          // 保留 audioEl 与暂停态（待命状态），等待用户手势点“▶ 播放”即可直接继续
          this.unduckBgm();
          if (this.pendingResolve === resolve) this.pendingResolve = null;
          resolve();
        });
      };
      audio.onloadedmetadata = tryStart;
      audio.oncanplay = tryStart;
      audio.ontimeupdate = emitTick;
      audio.onended = finish;
      audio.onerror = finish;
      audio.load();
      if (audio.readyState >= 1) {
        tryStart();
      }
    });
  }

  private async playSingle(hs: ReaderHotspot, muted: boolean, token: number): Promise<void> {
    if (muted || token !== this.playToken) return;

    if (hs.audioUrl || hs.audioAssetId) {
      let url: string | null = hs.audioUrl || null;
      if (!url && hs.audioAssetId) {
        const asset = await getAsset(hs.audioAssetId);
        if (token !== this.playToken) return;
        if (asset) {
          url = URL.createObjectURL(asset.blob);
          this.currentUrl = url;
        }
      }
      if (url) {
        const audio = new Audio(url);
        this.audioEl = audio;
        this.duckBgm(15000);
        const startSec = hs.startMs ? hs.startMs / 1000 : 0;
        const endSec = hs.endMs && hs.endMs > (hs.startMs || 0) ? hs.endMs / 1000 : 0;

        await new Promise<void>((resolve) => {
          this.pendingResolve = resolve;
          const finish = () => {
            if (this.pendingResolve === resolve) this.pendingResolve = null;
            if (token === this.playToken) this.unduckBgm();
            resolve();
          };
          audio.onloadedmetadata = () => {
            if (token !== this.playToken) return finish();
            if (startSec > 0 && startSec < audio.duration) {
              audio.currentTime = startSec;
            }
            audio.play().catch(() => finish());
          };
          audio.ontimeupdate = () => {
            if (token !== this.playToken) return finish();
            if (endSec > startSec && audio.currentTime >= endSec) {
              audio.pause();
              finish();
            }
          };
          audio.onended = () => finish();
          audio.onerror = () => {
            if (token === this.playToken) speakWord(hs.textEn, muted);
            finish();
          };
        });
        return;
      }
    }

    // 无配套录音时：走离线 TTS / 设备即时朗读，按实际结束回调推进
    await new Promise<void>((resolve) => {
      this.pendingResolve = resolve;
      let timer = 0;
      const finish = () => {
        if (timer) window.clearTimeout(timer);
        if (this.pendingResolve === resolve) this.pendingResolve = null;
        resolve();
      };
      speakWord(hs.textEn, muted, finish);
      timer = window.setTimeout(finish, Math.min(6000, Math.max(2200, hs.textEn.length * 110)));
    });
  }

  async playHotspot(hs: ReaderHotspot, muted: boolean): Promise<void> {
    this.stop();
    const token = this.playToken;
    await this.playSingle(hs, muted, token);
  }

  async playSequence(
    hotspots: ReaderHotspot[],
    muted: boolean,
    onActive: (hs: ReaderHotspot | null) => void,
  ): Promise<void> {
    this.stop();
    const token = this.playToken;
    for (const hs of hotspots) {
      if (token !== this.playToken) return;
      onActive(hs);
      await this.playSingle(hs, muted, token);
      if (token !== this.playToken) return;
      await new Promise<void>((resolve) => {
        this.pendingResolve = resolve;
        const t = window.setTimeout(() => {
          if (this.pendingResolve === resolve) this.pendingResolve = null;
          resolve();
        }, 320);
        const orig = this.pendingResolve;
        this.pendingResolve = () => {
          window.clearTimeout(t);
          orig?.();
        };
      });
    }
    if (token === this.playToken) {
      onActive(null);
    }
  }
}
