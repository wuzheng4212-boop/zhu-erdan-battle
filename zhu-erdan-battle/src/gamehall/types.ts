export type GameId =
  | 'match'
  | 'pk'
  | 'ninja'
  | 'whack'
  | 'pony'
  | 'balloon'
  | 'fishing'
  | 'island'
  | 'defense'
  | 'space';

export interface WordItem {
  id: string;
  word: string;
  meaning: string;
  phonetic?: string;
  unit?: string;
}

export interface SentenceItem {
  id: string;
  en: string;
  zh: string;
  unit?: string;
}

export interface PhonicsItem {
  id: string;
  symbol: string;
  label: string;
  kind: 'letter' | 'phonetic';
  speakText: string;
  exampleWord: string;
  exampleMeaning: string;
}

export interface WordBook {
  id: string;
  name: string;
  description: string;
  words: WordItem[];
  sentences: SentenceItem[];
  isCustom?: boolean;
}

export interface GameMeta {
  id: GameId;
  title: string;
  subtitle: string;
  icon: string;
  gradient: string;
  tag: string;
}

export interface GameResult {
  gameId: GameId;
  score: number;
  stars: 1 | 2 | 3;
  correctCount: number;
  totalCount: number;
  summary: string;
}

export interface GameRuntime {
  words: WordItem[];
  sentences: SentenceItem[];
  phonics: PhonicsItem[];
  speak: (text: string, rate?: number) => void;
  sfx: {
    click: () => void;
    correct: () => void;
    wrong: () => void;
    pop: () => void;
    slash: () => void;
    win: () => void;
    lose: () => void;
    laser: () => void;
  };
  finish: (result: GameResult) => void;
  exit: () => void;
}
