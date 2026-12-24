import type { MountFn } from '../../app';
import { speakWord } from '../../audio/speech';
import {
  clearMistakes,
  getMergedMistakes,
  getMistakes,
  MODE_LABELS,
  removeMistake,
  type GameModeKey,
} from '../../core/mistakes';
import type { WordEntry } from '../../core/types';
import { h, onTap } from '../common/dom';

type TabKey = 'all' | GameModeKey;

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'all', label: '全部整合错词' },
  { key: 'rush', label: '单人跑酷斩怪' },
  { key: 'battle', label: '双人单词擂台' },
  { key: 'duo-jijiao', label: '多邻国·冀教版' },
  { key: 'duo-classic', label: '多邻国·原版课程' },
];

export const mountMistakes: MountFn = (root, ctx) => {
  root.classList.add('bg-stripes', 'sc-mistakes');

  let activeTab: TabKey = 'all';

  const tabsEl = h('div', { class: 'mk-tabs' });
  const listEl = h('div', { class: 'mk-list' });
  const countEl = h('div', { class: 'mk-count' });

  const backBtn = h('button', { class: 'btn btn-ghost btn-sm', type: 'button' }, '← 返回首页');
  onTap(backBtn, () => {
    ctx.audio.play('tap');
    ctx.go('home');
  });

  const practiceBtn = h('button', { class: 'btn btn-primary btn-sm', type: 'button' }, '🎯 用当前错词开始练习');
  const clearBtn = h('button', { class: 'btn btn-ghost btn-sm', type: 'button' }, '清空当前分类');

  const getCurrentWords = (): WordEntry[] => {
    if (activeTab === 'all') {
      return getMergedMistakes().map((m) => ({ en: m.en, zh: m.zh }));
    }
    return getMistakes(activeTab).map((m) => ({ en: m.en, zh: m.zh }));
  };

  onTap(practiceBtn, () => {
    ctx.audio.play('tap');
    const words = getCurrentWords();
    if (words.length < 4) {
      countEl.textContent = '至少需要 4 个错词才能开始巩固练习哦！';
      return;
    }
    ctx.go('duolingo', {
      variant: activeTab === 'duo-classic' ? 'classic' : 'jijiao',
      customMistakeWords: words,
      title: activeTab === 'all' ? '整合错词巩固' : `${MODE_LABELS[activeTab]} · 错词巩固`,
    });
  });

  onTap(clearBtn, () => {
    ctx.audio.play('tap');
    clearMistakes(activeTab === 'all' ? undefined : activeTab);
    render();
  });

  const renderTabs = () => {
    tabsEl.innerHTML = '';
    for (const tab of TABS) {
      const cnt = tab.key === 'all' ? getMergedMistakes().length : getMistakes(tab.key).length;
      const btn = h(
        'button',
        { class: `mk-tab${activeTab === tab.key ? ' is-active' : ''}`, type: 'button' },
        `${tab.label} (${cnt})`,
      );
      onTap(btn, () => {
        ctx.audio.play('tap');
        activeTab = tab.key;
        render();
      });
      tabsEl.appendChild(btn);
    }
  };

  const renderList = () => {
    listEl.innerHTML = '';
    if (activeTab === 'all') {
      const items = getMergedMistakes();
      countEl.textContent = `共整合 ${items.length} 个错词（跨模式自动去重汇总）`;
      if (!items.length) {
        listEl.appendChild(h('div', { class: 'mk-empty' }, '太棒了！目前没有任何错词记录。'));
        return;
      }
      for (const item of items) {
        const speakBtn = h('button', { class: 'mk-icon-btn', type: 'button' }, '🔊');
        onTap(speakBtn, () => speakWord(item.en, ctx.settings.muted));
        const delBtn = h('button', { class: 'mk-icon-btn mk-del-btn', type: 'button' }, '✓ 已掌握');
        onTap(delBtn, () => {
          ctx.audio.play('tap');
          removeMistake(item.en);
          render();
        });
        listEl.appendChild(
          h('div', { class: 'mk-row' },
            h('div', { class: 'mk-row-main' },
              h('div', { class: 'mk-en' }, item.en),
              h('div', { class: 'mk-zh' }, item.zh),
              h('div', { class: 'mk-tags' },
                ...item.modes.map((m) => h('span', { class: 'mk-tag' }, MODE_LABELS[m])),
                h('span', { class: 'mk-tag mk-tag-cnt' }, `错 ${item.count} 次`),
              ),
            ),
            h('div', { class: 'mk-row-actions' }, speakBtn, delBtn),
          ),
        );
      }
    } else {
      const mode = activeTab as GameModeKey;
      const items = getMistakes(mode);
      countEl.textContent = `${MODE_LABELS[mode]}：共 ${items.length} 个错词`;
      if (!items.length) {
        listEl.appendChild(h('div', { class: 'mk-empty' }, '该模式暂无错词记录！'));
        return;
      }
      for (const item of items) {
        const speakBtn = h('button', { class: 'mk-icon-btn', type: 'button' }, '🔊');
        onTap(speakBtn, () => speakWord(item.en, ctx.settings.muted));
        const delBtn = h('button', { class: 'mk-icon-btn mk-del-btn', type: 'button' }, '✓ 已掌握');
        onTap(delBtn, () => {
          ctx.audio.play('tap');
          removeMistake(item.en, mode);
          render();
        });
        listEl.appendChild(
          h('div', { class: 'mk-row' },
            h('div', { class: 'mk-row-main' },
              h('div', { class: 'mk-en' }, item.en),
              h('div', { class: 'mk-zh' }, item.zh),
              h('div', { class: 'mk-tags' },
                h('span', { class: 'mk-tag mk-tag-cnt' }, `错 ${item.count} 次`),
              ),
            ),
            h('div', { class: 'mk-row-actions' }, speakBtn, delBtn),
          ),
        );
      }
    }
  };

  const render = () => {
    renderTabs();
    renderList();
  };

  root.appendChild(
    h('div', { class: 'mk-header' },
      h('div', { class: 'mk-title-row' },
        backBtn,
        h('div', { class: 'mk-title cn-strong' }, '📕 错词本汇总'),
      ),
      h('div', { class: 'mk-header-actions' }, practiceBtn, clearBtn),
    ),
  );
  root.appendChild(tabsEl);
  root.appendChild(countEl);
  root.appendChild(listEl);

  render();
};
