// 音效接口契约（主控维护）。实现见 audio.ts，全部用 Web Audio 现场合成，不加载外部文件。

export type SfxName =
  | 'tap' // 普通按钮点击
  | 'select' // 作答点下去的瞬间
  | 'correct' // 答对提示音（清脆上扬）
  | 'wrong' // 答错（低沉的嗡）
  | 'timeout' // 超时
  | 'hit1' // 普通一击
  | 'hit2' // 二连（更重）
  | 'hit3' // 三连及以上（最重，带爆裂）
  | 'heal' // 回血（闪亮的上行琶音）
  | 'guard' // 护盾挡下（金属铛）
  | 'chargeReady' // 大招充满（蓄力嗡鸣 + 叮）
  | 'superStart' // 大招过场开始（呼啸 + 低频冲击）
  | 'superHit' // 大招命中（巨大爆炸）
  | 'countdown' // 3、2、1 每一下
  | 'fight' // FIGHT! 开打
  | 'tick' // 最后 3 秒倒计时滴答
  | 'ko' // K.O.
  | 'victory' // 结算页胜利号角
  | 'page' // 翻课本
  | 'readerDone' // 结束点读
  | 'jump' // 跑酷跳跃
  | 'swipe' // 斩词风切
  | 'pop' // 气球破
  | 'roundEnd' // 轮次结束
  | 'comboUp'; // 连击

export type BgmTrack = 'lobby' | 'puzzle' | 'action' | 'battle';
export type AmbienceTrack = 'forest' | 'water' | 'space';

export interface IAudio {
  /** 必须在一次用户点击里调用一次，解锁浏览器音频（自动播放限制）。可重复调用。 */
  unlock(): void;
  play(name: SfxName): void;
  /** 战斗/场景背景音乐：可按场景切换曲目，可重复调用，不会叠两份。 */
  startBgm(track?: BgmTrack): void;
  stopBgm(): void;
  /** 场景环境音（与背景分轨）。 */
  startAmbience(track: AmbienceTrack): void;
  stopAmbience(): void;
  /** 教学朗读/听音期间自动压低或静音背景音。 */
  duckForSpeech(ms?: number): void;
  /** 朗读结束或切屏时立即恢复背景音。 */
  unduckForSpeech?: () => void;
  /** 查询当前是否全局静音。 */
  isMuted?: () => boolean;
  /** 静音：同时影响音效和音乐。 */
  setMuted(muted: boolean): void;
  setBgmEnabled(enabled: boolean): void;
}
