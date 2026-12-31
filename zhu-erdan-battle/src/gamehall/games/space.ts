import { GameRuntime, WordItem } from '../types';
import { calcStars, escapeHtml, shuffle } from '../utils/helpers';

const TOTAL_ROUNDS = 10;

export interface SpaceRewardOption {
  kind: 'damage' | 'wingman' | 'clear' | 'lanes';
  value: number;
  icon: string;
  title: string;
  desc: string;
}

export function buildSpaceRewardOptions(): SpaceRewardOption[] {
  const dmgPct = Math.floor(Math.random() * 16) + 5; // 5% - 20%
  const laneDelta = Math.random() < 0.35 ? 3 : 1;
  const all: SpaceRewardOption[] = [
    {
      kind: 'damage',
      value: dmgPct,
      icon: '🔥',
      title: `子弹伤害 +${dmgPct}%`,
      desc: '永久提升本局所有战机火力',
    },
    {
      kind: 'wingman',
      value: 1,
      icon: '🛩️',
      title: '友军战机 +1',
      desc: '召唤一台僚机加入编队齐射',
    },
    {
      kind: 'clear',
      value: 1,
      icon: '💥',
      title: '全屏清敌脉冲',
      desc: '立即引爆并清空当前屏幕所有敌机',
    },
    {
      kind: 'lanes',
      value: laneDelta,
      icon: '⚡',
      title: `弹道 +${laneDelta}`,
      desc: `战机同时发射的激光弹道增加 ${laneDelta} 条`,
    },
  ];
  return shuffle(all).slice(0, 3);
}

interface EnemyShip {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  isBoss: boolean;
  flash: number;
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dmg: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export function mountSpaceGame(root: HTMLElement, rt: GameRuntime): () => void {
  const poolCandidates = rt.words.filter((w) => /^[a-zA-Z]{2,9}$/.test(w.word));
  const rawPool = shuffle(poolCandidates.length ? poolCandidates : rt.words);
  const queue: WordItem[] = [];
  for (let i = 0; i < TOTAL_ROUNDS; i += 1) {
    queue.push(rawPool[i % rawPool.length]);
  }

  let round = 0;
  let score = 0;
  let correctCount = 0;
  let shield = 5;
  let wingmen = 1; // 主战机 + 友军僚机数
  let bulletLanes = 1;
  let damagePct = 100;

  let typed = '';
  let letterKeys: { id: number; ch: string; used: boolean }[] = [];
  let spellFeedback = '';
  let rewardChoices: SpaceRewardOption[] | null = null;
  let ended = false;
  let rafId = 0;
  let autoRewardTimer: number | null = null;

  // Canvas battle state
  let enemies: EnemyShip[] = [];
  let bullets: Bullet[] = [];
  let particles: Particle[] = [];
  let stars = Array.from({ length: 48 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.002 + Math.random() * 0.005,
    r: 1 + Math.random() * 1.8,
  }));
  let fireCooldown = 0;
  let screenFlash = 0;

  function spawnRoundEnemies(rIdx: number) {
    const count = Math.min(6, 2 + Math.floor(rIdx / 2));
    const baseHp = 35 + rIdx * 28;
    const isFinalBoss = rIdx === TOTAL_ROUNDS - 1;
    enemies = [];
    for (let i = 0; i < count; i += 1) {
      const ratioX = (i + 1) / (count + 1);
      const hp = isFinalBoss && i === Math.floor(count / 2) ? baseHp * 2 : baseHp;
      enemies.push({
        x: ratioX,
        y: 0.14 + (i % 2) * 0.11,
        vx: (i % 2 === 0 ? 1 : -1) * (0.0012 + rIdx * 0.00018),
        vy: 0.00018 + rIdx * 0.00003,
        hp,
        maxHp: hp,
        isBoss: isFinalBoss && i === Math.floor(count / 2),
        flash: 0,
      });
    }
  }

  function loadRound(rIdx: number) {
    if (rIdx >= TOTAL_ROUNDS) {
      finishGame();
      return;
    }
    round = rIdx;
    const word = queue[round].word.toLowerCase();
    typed = '';
    spellFeedback = '';
    const extraChars = 'aeiourstnl'.split('').slice(0, 3);
    letterKeys = shuffle([...word.split(''), ...extraChars].map((ch, i) => ({ id: i, ch, used: false })));
    spawnRoundEnemies(round);
    render();
  }

  function finishGame() {
    if (ended) return;
    ended = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (autoRewardTimer !== null) clearTimeout(autoRewardTimer);
    rt.finish({
      gameId: 'space',
      score,
      stars: calcStars(correctCount, TOTAL_ROUNDS),
      correctCount,
      totalCount: TOTAL_ROUNDS,
      summary: `太空机战第 ${TOTAL_ROUNDS} 轮圆满通关！友军战机 ×${wingmen}，弹道 ×${bulletLanes}，火力 ${damagePct}%！`,
    });
  }

