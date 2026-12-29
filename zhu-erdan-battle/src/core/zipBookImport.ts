import { inflateSync } from 'fflate';
import {
  saveAsset,
  saveBook,
  saveHotspot,
  savePage,
  type ReaderPageAudio,
  type ReaderUnitInfo,
} from './readerDb';

export interface ZipEntryMeta {
  name: string;
  method: number;
  compressedSize: number;
  uncompressedSize: number;
  localHeaderOffset: number;
}

const EOCD_SIG = 0x06054b50;
const CD_SIG = 0x02014b50;
const LOCAL_SIG = 0x04034b50;

function readUint16(dv: DataView, off: number): number {
  return dv.getUint16(off, true);
}

function readUint32(dv: DataView, off: number): number {
  return dv.getUint32(off, true);
}

function guessMime(pathStr: string): string {
  const lower = pathStr.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.mp3')) return 'audio/mpeg';
  if (lower.endsWith('.wav')) return 'audio/wav';
  if (lower.endsWith('.ogg')) return 'audio/ogg';
  return 'application/octet-stream';
}

/**
 * 基于 Blob.slice() 的按需 ZIP 读取器：
 * 只读取末尾 Central Directory，并在提取单个条目时仅解压该条目字节，避免在 Android WebView 中整包读入 300MB+ 内存。
 */
export class StreamingZipReader {
  private entries = new Map<string, ZipEntryMeta>();
  private decoder = new TextDecoder('utf-8');

  constructor(private readonly file: Blob) {}

  async init(): Promise<void> {
    const tailLen = Math.min(this.file.size, 65557);
    const tailBuf = new Uint8Array(await this.file.slice(this.file.size - tailLen, this.file.size).arrayBuffer());
    const dv = new DataView(tailBuf.buffer, tailBuf.byteOffset, tailBuf.byteLength);

    let eocdPos = -1;
    for (let i = tailBuf.length - 22; i >= 0; i--) {
      if (readUint32(dv, i) === EOCD_SIG) {
        eocdPos = i;
        break;
      }
    }
    if (eocdPos < 0) {
      throw new Error('无效的 ZIP 文件：未找到 Central Directory 结束标记');
    }

    const cdSize = readUint32(dv, eocdPos + 12);
    const cdOffset = readUint32(dv, eocdPos + 16);
    const cdBuf = new Uint8Array(await this.file.slice(cdOffset, cdOffset + cdSize).arrayBuffer());
    const cdView = new DataView(cdBuf.buffer, cdBuf.byteOffset, cdBuf.byteLength);

    let ptr = 0;
    while (ptr + 46 <= cdBuf.length) {
      if (readUint32(cdView, ptr) !== CD_SIG) break;
      const method = readUint16(cdView, ptr + 10);
      const compressedSize = readUint32(cdView, ptr + 20);
      const uncompressedSize = readUint32(cdView, ptr + 24);
      const nameLen = readUint16(cdView, ptr + 28);
      const extraLen = readUint16(cdView, ptr + 30);
      const commentLen = readUint16(cdView, ptr + 32);
      const localHeaderOffset = readUint32(cdView, ptr + 42);
      const rawName = cdBuf.subarray(ptr + 46, ptr + 46 + nameLen);
      const name = this.decoder.decode(rawName).replace(/\\/g, '/').replace(/^\/+/, '');
      if (name && !name.endsWith('/')) {
        this.entries.set(name, {
          name,
          method,
          compressedSize,
          uncompressedSize,
          localHeaderOffset,
        });
      }
      ptr += 46 + nameLen + extraLen + commentLen;
    }
  }

  listNames(): string[] {
    return Array.from(this.entries.keys());
  }

  findEntry(pathCandidates: string[]): ZipEntryMeta | undefined {
    for (const c of pathCandidates) {
      const norm = c.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
      const hit = this.entries.get(norm);
      if (hit) return hit;
    }
    return undefined;
  }

