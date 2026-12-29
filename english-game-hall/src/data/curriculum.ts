import { PhonicsItem, SentenceItem, WordBook, WordItem } from '../types';

const STORAGE_KEY_BOOKS = 'egh_custom_books_v1';
const STORAGE_KEY_ACTIVE = 'egh_active_book_v1';

// 新课标（2022年版）三年级上册核心示例词库与句型（不含一年级起点内容）
export const BUILTIN_BOOKS: WordBook[] = [
  {
    id: 'pep-3a-2022',
    name: '三年级上册（新课标示例）',
    description: '涵盖问候交友、家庭成员、动物、植物、颜色、数字等核心单元词汇与句型',
    words: [
      // Unit 1 Making friends
      { id: 'w1', word: 'hello', meaning: '你好', phonetic: '/həˈləʊ/', unit: 'Unit 1' },
      { id: 'w2', word: 'name', meaning: '名字', phonetic: '/neɪm/', unit: 'Unit 1' },
      { id: 'w3', word: 'friend', meaning: '朋友', phonetic: '/frend/', unit: 'Unit 1' },
      { id: 'w4', word: 'ear', meaning: '耳朵', phonetic: '/ɪə(r)/', unit: 'Unit 1' },
      { id: 'w5', word: 'hand', meaning: '手', phonetic: '/hænd/', unit: 'Unit 1' },
      { id: 'w6', word: 'eye', meaning: '眼睛', phonetic: '/aɪ/', unit: 'Unit 1' },
      { id: 'w7', word: 'mouth', meaning: '嘴', phonetic: '/maʊθ/', unit: 'Unit 1' },
      { id: 'w8', word: 'arm', meaning: '手臂', phonetic: '/ɑːm/', unit: 'Unit 1' },
      { id: 'w9', word: 'smile', meaning: '微笑', phonetic: '/smaɪl/', unit: 'Unit 1' },
      { id: 'w10', word: 'listen', meaning: '听；倾听', phonetic: '/ˈlɪsn/', unit: 'Unit 1' },
      { id: 'w11', word: 'help', meaning: '帮助', phonetic: '/help/', unit: 'Unit 1' },
      { id: 'w12', word: 'share', meaning: '分享', phonetic: '/ʃeə(r)/', unit: 'Unit 1' },
      // Unit 2 Different families
      { id: 'w13', word: 'mum', meaning: '妈妈', phonetic: '/mʌm/', unit: 'Unit 2' },
      { id: 'w14', word: 'dad', meaning: '爸爸', phonetic: '/dæd/', unit: 'Unit 2' },
      { id: 'w15', word: 'grandma', meaning: '奶奶；外婆', phonetic: '/ˈɡrænmɑː/', unit: 'Unit 2' },
      { id: 'w16', word: 'grandpa', meaning: '爷爷；外公', phonetic: '/ˈɡrænpɑː/', unit: 'Unit 2' },
      { id: 'w17', word: 'sister', meaning: '姐妹', phonetic: '/ˈsɪstə(r)/', unit: 'Unit 2' },
      { id: 'w18', word: 'brother', meaning: '兄弟', phonetic: '/ˈbrʌðə(r)/', unit: 'Unit 2' },
      { id: 'w19', word: 'family', meaning: '家庭；家人', phonetic: '/ˈfæməli/', unit: 'Unit 2' },
      { id: 'w20', word: 'baby', meaning: '婴儿', phonetic: '/ˈbeɪbi/', unit: 'Unit 2' },
      // Unit 3 Amazing animals
      { id: 'w21', word: 'dog', meaning: '狗', phonetic: '/dɒɡ/', unit: 'Unit 3' },
      { id: 'w22', word: 'cat', meaning: '猫', phonetic: '/kæt/', unit: 'Unit 3' },
      { id: 'w23', word: 'bird', meaning: '鸟', phonetic: '/bɜːd/', unit: 'Unit 3' },
      { id: 'w24', word: 'fish', meaning: '鱼', phonetic: '/fɪʃ/', unit: 'Unit 3' },
      { id: 'w25', word: 'rabbit', meaning: '兔子', phonetic: '/ˈræbɪt/', unit: 'Unit 3' },
      { id: 'w26', word: 'fox', meaning: '狐狸', phonetic: '/fɒks/', unit: 'Unit 3' },
      { id: 'w27', word: 'panda', meaning: '熊猫', phonetic: '/ˈpændə/', unit: 'Unit 3' },
      { id: 'w28', word: 'monkey', meaning: '猴子', phonetic: '/ˈmʌŋki/', unit: 'Unit 3' },
      { id: 'w29', word: 'tiger', meaning: '老虎', phonetic: '/ˈtaɪɡə(r)/', unit: 'Unit 3' },
      { id: 'w30', word: 'lion', meaning: '狮子', phonetic: '/ˈlaɪən/', unit: 'Unit 3' },
      // Unit 4 Plants around us
      { id: 'w31', word: 'apple', meaning: '苹果', phonetic: '/ˈæpl/', unit: 'Unit 4' },
      { id: 'w32', word: 'banana', meaning: '香蕉', phonetic: '/bəˈnɑːnə/', unit: 'Unit 4' },
      { id: 'w33', word: 'orange', meaning: '橙子', phonetic: '/ˈɒrɪndʒ/', unit: 'Unit 4' },
      { id: 'w34', word: 'grape', meaning: '葡萄', phonetic: '/ɡreɪp/', unit: 'Unit 4' },
      { id: 'w35', word: 'tree', meaning: '树', phonetic: '/triː/', unit: 'Unit 4' },
      { id: 'w36', word: 'flower', meaning: '花', phonetic: '/ˈflaʊə(r)/', unit: 'Unit 4' },
      { id: 'w37', word: 'grass', meaning: '草', phonetic: '/ɡrɑːs/', unit: 'Unit 4' },
      { id: 'w38', word: 'water', meaning: '水；浇水', phonetic: '/ˈwɔːtə(r)/', unit: 'Unit 4' },
      { id: 'w39', word: 'sun', meaning: '太阳', phonetic: '/sʌn/', unit: 'Unit 4' },
      { id: 'w40', word: 'air', meaning: '空气', phonetic: '/eə(r)/', unit: 'Unit 4' },
      // Unit 5 The colourful world
      { id: 'w41', word: 'red', meaning: '红色', phonetic: '/red/', unit: 'Unit 5' },
      { id: 'w42', word: 'blue', meaning: '蓝色', phonetic: '/bluː/', unit: 'Unit 5' },
      { id: 'w43', word: 'yellow', meaning: '黄色', phonetic: '/ˈjeləʊ/', unit: 'Unit 5' },
      { id: 'w44', word: 'green', meaning: '绿色', phonetic: '/ɡriːn/', unit: 'Unit 5' },
      { id: 'w45', word: 'purple', meaning: '紫色', phonetic: '/ˈpɜːpl/', unit: 'Unit 5' },
      { id: 'w46', word: 'brown', meaning: '棕色', phonetic: '/braʊn/', unit: 'Unit 5' },
      { id: 'w47', word: 'black', meaning: '黑色', phonetic: '/blæk/', unit: 'Unit 5' },
      { id: 'w48', word: 'white', meaning: '白色', phonetic: '/waɪt/', unit: 'Unit 5' },
      { id: 'w49', word: 'pink', meaning: '粉色', phonetic: '/pɪŋk/', unit: 'Unit 5' },
      // Unit 6 Useful numbers
      { id: 'w50', word: 'one', meaning: '一', phonetic: '/wʌn/', unit: 'Unit 6' },
      { id: 'w51', word: 'two', meaning: '二', phonetic: '/tuː/', unit: 'Unit 6' },
      { id: 'w52', word: 'three', meaning: '三', phonetic: '/θriː/', unit: 'Unit 6' },
      { id: 'w53', word: 'four', meaning: '四', phonetic: '/fɔː(r)/', unit: 'Unit 6' },
      { id: 'w54', word: 'five', meaning: '五', phonetic: '/faɪv/', unit: 'Unit 6' },
      { id: 'w55', word: 'six', meaning: '六', phonetic: '/sɪks/', unit: 'Unit 6' },
      { id: 'w56', word: 'seven', meaning: '七', phonetic: '/ˈsevn/', unit: 'Unit 6' },
      { id: 'w57', word: 'eight', meaning: '八', phonetic: '/eɪt/', unit: 'Unit 6' },
      { id: 'w58', word: 'nine', meaning: '九', phonetic: '/naɪn/', unit: 'Unit 6' },
      { id: 'w59', word: 'ten', meaning: '十', phonetic: '/ten/', unit: 'Unit 6' },
      { id: 'w60', word: 'cake', meaning: '蛋糕', phonetic: '/keɪk/', unit: 'Unit 6' },
    ],
    sentences: [
      { id: 's1', en: 'Hello, my name is Mike.', zh: '你好，我的名字叫迈克。', unit: 'Unit 1' },
      { id: 's2', en: 'Nice to meet you.', zh: '很高兴认识你。', unit: 'Unit 1' },
      { id: 's3', en: 'We can share our toys.', zh: '我们可以分享玩具。', unit: 'Unit 1' },
      { id: 's4', en: 'I listen with care.', zh: '我用心倾听。', unit: 'Unit 1' },
      { id: 's5', en: 'This is my father.', zh: '这是我的爸爸。', unit: 'Unit 2' },
      { id: 's6', en: 'I have a big family.', zh: '我有一个大家庭。', unit: 'Unit 2' },
      { id: 's7', en: 'Is this your sister?', zh: '这是你的妹妹吗？', unit: 'Unit 2' },
      { id: 's8', en: 'I love my family.', zh: '我爱我的家人。', unit: 'Unit 2' },
      { id: 's9', en: 'Do you have a pet?', zh: '你有宠物吗？', unit: 'Unit 3' },
      { id: 's10', en: 'Look at the cute panda.', zh: '看这只可爱的熊猫。', unit: 'Unit 3' },
      { id: 's11', en: 'The giraffe is so tall.', zh: '这只长颈鹿好高啊。', unit: 'Unit 3' },
      { id: 's12', en: 'I like dogs and cats.', zh: '我喜欢狗和猫。', unit: 'Unit 3' },
      { id: 's13', en: 'Do you like apples?', zh: '你喜欢苹果吗？', unit: 'Unit 4' },
      { id: 's14', en: 'Plants need air and water.', zh: '植物需要空气和水。', unit: 'Unit 4' },
      { id: 's15', en: 'We can water the flowers.', zh: '我们可以给花浇水。', unit: 'Unit 4' },
      { id: 's16', en: 'What colour is it?', zh: '它是什么颜色的？', unit: 'Unit 5' },
      { id: 's17', en: 'Red and yellow make orange.', zh: '红色和黄色变成橙色。', unit: 'Unit 5' },
      { id: 's18', en: 'I see a blue bird.', zh: '我看到一只蓝色的鸟。', unit: 'Unit 5' },
      { id: 's19', en: 'How old are you?', zh: '你几岁了？', unit: 'Unit 6' },
      { id: 's20', en: 'Happy birthday to you!', zh: '祝你生日快乐！', unit: 'Unit 6' },
    ],
  },
];

