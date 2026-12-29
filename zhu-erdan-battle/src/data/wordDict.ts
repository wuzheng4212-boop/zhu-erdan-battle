// 单词详解字典：结合内置冀教版全套词库 + 高频核心词音标/例句 + 在线词典异步补全
import { SAMPLE_LISTS } from './samples';

export interface WordDetail {
  word: string;
  phonetic: string;
  zh: string;
  exampleEn: string;
  exampleZh: string;
}

const CORE_EXTRA: Record<string, Omit<WordDetail, 'word'>> = {
  hello: { phonetic: '/həˈləʊ/', zh: 'int. 你好；喂', exampleEn: 'Hello! Nice to meet you.', exampleZh: '你好！很高兴见到你。' },
  hi: { phonetic: '/haɪ/', zh: 'int. 嗨；你好', exampleEn: 'Hi! I am Jenny.', exampleZh: '嗨！我是詹妮。' },
  name: { phonetic: '/neɪm/', zh: 'n. 名字；名称', exampleEn: 'What is your name?', exampleZh: '你叫什么名字？' },
  your: { phonetic: '/jɔː(r)/', zh: 'pron. 你的；你们的', exampleEn: 'This is your book.', exampleZh: '这是你的书。' },
  my: { phonetic: '/maɪ/', zh: 'pron. 我的', exampleEn: 'My name is Danny.', exampleZh: '我的名字叫丹尼。' },
  nice: { phonetic: '/naɪs/', zh: 'adj. 美好的；愉快的', exampleEn: 'Nice to meet you!', exampleZh: '很高兴见到你！' },
  meet: { phonetic: '/miːt/', zh: 'v. 遇见；认识', exampleEn: 'Nice to meet you, too.', exampleZh: '我也很高兴见到你。' },
  too: { phonetic: '/tuː/', zh: 'adv. 也；太', exampleEn: 'I like apples, too.', exampleZh: '我也喜欢苹果。' },
  school: { phonetic: '/skuːl/', zh: 'n. 学校', exampleEn: 'This is my school.', exampleZh: '这是我的学校。' },
  teacher: { phonetic: '/ˈtiːtʃə(r)/', zh: 'n. 老师；教师', exampleEn: 'Miss Zhang is our teacher.', exampleZh: '张老师是我们的老师。' },
  friend: { phonetic: '/frend/', zh: 'n. 朋友', exampleEn: 'She is my good friend.', exampleZh: '她是我的好朋友。' },
  book: { phonetic: '/bʊk/', zh: 'n. 书；课本', exampleEn: 'Open your English book.', exampleZh: '打开你的英语书。' },
  pen: { phonetic: '/pen/', zh: 'n. 钢笔', exampleEn: 'I have a blue pen.', exampleZh: '我有一支蓝色的钢笔。' },
  pencil: { phonetic: '/ˈpensl/', zh: 'n. 铅笔', exampleEn: 'May I borrow your pencil?', exampleZh: '我可以借你的铅笔吗？' },
  morning: { phonetic: '/ˈmɔːnɪŋ/', zh: 'n. 早晨；上午', exampleEn: 'Good morning, class!', exampleZh: '同学们，早上好！' },
  good: { phonetic: '/ɡʊd/', zh: 'adj. 好的；优秀的', exampleEn: 'Have a good day!', exampleZh: '祝你度过愉快的一天！' },
  thank: { phonetic: '/θæŋk/', zh: 'v. 感谢；谢谢', exampleEn: 'Thank you very much.', exampleZh: '非常感谢你。' },
  thanks: { phonetic: '/θæŋks/', zh: 'n./int. 谢谢', exampleEn: 'I am fine, thanks.', exampleZh: '我很好，谢谢。' },
  what: { phonetic: '/wɒt/', zh: 'pron. 什么', exampleEn: 'What colour is it?', exampleZh: '它是什么颜色？' },
  how: { phonetic: '/haʊ/', zh: 'adv. 怎样；如何', exampleEn: 'How are you today?', exampleZh: '你今天好吗？' },
  fine: { phonetic: '/faɪn/', zh: 'adj. 很好的；晴朗的', exampleEn: 'I am fine, thank you.', exampleZh: '我很好，谢谢你。' },
  look: { phonetic: '/lʊk/', zh: 'v. 看；瞧', exampleEn: 'Look, listen and say.', exampleZh: '看一看，听一听并说一说。' },
  listen: { phonetic: '/ˈlɪsn/', zh: 'v. 听；倾听', exampleEn: 'Listen to the teacher.', exampleZh: '听老师讲。' },
  say: { phonetic: '/seɪ/', zh: 'v. 说；讲', exampleEn: 'Can you say it again?', exampleZh: '你能再说一遍吗？' },
  read: { phonetic: '/riːd/', zh: 'v. 阅读；朗读', exampleEn: 'Let us read together.', exampleZh: '让我们一起朗读吧。' },
  apple: { phonetic: '/ˈæpl/', zh: 'n. 苹果', exampleEn: 'An apple a day keeps the doctor away.', exampleZh: '一天一苹果，医生远离我。' },
  red: { phonetic: '/red/', zh: 'n./adj. 红色（的）', exampleEn: 'The apple is red.', exampleZh: '这个苹果是红色的。' },
  blue: { phonetic: '/bluː/', zh: 'n./adj. 蓝色（的）', exampleEn: 'The sky is blue.', exampleZh: '天空是蓝色的。' },
};