  async readBytes(entry: ZipEntryMeta): Promise<Uint8Array> {
    const hdrBuf = new Uint8Array(
      await this.file.slice(entry.localHeaderOffset, entry.localHeaderOffset + 30).arrayBuffer(),
    );
    const hdrView = new DataView(hdrBuf.buffer, hdrBuf.byteOffset, hdrBuf.byteLength);
    if (readUint32(hdrView, 0) !== LOCAL_SIG) {
      throw new Error(`ZIP 条目头损坏：${entry.name}`);
    }
    const fnameLen = readUint16(hdrView, 26);
    const extraLen = readUint16(hdrView, 28);
    const dataStart = entry.localHeaderOffset + 30 + fnameLen + extraLen;
    const compBuf = new Uint8Array(
      await this.file.slice(dataStart, dataStart + entry.compressedSize).arrayBuffer(),
    );

    if (entry.method === 0) return compBuf;
    if (entry.method === 8) return inflateSync(compBuf);
    throw new Error(`不支持的 ZIP 压缩方式 (${entry.method})：${entry.name}`);
  }

  async readText(entry: ZipEntryMeta): Promise<string> {
    const bytes = await this.readBytes(entry);
    return this.decoder.decode(bytes);
  }
}

export interface ZipImportResult {
  importedBooks: number;
  importedPages: number;
  importedAudios: number;
  bookTitles: string[];
}

