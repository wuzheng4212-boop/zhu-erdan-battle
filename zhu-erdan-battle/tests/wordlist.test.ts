import { describe, expect, it } from 'vitest';
import { parseWordText, serializeWords, validateForBattle } from '../src/core/wordlist';
import { getJijiaoUnits } from '../src/data/duolingo';
import { SAMPLE_LISTS } from '../src/data/samples';

describe('parseWordText', () => {
  it('parses space / comma / colon / phrase / tab / chinese-first / T-shirt', () => {
    const text = [
      'hurt 伤害',
      'hurt,伤害',
      'hurt：伤害',
      'hardly ever 几乎从不',
      'look after 照顾；照看',
      'hurt\t伤害',
      '伤害 hurt',
      'T-shirt T恤衫',
    ].join('\n');
    const r = parseWordText(text);
    expect(r.errors).toEqual([]);
    expect(r.words.map((w) => w.en)).toEqual([
      'hurt',
      'hardly ever',
      'look after',
      'T-shirt',
    ]);
    expect(r.words[0].zh).toBe('伤害');
    expect(r.words[1]).toEqual({ en: 'hardly ever', zh: '几乎从不' });
    expect(r.words[2]).toEqual({ en: 'look after', zh: '照顾；照看' });
    expect(r.words[3]).toEqual({ en: 'T-shirt', zh: 'T恤衫' });
    expect(r.duplicates).toEqual(['hurt', 'hurt', 'hurt', 'hurt']);
  });

  it('parses each format alone', () => {
    expect(parseWordText('hurt 伤害').words).toEqual([{ en: 'hurt', zh: '伤害' }]);
    expect(parseWordText('hurt,伤害').words).toEqual([{ en: 'hurt', zh: '伤害' }]);
    expect(parseWordText('hurt：伤害').words).toEqual([{ en: 'hurt', zh: '伤害' }]);
    expect(parseWordText('hardly ever 几乎从不').words).toEqual([
      { en: 'hardly ever', zh: '几乎从不' },
    ]);
    expect(parseWordText('look after 照顾；照看').words).toEqual([
      { en: 'look after', zh: '照顾；照看' },
    ]);
    expect(parseWordText('hurt\t伤害').words).toEqual([{ en: 'hurt', zh: '伤害' }]);
    expect(parseWordText('伤害 hurt').words).toEqual([{ en: 'hurt', zh: '伤害' }]);
    expect(parseWordText('T-shirt T恤衫').words).toEqual([{ en: 'T-shirt', zh: 'T恤衫' }]);
  });

  it('skips empty lines and # comments', () => {
    const text = ['', '# 注释', '  # 也是注释', 'cat 猫', '   ', 'dog 狗'].join('\n');
    const r = parseWordText(text);
    expect(r.words).toEqual([
      { en: 'cat', zh: '猫' },
      { en: 'dog', zh: '狗' },
    ]);
    expect(r.errors).toEqual([]);
  });

  it('reports missing english / chinese', () => {
    const r = parseWordText('伤害\ncat\n   ：  \n');
    expect(r.words).toEqual([]);
    expect(r.errors.map((e) => e.reason)).toEqual(['缺英文', '缺中文', '缺英文']);
    expect(r.errors[0].line).toBe(1);
    expect(r.errors[1].line).toBe(2);
  });

  it('keeps first duplicate and records later originals', () => {
    const r = parseWordText('Cat 猫\ncat 猫咪\nCAT 小猫');
    expect(r.words).toEqual([{ en: 'Cat', zh: '猫' }]);
    expect(r.duplicates).toEqual(['cat', 'CAT']);
  });

  it('serializes as en tab zh', () => {
    expect(serializeWords([{ en: 'cat', zh: '猫' }, { en: 'dog', zh: '狗' }])).toBe(
      'cat\t猫\ndog\t狗',
    );
  });
});

describe('validateForBattle', () => {
  it('requires 4 unique english and 4 unique chinese', () => {
    const four = [
      { en: 'a', zh: '一' },
      { en: 'b', zh: '二' },
      { en: 'c', zh: '三' },
      { en: 'd', zh: '四' },
    ];
    expect(validateForBattle(four)).toBeNull();
    expect(validateForBattle(four.slice(0, 3))).toBe('至少要 4 个不同的词才能出 4 选 1');
    expect(
      validateForBattle([
        { en: 'a', zh: '一' },
        { en: 'b', zh: '一' },
        { en: 'c', zh: '三' },
        { en: 'd', zh: '四' },
      ]),
    ).toBe('至少要 4 个不同的词才能出 4 选 1');
  });
});

describe('SAMPLE_LISTS', () => {
  it('contains only 2022 curriculum lists (97 sets) with zero legacy one-start entries', () => {
    expect(SAMPLE_LISTS).toHaveLength(97);
    for (const list of SAMPLE_LISTS) {
      expect(list.id.startsWith('builtin-jj2022-')).toBe(true);
      expect(list.builtin).toBe(true);
      expect(list.createdAt).toBe(0);
      expect(list.name).not.toContain('一起点');
      expect(list.unit).not.toContain('一年级起点');
      expect(validateForBattle(list.words)).toBeNull();
    }
    const elem = SAMPLE_LISTS.find((l) => l.id === 'builtin-jj2022-elem-all')!;
    expect(elem.grade).toBe('小学');
    const junior = SAMPLE_LISTS.find((l) => l.id === 'builtin-jj2022-junior-all')!;
    expect(junior.grade).toBe('初中');
  });

  it('exposes all 97 sets in Duolingo Jijiao units without legacy one-start entries', () => {
    const units = getJijiaoUnits();
    expect(units).toHaveLength(97);
    expect(units.some((u) => u.title.includes('一起点'))).toBe(false);
    expect(units[0].title).toContain('Unit 1 ·');
  });
});