export const PHONICS_ITEMS: PhonicsItem[] = [
  { id: 'p1', symbol: 'A a', label: '字母 A', kind: 'letter', speakText: 'A, apple', exampleWord: 'apple', exampleMeaning: '苹果' },
  { id: 'p2', symbol: 'B b', label: '字母 B', kind: 'letter', speakText: 'B, banana', exampleWord: 'banana', exampleMeaning: '香蕉' },
  { id: 'p3', symbol: 'C c', label: '字母 C', kind: 'letter', speakText: 'C, cat', exampleWord: 'cat', exampleMeaning: '猫' },
  { id: 'p4', symbol: 'D d', label: '字母 D', kind: 'letter', speakText: 'D, dog', exampleWord: 'dog', exampleMeaning: '狗' },
  { id: 'p5', symbol: 'E e', label: '字母 E', kind: 'letter', speakText: 'E, egg', exampleWord: 'egg', exampleMeaning: '鸡蛋' },
  { id: 'p6', symbol: 'F f', label: '字母 F', kind: 'letter', speakText: 'F, fish', exampleWord: 'fish', exampleMeaning: '鱼' },
  { id: 'p7', symbol: 'G g', label: '字母 G', kind: 'letter', speakText: 'G, green', exampleWord: 'green', exampleMeaning: '绿色' },
  { id: 'p8', symbol: 'H h', label: '字母 H', kind: 'letter', speakText: 'H, hand', exampleWord: 'hand', exampleMeaning: '手' },
  { id: 'p9', symbol: 'I i', label: '字母 I', kind: 'letter', speakText: 'I, ice', exampleWord: 'ice', exampleMeaning: '冰' },
  { id: 'p10', symbol: 'J j', label: '字母 J', kind: 'letter', speakText: 'J, jump', exampleWord: 'jump', exampleMeaning: '跳' },
  { id: 'p11', symbol: 'K k', label: '字母 K', kind: 'letter', speakText: 'K, kite', exampleWord: 'kite', exampleMeaning: '风筝' },
  { id: 'p12', symbol: 'L l', label: '字母 L', kind: 'letter', speakText: 'L, lion', exampleWord: 'lion', exampleMeaning: '狮子' },
  { id: 'p13', symbol: 'M m', label: '字母 M', kind: 'letter', speakText: 'M, monkey', exampleWord: 'monkey', exampleMeaning: '猴子' },
  { id: 'p14', symbol: 'N n', label: '字母 N', kind: 'letter', speakText: 'N, nine', exampleWord: 'nine', exampleMeaning: '九' },
  { id: 'p15', symbol: 'O o', label: '字母 O', kind: 'letter', speakText: 'O, orange', exampleWord: 'orange', exampleMeaning: '橙子' },
  { id: 'p16', symbol: 'P p', label: '字母 P', kind: 'letter', speakText: 'P, panda', exampleWord: 'panda', exampleMeaning: '熊猫' },
  { id: 'p17', symbol: 'R r', label: '字母 R', kind: 'letter', speakText: 'R, rabbit', exampleWord: 'rabbit', exampleMeaning: '兔子' },
  { id: 'p18', symbol: 'S s', label: '字母 S', kind: 'letter', speakText: 'S, sun', exampleWord: 'sun', exampleMeaning: '太阳' },
  { id: 'p19', symbol: 'T t', label: '字母 T', kind: 'letter', speakText: 'T, tiger', exampleWord: 'tiger', exampleMeaning: '老虎' },
  { id: 'p20', symbol: 'W w', label: '字母 W', kind: 'letter', speakText: 'W, water', exampleWord: 'water', exampleMeaning: '水' },
  { id: 'p21', symbol: '/æ/', label: '短元音 /æ/', kind: 'phonetic', speakText: 'cat, bag, apple', exampleWord: 'cat', exampleMeaning: '猫' },
  { id: 'p22', symbol: '/e/', label: '短元音 /e/', kind: 'phonetic', speakText: 'red, pen, ten', exampleWord: 'red', exampleMeaning: '红色' },
  { id: 'p23', symbol: '/ɪ/', label: '短元音 /ɪ/', kind: 'phonetic', speakText: 'fish, six, big', exampleWord: 'fish', exampleMeaning: '鱼' },
  { id: 'p24', symbol: '/ɒ/', label: '短元音 /ɒ/', kind: 'phonetic', speakText: 'dog, fox, box', exampleWord: 'dog', exampleMeaning: '狗' },
  { id: 'p25', symbol: '/ʌ/', label: '短元音 /ʌ/', kind: 'phonetic', speakText: 'sun, mum, duck', exampleWord: 'sun', exampleMeaning: '太阳' },
  { id: 'p26', symbol: '/iː/', label: '长元音 /iː/', kind: 'phonetic', speakText: 'tree, green, three', exampleWord: 'tree', exampleMeaning: '树' },
];