function resolveZipPath(rootPrefix: string, rel: string): string[] {
  const cleanRel = rel.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
  const withoutBooks = cleanRel.replace(/^books\//, '');
  const candidates = [
    rootPrefix ? `${rootPrefix}${cleanRel}` : cleanRel,
    rootPrefix ? `${rootPrefix}${withoutBooks}` : withoutBooks,
    cleanRel,
    withoutBooks,
  ];
  return Array.from(new Set(candidates));
}

export async function importBooksZipBundle(
  file: Blob,
  onProgress?: (msg: string) => void,
): Promise<ZipImportResult> {
  onProgress?.('正在解析 ZIP 课件目录...');
  const zip = new StreamingZipReader(file);
  await zip.init();

  const names = zip.listNames();
  const indexEntry =
    zip.findEntry(['index.json', 'books/index.json']) ||
    names.map((n) => (n.endsWith('/index.json') ? zip.findEntry([n]) : undefined)).find(Boolean);

  if (!indexEntry) {
    throw new Error('ZIP 中未找到 index.json，请确认这是整套课件目录包');
  }

  const rootPrefix = indexEntry.name.slice(0, indexEntry.name.length - 'index.json'.length);
  const indexJson = JSON.parse(await zip.readText(indexEntry));
  const bookList: Array<{ manifest?: string; title?: string }> = Array.isArray(indexJson?.books)
    ? indexJson.books
    : [];

  if (!bookList.length) {
    throw new Error('index.json 中未包含任何教材条目');
  }

  let importedBooks = 0;
  let importedPages = 0;
  let importedAudios = 0;
  const bookTitles: string[] = [];

  for (let bIdx = 0; bIdx < bookList.length; bIdx++) {
    const item = bookList[bIdx];
    if (!item.manifest) continue;
    const manifestEntry = zip.findEntry(resolveZipPath(rootPrefix, item.manifest));
    if (!manifestEntry) continue;

    const manifest = JSON.parse(await zip.readText(manifestEntry));
    const bookId = String(manifest.id || `zip-book-${bIdx + 1}`);
    const bookDir = manifestEntry.name.includes('/')
      ? manifestEntry.name.slice(0, manifestEntry.name.lastIndexOf('/') + 1)
      : rootPrefix;

    onProgress?.(`正在导入 (${bIdx + 1}/${bookList.length})：${manifest.title || bookId}`);

    const now = Date.now();
    await saveBook({
      id: bookId,
      title: String(manifest.title || item.title || bookId),
      edition: String(manifest.edition || '冀教版'),
      grade: String(manifest.grade || '三年级'),
      term: String(manifest.term || '上册'),
      revision: '本地ZIP已导入',
      wordsStartPage: typeof manifest.wordsStartPage === 'number' ? manifest.wordsStartPage : undefined,
      units: Array.isArray(manifest.units) ? (manifest.units as ReaderUnitInfo[]) : undefined,
      schemaVersion: 1,
      createdAt: now,
      updatedAt: now + 1000,
    });

    const audioAssetCache = new Map<string, string>();
    const ensureAudioAsset = async (audioFile: string): Promise<string | undefined> => {
      if (!audioFile) return undefined;
      const cached = audioAssetCache.get(audioFile);
      if (cached) return cached;
      const audEntry = zip.findEntry([
        `${bookDir}audio/${audioFile}`,
        `${bookDir}${audioFile}`,
        ...resolveZipPath(rootPrefix, audioFile),
      ]);
      if (!audEntry) return undefined;
      const bytes = await zip.readBytes(audEntry);
      const assetId = `${bookId}-aud-${audioFile}`;
      await saveAsset({
        id: assetId,
        type: 'audio',
        mime: guessMime(audioFile),
        name: audioFile,
        size: bytes.byteLength,
        blob: new Blob([new Uint8Array(bytes)], { type: guessMime(audioFile) }),
        source: 'user',
        createdAt: now,
      });
      audioAssetCache.set(audioFile, assetId);
      importedAudios += 1;
      return assetId;
    };

    const pages: any[] = Array.isArray(manifest.pages) ? manifest.pages : [];
    for (const p of pages) {
      const pageId = `${bookId}-p${p.position}`;
      let imageAssetId: string | undefined;
      if (p.image) {
        const imgEntry = zip.findEntry([
          `${bookDir}${p.image}`,
          ...resolveZipPath(rootPrefix, p.image),
        ]);
        if (imgEntry) {
          const bytes = await zip.readBytes(imgEntry);
          imageAssetId = `${bookId}-img-p${p.position}`;
          await saveAsset({
            id: imageAssetId,
            type: 'image',
            mime: guessMime(p.image),
            name: String(p.image),
            size: bytes.byteLength,
            blob: new Blob([new Uint8Array(bytes)], { type: guessMime(p.image) }),
            source: 'user',
            createdAt: now,
          });
        }
      }

      const lessonAudioAssetId = p.lessonAudio ? await ensureAudioAsset(String(p.lessonAudio)) : undefined;
      let pageAudios: ReaderPageAudio[] | undefined;
      if (Array.isArray(p.audios) && p.audios.length > 0) {
        pageAudios = [];
        for (const au of p.audios) {
          const fileName = String(au.file || '');
          const assetId = await ensureAudioAsset(fileName);
          pageAudios.push({
            title: String(au.title || fileName),
            url: '',
            assetId,
          });
        }
      }

      await savePage({
        id: pageId,
        bookId,
        position: Number(p.position),
        label: String(p.label || `第 ${p.position} 页`),
        imageAssetId,
        lessonAudioAssetId,
        pageAudios,
        width: Number(p.width) || 860,
        height: Number(p.height) || 1100,
        rotation: 0,
      });

      if (Array.isArray(p.hotspots)) {
        for (let i = 0; i < p.hotspots.length; i++) {
          const h = p.hotspots[i];
          await saveHotspot({
            id: `${pageId}-h${i + 1}`,
            pageId,
            x: Number(h.x) || 0,
            y: Number(h.y) || 0,
            w: Number(h.w) || 0.1,
            h: Number(h.h) || 0.05,
            type: String(h.textEn || '').includes(' ') ? 'sentence' : 'word',
            textEn: String(h.textEn || ''),
            textZh: String(h.textZh || ''),
            order: Number(h.order) || i + 1,
            reviewStatus: 'draft',
          });
        }
      }
      importedPages += 1;
    }

    importedBooks += 1;
    bookTitles.push(String(manifest.title || bookId));
  }

  return { importedBooks, importedPages, importedAudios, bookTitles };
}
