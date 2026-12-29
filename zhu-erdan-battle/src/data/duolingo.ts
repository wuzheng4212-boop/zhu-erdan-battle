import type { WordEntry } from '../core/types';
import { JIJIAO_THREE_START_3A_ID } from './jijiao-three-start';
import { SAMPLE_LISTS } from './samples';

export interface DuoUnit {
  id: string;
  title: string;
  subtitle: string;
  gradeTag: string;
  words: WordEntry[];
}

export const CLASSIC_UNITS: DuoUnit[] = [
  {
    id: 'duo-classic-u1',
    title: 'Unit 1 · 基础问候与自我介绍',
    subtitle: 'Hello, Good morning, Thank you',
    gradeTag: '入门',
    words: [
      { en: 'hello', zh: '你好' },
      { en: 'hi', zh: '嗨；你好' },
      { en: 'good morning', zh: '早上好' },
      { en: 'good night', zh: '晚安' },
      { en: 'goodbye', zh: '再见' },
      { en: 'please', zh: '请' },
      { en: 'thank you', zh: '谢谢你' },
      { en: 'sorry', zh: '对不起' },
      { en: 'yes', zh: '是的' },
      { en: 'no', zh: '不；不是' },
      { en: 'name', zh: '名字' },
      { en: 'friend', zh: '朋友' },
    ],
  },
  {
    id: 'duo-classic-u2',
    title: 'Unit 2 · 食物与日常饮品',
    subtitle: 'Coffee, Tea, Bread, Apple',
    gradeTag: '基础',
    words: [
      { en: 'water', zh: '水' },
      { en: 'milk', zh: '牛奶' },
      { en: 'coffee', zh: '咖啡' },
      { en: 'tea', zh: '茶' },
      { en: 'bread', zh: '面包' },
      { en: 'rice', zh: '米饭' },
      { en: 'apple', zh: '苹果' },
      { en: 'banana', zh: '香蕉' },
      { en: 'egg', zh: '鸡蛋' },
      { en: 'cake', zh: '蛋糕' },
      { en: 'hungry', zh: '饥饿的' },
      { en: 'delicious', zh: '美味的' },
    ],
  },
  {
    id: 'duo-classic-u3',
    title: 'Unit 3 · 家庭成员与称呼',
    subtitle: 'Mother, Father, Sister, Family',
    gradeTag: '基础',
    words: [
      { en: 'family', zh: '家庭；家人' },
      { en: 'father', zh: '父亲；爸爸' },
      { en: 'mother', zh: '母亲；妈妈' },
      { en: 'brother', zh: '哥哥；弟弟' },
      { en: 'sister', zh: '姐姐；妹妹' },
      { en: 'son', zh: '儿子' },
      { en: 'daughter', zh: '女儿' },
      { en: 'baby', zh: '婴儿；宝宝' },
      { en: 'boy', zh: '男孩' },
      { en: 'girl', zh: '女孩' },
      { en: 'man', zh: '男人' },
      { en: 'woman', zh: '女人' },
    ],
  },
  {
    id: 'duo-classic-u4',
    title: 'Unit 4 · 高频日常动作',
    subtitle: 'Read, Write, Speak, Listen',
    gradeTag: '进阶',
    words: [
      { en: 'read', zh: '阅读；读' },
      { en: 'write', zh: '写；书写' },
      { en: 'speak', zh: '说；讲话' },
      { en: 'listen', zh: '听；倾听' },
      { en: 'eat', zh: '吃' },
      { en: 'drink', zh: '喝' },
      { en: 'sleep', zh: '睡觉' },
      { en: 'walk', zh: '走路；散步' },
      { en: 'run', zh: '跑；奔跑' },
      { en: 'work', zh: '工作' },
      { en: 'study', zh: '学习；研究' },
      { en: 'play', zh: '玩耍；演奏' },
    ],
  },
  {
    id: 'duo-classic-u5',
    title: 'Unit 5 · 出行与城市地点',
    subtitle: 'Airport, Train, Hotel, Map',
    gradeTag: '进阶',
    words: [
      { en: 'airport', zh: '机场' },
      { en: 'station', zh: '车站' },
      { en: 'train', zh: '火车' },
      { en: 'bus', zh: '公交车' },
      { en: 'ticket', zh: '票；车票' },
      { en: 'hotel', zh: '酒店；旅馆' },
      { en: 'restaurant', zh: '餐厅' },
      { en: 'hospital', zh: '医院' },
      { en: 'school', zh: '学校' },
      { en: 'street', zh: '街道' },
      { en: 'left', zh: '左边；向左' },
      { en: 'right', zh: '右边；向右' },
    ],
  },
  {
    id: 'duo-classic-u6',
    title: 'Unit 6 · 高频短语与对话',
    subtitle: 'Excuse me, How much, Of course',
    gradeTag: '提升',
    words: [
      { en: 'excuse me', zh: '打扰一下；请问' },
      { en: 'how much', zh: '多少钱；多少' },
      { en: 'of course', zh: '当然' },
      { en: 'see you later', zh: '回头见' },
      { en: 'no problem', zh: '没问题' },
      { en: 'nice to meet you', zh: '很高兴见到你' },
      { en: 'how are you', zh: '你好吗' },
      { en: 'welcome', zh: '欢迎' },
      { en: 'wait a minute', zh: '等一下' },
      { en: 'good luck', zh: '祝你好运' },
      { en: 'every day', zh: '每天' },
      { en: 'right now', zh: '立刻；现在' },
    ],
  },
];

export function getJijiaoUnits(): DuoUnit[] {
  let unitNumber = 0;
  return SAMPLE_LISTS.map((list) => ({
    id: `duo-jj-${list.id}`,
    title: list.id === JIJIAO_THREE_START_3A_ID ? list.name : `Unit ${++unitNumber} · ${list.name}`,
    subtitle: `${list.unit || list.grade} · 共 ${list.words.length} 词`,
    gradeTag: list.grade,
    words: list.words,
  }));
}
