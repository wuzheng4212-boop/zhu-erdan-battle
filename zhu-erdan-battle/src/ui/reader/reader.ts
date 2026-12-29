import type { MountFn } from '../../app';
import { speakWord } from '../../audio/speech';
import { recordMistake } from '../../core/mistakes';
import { getBookStudyStats, setCurrentBookId, toggleFavoriteWord } from '../../core/studyPlan';
import {
  deleteBookCascade,
  deleteHotspot,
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
import { lookupWordLocal, lookupWordRich, type WordDetail } from '../../data/wordDict';
import { h, onTap } from '../common/dom';

export interface ReaderParams {
  mode?: 'shelf' | 'book';
  bookId?: string;
  keyword?: string;
}

export const mountReader: MountFn = (root, ctx, rawParams?: ReaderParams) => {
  root.classList.add('sc-reader');
  const player = new ReaderAudioPlayer();

  let flipEnabled = true;
  let editMode = false;
  let zoomed = false;
  let showZh = true;
  let currentObjectUrl: string | null = null;
  let statusMsg = '';
  let filterGrade = '全部';
  let filterEdition = '全部';
  let filterTerm = '全部';
  let searchKeyword = rawParams?.keyword || '';

  const revokeCurrentUrl = () => {
    if (currentObjectUrl && currentObjectUrl.startsWith('blob:')) {
      URL.revokeObjectURL(currentObjectUrl);
    }
    currentObjectUrl = null;
  };

  const renderShelf = async () => {
    player.stop();
    revokeCurrentUrl();
    await ensureBuiltinManifestBook('./books/grade3a/manifest.json');
    await ensureSampleBook();
    const books = await listBooks();
    const progresses = await getAllProgress();
    const audioAssets = await listAudioAssets();
    const lastBookId = progresses[0]?.bookId;

    root.innerHTML = '';

    const homeBtn = h('button', { class: 'rd-btn', type: 'button' }, '← 点读首页');
    onTap(homeBtn, () => {
      ctx.audio.play('tap');
      ctx.go('readerHub');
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

    const pdfBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '+ 上传 PDF 课本');
    const imgBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '+ 上传课本图片集');
    const audBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, '🎵 上传配套 MP3 语音包');

    onTap(pdfBtn, () => pdfInput.click());
    onTap(imgBtn, () => imgInput.click());
    onTap(audBtn, () => audioInput.click());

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
    const filteredBooks = books.filter((b) => {
      if (filterGrade !== '全部' && !b.grade.includes(filterGrade)) return false;
      if (filterEdition !== '全部' && !b.edition.includes(filterEdition)) return false;
      if (filterTerm !== '全部' && !b.term.includes(filterTerm) && !b.title.includes(filterTerm)) return false;
      if (searchKeyword) {
        const kw = searchKeyword.toLowerCase();
        const hay = `${b.title} ${b.edition} ${b.grade} ${b.term}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    for (const b of filteredBooks) {
      const isLast = b.id === lastBookId;
      const bStats = getBookStudyStats(b.id);
      const openBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, isLast ? '继续点读 →' : '打开点读');
      const expBtn = h('button', { class: 'rd-btn', type: 'button' }, '导出备份');
      const delBtn = h('button', { class: 'rd-btn rd-btn-danger', type: 'button' }, '删除');

      onTap(openBtn, () => {
        ctx.audio.play('tap');
        setCurrentBookId(b.id);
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

      const coverImg = document.createElement('img');
      coverImg.className = 'rd-book-cover';
      coverImg.alt = b.title;
      coverImg.src = b.coverUrl || './books/grade3a/page_01.jpg';
      if (!b.coverUrl) {
        getPagesByBook(b.id).then((ps) => {
          if (ps[0]) {
            renderPageImageUrl(b, ps[0]).then((u) => { coverImg.src = u; }).catch(() => {});
          }
        });
      }

      const pageCountMeta = await getPagesByBook(b.id);
      grid.appendChild(
        h('div', { class: 'rd-book-card' },
          h('div', { class: 'rd-book-info' },
            h('div', { class: 'rd-book-badge' }, isLast ? '当前/最近在学' : `${b.edition} · ${b.grade}`),
            h('div', { class: 'rd-book-title' }, b.title),
            h('div', { class: 'rd-book-meta' }, `${pageCountMeta.length} 页 · ${bStats.totalWords} 词 · ${b.revision || '标准'}`),
            h('div', { class: 'rd-book-actions' }, openBtn, expBtn, delBtn),
          ),
          coverImg,
        ),
      );
    }

    const filterBar = h('div', { class: 'rd-import-bar' });
    const kwInput = h('input', { class: 'rd-input', placeholder: '关键词筛选...', value: searchKeyword, style: 'width:220px;font-size:17px;' }) as HTMLInputElement;
    kwInput.oninput = () => {
      searchKeyword = kwInput.value.trim();
      renderShelf();
    };
    const mkSel = (opts: string[], cur: string, onChange: (v: string) => void) => {
      const sel = document.createElement('select');
      sel.className = 'rd-select';
      sel.style.width = 'auto';
      sel.style.fontSize = '17px';
      for (const o of opts) {
        const opt = h('option', { value: o }, o) as HTMLOptionElement;
        if (o === cur) opt.selected = true;
        sel.appendChild(opt);
      }
      sel.onchange = () => onChange(sel.value);
      return sel;
    };
    filterBar.append(
      h('span', { style: 'font-weight:800;font-size:18px;' }, '筛选：'),
      mkSel(['全部', '小学', '初中', '高中'], filterGrade, (v) => { filterGrade = v; renderShelf(); }),
      mkSel(['全部', '冀教版', '人教PEP', '外研版', '自定义'], filterEdition, (v) => { filterEdition = v; renderShelf(); }),
      mkSel(['全部', '上册', '下册'], filterTerm, (v) => { filterTerm = v; renderShelf(); }),
      kwInput,
    );

    const shelf = h('div', { class: 'rd-shelf' },
      h('div', { class: 'rd-import-bar' }, pdfBtn, imgBtn, audBtn, statusEl),
      filterBar,
      grid,
    );

    root.appendChild(topbar);
    root.appendChild(shelf);
  };

  const openBook = async (book: ReaderBook) => {
    const pages = await getPagesByBook(book.id);
    if (!pages.length) return;

    const prog = (await getAllProgress()).find((p) => p.bookId === book.id);
    let pageIndex = prog ? Math.max(0, pages.findIndex((p) => p.id === prog.lastPageId)) : 0;
    let hotspots: ReaderHotspot[] = [];
    let selectedHotspot: ReaderHotspot | null = null;
    let pickedWord: WordDetail | null = null;
    let audioAssets: ReaderAsset[] = await listAudioAssets();
    let flipDir: 'next' | 'prev' | null = null;

    const renderPageView = async () => {
      player.stop();
      revokeCurrentUrl();
      root.innerHTML = '';

      const page: ReaderPage = pages[pageIndex];
      await saveProgress({ bookId: book.id, lastPageId: page.id, updatedAt: Date.now() });
      hotspots = await getHotspotsByPage(page.id);
      if (selectedHotspot && !hotspots.some((x) => x.id === selectedHotspot?.id)) {
        selectedHotspot = null;
      }

      const backShelfBtn = h('button', { class: 'rd-btn', type: 'button' }, '← 书架');
      onTap(backShelfBtn, () => {
        ctx.audio.play('tap');
        if (rawParams?.mode === 'book' && rawParams.bookId) {
    ensureBuiltinManifestBook('./books/grade3a/manifest.json').then(() =>
      listBooks().then((bs) => {
        const target = bs.find((x) => x.id === rawParams.bookId);
        if (target) openBook(target);
        else renderShelf();
      }),
    );
  } else {
    renderShelf();
  }
      });

      const playAllBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '🔊 连续朗读');
      const lessonAudioBtn = page.lessonAudioUrl
        ? h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🎵 本课原声')
        : null;
      if (lessonAudioBtn && page.lessonAudioUrl) {
        const url = page.lessonAudioUrl;
        onTap(lessonAudioBtn, () => {
          player.playHotspot(
            {
              id: 'lesson-audio',
              pageId: page.id,
              x: 0, y: 0, w: 0, h: 0,
              type: 'sentence',
              textEn: page.label,
              textZh: '本课原声课文录音',
              order: 0,
              reviewStatus: 'verified',
              audioUrl: url,
            },
            ctx.settings.muted,
          );
        });
      }

      const stopBtn = h('button', { class: 'rd-btn', type: 'button' }, '⏹ 停止');
      const zoomBtn = h('button', { class: 'rd-btn', type: 'button' }, zoomed ? '🔍 还原' : '🔍 放大');
      const flipBtn = h('button', { class: 'rd-btn', type: 'button' }, flipEnabled ? '✨ 翻页:开' : '✨ 翻页:关');
      const editBtn = h('button', { class: `rd-btn${editMode ? ' rd-btn-amber' : ''}`, type: 'button' }, editMode ? '✓ 完成标注' : '✏️ 标注');

      onTap(zoomBtn, () => {
        zoomed = !zoomed;
        stageEl.classList.toggle('is-zoomed', zoomed);
        zoomBtn.textContent = zoomed ? '🔍 还原' : '🔍 放大';
      });
      onTap(flipBtn, () => {
        flipEnabled = !flipEnabled;
        flipBtn.textContent = flipEnabled ? '✨ 翻页:开' : '✨ 翻页:关';
      });
      onTap(editBtn, () => {
        editMode = !editMode;
        renderPageView();
      });
      onTap(stopBtn, () => player.stop());

      const topbar = h('div', { class: 'rd-topbar' },
        h('div', { class: 'rd-top-group' },
          backShelfBtn,
          h('div', { class: 'rd-title' }, `${book.title} (${pageIndex + 1}/${pages.length})`),
        ),
        h('div', { class: 'rd-top-group' }, lessonAudioBtn, playAllBtn, stopBtn, zoomBtn, flipBtn, editBtn),
      );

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

      // 滑动翻页手势
      let swipeStartX = 0;
      leaf.addEventListener('pointerdown', (e) => {
        if (!editMode && !zoomed) swipeStartX = e.clientX;
      });
      leaf.addEventListener('pointerup', (e) => {
        if (!editMode && !zoomed && swipeStartX) {
          const dx = e.clientX - swipeStartX;
          swipeStartX = 0;
          if (dx < -70 && pageIndex < pages.length - 1) {
            flipDir = 'next';
            pageIndex += 1;
            renderPageView();
          } else if (dx > 70 && pageIndex > 0) {
            flipDir = 'prev';
            pageIndex -= 1;
            renderPageView();
          }
        }
      });

      // 右侧（或竖屏下方）中英文对照课文 & 单词详解面板
      const sidePanel = h('div', { class: 'rd-side-panel' });
      const zhToggleBtn = h('button', { class: `rd-btn${showZh ? ' rd-btn-primary' : ''}`, type: 'button' }, showZh ? '中文对照：开' : '中文对照：关');
      const transcriptEl = h('div', { class: 'rd-transcript' });
      const wordDetailEl = h('div', { class: 'rd-word-detail' });

      onTap(zhToggleBtn, () => {
        showZh = !showZh;
        zhToggleBtn.textContent = showZh ? '中文对照：开' : '中文对照：关';
        zhToggleBtn.classList.toggle('rd-btn-primary', showZh);
        renderTranscript();
      });

      const renderWordDetail = () => {
        wordDetailEl.innerHTML = '';
        if (!pickedWord) {
          wordDetailEl.appendChild(
            h('div', { style: 'font-size:19px;color:#0369a1;font-weight:700;' }, '💡 提示：点击上方任意英文单词，可查看音标、读音、中文意思及例句发音！'),
          );
          return;
        }
        const d = pickedWord;
        const spkWordBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button' }, '🔊 读单词');
        const addFavBtn = h('button', { class: 'rd-btn', type: 'button' }, '⭐ 收藏');
        const addMkBtn = h('button', { class: 'rd-btn rd-btn-amber', type: 'button' }, '📕 错词本');
        const spkExBtn = h('button', { class: 'rd-btn rd-btn-green', type: 'button' }, '🔊 读例句');

        onTap(spkWordBtn, () => speakWord(d.word, ctx.settings.muted));
        onTap(spkExBtn, () => speakWord(d.exampleEn, ctx.settings.muted));
        onTap(addFavBtn, () => {
          const fav = toggleFavoriteWord({ id: d.word, bookId: book.id, unit: page.label, en: d.word, phonetic: d.phonetic, zh: d.zh });
          addFavBtn.textContent = fav ? '⭐ 已收藏' : '⭐ 收藏';
        });
        onTap(addMkBtn, () => {
          recordMistake('duo-jijiao', d.word, d.zh);
          addMkBtn.textContent = '✓ 已加入';
        });

        wordDetailEl.append(
          h('div', { class: 'rd-wd-head' },
            h('div', {},
              h('span', { class: 'rd-wd-word' }, d.word),
              d.phonetic ? h('span', { class: 'rd-wd-phonetic' }, d.phonetic) : null,
            ),
            h('div', { style: 'display:flex;gap:8px;' }, spkWordBtn, addFavBtn, addMkBtn),
          ),
          h('div', { class: 'rd-wd-zh' }, d.zh),
          h('div', { class: 'rd-wd-ex' },
            h('div', {},
              h('div', { class: 'rd-wd-ex-en' }, d.exampleEn),
              showZh ? h('div', { class: 'rd-wd-ex-zh' }, d.exampleZh) : null,
            ),
            spkExBtn,
          ),
        );
      };

      const pickWordToken = async (rawToken: string, sentence: string) => {
        const clean = rawToken.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '').trim();
        if (!clean) return;
        speakWord(clean, ctx.settings.muted);
        pickedWord = lookupWordLocal(clean, sentence);
        renderWordDetail();
        renderTranscript();
        const rich = await lookupWordRich(clean, sentence);
        if (pickedWord?.word.toLowerCase() === rich.word.toLowerCase()) {
          pickedWord = rich;
          renderWordDetail();
        }
      };

      const renderTranscript = () => {
        transcriptEl.innerHTML = '';
        if (!hotspots.length) {
          transcriptEl.appendChild(
            h('div', { style: 'text-align:center;color:#94a3b8;font-size:20px;padding:40px 10px;' }, '本页暂无英文课文热区（可点右上角「✏️ 标注」添加）'),
          );
          return;
        }
        for (const hs of hotspots) {
          const isActive = selectedHotspot?.id === hs.id;
          const chipsWrap = h('div', { class: 'rd-word-chips' });
          const tokens = hs.textEn.split(/\s+/).filter(Boolean);
          for (const tk of tokens) {
            const clean = tk.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '').toLowerCase();
            const isPicked = pickedWord && clean && pickedWord.word.toLowerCase() === clean;
            const chip = h('button', { class: `rd-word-chip${isPicked ? ' is-picked' : ''}`, type: 'button' }, tk);
            onTap(chip, (e) => {
              e.stopPropagation();
              selectedHotspot = hs;
              renderHotspots();
              pickWordToken(tk, hs.textEn);
            });
            chipsWrap.appendChild(chip);
          }

          const linePlayBtn = h('button', { class: 'rd-btn rd-btn-primary', type: 'button', style: 'padding:4px 12px;font-size:16px;' }, '🔊 整句');
          onTap(linePlayBtn, (e) => {
            e.stopPropagation();
            selectedHotspot = hs;
            renderHotspots();
            renderTranscript();
            player.playHotspot(hs, ctx.settings.muted);
          });

          const card = h('div', { class: `rd-line-card${isActive ? ' is-active' : ''}` },
            h('div', { class: 'rd-line-top' }, chipsWrap, linePlayBtn),
            h('div', { class: `rd-line-zh${showZh ? '' : ' is-hidden'}` }, hs.textZh || '（点击英文单词可查音标与释义）'),
          );
          onTap(card, () => {
            selectedHotspot = hs;
            renderHotspots();
            renderTranscript();
            player.playHotspot(hs, ctx.settings.muted);
          });
          transcriptEl.appendChild(card);
        }
      };

      sidePanel.appendChild(
        h('div', { class: 'rd-side-header' },
          h('div', { class: 'rd-side-title' }, '📝 中英文对照课文'),
          zhToggleBtn,
        ),
      );
      sidePanel.appendChild(transcriptEl);
      sidePanel.appendChild(wordDetailEl);

      const renderHotspots = () => {
        hotspotLayer.innerHTML = '';
        for (const hs of hotspots) {
          const isActive = selectedHotspot?.id === hs.id;
          const box = h('div', { class: `rd-hotspot${isActive ? ' is-active' : ''}` },
            editMode ? h('div', { class: 'rd-hotspot-idx' }, String(hs.order)) : null,
          );
          box.style.left = `${hs.x * 100}%`;
          box.style.top = `${hs.y * 100}%`;
          box.style.width = `${hs.w * 100}%`;
          box.style.height = `${hs.h * 100}%`;
          onTap(box, (e) => {
            e.stopPropagation();
            selectedHotspot = hs;
            renderHotspots();
            renderTranscript();
            if (editMode) renderEditor();
            else player.playHotspot(hs, ctx.settings.muted);
          });
          hotspotLayer.appendChild(box);
        }
      };

      onTap(playAllBtn, () => {
        if (!hotspots.length) return;
        player.playSequence(hotspots, ctx.settings.muted, (active) => {
          selectedHotspot = active;
          renderHotspots();
          renderTranscript();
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

        editorEl.appendChild(h('div', { style: 'font-size:22px;font-weight:900;' }, '✏️ 家长热区标注与配音'));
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
          renderTranscript();
          player.playHotspot(hs, ctx.settings.muted);
        });

        onTap(delHsBtn, async () => {
          await deleteHotspot(hs.id);
          selectedHotspot = null;
          hotspots = await getHotspotsByPage(page.id);
          renderHotspots();
          renderTranscript();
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
        renderTranscript();
        renderEditor();
      });

      const workspace = h('div', { class: 'rd-workspace' }, stageEl, editMode ? editorEl : sidePanel);
      root.appendChild(topbar);
      root.appendChild(workspace);

      try {
        currentObjectUrl = await renderPageImageUrl(book, page);
        img.src = currentObjectUrl;
        if (page.rotation) img.style.transform = `rotate(${page.rotation}deg)`;
        if (book.sourceAssetId && hotspots.length === 0) {
          hotspots = await extractPdfHotspotsDraft(book, page);
        }
        renderHotspots();
        renderTranscript();
        renderWordDetail();
        if (editMode) renderEditor();
      } catch (err) {
        transcriptEl.innerHTML = `<div style="color:#ef4444;font-size:20px;">页面渲染失败：${String(err)}</div>`;
      }
    };

    await renderPageView();
  };

  if (rawParams?.mode === 'book' && rawParams.bookId) {
    ensureBuiltinManifestBook('./books/grade3a/manifest.json').then(() =>
      listBooks().then((bs) => {
        const target = bs.find((x) => x.id === rawParams.bookId);
        if (target) openBook(target);
        else renderShelf();
      }),
    );
  } else {
    renderShelf();
  }

  return () => {
    player.stop();
    revokeCurrentUrl();
  };
};
