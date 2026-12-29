export interface BookCatalogMeta {
  id: string;
  slug: string;
  title: string;
  edition: string;
  grade: string;
  term: string;
  pageCount: number;
  audioCount: number;
  unitCount: number;
  wordsStartPage: number;
}

// 仅包含 13 册教材纯元数据（不含任何教材页图、正文或音频文件）
export const BOOKS_CATALOG_META: BookCatalogMeta[] = [
  { id: 'builtin-book-grade3a', slug: 'grade3a', title: '义务教育教科书·英语 三年级上册', edition: '冀教版（2022课标修订）', grade: '三年级', term: '上册', pageCount: 90, audioCount: 22, unitCount: 6, wordsStartPage: 80 },
  { id: 'builtin-book-grade3b', slug: 'grade3b', title: '义务教育教科书·英语 三年级下册', edition: '冀教版（2022课标修订）', grade: '三年级', term: '下册', pageCount: 90, audioCount: 41, unitCount: 6, wordsStartPage: 80 },
  { id: 'builtin-book-grade4a', slug: 'grade4a', title: '义务教育教科书·英语 四年级上册', edition: '冀教版（2022课标修订）', grade: '四年级', term: '上册', pageCount: 96, audioCount: 42, unitCount: 6, wordsStartPage: 79 },
  { id: 'builtin-book-grade4b', slug: 'grade4b', title: '义务教育教科书·英语 四年级下册', edition: '冀教版（2022课标修订）', grade: '四年级', term: '下册', pageCount: 98, audioCount: 42, unitCount: 6, wordsStartPage: 80 },
  { id: 'builtin-book-grade5a', slug: 'grade5a', title: '义务教育教科书·英语 五年级上册', edition: '冀教版（2022课标修订）', grade: '五年级', term: '上册', pageCount: 98, audioCount: 42, unitCount: 6, wordsStartPage: 80 },
  { id: 'builtin-book-grade5b', slug: 'grade5b', title: '义务教育教科书·英语（三年级起点）五年级下册', edition: '冀教版（三年级起点）', grade: '五年级', term: '下册', pageCount: 90, audioCount: 0, unitCount: 4, wordsStartPage: 72 },
  { id: 'builtin-book-grade6a', slug: 'grade6a', title: '义务教育教科书·英语 六年级上册', edition: '冀教版（2022课标修订）', grade: '六年级', term: '上册', pageCount: 98, audioCount: 42, unitCount: 6, wordsStartPage: 80 },
  { id: 'builtin-book-grade6b', slug: 'grade6b', title: '义务教育教科书·英语（三年级起点）六年级下册', edition: '冀教版（三年级起点）', grade: '六年级', term: '下册', pageCount: 90, audioCount: 0, unitCount: 4, wordsStartPage: 72 },
  { id: 'builtin-book-grade7a', slug: 'grade7a', title: '义务教育教科书·英语 七年级上册', edition: '冀教版（2022课标修订）', grade: '七年级', term: '上册', pageCount: 162, audioCount: 40, unitCount: 8, wordsStartPage: 138 },
  { id: 'builtin-book-grade7b', slug: 'grade7b', title: '义务教育教科书·英语 七年级下册', edition: '冀教版（2022课标修订）', grade: '七年级', term: '下册', pageCount: 162, audioCount: 0, unitCount: 8, wordsStartPage: 138 },
  { id: 'builtin-book-grade8a', slug: 'grade8a', title: '义务教育教科书·英语 八年级上册', edition: '冀教版（2022课标修订）', grade: '八年级', term: '上册', pageCount: 162, audioCount: 39, unitCount: 8, wordsStartPage: 138 },
  { id: 'builtin-book-grade8b', slug: 'grade8b', title: '义务教育教科书·英语 八年级下册', edition: '冀教版（2022课标修订）', grade: '八年级', term: '下册', pageCount: 170, audioCount: 39, unitCount: 8, wordsStartPage: 145 },
  { id: 'builtin-book-grade9a', slug: 'grade9a', title: '义务教育教科书·英语 九年级上册', edition: '冀教版（2022课标修订）', grade: '九年级', term: '上册', pageCount: 175, audioCount: 37, unitCount: 6, wordsStartPage: 150 },
];

const GRADE_PALETTE: Record<string, [string, string]> = {
  三年级: ['#f59e0b', '#ea580c'],
  四年级: ['#10b981', '#059669'],
  五年级: ['#0ea5e9', '#0284c7'],
  六年级: ['#6366f1', '#4f46e5'],
  七年级: ['#8b5cf6', '#7c3aed'],
  八年级: ['#ec4899', '#db2777'],
  九年级: ['#f43f5e', '#e11d48'],
};

/** 生成原创册名版式 SVG 封面（不依赖任何外部图片，离线可用） */
export function makeOriginalBookCoverDataUrl(opts: {
  title: string;
  grade: string;
  term: string;
  edition?: string;
  imported?: boolean;
  audioCount?: number;
}): string {
  const [c1, c2] = GRADE_PALETTE[opts.grade] || ['#3b82f6', '#2563eb'];
  const shortTitle = `${opts.grade}${opts.term}`.trim() || opts.title.slice(0, 8);
  const statusText = opts.imported
    ? (opts.audioCount === 0 ? '已导入页图 · 暂无配套音频' : '已导入本地课件')
    : '待导入本地课件包';
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="420" viewBox="0 0 320 420">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="420" rx="18" fill="url(#bg)"/>
    <rect x="16" y="16" width="288" height="388" rx="12" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
    <rect x="28" y="34" width="160" height="30" rx="15" fill="rgba(255,255,255,0.22)"/>
    <text x="108" y="54" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#fff">${esc(opts.edition || '冀教版')}</text>
    <text x="160" y="145" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="rgba(255,255,255,0.85)">ENGLISH</text>
    <text x="160" y="210" text-anchor="middle" font-family="sans-serif" font-size="38" font-weight="900" fill="#fff">${esc(shortTitle)}</text>
    <text x="160" y="252" text-anchor="middle" font-family="sans-serif" font-size="15" fill="rgba(255,255,255,0.9)">${esc(opts.title.slice(0, 18))}</text>
    <rect x="34" y="330" width="252" height="40" rx="20" fill="rgba(15,23,42,0.35)"/>
    <text x="160" y="355" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#fff">${esc(statusText)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