const dictCache = new Map<string, WordDetail>();

function findBuiltinZh(cleanLower: string): string {
  for (const list of SAMPLE_LISTS) {
    for (const w of list.words) {
      if (w.en.toLowerCase() === cleanLower) return w.zh;
    }
  }
  return '';
}

export function lookupWordLocal(rawWord: string, contextSentence?: string): WordDetail {
  const clean = rawWord.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '').trim();
  const lower = clean.toLowerCase();
  const cached = dictCache.get(lower);
  if (cached) return cached;

  const extra = CORE_EXTRA[lower];
  if (extra) {
    const d = { word: clean, ...extra };
    dictCache.set(lower, d);
    return d;
  }

  const builtinZh = findBuiltinZh(lower);
  const fallback: WordDetail = {
    word: clean || rawWord,
    phonetic: '',
    zh: builtinZh || '点击发音按钮可朗读该单词',
    exampleEn: contextSentence || `Let us read "${clean}".`,
    exampleZh: contextSentence ? '（当前课文原句）' : `让我们一起读“${clean}”。`,
  };
  return fallback;
}

export async function lookupWordRich(rawWord: string, contextSentence?: string): Promise<WordDetail> {
  const base = lookupWordLocal(rawWord, contextSentence);
  const clean = base.word.toLowerCase();
  if (base.phonetic && dictCache.has(clean)) return base;

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`);
    if (!res.ok) return base;
    const arr = await res.json();
    const entry = Array.isArray(arr) ? arr[0] : null;
    if (!entry) return base;

    let phonetic = base.phonetic;
    if (!phonetic && entry.phonetic) phonetic = entry.phonetic;
    if (!phonetic && Array.isArray(entry.phonetics)) {
      const p = entry.phonetics.find((x: { text?: string }) => x?.text);
      if (p?.text) phonetic = p.text;
    }

    let exEn = base.exampleEn;
    let exZh = base.exampleZh;
    if (Array.isArray(entry.meanings)) {
      for (const m of entry.meanings) {
        const def = Array.isArray(m.definitions) ? m.definitions.find((d: { example?: string }) => d?.example) : null;
        if (def?.example) {
          exEn = def.example;
          exZh = '（词典精选例句，可点击右侧按钮朗读）';
          break;
        }
      }
    }

    const merged: WordDetail = {
      ...base,
      phonetic: phonetic || '',
      exampleEn: exEn,
      exampleZh: exZh,
    };
    dictCache.set(clean, merged);
    return merged;
  } catch {
    return base;
  }
}