export function loadAllBooks(): WordBook[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BOOKS);
    if (!raw) return [...BUILTIN_BOOKS];
    const custom = JSON.parse(raw) as WordBook[];
    return [...BUILTIN_BOOKS, ...custom];
  } catch {
    return [...BUILTIN_BOOKS];
  }
}

export function getActiveBookId(): string {
  try {
    return localStorage.getItem(STORAGE_KEY_ACTIVE) || BUILTIN_BOOKS[0].id;
  } catch {
    return BUILTIN_BOOKS[0].id;
  }
}

export function setActiveBookId(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEY_ACTIVE, id);
  } catch {
    // ignore
  }
}

export function saveCustomBook(name: string, words: WordItem[], sentences: SentenceItem[]): WordBook {
  const book: WordBook = {
    id: `custom-${Date.now()}`,
    name: name.trim() || '自定义词库',
    description: `自定义导入 · ${words.length} 个单词${sentences.length ? `，${sentences.length} 个句子` : ''}`,
    words,
    sentences: sentences.length ? sentences : BUILTIN_BOOKS[0].sentences,
    isCustom: true,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BOOKS);
    const existing = raw ? (JSON.parse(raw) as WordBook[]) : [];
    existing.push(book);
    localStorage.setItem(STORAGE_KEY_BOOKS, JSON.stringify(existing));
    localStorage.setItem(STORAGE_KEY_ACTIVE, book.id);
  } catch {
    // ignore
  }
  return book;
}

export function deleteCustomBook(id: string): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BOOKS);
    if (!raw) return;
    const existing = (JSON.parse(raw) as WordBook[]).filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEY_BOOKS, JSON.stringify(existing));
    if (getActiveBookId() === id) {
      setActiveBookId(BUILTIN_BOOKS[0].id);
    }
  } catch {
    // ignore
  }
}

/**
 * 解析用户粘贴的词表文本（支持 CSV: word,meaning 或 Tab / | 分隔）
 */
export function parseWordLines(text: string): WordItem[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const items: WordItem[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === 0 && /^word\s*[,|\t]/i.test(line)) continue;
    const parts = line.split(/[,|\t]/).map((s) => s.trim());
    if (parts.length >= 2 && parts[0] && parts[1]) {
      items.push({
        id: `cw-${i}-${Date.now()}`,
        word: parts[0],
        meaning: parts.slice(1).join('，'),
      });
    }
  }
  return items;
}