  function addBurst(nx: number, ny: number, color: string, n = 14) {
    for (let i = 0; i < n; i += 1) {
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const spd = 0.004 + Math.random() * 0.012;
      particles.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 24 + Math.random() * 14,
        color,
        size: 2.5 + Math.random() * 3.5,
      });
    }
  }

  function applyReward(opt: SpaceRewardOption) {
    if (autoRewardTimer !== null) {
      clearTimeout(autoRewardTimer);
      autoRewardTimer = null;
    }
    if (opt.kind === 'damage') {
      damagePct += opt.value;
    } else if (opt.kind === 'wingman') {
      wingmen = Math.min(6, wingmen + opt.value);
    } else if (opt.kind === 'lanes') {
      bulletLanes = Math.min(9, bulletLanes + opt.value);
    } else if (opt.kind === 'clear') {
      screenFlash = 18;
      for (const e of enemies) addBurst(e.x, e.y, '#fde047', 16);
      enemies = [];
      score += 30;
    }
    rewardChoices = null;
    rt.sfx.correct();
    if (round + 1 < TOTAL_ROUNDS) {
      loadRound(round + 1);
    } else {
      finishGame();
    }
  }

  function firePlayerSalvo() {
    rt.sfx.laser();
    screenFlash = 8;
    const totalShips = Math.max(1, wingmen);
    for (let s = 0; s < totalShips; s += 1) {
      const sx = totalShips === 1 ? 0.5 : 0.22 + (s / (totalShips - 1)) * 0.56;
      const lanes = Math.max(1, bulletLanes);
      for (let l = 0; l < lanes; l += 1) {
        const spread = lanes === 1 ? 0 : (l - (lanes - 1) / 2) * 0.0045;
        bullets.push({
          x: sx,
          y: 0.78,
          vx: spread,
          vy: -0.028,
          dmg: Math.round(32 * (damagePct / 100)),
        });
      }
    }
    // Concentrate heavy laser strike on active enemies so each round advances crisply
    for (const e of enemies) {
      e.hp -= Math.round(60 * (damagePct / 100));
      e.flash = 8;
      addBurst(e.x, e.y, '#38bdf8', 10);
    }
    enemies = enemies.filter((e) => {
      if (e.hp <= 0) {
        addBurst(e.x, e.y, '#fb7185', 18);
        score += 15;
        return false;
      }
      return true;
    });
  }

  function pickKey(ch: string, keyId?: number) {
    if (ended || rewardChoices) return;
    const targetWord = queue[round].word.toLowerCase();
    const expected = targetWord[typed.length];
    if (ch.toLowerCase() === expected) {
      typed += expected;
      if (keyId !== undefined) {
        const k = letterKeys.find((x) => x.id === keyId);
        if (k) k.used = true;
      } else {
        const k = letterKeys.find((x) => !x.used && x.ch === expected);
        if (k) k.used = true;
      }
      rt.sfx.click();
      spellFeedback = '';

      if (typed === targetWord) {
        // 拼写完成！立即播放该单词正确读音 + 战机集中开火 + 弹出战力加成
        correctCount += 1;
        score += 35;
        rt.speak(queue[round].word);
        firePlayerSalvo();

        if (round + 1 >= TOTAL_ROUNDS) {
          enemies = [];
          render();
          window.setTimeout(finishGame, 650);
        } else {
          rewardChoices = buildSpaceRewardOptions();
          render();
          autoRewardTimer = window.setTimeout(() => {
            if (rewardChoices && rewardChoices.length > 0 && !ended) {
              applyReward(rewardChoices[0]);
            }
          }, 4200);
        }
        return;
      }
      render();
    } else {
      rt.sfx.wrong();
      spellFeedback = '字母不对哦，再听一次发音试试！';
      render();
    }
  }

  function undoLetter() {
    if (!typed.length || rewardChoices || ended) return;
    const removed = typed[typed.length - 1];
    typed = typed.slice(0, -1);
    const k = letterKeys.find((x) => x.used && x.ch === removed);
    if (k) k.used = false;
    rt.sfx.click();
    render();
  }

  function resetSpelling() {
    if (rewardChoices || ended) return;
    typed = '';
    letterKeys.forEach((k) => {
      k.used = false;
    });
    spellFeedback = '';
    rt.sfx.click();
    render();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (/^[a-zA-Z]$/.test(e.key)) {
      pickKey(e.key);
    } else if (e.key === 'Backspace') {
      undoLetter();
    }
  }

  function drawFrame() {
    if (ended) return;
    const canvas = root.querySelector('#space-canvas') as HTMLCanvasElement | null;
    if (canvas) {
      const cw = canvas.clientWidth || 800;
      const ch = canvas.clientHeight || 280;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, cw, ch);

        // Background gradient & scrolling stars
        const bgGrad = ctx.createLinearGradient(0, 0, 0, ch);
        bgGrad.addColorStop(0, '#020617');
        bgGrad.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, cw, ch);

        if (screenFlash > 0) {
          ctx.fillStyle = `rgba(56, 189, 248, ${screenFlash * 0.018})`;
          ctx.fillRect(0, 0, cw, ch);
          screenFlash -= 1;
        }

        for (const s of stars) {
          s.y += s.speed;
          if (s.y > 1) s.y = 0;
          ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
          ctx.beginPath();
          ctx.arc(s.x * cw, s.y * ch, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Auto fire cosmetic/stream bullets from our squadron
        fireCooldown += 1;
        if (!rewardChoices && fireCooldown >= 16) {
          fireCooldown = 0;
          const totalShips = Math.max(1, wingmen);
          for (let s = 0; s < totalShips; s += 1) {
            const sx = totalShips === 1 ? 0.5 : 0.22 + (s / (totalShips - 1)) * 0.56;
            const lanes = Math.max(1, bulletLanes);
            for (let l = 0; l < lanes; l += 1) {
              const spread = lanes === 1 ? 0 : (l - (lanes - 1) / 2) * 0.004;
              bullets.push({
                x: sx,
                y: 0.78,
                vx: spread,
                vy: -0.022,
                dmg: Math.max(3, Math.round(6 * (damagePct / 100))),
              });
            }
          }
        }

        // Update bullets
        bullets = bullets.filter((b) => {
          b.x += b.vx;
          b.y += b.vy;
          if (b.y < -0.05 || b.x < -0.05 || b.x > 1.05) return false;
          for (const e of enemies) {
            if (Math.abs(b.x - e.x) < 0.05 && Math.abs(b.y - e.y) < 0.08) {
              e.hp -= b.dmg;
              e.flash = 4;
              addBurst(b.x, b.y, '#7dd3fc', 3);
              if (e.hp <= 0) {
                addBurst(e.x, e.y, '#fbbf24', 14);
                score += 10;
              }
              return false;
            }
          }
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(b.x * cw - 2, b.y * ch - 8, 4, 14);
          return true;
        });

        enemies = enemies.filter((e) => e.hp > 0);
        // Update enemies
        for (const e of enemies) {
          e.x += e.vx;
          if (e.x < 0.09 || e.x > 0.91) e.vx *= -1;
          e.y += e.vy;
          if (e.y > 0.74) {
            e.y = 0.14;
            shield = Math.max(1, shield - 1);
          }
          const ex = e.x * cw;
          const ey = e.y * ch;
          const sz = e.isBoss ? 28 : 20;
          ctx.save();
          ctx.translate(ex, ey);
          ctx.fillStyle = e.flash > 0 ? '#ffffff' : (e.isBoss ? '#f43f5e' : '#a855f7');
          if (e.flash > 0) e.flash -= 1;
          ctx.beginPath();
          ctx.moveTo(0, sz);
          ctx.lineTo(-sz, -sz * 0.7);
          ctx.lineTo(0, -sz * 0.3);
          ctx.lineTo(sz, -sz * 0.7);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Enemy HP bar
          const bw = e.isBoss ? 68 : 44;
          const hpRatio = Math.max(0, Math.min(1, e.hp / e.maxHp));
          ctx.fillStyle = 'rgba(15,23,42,0.8)';
          ctx.fillRect(ex - bw / 2, ey - sz - 12, bw, 6);
          ctx.fillStyle = '#22c55e';
          ctx.fillRect(ex - bw / 2, ey - sz - 12, bw * hpRatio, 6);
        }

        // Draw our squadron (main + wingmen)
        const totalShips = Math.max(1, wingmen);
        for (let s = 0; s < totalShips; s += 1) {
          const sx = (totalShips === 1 ? 0.5 : 0.22 + (s / (totalShips - 1)) * 0.56) * cw;
          const sy = 0.84 * ch;
          const isMain = s === Math.floor(totalShips / 2);
          const sz = isMain ? 22 : 16;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.fillStyle = isMain ? '#38bdf8' : '#34d399';
          ctx.beginPath();
          ctx.moveTo(0, -sz);
          ctx.lineTo(sz * 0.9, sz * 0.8);
          ctx.lineTo(0, sz * 0.35);
          ctx.lineTo(-sz * 0.9, sz * 0.8);
          ctx.closePath();
          ctx.fill();
          // Thruster glow
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(0, sz * 0.72, isMain ? 5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Update particles
        particles = particles.filter((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;
          if (p.life >= p.maxLife) return false;
          ctx.globalAlpha = 1 - p.life / p.maxLife;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x * cw, p.y * ch, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          return true;
        });
      }
    }
    rafId = requestAnimationFrame(drawFrame);
  }

  function render() {
    const item = queue[Math.min(round, TOTAL_ROUNDS - 1)];
    const word = item.word.toLowerCase();

    root.innerHTML = `
      <div class="game-shell">
        <div class="game-topbar">
          <button class="back-btn" id="btn-exit">← 返回大厅</button>
          <div class="game-topbar-title">🚀 太空机战</div>
          <div class="game-hud">
            <span class="hud-pill">第 ${round + 1} / ${TOTAL_ROUNDS} 轮</span>
            <span class="hud-pill ok">得分 ${score}</span>
            <span class="hud-pill warn">护盾 ${'🛡️'.repeat(shield)}</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="space-arena">
            <div class="space-status-strip">
              <span>🛩️ 友军战机 ×${wingmen}</span>
              <span>⚡ 弹道 ×${bulletLanes}</span>
              <span>🔥 子弹伤害 ${damagePct}%</span>
              <span>👾 敌机剩余 ${enemies.length}</span>
            </div>

            <div class="space-canvas-wrap">
              <canvas class="space-canvas" id="space-canvas"></canvas>
            </div>

            <div class="space-spell-panel">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
                <div style="text-align:left">
                  <div style="font-size:14px;color:#64748b;font-weight:700">拼写以下单词，完成后战机齐射并播报读音：</div>
                  <div style="font-size:clamp(24px,2.6vw,34px);font-weight:900;color:#4f46e5">${escapeHtml(item.meaning)}</div>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap">
                  <button class="btn btn-ghost" id="btn-speak" style="min-height:46px;padding:8px 16px">🔊 听音提示</button>
                  <button class="btn btn-ghost" id="btn-undo" style="min-height:46px;padding:8px 16px">⌫ 退格</button>
                  <button class="btn btn-ghost" id="btn-reset" style="min-height:46px;padding:8px 16px">🔄 重拼</button>
                </div>
              </div>

              <div class="spelling-boxes" style="margin:6px 0">
                ${word
                  .split('')
                  .map((ch, i) => {
                    const filled = i < typed.length;
                    return `<div class="letter-slot ${filled ? 'filled' : ''}">${filled ? escapeHtml(ch) : ''}</div>`;
                  })
                  .join('')}
              </div>

              ${spellFeedback ? `<div style="color:#e11d48;font-weight:800;font-size:16px">${escapeHtml(spellFeedback)}</div>` : ''}

              <div class="letter-keys">
                ${letterKeys
                  .map(
                    (k) =>
                      `<button class="letter-key" data-kid="${k.id}" data-ch="${k.ch}" ${k.used ? 'disabled style="opacity:0.3"' : ''}>${escapeHtml(k.ch)}</button>`
                  )
                  .join('')}
              </div>
            </div>

            ${
              rewardChoices
                ? `
              <div class="space-reward-overlay" id="space-reward-overlay">
                <div style="font-size:clamp(22px,2.4vw,30px);font-weight:900;color:#fde047">⚡ 第 ${round + 1} 轮通关！选择一项战力加成</div>
                <div class="space-reward-cards">
                  ${rewardChoices
                    .map(
                      (opt, idx) => `
                    <button class="space-reward-card" data-reward-idx="${idx}">
                      <div style="font-size:40px">${opt.icon}</div>
                      <div style="font-size:20px;font-weight:900;color:#fde047">${escapeHtml(opt.title)}</div>
                      <div style="font-size:14px;color:#e2e8f0">${escapeHtml(opt.desc)}</div>
                    </button>`
                    )
                    .join('')}
                </div>
              </div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-exit')?.addEventListener('click', () => {
      rt.sfx.click();
      rt.exit();
    });
    root.querySelector('#btn-speak')?.addEventListener('click', () => rt.speak(word));
    root.querySelector('#btn-undo')?.addEventListener('click', undoLetter);
    root.querySelector('#btn-reset')?.addEventListener('click', resetSpelling);
    root.querySelectorAll<HTMLButtonElement>('.letter-key').forEach((b) => {
      b.addEventListener('click', () => pickKey(b.dataset.ch || '', Number(b.dataset.kid)));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-reward-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        const opt = rewardChoices?.[Number(b.dataset.rewardIdx)];
        if (opt) applyReward(opt);
      });
    });
  }

  window.addEventListener('keydown', onKeyDown);
  loadRound(0);
  rafId = requestAnimationFrame(drawFrame);

  return () => {
    ended = true;
    window.removeEventListener('keydown', onKeyDown);
    if (rafId) cancelAnimationFrame(rafId);
    if (autoRewardTimer !== null) clearTimeout(autoRewardTimer);
  };
}
