import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  Cloud,
  Copy,
  Cpu,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BattleworldIncursionCloudSave } from '../../types';
import {
  getActiveStudent,
  loadBestBattleworldIncursionSave,
  saveBattleworldIncursionProgress,
  updateStudentArcadeScore,
} from '../../lib/studentAuthService';
import {
  BATTLEWORLD_ACHIEVEMENTS,
  BATTLEWORLD_HEROES,
  BATTLEWORLD_SECTORS,
  BATTLEWORLD_TECH_CARDS,
  BattleworldHeroDef,
  BattleworldSectorDef,
  BattleworldTechCardDef,
  INCURSION_TECH_CHALLENGES,
  IncursionTechChallenge,
  SQUAD_SYNERGIES,
  computeBattleworldRankScore,
  createInitialBattleworldSave,
} from '../../data/battleworldIncursionData';

interface BattleworldIncursionGameProps {
  studentName?: string;
  studentAvatar?: string;
  onBack: () => void;
  onGameComplete?: (score: number) => void;
}

type GameModeState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY' | 'GAME_OVER';
type HangarTab = 'sectors' | 'squad' | 'achievements';

interface EnemyEntity {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  kind: 'drone' | 'spider' | 'sentinel' | 'weaver' | 'boss';
  color: string;
  burnTimer: number;
  slowTimer: number;
  stunTimer: number;
  shootCd: number;
  bossShield: number;
  bossMaxShield: number;
  bossPhaseTick: number;
}

interface RiftPortal {
  id: number;
  x: number;
  y: number;
  radius: number;
  hp: number;
  maxHp: number;
  spawnTimer: number;
  pulse: number;
}

interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  isCrit: boolean;
  color: string;
  pierceLeft: number;
  bounceLeft: number;
  fromEnemy?: boolean;
  burn?: boolean;
  pattern: BattleworldHeroDef['weaponPattern'] | 'herbie' | 'enemy';
  hitIds: number[];
  ttl: number;
}

interface PickupOrb {
  id: number;
  x: number;
  y: number;
  kind: 'xp' | 'shard' | 'heal';
  value: number;
  ttl: number;
}

interface FloatingNum {
  id: number;
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  alpha: number;
  scale: number;
}

interface ShockRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
  alpha: number;
  lineWidth: number;
}

interface BeamFlash {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  alpha: number;
  width: number;
}

const CANVAS_W = 960;
const CANVAS_H = 540;

class BattleworldSynth {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensure(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctor) {
        try {
          this.ctx = new Ctor();
        } catch {
          return null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public tone(freq: number, dur = 0.08, type: OscillatorType = 'triangle', vol = 0.07, endFreq?: number) {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), ctx.currentTime + dur);
      }
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {}
  }

  public playShoot(pattern: string) {
    if (pattern === 'cards') this.tone(680, 0.06, 'sine', 0.045, 920);
    else if (pattern === 'beam') this.tone(840, 0.07, 'sawtooth', 0.04, 420);
    else if (pattern === 'shield') this.tone(440, 0.07, 'triangle', 0.055, 620);
    else if (pattern === 'flame') this.tone(320, 0.07, 'sawtooth', 0.04, 210);
    else this.tone(520, 0.06, 'triangle', 0.045, 760);
  }

  public playHit(crit: boolean) {
    this.tone(crit ? 980 : 310, crit ? 0.09 : 0.05, crit ? 'square' : 'triangle', crit ? 0.06 : 0.035, crit ? 540 : 180);
  }

  public playSwap() {
    this.tone(380, 0.09, 'sine', 0.06, 760);
  }

  public playUltimate() {
    this.tone(220, 0.28, 'sawtooth', 0.08, 880);
    setTimeout(() => this.tone(660, 0.25, 'triangle', 0.07, 1320), 80);
  }

  public playPortalSeal() {
    this.tone(523, 0.1, 'triangle', 0.07);
    setTimeout(() => this.tone(659, 0.1, 'triangle', 0.07), 70);
    setTimeout(() => this.tone(784, 0.18, 'sine', 0.08), 140);
  }

  public playBossSpawn() {
    this.tone(150, 0.35, 'sawtooth', 0.08, 85);
    setTimeout(() => this.tone(120, 0.35, 'square', 0.07, 65), 180);
  }

  public playVictory() {
    [523, 659, 784, 1046].forEach((f, idx) => {
      setTimeout(() => this.tone(f, 0.18, 'triangle', 0.08), idx * 90);
    });
  }

  public playDamage() {
    this.tone(180, 0.14, 'sawtooth', 0.075, 75);
  }
}

export const BattleworldIncursionGame: React.FC<BattleworldIncursionGameProps> = ({
  studentName = 'Agent',
  onBack,
  onGameComplete,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const activeStudent = getActiveStudent();

  const [save, setSave] = useState<BattleworldIncursionCloudSave>(() => {
    const loaded = loadBestBattleworldIncursionSave();
    return loaded ? { ...createInitialBattleworldSave(), ...loaded } : createInitialBattleworldSave();
  });

  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  const [mode, setMode] = useState<GameModeState>('TITLE_MENU');
  const [hangarTab, setHangarTab] = useState<HangarTab>('sectors');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('baxter_828');
  const [autoAim, setAutoAim] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);
  const [cloudSavedAt, setCloudSavedAt] = useState<number>(0);
  const [copiedBanner, setCopiedBanner] = useState<boolean>(false);

  // Live HUD mirrored React state
  const [hud, setHud] = useState({
    wave: 1,
    totalWaves: 4,
    hp: 160,
    maxHp: 160,
    shield: 40,
    maxShield: 40,
    stability: 100,
    xp: 0,
    xpNext: 80,
    runLevel: 1,
    ultCharge: 0,
    dashCooldownPct: 100,
    activeSlot: 0,
    activeHeroId: 'reed_828',
    kills: 0,
    riftsSealed: 0,
    runShards: 0,
    runDamage: 0,
    techOverridesRun: 0,
    bossName: '',
    bossHp: 0,
    bossMaxHp: 0,
    bossShield: 0,
    bossMaxShield: 0,
    overrideCooldownSec: 0,
    isVictory: false,
  });

  const [techDraftChoices, setTechDraftChoices] = useState<BattleworldTechCardDef[] | null>(null);
  const [activeTechChallenge, setActiveTechChallenge] = useState<IncursionTechChallenge | null>(null);
  const [challengeFeedback, setChallengeFeedback] = useState<'correct' | 'wrong' | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const synthRef = useRef<BattleworldSynth>(new BattleworldSynth());

  const activeSynergies = useMemo(
    () => SQUAD_SYNERGIES.filter((s) => s.checkActive(save.squadHeroIds)),
    [save.squadHeroIds]
  );

  // Mutable high-frequency 60fps simulation state
  const simRef = useRef({
    running: false,
    paused: false,
    sector: BATTLEWORLD_SECTORS[0],
    playerX: CANVAS_W / 2,
    playerY: CANVAS_H / 2 + 40,
    aimX: CANVAS_W / 2 + 120,
    aimY: CANVAS_H / 2,
    facingAngle: 0,
    activeSlot: 0,
    squadIds: ['reed_828', 'gambit_x', 'cap_sam'],
    hp: 160,
    maxHp: 160,
    shield: 40,
    maxShield: 40,
    shieldRegenDelay: 0,
    invulnTimer: 0,
    dashTimer: 0,
    dashCooldown: 0,
    dashMaxCooldown: 2.2,
    dashVx: 0,
    dashVy: 0,
    ultCharge: 0,
    novaRingTimer: 0,
    aegisDomeTimer: 0,
    stability: 100,
    wave: 1,
    waveTimer: 0,
    waveSpawned: 0,
    waveQuota: 8,
    spawnTick: 0,
    riftTick: 5.5,
    fireCooldown: 0,
    herbieX: CANVAS_W / 2 - 42,
    herbieY: CANVAS_H / 2 + 20,
    herbieShootCd: 0,
    herbieOrbitAngle: 0,
    xp: 0,
    xpNext: 75,
    runLevel: 1,
    kills: 0,
    riftsSealed: 0,
    bossesDefeatedRun: 0,
    runShards: 0,
    runDamage: 0,
    techOverridesRun: 0,
    overrideCooldown: 0,
    // Run roguelite card stacks
    cardCounts: {} as Record<string, number>,
    enemies: [] as EnemyEntity[],
    rifts: [] as RiftPortal[],
    projectiles: [] as Projectile[],
    pickups: [] as PickupOrb[],
    floats: [] as FloatingNum[],
    rings: [] as ShockRing[],
    beams: [] as BeamFlash[],
    nextId: 1,
    shake: 0,
    timeSec: 0,
    bossActive: false,
    keys: new Set<string>(),
    joyX: 0,
    joyY: 0,
    pointerDown: false,
    autoAim: true,
    onBeatPulse: 0,
  });

  useEffect(() => {
    simRef.current.autoAim = autoAim;
  }, [autoAim]);

  useEffect(() => {
    synthRef.current.muted = muted;
  }, [muted]);

  const lastSyncedRankRef = useRef<number>(saveRef.current.rankScore || 0);

  const persistSave = useCallback(
    (next: BattleworldIncursionCloudSave, forceCloud = false) => {
      const nextRank = Math.min(6000, Math.max(saveRef.current.rankScore || 0, computeBattleworldRankScore(next)));
      const updated = {
        ...next,
        rankScore: nextRank,
        lastSavedAt: Date.now(),
      };
      setSave(updated);
      saveRef.current = updated;
      void saveBattleworldIncursionProgress(updated, { forceCloud }).then((ok) => {
        if (ok) setCloudSavedAt(Date.now());
      });
      if (updated.rankScore > lastSyncedRankRef.current) {
        lastSyncedRankRef.current = updated.rankScore;
        onGameComplete?.(updated.rankScore);
        if (activeStudent && updated.rankScore > (activeStudent.arcadeScores?.battleworld_incursion || 0)) {
          void updateStudentArcadeScore('battleworld_incursion', updated.rankScore);
        }
      }
    },
    [activeStudent, onGameComplete]
  );

  const checkAchievements = useCallback((candidate: BattleworldIncursionCloudSave): BattleworldIncursionCloudSave => {
    const unlocked = new Set(candidate.unlockedAchievements);
    if (candidate.clearedSectorIds.includes('baxter_828')) unlocked.add('first_incursion');
    if (candidate.clearedSectorIds.includes('xmansion_10005')) unlocked.add('cerebro_savior');
    if (candidate.clearedSectorIds.includes('doomstadt_latveria')) unlocked.add('doomstadt_breaker');
    if (candidate.clearedSectorIds.includes('patchwork_battleworld')) unlocked.add('battleworld_legend');
    if (candidate.techOverridesSolved >= 5) unlocked.add('tech_master_5');
    if (candidate.unlockedHeroIds.length >= BATTLEWORLD_HEROES.length) unlocked.add('full_roster');
    return { ...candidate, unlockedAchievements: Array.from(unlocked) };
  }, []);

  const getSquadStats = useCallback(
    (squadIds: string[], cardCounts: Record<string, number>, currentSave: BattleworldIncursionCloudSave) => {
      const hasVanguard = SQUAD_SYNERGIES.find((s) => s.id === 'vanguard_bastion')?.checkActive(squadIds);
      const hasMutant = SQUAD_SYNERGIES.find((s) => s.id === 'mutant_protocol')?.checkActive(squadIds);
      const hasFantastic = SQUAD_SYNERGIES.find((s) => s.id === 'fantastic_link')?.checkActive(squadIds);
      const hasTriple = SQUAD_SYNERGIES.find((s) => s.id === 'triple_convergence')?.checkActive(squadIds);

      const armorStacks = cardCounts.vibranium_aes || 0;
      const clockStacks = cardCounts.overclock || 0;
      const multishotStacks = cardCounts.multishot || 0;
      const ricochetStacks = cardCounts.recursive_ricochet || 0;
      const critStacks = cardCounts.branch_prediction || 0;
      const stitchStacks = cardCounts.timeline_stitch || 0;
      const herbieStacks = cardCounts.herbie_overdrive || 0;
      const siphonStacks = cardCounts.quantum_siphon || 0;

      const avgHeroLvl =
        squadIds.reduce((sum, id) => sum + (currentSave.heroLevels[id] || 1), 0) / Math.max(1, squadIds.length);
      const maxHp = Math.round(130 + (avgHeroLvl - 1) * 14 + armorStacks * 35 + (hasVanguard ? 35 : 0));
      const maxShield = Math.round(40 + armorStacks * 12 + (hasVanguard ? 25 : 0));

      return {
        maxHp,
        maxShield,
        shieldRegenRate: 7 * (hasVanguard ? 1.25 : 1),
        fireRateMult: (1 + clockStacks * 0.22) * (hasTriple ? 1.16 : 1),
        bonusProjectiles: multishotStacks,
        bonusBounce: ricochetStacks * 2,
        dmgMult: 1 + ricochetStacks * 0.18,
        bonusCrit: critStacks * 0.15 + (hasMutant ? 0.18 : 0),
        speedMult: 1 + critStacks * 0.12,
        ultChargeMult: (1 + stitchStacks * 0.35) * (hasTriple ? 1.16 : 1),
        dashCooldown: Math.max(0.95, 2.2 - stitchStacks * 0.3),
        blastRadiusMult: hasFantastic ? 1.25 : 1,
        herbieDmgMult: (1 + (currentSave.herbieLevel - 1) * 0.22) * (1 + herbieStacks * 0.45),
        magnetRadius: 95 + herbieStacks * 65,
        siphonHeal: siphonStacks * 4,
      };
    },
    []
  );

  const spawnFloat = (x: number, y: number, text: string, color: string, scale = 1) => {
    const s = simRef.current;
    if (s.floats.length > 42) s.floats.shift();
    s.floats.push({ id: s.nextId++, x, y, vy: -42, text, color, alpha: 1, scale });
  };

  const spawnRing = (x: number, y: number, maxR: number, color: string, lineWidth = 3) => {
    const s = simRef.current;
    if (s.rings.length > 24) s.rings.shift();
    s.rings.push({ x, y, r: 8, maxR, color, alpha: 0.95, lineWidth });
  };

  const startSectorRun = useCallback(
    (sectorId: string) => {
      const sector = BATTLEWORLD_SECTORS.find((sec) => sec.id === sectorId) || BATTLEWORLD_SECTORS[0];
      const current = saveRef.current;
      const squad = current.squadHeroIds.length === 3 ? [...current.squadHeroIds] : ['reed_828', 'gambit_x', 'cap_sam'];
      const stats = getSquadStats(squad, {}, current);
      const s = simRef.current;

      s.running = true;
      s.paused = false;
      s.sector = sector;
      s.playerX = CANVAS_W / 2;
      s.playerY = CANVAS_H / 2 + 30;
      s.aimX = CANVAS_W / 2 + 120;
      s.aimY = CANVAS_H / 2;
      s.facingAngle = 0;
      s.activeSlot = 0;
      s.squadIds = squad;
      s.hp = stats.maxHp;
      s.maxHp = stats.maxHp;
      s.shield = stats.maxShield;
      s.maxShield = stats.maxShield;
      s.shieldRegenDelay = 0;
      s.invulnTimer = 0.8;
      s.dashTimer = 0;
      s.dashCooldown = 0;
      s.dashMaxCooldown = stats.dashCooldown;
      s.ultCharge = 35;
      s.novaRingTimer = 0;
      s.aegisDomeTimer = 0;
      s.stability = 100;
      s.wave = 1;
      s.waveTimer = 0;
      s.waveSpawned = 0;
      s.waveQuota = Math.round(7 + sector.difficulty * 3);
      s.spawnTick = 0.6;
      s.riftTick = 5.0;
      s.fireCooldown = 0;
      s.herbieX = s.playerX - 42;
      s.herbieY = s.playerY - 24;
      s.herbieShootCd = 0.4;
      s.xp = 0;
      s.xpNext = 70;
      s.runLevel = 1;
      s.kills = 0;
      s.riftsSealed = 0;
      s.bossesDefeatedRun = 0;
      s.runShards = 0;
      s.runDamage = 0;
      s.techOverridesRun = 0;
      s.overrideCooldown = 0;
      s.cardCounts = {};
      s.enemies = [];
      s.rifts = [
        {
          id: 1,
          x: CANVAS_W * 0.22,
          y: CANVAS_H * 0.26,
          radius: 26,
          hp: 110 * sector.difficulty,
          maxHp: 110 * sector.difficulty,
          spawnTimer: 3.5,
          pulse: 0,
        },
      ];
      s.projectiles = [];
      s.pickups = [];
      s.floats = [];
      s.rings = [];
      s.beams = [];
      s.nextId = 2;
      s.shake = 0;
      s.timeSec = 0;
      s.bossActive = false;

      setTechDraftChoices(null);
      setActiveTechChallenge(null);
      setChallengeFeedback(null);
      setSelectedSectorId(sector.id);
      setHud({
        wave: 1,
        totalWaves: sector.wavesCount,
        hp: stats.maxHp,
        maxHp: stats.maxHp,
        shield: stats.maxShield,
        maxShield: stats.maxShield,
        stability: 100,
        xp: 0,
        xpNext: 70,
        runLevel: 1,
        ultCharge: 35,
        dashCooldownPct: 100,
        activeSlot: 0,
        activeHeroId: squad[0],
        kills: 0,
        riftsSealed: 0,
        runShards: 0,
        runDamage: 0,
        techOverridesRun: 0,
        bossName: '',
        bossHp: 0,
        bossMaxHp: 0,
        bossShield: 0,
        bossMaxShield: 0,
        overrideCooldownSec: 0,
        isVictory: false,
      });
      setMode('PLAYING');
      synthRef.current.playPortalSeal();
    },
    [getSquadStats]
  );

  const finishRun = useCallback(
    (isVictory: boolean) => {
      const s = simRef.current;
      if (!s.running) return;
      s.running = false;
      s.paused = false;

      const cur = saveRef.current;
      const sectorBonus = isVictory ? s.sector.rewardShards : Math.round(s.wave * 18);
      const earnedShards = s.runShards + sectorBonus;

      const nextCleared =
        isVictory && !s.sector.isEndless && !cur.clearedSectorIds.includes(s.sector.id)
          ? [...cur.clearedSectorIds, s.sector.id]
          : cur.clearedSectorIds;

      const nextBestWave = {
        ...cur.bestWaveBySector,
        [s.sector.id]: Math.max(cur.bestWaveBySector[s.sector.id] || 0, s.wave),
      };

      const updated: BattleworldIncursionCloudSave = checkAchievements({
        ...cur,
        clearedSectorIds: nextCleared,
        bestWaveBySector: nextBestWave,
        bestEndlessWave: s.sector.isEndless ? Math.max(cur.bestEndlessWave, s.wave) : cur.bestEndlessWave,
        totalBossesDefeated: cur.totalBossesDefeated + s.bossesDefeatedRun,
        totalRiftsSealed: cur.totalRiftsSealed + s.riftsSealed,
        techOverridesSolved: cur.techOverridesSolved + s.techOverridesRun,
        shards: cur.shards + earnedShards,
        totalDamageDealt: cur.totalDamageDealt + Math.round(s.runDamage),
      });

      persistSave(updated, true);

      setHud((prev) => ({
        ...prev,
        wave: s.wave,
        kills: s.kills,
        riftsSealed: s.riftsSealed,
        runShards: earnedShards,
        runDamage: Math.round(s.runDamage),
        techOverridesRun: s.techOverridesRun,
        isVictory,
      }));
      setMode(isVictory ? 'ROUND_SUMMARY' : 'GAME_OVER');
      if (isVictory) synthRef.current.playVictory();
      else synthRef.current.playDamage();
    },
    [checkAchievements, persistSave]
  );

  const triggerDash = useCallback(() => {
    const s = simRef.current;
    if (!s.running || s.paused || s.dashCooldown > 0) return;
    let dx = 0;
    let dy = 0;
    if (s.keys.has('KeyW') || s.keys.has('ArrowUp')) dy -= 1;
    if (s.keys.has('KeyS') || s.keys.has('ArrowDown')) dy += 1;
    if (s.keys.has('KeyA') || s.keys.has('ArrowLeft')) dx -= 1;
    if (s.keys.has('KeyD') || s.keys.has('ArrowRight')) dx += 1;
    if (Math.abs(s.joyX) > 0.15 || Math.abs(s.joyY) > 0.15) {
      dx = s.joyX;
      dy = s.joyY;
    }
    const len = Math.hypot(dx, dy);
    if (len > 0.05) {
      dx /= len;
      dy /= len;
    } else {
      dx = Math.cos(s.facingAngle);
      dy = Math.sin(s.facingAngle);
    }
    const stats = getSquadStats(s.squadIds, s.cardCounts, saveRef.current);
    s.dashVx = dx * 690;
    s.dashVy = dy * 690;
    s.dashTimer = 0.18;
    s.invulnTimer = Math.max(s.invulnTimer, 0.28);
    s.dashMaxCooldown = stats.dashCooldown;
    s.dashCooldown = stats.dashCooldown;
    const hero = BATTLEWORLD_HEROES.find((h) => h.id === s.squadIds[s.activeSlot]) || BATTLEWORLD_HEROES[0];
    spawnRing(s.playerX, s.playerY, 48, hero.primaryColor, 3);
    synthRef.current.playSwap();
  }, [getSquadStats]);

  const switchHeroSlot = useCallback((slotIndex: number) => {
    const s = simRef.current;
    if (!s.running || s.paused || slotIndex === s.activeSlot || slotIndex < 0 || slotIndex > 2) return;
    s.activeSlot = slotIndex;
    const hero = BATTLEWORLD_HEROES.find((h) => h.id === s.squadIds[slotIndex]) || BATTLEWORLD_HEROES[0];
    // Tag-In Shockwave clears nearby bullets and nudges enemies back
    s.projectiles = s.projectiles.filter(
      (p) => !p.fromEnemy || Math.hypot(p.x - s.playerX, p.y - s.playerY) > 120
    );
    for (const en of s.enemies) {
      const dist = Math.hypot(en.x - s.playerX, en.y - s.playerY);
      if (dist < 115 && dist > 1) {
        en.x += ((en.x - s.playerX) / dist) * 28;
        en.y += ((en.y - s.playerY) / dist) * 28;
        en.hp -= 16;
      }
    }
    spawnRing(s.playerX, s.playerY, 120, hero.primaryColor, 4);
    spawnFloat(s.playerX, s.playerY - 26, `${hero.codename}!`, hero.primaryColor, 1.15);
    synthRef.current.playSwap();
  }, []);

  const triggerUltimate = useCallback(() => {
    const s = simRef.current;
    if (!s.running || s.paused || s.ultCharge < 100) return;
    s.ultCharge = 0;
    const heroId = s.squadIds[s.activeSlot];
    const hero = BATTLEWORLD_HEROES.find((h) => h.id === heroId) || BATTLEWORLD_HEROES[0];
    const heroLvl = saveRef.current.heroLevels[heroId] || 1;
    const stats = getSquadStats(s.squadIds, s.cardCounts, saveRef.current);
    const ultPower = (115 + (heroLvl - 1) * 18) * stats.dmgMult;

    synthRef.current.playUltimate();
    s.shake = 10;
    spawnRing(s.playerX, s.playerY, 260, hero.primaryColor, 5);
    spawnFloat(s.playerX, s.playerY - 34, isEn ? hero.ultNameEn.toUpperCase() : hero.ultNameRo.toUpperCase(), hero.accentColor, 1.25);

    if (heroId === 'reed_828') {
      for (const en of s.enemies) {
        en.stunTimer = Math.max(en.stunTimer, 2.5);
        en.hp -= ultPower;
        s.runDamage += ultPower;
        s.beams.push({ x1: s.playerX, y1: s.playerY, x2: en.x, y2: en.y, color: '#38bdf8', alpha: 0.9, width: 3 });
      }
      for (const rf of s.rifts) rf.hp -= ultPower * 1.15;
    } else if (heroId === 'gambit_x') {
      for (let i = 0; i < 20; i++) {
        const ang = (Math.PI * 2 * i) / 20;
        s.projectiles.push({
          id: s.nextId++,
          x: s.playerX,
          y: s.playerY,
          vx: Math.cos(ang) * 740,
          vy: Math.sin(ang) * 740,
          radius: 7,
          damage: ultPower * 0.72,
          isCrit: true,
          color: '#f472b6',
          pierceLeft: 2,
          bounceLeft: 1,
          pattern: 'cards',
          hitIds: [],
          ttl: 1.4,
        });
      }
    } else if (heroId === 'cyclops_prime') {
      const ang = s.facingAngle;
      const ex = s.playerX + Math.cos(ang) * 760;
      const ey = s.playerY + Math.sin(ang) * 760;
      s.beams.push({ x1: s.playerX, y1: s.playerY, x2: ex, y2: ey, color: '#fb7185', alpha: 1, width: 28 });
      for (const en of s.enemies) {
        const dx = en.x - s.playerX;
        const dy = en.y - s.playerY;
        const proj = dx * Math.cos(ang) + dy * Math.sin(ang);
        const perp = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
        if (proj > 0 && perp < 75 + en.radius) {
          const d = ultPower * 1.55;
          en.hp -= d;
          s.runDamage += d;
        }
      }
      for (const rf of s.rifts) {
        rf.hp -= ultPower * 0.8;
      }
    } else if (heroId === 'cap_sam') {
      s.aegisDomeTimer = 3.8;
      s.invulnTimer = Math.max(s.invulnTimer, 3.8);
      s.shield = s.maxShield;
      s.hp = Math.min(s.maxHp, s.hp + 25);
      s.projectiles = s.projectiles.filter((p) => !p.fromEnemy);
      for (const en of s.enemies) {
        if (Math.hypot(en.x - s.playerX, en.y - s.playerY) < 230) {
          en.hp -= ultPower * 0.9;
          s.runDamage += ultPower * 0.9;
        }
      }
    } else if (heroId === 'johnny_828') {
      s.novaRingTimer = 5.0;
      for (const en of s.enemies) {
        if (Math.hypot(en.x - s.playerX, en.y - s.playerY) < 260) {
          en.burnTimer = 4.5;
          en.hp -= ultPower * 1.1;
          s.runDamage += ultPower * 1.1;
        }
      }
    } else {
      // gladiator_616
      s.hp = Math.min(s.maxHp, s.hp + 35);
      s.projectiles = s.projectiles.filter((p) => !p.fromEnemy);
      for (const en of s.enemies) {
        en.hp -= ultPower * 1.15;
        en.slowTimer = 3.0;
        s.runDamage += ultPower * 1.15;
      }
    }
  }, [getSquadStats, isEn]);

  const openTechOverrideChallenge = useCallback(() => {
    const s = simRef.current;
    if (!s.running || s.paused || s.overrideCooldown > 0) return;
    s.paused = true;
    const picked =
      INCURSION_TECH_CHALLENGES[Math.floor(Math.random() * INCURSION_TECH_CHALLENGES.length)];
    setChallengeFeedback(null);
    setActiveTechChallenge(picked);
  }, []);

  const handleAnswerTechChallenge = useCallback(
    (optionIdx: number) => {
      if (!activeTechChallenge || challengeFeedback) return;
      const isRight = optionIdx === activeTechChallenge.correctIdx;
      setChallengeFeedback(isRight ? 'correct' : 'wrong');

      const s = simRef.current;
      if (isRight) {
        synthRef.current.playVictory();
        s.techOverridesRun += 1;
        s.runShards += 35;
        s.stability = Math.min(100, s.stability + 22);
        s.hp = Math.min(s.maxHp, s.hp + 20);
        s.overrideCooldown = 18;
        s.shake = 9;

        // H.E.R.B.I.E. Orbital Breach Blast across Boss & Rifts!
        for (const en of s.enemies) {
          if (en.kind === 'boss') {
            en.bossShield = 0;
            const dmg = Math.max(140, en.maxHp * 0.22);
            en.hp -= dmg;
            s.runDamage += dmg;
            s.beams.push({ x1: s.herbieX, y1: s.herbieY, x2: en.x, y2: en.y, color: '#34d399', alpha: 1, width: 12 });
            spawnFloat(en.x, en.y - 30, `BREACH -${Math.round(dmg)}!`, '#34d399', 1.3);
          } else if (Math.hypot(en.x - s.playerX, en.y - s.playerY) < 280) {
            en.hp -= 120;
            s.runDamage += 120;
          }
        }
        for (const rf of s.rifts) {
          rf.hp -= rf.maxHp * 0.75;
          s.beams.push({ x1: s.herbieX, y1: s.herbieY, x2: rf.x, y2: rf.y, color: '#38bdf8', alpha: 1, width: 8 });
        }
        spawnRing(s.herbieX, s.herbieY, 220, '#34d399', 4);
      } else {
        synthRef.current.playDamage();
        s.overrideCooldown = 12;
      }

      setTimeout(() => {
        setActiveTechChallenge(null);
        setChallengeFeedback(null);
        simRef.current.paused = false;
      }, 950);
    },
    [activeTechChallenge, challengeFeedback]
  );

  const pickTechCard = useCallback((card: BattleworldTechCardDef) => {
    const s = simRef.current;
    s.cardCounts[card.id] = (s.cardCounts[card.id] || 0) + 1;
    const stats = getSquadStats(s.squadIds, s.cardCounts, saveRef.current);
    const hpDiff = Math.max(0, stats.maxHp - s.maxHp);
    s.maxHp = stats.maxHp;
    s.maxShield = stats.maxShield;
    s.hp = Math.min(s.maxHp, s.hp + hpDiff + (card.id === 'vibranium_aes' ? 50 : 12));
    if (card.id === 'vibranium_aes') s.shield = s.maxShield;
    s.dashMaxCooldown = stats.dashCooldown;

    setTechDraftChoices(null);
    s.paused = false;
    synthRef.current.playPortalSeal();
    spawnFloat(s.playerX, s.playerY - 28, card.icon + ' UPGRADE!', '#fbbf24', 1.2);
  }, [getSquadStats]);

  // Keyboard listener for arena gameplay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'PLAYING') return;
      simRef.current.keys.add(e.code);
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'Space' || e.code === 'ShiftLeft') triggerDash();
      else if (e.code === 'Digit1') switchHeroSlot(0);
      else if (e.code === 'Digit2') switchHeroSlot(1);
      else if (e.code === 'Digit3') switchHeroSlot(2);
      else if (e.code === 'KeyE' || e.code === 'KeyF') triggerUltimate();
      else if (e.code === 'KeyH') openTechOverrideChallenge();
      else if (e.code === 'KeyP' || e.code === 'Escape') {
        if (!techDraftChoices && !activeTechChallenge) {
          setMode((m) => {
            if (m === 'PLAYING') {
              simRef.current.paused = true;
              return 'PAUSED';
            }
            return m;
          });
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      simRef.current.keys.delete(e.code);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [activeTechChallenge, mode, openTechOverrideChallenge, switchHeroSlot, techDraftChoices, triggerDash, triggerUltimate]);

  // Main 60FPS Game Loop
  useEffect(() => {
    if (mode !== 'PLAYING' && mode !== 'PAUSED') return;

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncTimer = 0;

    const spawnEnemyFromPoint = (sx: number, sy: number, forceKind?: EnemyEntity['kind']) => {
      const s = simRef.current;
      const diffScale = s.sector.difficulty * (1 + (s.wave - 1) * 0.22);
      const roll = Math.random();
      const kind: EnemyEntity['kind'] =
        forceKind ||
        (roll < 0.42
          ? 'drone'
          : roll < 0.68
            ? 'spider'
            : roll < 0.87
              ? 'sentinel'
              : 'weaver');

      const baseHp =
        kind === 'drone' ? 34 : kind === 'spider' ? 28 : kind === 'sentinel' ? 76 : 54;
      const speed =
        kind === 'spider' ? 148 : kind === 'drone' ? 105 : kind === 'weaver' ? 92 : 76;
      const radius =
        kind === 'sentinel' ? 21 : kind === 'weaver' ? 17 : 14;
      const color =
        kind === 'drone'
          ? '#34d399'
          : kind === 'spider'
            ? '#fb7185'
            : kind === 'sentinel'
              ? '#a78bfa'
              : '#fbbf24';

      s.enemies.push({
        id: s.nextId++,
        x: sx,
        y: sy,
        vx: 0,
        vy: 0,
        radius,
        hp: Math.round(baseHp * diffScale),
        maxHp: Math.round(baseHp * diffScale),
        speed: speed * (1 + Math.min(0.45, (s.wave - 1) * 0.04)),
        damage: Math.round((kind === 'sentinel' ? 18 : 12) * Math.min(2.2, diffScale * 0.85)),
        kind,
        color,
        burnTimer: 0,
        slowTimer: 0,
        stunTimer: 0,
        shootCd: kind === 'weaver' || kind === 'sentinel' ? 2.1 + Math.random() * 1.4 : 99,
        bossShield: 0,
        bossMaxShield: 0,
        bossPhaseTick: 0,
      });
    };

    const spawnSectorBoss = () => {
      const s = simRef.current;
      s.bossActive = true;
      const waveScale = 1 + (s.wave - 1) * 0.28;
      const maxHp = Math.round(680 * s.sector.difficulty * waveScale);
      const maxShield = Math.round(160 * s.sector.difficulty * (s.wave >= 4 ? 1.25 : 1));
      s.enemies.push({
        id: s.nextId++,
        x: CANVAS_W / 2,
        y: 88,
        vx: 0,
        vy: 0,
        radius: 34,
        hp: maxHp,
        maxHp,
        speed: 68,
        damage: 24,
        kind: 'boss',
        color: s.sector.accentHex,
        burnTimer: 0,
        slowTimer: 0,
        stunTimer: 0,
        shootCd: 1.6,
        bossShield: maxShield,
        bossMaxShield: maxShield,
        bossPhaseTick: 0,
      });
      synthRef.current.playBossSpawn();
      spawnRing(CANVAS_W / 2, 88, 180, s.sector.accentHex, 5);
      spawnFloat(
        CANVAS_W / 2,
        130,
        isEn ? s.sector.bossNameEn.toUpperCase() : s.sector.bossNameRo.toUpperCase(),
        '#fbbf24',
        1.4
      );
    };

    const fireSquadWeapon = () => {
      const s = simRef.current;
      const heroId = s.squadIds[s.activeSlot];
      const hero = BATTLEWORLD_HEROES.find((h) => h.id === heroId) || BATTLEWORLD_HEROES[0];
      const heroLvl = saveRef.current.heroLevels[heroId] || 1;
      const stats = getSquadStats(s.squadIds, s.cardCounts, saveRef.current);

      // Find aim target
      let ang = s.facingAngle;
      if (s.autoAim) {
        let bestDist = Infinity;
        let tx = s.aimX;
        let ty = s.aimY;
        for (const en of s.enemies) {
          const d = Math.hypot(en.x - s.playerX, en.y - s.playerY);
          if (d < bestDist) {
            bestDist = d;
            tx = en.x;
            ty = en.y;
          }
        }
        if (!Number.isFinite(bestDist)) {
          for (const rf of s.rifts) {
            const d = Math.hypot(rf.x - s.playerX, rf.y - s.playerY);
            if (d < bestDist) {
              bestDist = d;
              tx = rf.x;
              ty = rf.y;
            }
          }
        }
        if (Number.isFinite(bestDist)) {
          ang = Math.atan2(ty - s.playerY, tx - s.playerX);
        }
      } else {
        ang = Math.atan2(s.aimY - s.playerY, s.aimX - s.playerX);
      }
      s.facingAngle = ang;

      const baseDmg = (hero.baseDamage + (heroLvl - 1) * 4) * stats.dmgMult;
      const critChance = Math.min(0.75, hero.critChance + stats.bonusCrit);
      const countBase = hero.weaponPattern === 'cards' ? 3 : hero.weaponPattern === 'gladiator' ? 2 : 1;
      const totalProj = countBase + stats.bonusProjectiles;
      const spreadStep = hero.weaponPattern === 'cards' ? 0.16 : 0.11;

      for (let i = 0; i < totalProj; i++) {
        const offset = (i - (totalProj - 1) / 2) * spreadStep;
        const a = ang + offset;
        const isCrit = Math.random() < critChance;
        s.projectiles.push({
          id: s.nextId++,
          x: s.playerX + Math.cos(a) * 18,
          y: s.playerY + Math.sin(a) * 18,
          vx: Math.cos(a) * hero.projectileSpeed,
          vy: Math.sin(a) * hero.projectileSpeed,
          radius: hero.weaponPattern === 'shield' ? 9 : hero.weaponPattern === 'beam' ? 6 : 7,
          damage: baseDmg * (isCrit ? 1.75 : 1),
          isCrit,
          color: hero.primaryColor,
          pierceLeft: hero.weaponPattern === 'beam' ? 3 : hero.weaponPattern === 'tether' ? 2 : 0,
          bounceLeft:
            (hero.weaponPattern === 'shield' ? 3 : hero.weaponPattern === 'gladiator' ? 2 : 0) +
            stats.bonusBounce,
          burn: hero.weaponPattern === 'flame',
          pattern: hero.weaponPattern,
          hitIds: [],
          ttl: 1.4,
        });
      }

      s.fireCooldown = hero.fireIntervalMs / 1000 / stats.fireRateMult;
      synthRef.current.playShoot(hero.weaponPattern);
    };

    const stepSimulation = (dt: number) => {
      const s = simRef.current;
      if (!s.running || s.paused) return;

      s.timeSec += dt;
      s.onBeatPulse = (s.onBeatPulse + dt * 2.4) % 1;
      const stats = getSquadStats(s.squadIds, s.cardCounts, saveRef.current);
      const heroId = s.squadIds[s.activeSlot];
      const hero = BATTLEWORLD_HEROES.find((h) => h.id === heroId) || BATTLEWORLD_HEROES[0];

      if (s.invulnTimer > 0) s.invulnTimer = Math.max(0, s.invulnTimer - dt);
      if (s.dashCooldown > 0) s.dashCooldown = Math.max(0, s.dashCooldown - dt);
      if (s.overrideCooldown > 0) s.overrideCooldown = Math.max(0, s.overrideCooldown - dt);
      if (s.aegisDomeTimer > 0) s.aegisDomeTimer = Math.max(0, s.aegisDomeTimer - dt);
      if (s.shake > 0) s.shake = Math.max(0, s.shake - dt * 26);

      // Shield passive regeneration
      if (s.shieldRegenDelay > 0) {
        s.shieldRegenDelay = Math.max(0, s.shieldRegenDelay - dt);
      } else if (s.shield < s.maxShield) {
        s.shield = Math.min(s.maxShield, s.shield + stats.shieldRegenRate * dt);
      }

      // Movement
      if (s.dashTimer > 0) {
        s.dashTimer = Math.max(0, s.dashTimer - dt);
        s.playerX += s.dashVx * dt;
        s.playerY += s.dashVy * dt;
      } else {
        let mx = s.joyX;
        let my = s.joyY;
        if (s.keys.has('KeyW') || s.keys.has('ArrowUp')) my -= 1;
        if (s.keys.has('KeyS') || s.keys.has('ArrowDown')) my += 1;
        if (s.keys.has('KeyA') || s.keys.has('ArrowLeft')) mx -= 1;
        if (s.keys.has('KeyD') || s.keys.has('ArrowRight')) mx += 1;
        const mLen = Math.hypot(mx, my);
        if (mLen > 0.05) {
          const moveSpd = hero.speed * stats.speedMult;
          s.playerX += (mx / Math.max(1, mLen)) * moveSpd * dt;
          s.playerY += (my / Math.max(1, mLen)) * moveSpd * dt;
        }
      }
      s.playerX = Math.max(28, Math.min(CANVAS_W - 28, s.playerX));
      s.playerY = Math.max(46, Math.min(CANVAS_H - 28, s.playerY));

      // H.E.R.B.I.E. companion orbit & bolts
      s.herbieOrbitAngle += dt * 2.1;
      const targetHx = s.playerX + Math.cos(s.herbieOrbitAngle) * 44;
      const targetHy = s.playerY + Math.sin(s.herbieOrbitAngle) * 44;
      s.herbieX += (targetHx - s.herbieX) * Math.min(1, dt * 8);
      s.herbieY += (targetHy - s.herbieY) * Math.min(1, dt * 8);
      s.herbieShootCd -= dt;
      if (s.herbieShootCd <= 0 && (s.enemies.length > 0 || s.rifts.length > 0)) {
        let nearest: { x: number; y: number } | null = null;
        let best = 360;
        for (const en of s.enemies) {
          const d = Math.hypot(en.x - s.herbieX, en.y - s.herbieY);
          if (d < best) {
            best = d;
            nearest = en;
          }
        }
        if (nearest) {
          const ha = Math.atan2(nearest.y - s.herbieY, nearest.x - s.herbieX);
          s.projectiles.push({
            id: s.nextId++,
            x: s.herbieX,
            y: s.herbieY,
            vx: Math.cos(ha) * 620,
            vy: Math.sin(ha) * 620,
            radius: 4.5,
            damage: 14 * stats.herbieDmgMult,
            isCrit: false,
            color: '#67e8f9',
            pierceLeft: 0,
            bounceLeft: 0,
            pattern: 'herbie',
            hitIds: [],
            ttl: 0.9,
          });
          s.herbieShootCd = 0.55;
        }
      }

      // Supernova flame ring ult
      if (s.novaRingTimer > 0) {
        s.novaRingTimer = Math.max(0, s.novaRingTimer - dt);
        for (const en of s.enemies) {
          if (Math.hypot(en.x - s.playerX, en.y - s.playerY) < 115) {
            en.hp -= 55 * dt * stats.dmgMult;
            s.runDamage += 55 * dt * stats.dmgMult;
          }
        }
      }

      // Squad auto-fire (if enemies or rifts exist or pointer held)
      s.fireCooldown -= dt;
      if (s.fireCooldown <= 0 && (s.enemies.length > 0 || s.rifts.length > 0 || s.pointerDown)) {
        fireSquadWeapon();
      }

      // Passive Ult Charge & Incursion Wave Progression
      s.ultCharge = Math.min(100, s.ultCharge + dt * 3.8 * stats.ultChargeMult);
      s.waveTimer += dt;

      const isBossWave = s.sector.isEndless
        ? s.wave % 3 === 0
        : s.wave >= s.sector.wavesCount;

      if (!isBossWave) {
        s.spawnTick -= dt;
        if (s.spawnTick <= 0 && s.waveSpawned < s.waveQuota) {
          const edge = Math.floor(Math.random() * 4);
          const sx = edge === 0 ? 20 : edge === 1 ? CANVAS_W - 20 : 60 + Math.random() * (CANVAS_W - 120);
          const sy = edge === 2 ? 40 : edge === 3 ? CANVAS_H - 20 : 60 + Math.random() * (CANVAS_H - 120);
          spawnEnemyFromPoint(sx, sy);
          s.waveSpawned += 1;
          s.spawnTick = Math.max(0.32, 1.05 - s.wave * 0.08);
        }

        // Advance wave when quota spawned and active enemies cleared
        if (s.waveSpawned >= s.waveQuota && s.enemies.length === 0) {
          s.wave += 1;
          s.waveTimer = 0;
          s.waveSpawned = 0;
          s.waveQuota = Math.round(8 + s.wave * 3 + s.sector.difficulty * 2);
          s.stability = Math.min(100, s.stability + 10);
          spawnFloat(CANVAS_W / 2, 110, `WAVE ${s.wave}`, '#38bdf8', 1.35);
          const nextIsBoss = s.sector.isEndless ? s.wave % 3 === 0 : s.wave >= s.sector.wavesCount;
          if (nextIsBoss) spawnSectorBoss();
        }
      } else {
        // Boss wave adds occasional adds
        s.spawnTick -= dt;
        if (s.spawnTick <= 0 && s.enemies.length < 7) {
          const sx = Math.random() < 0.5 ? 36 : CANVAS_W - 36;
          const sy = 90 + Math.random() * (CANVAS_H - 160);
          spawnEnemyFromPoint(sx, sy, Math.random() < 0.6 ? 'drone' : 'spider');
          s.spawnTick = 3.2;
        }
      }

      // Incursion Rifts
      s.riftTick -= dt;
      if (s.riftTick <= 0 && s.rifts.length < 3) {
        s.rifts.push({
          id: s.nextId++,
          x: 90 + Math.random() * (CANVAS_W - 180),
          y: 80 + Math.random() * (CANVAS_H - 160),
          radius: 26,
          hp: Math.round(95 * s.sector.difficulty * (1 + s.wave * 0.14)),
          maxHp: Math.round(95 * s.sector.difficulty * (1 + s.wave * 0.14)),
          spawnTimer: 4.0,
          pulse: 0,
        });
        s.riftTick = Math.max(5.5, 9.5 - s.wave * 0.4);
      }

      // Update Rifts & Stability drain
      if (s.rifts.length > 0) {
        s.stability = Math.max(0, s.stability - s.rifts.length * 1.15 * dt);
        if (s.stability <= 0) {
          finishRun(false);
          return;
        }
      }
      for (let i = s.rifts.length - 1; i >= 0; i--) {
        const rf = s.rifts[i];
        rf.pulse += dt * 4;
        rf.spawnTimer -= dt;
        if (rf.spawnTimer <= 0 && s.enemies.length < 18) {
          spawnEnemyFromPoint(rf.x, rf.y);
          rf.spawnTimer = 4.6;
        }
        if (rf.hp <= 0) {
          s.riftsSealed += 1;
          s.runShards += 12;
          s.stability = Math.min(100, s.stability + 14);
          if (stats.siphonHeal > 0) s.hp = Math.min(s.maxHp, s.hp + stats.siphonHeal);
          s.pickups.push({ id: s.nextId++, x: rf.x, y: rf.y, kind: 'shard', value: 6, ttl: 14 });
          s.pickups.push({ id: s.nextId++, x: rf.x + 14, y: rf.y, kind: 'xp', value: 28, ttl: 14 });
          spawnRing(rf.x, rf.y, 78, '#38bdf8', 3);
          spawnFloat(rf.x, rf.y - 16, isEn ? 'RIFT SEALED!' : 'BREȘĂ ÎNCHISĂ!', '#38bdf8', 1.1);
          synthRef.current.playPortalSeal();
          s.rifts.splice(i, 1);
        }
      }

      // Update Projectiles
      for (let i = s.projectiles.length - 1; i >= 0; i--) {
        const p = s.projectiles[i];
        p.ttl -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.ttl <= 0 || p.x < -30 || p.x > CANVAS_W + 30 || p.y < -30 || p.y > CANVAS_H + 30) {
          s.projectiles.splice(i, 1);
          continue;
        }

        if (p.fromEnemy) {
          const d = Math.hypot(p.x - s.playerX, p.y - s.playerY);
          if (d < p.radius + 15) {
            if (s.invulnTimer <= 0 && s.aegisDomeTimer <= 0) {
              let rem = p.damage;
              if (s.shield > 0) {
                const absorbed = Math.min(s.shield, rem);
                s.shield -= absorbed;
                rem -= absorbed;
              }
              s.hp -= rem;
              s.shieldRegenDelay = 2.6;
              s.invulnTimer = 0.25;
              s.shake = 6;
              synthRef.current.playDamage();
              spawnFloat(s.playerX, s.playerY - 22, `-${Math.round(p.damage)}`, '#fb7185', 1);
              if (s.hp <= 0) {
                s.hp = 0;
                finishRun(false);
                return;
              }
            }
            s.projectiles.splice(i, 1);
          }
          continue;
        }

        // Player projectile hits Rifts
        let consumed = false;
        for (const rf of s.rifts) {
          if (Math.hypot(p.x - rf.x, p.y - rf.y) < rf.radius + p.radius) {
            rf.hp -= p.damage;
            s.runDamage += p.damage;
            spawnFloat(rf.x, rf.y - 12, `${Math.round(p.damage)}`, '#7dd3fc', 0.85);
            if (p.pierceLeft > 0) {
              p.pierceLeft -= 1;
            } else {
              consumed = true;
            }
            break;
          }
        }
        if (consumed) {
          s.projectiles.splice(i, 1);
          continue;
        }

        // Player projectile hits Enemies
        for (const en of s.enemies) {
          if (p.hitIds.includes(en.id)) continue;
          if (Math.hypot(p.x - en.x, p.y - en.y) < en.radius + p.radius) {
            p.hitIds.push(en.id);
            let dmg = p.damage;
            if (en.bossShield > 0) {
              const shAbs = Math.min(en.bossShield, dmg);
              en.bossShield -= shAbs;
              dmg *= 0.35; // Shield reduces hull damage until shattered or overridden!
            }
            en.hp -= dmg;
            s.runDamage += dmg;
            s.ultCharge = Math.min(100, s.ultCharge + 1.8 * stats.ultChargeMult);
            if (p.burn) en.burnTimer = Math.max(en.burnTimer, 2.5);
            spawnFloat(
              en.x + (Math.random() - 0.5) * 14,
              en.y - en.radius,
              `${Math.round(dmg)}${p.isCrit ? '!' : ''}`,
              p.isCrit ? '#fbbf24' : '#ffffff',
              p.isCrit ? 1.1 : 0.9
            );
            synthRef.current.playHit(p.isCrit);

            if (p.pattern === 'cards' && p.isCrit) {
              spawnRing(en.x, en.y, 44 * stats.blastRadiusMult, '#f472b6', 2);
            }

            if (p.bounceLeft > 0) {
              p.bounceLeft -= 1;
              let nextTarget: EnemyEntity | null = null;
              let minD = 220 * stats.blastRadiusMult;
              for (const cand of s.enemies) {
                if (!p.hitIds.includes(cand.id)) {
                  const cd = Math.hypot(cand.x - p.x, cand.y - p.y);
                  if (cd < minD) {
                    minD = cd;
                    nextTarget = cand;
                  }
                }
              }
              if (nextTarget) {
                const spd = Math.hypot(p.vx, p.vy);
                const ba = Math.atan2(nextTarget.y - p.y, nextTarget.x - p.x);
                p.vx = Math.cos(ba) * spd;
                p.vy = Math.sin(ba) * spd;
              } else {
                consumed = true;
              }
            } else if (p.pierceLeft > 0) {
              p.pierceLeft -= 1;
            } else {
              consumed = true;
            }
            break;
          }
        }
        if (consumed) {
          s.projectiles.splice(i, 1);
        }
      }

      // Update Enemies
      for (let i = s.enemies.length - 1; i >= 0; i--) {
        const en = s.enemies[i];
        if (en.burnTimer > 0) {
          en.burnTimer -= dt;
          en.hp -= 16 * dt;
          s.runDamage += 16 * dt;
        }
        if (en.slowTimer > 0) en.slowTimer -= dt;
        if (en.stunTimer > 0) {
          en.stunTimer -= dt;
        } else {
          const dx = s.playerX - en.x;
          const dy = s.playerY - en.y;
          const d = Math.max(1, Math.hypot(dx, dy));
          const spd = en.speed * (en.slowTimer > 0 ? 0.55 : 1);

          if (en.kind === 'boss') {
            // Boss orbits upper arena & fires radial + aimed patterns
            const targetX = CANVAS_W / 2 + Math.cos(s.timeSec * 0.7) * 240;
            const targetY = 125 + Math.sin(s.timeSec * 1.1) * 55;
            en.x += (targetX - en.x) * Math.min(1, dt * 1.8);
            en.y += (targetY - en.y) * Math.min(1, dt * 1.8);
            en.shootCd -= dt;
            if (en.shootCd <= 0) {
              en.bossPhaseTick = (en.bossPhaseTick + 1) % 3;
              if (en.bossPhaseTick === 0) {
                // Emerald Radial Ring
                const count = 10 + Math.min(6, s.sector.index * 2);
                for (let k = 0; k < count; k++) {
                  const ba = (Math.PI * 2 * k) / count + s.timeSec;
                  s.projectiles.push({
                    id: s.nextId++,
                    x: en.x,
                    y: en.y,
                    vx: Math.cos(ba) * 230,
                    vy: Math.sin(ba) * 230,
                    radius: 7,
                    damage: 15,
                    isCrit: false,
                    color: '#10b981',
                    pierceLeft: 0,
                    bounceLeft: 0,
                    fromEnemy: true,
                    pattern: 'enemy',
                    hitIds: [],
                    ttl: 4.5,
                  });
                }
              } else {
                // Aimed Triple Doom Salvo
                const baseA = Math.atan2(s.playerY - en.y, s.playerX - en.x);
                [-0.22, 0, 0.22].forEach((off) => {
                  s.projectiles.push({
                    id: s.nextId++,
                    x: en.x,
                    y: en.y,
                    vx: Math.cos(baseA + off) * 310,
                    vy: Math.sin(baseA + off) * 310,
                    radius: 8,
                    damage: 17,
                    isCrit: false,
                    color: '#fbbf24',
                    pierceLeft: 0,
                    bounceLeft: 0,
                    fromEnemy: true,
                    pattern: 'enemy',
                    hitIds: [],
                    ttl: 4.0,
                  });
                });
              }
              en.shootCd = Math.max(1.05, 1.85 - s.sector.index * 0.12);
            }
          } else {
            const stopRange = en.kind === 'weaver' ? 190 : 0;
            if (d > stopRange) {
              en.x += (dx / d) * spd * dt;
              en.y += (dy / d) * spd * dt;
            }
            if (en.kind === 'weaver' || en.kind === 'sentinel') {
              en.shootCd -= dt;
              if (en.shootCd <= 0) {
                const ba = Math.atan2(dy, dx);
                s.projectiles.push({
                  id: s.nextId++,
                  x: en.x,
                  y: en.y,
                  vx: Math.cos(ba) * 240,
                  vy: Math.sin(ba) * 240,
                  radius: 6,
                  damage: 12,
                  isCrit: false,
                  color: en.color,
                  pierceLeft: 0,
                  bounceLeft: 0,
                  fromEnemy: true,
                  pattern: 'enemy',
                  hitIds: [],
                  ttl: 3.6,
                });
                en.shootCd = en.kind === 'weaver' ? 2.4 : 3.0;
              }
            }
          }

          // Contact damage
          if (Math.hypot(en.x - s.playerX, en.y - s.playerY) < en.radius + 16) {
            if (s.invulnTimer <= 0 && s.aegisDomeTimer <= 0) {
              let rem = en.damage;
              if (s.shield > 0) {
                const abs = Math.min(s.shield, rem);
                s.shield -= abs;
                rem -= abs;
              }
              s.hp -= rem;
              s.shieldRegenDelay = 2.6;
              s.invulnTimer = 0.45;
              s.shake = 7;
              synthRef.current.playDamage();
              spawnFloat(s.playerX, s.playerY - 22, `-${Math.round(en.damage)}`, '#fb7185', 1);
              if (s.hp <= 0) {
                s.hp = 0;
                finishRun(false);
                return;
              }
            }
          }
        }

        if (en.hp <= 0) {
          s.kills += 1;
          s.ultCharge = Math.min(100, s.ultCharge + 4 * stats.ultChargeMult);
          if (en.kind === 'boss') {
            s.bossesDefeatedRun += 1;
            s.bossActive = false;
            s.runShards += 40;
            spawnRing(en.x, en.y, 160, '#fbbf24', 5);
            s.enemies.splice(i, 1);

            if (!s.sector.isEndless) {
              finishRun(true);
              return;
            } else {
              // Endless continues after boss wave!
              s.wave += 1;
              s.waveSpawned = 0;
              s.waveQuota = Math.round(10 + s.wave * 3);
              s.hp = Math.min(s.maxHp, s.hp + 30);
              spawnFloat(CANVAS_W / 2, 120, `BOSS DEFEATED · WAVE ${s.wave}`, '#fbbf24', 1.3);
            }
            continue;
          }

          s.pickups.push({
            id: s.nextId++,
            x: en.x,
            y: en.y,
            kind: Math.random() < 0.08 ? 'heal' : Math.random() < 0.14 ? 'shard' : 'xp',
            value: en.kind === 'sentinel' ? 24 : 14,
            ttl: 12,
          });
          s.enemies.splice(i, 1);
        }
      }

      // Update Pickups & Level-Up Tech Draft
      for (let i = s.pickups.length - 1; i >= 0; i--) {
        const pk = s.pickups[i];
        pk.ttl -= dt;
        if (pk.ttl <= 0) {
          s.pickups.splice(i, 1);
          continue;
        }
        const d = Math.hypot(s.playerX - pk.x, s.playerY - pk.y);
        if (d < stats.magnetRadius) {
          const pull = 360 * dt;
          pk.x += ((s.playerX - pk.x) / Math.max(1, d)) * pull;
          pk.y += ((s.playerY - pk.y) / Math.max(1, d)) * pull;
        }
        if (d < 24) {
          if (pk.kind === 'xp') {
            s.xp += pk.value;
            if (s.xp >= s.xpNext) {
              s.xp -= s.xpNext;
              s.runLevel += 1;
              s.xpNext = Math.round(s.xpNext * 1.28 + 20);
              s.paused = true;
              const shuffled = [...BATTLEWORLD_TECH_CARDS].sort(() => Math.random() - 0.5).slice(0, 3);
              setTechDraftChoices(shuffled);
            }
          } else if (pk.kind === 'shard') {
            s.runShards += pk.value;
            spawnFloat(s.playerX, s.playerY - 24, `+${pk.value} Shards`, '#34d399', 0.95);
          } else {
            s.hp = Math.min(s.maxHp, s.hp + 18);
            spawnFloat(s.playerX, s.playerY - 24, '+18 HP', '#4ade80', 0.95);
          }
          s.pickups.splice(i, 1);
        }
      }

      // Cosmetics & Beams
      for (let i = s.floats.length - 1; i >= 0; i--) {
        const f = s.floats[i];
        f.y += f.vy * dt;
        f.alpha -= dt * 1.35;
        if (f.alpha <= 0) s.floats.splice(i, 1);
      }
      for (let i = s.rings.length - 1; i >= 0; i--) {
        const r = s.rings[i];
        r.r += (r.maxR - r.r) * Math.min(1, dt * 8.5);
        r.alpha -= dt * 2.2;
        if (r.alpha <= 0) s.rings.splice(i, 1);
      }
      for (let i = s.beams.length - 1; i >= 0; i--) {
        s.beams[i].alpha -= dt * 3.8;
        if (s.beams[i].alpha <= 0) s.beams.splice(i, 1);
      }
    };

    const drawCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const s = simRef.current;

      ctx.save();
      if (s.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
      }

      // Background gradient per Battleworld sector
      const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      bgGrad.addColorStop(0, s.sector.bgPrimary);
      bgGrad.addColorStop(1, s.sector.bgSecondary);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle animated multiverse grid
      ctx.strokeStyle = s.sector.gridColor;
      ctx.lineWidth = 1;
      const gridOff = (s.timeSec * 18) % 48;
      for (let x = gridOff; x < CANVAS_W; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_H);
        ctx.stroke();
      }
      for (let y = gridOff; y < CANVAS_H; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_W, y);
        ctx.stroke();
      }

      // Rifts
      for (const rf of s.rifts) {
        const pulseR = rf.radius + Math.sin(rf.pulse) * 4;
        ctx.save();
        ctx.translate(rf.x, rf.y);
        ctx.rotate(s.timeSec * 1.4);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#38bdf8';
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, pulseR * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        ctx.beginPath();
        ctx.arc(0, 0, pulseR * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Rift HP bar
        const pct = Math.max(0, rf.hp / rf.maxHp);
        ctx.fillStyle = 'rgba(2,6,23,0.8)';
        ctx.fillRect(rf.x - 24, rf.y - rf.radius - 12, 48, 5);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(rf.x - 24, rf.y - rf.radius - 12, 48 * pct, 5);
      }

      // Pickups
      for (const pk of s.pickups) {
        ctx.save();
        ctx.translate(pk.x, pk.y + Math.sin(s.timeSec * 6 + pk.id) * 2.5);
        ctx.fillStyle = pk.kind === 'xp' ? '#38bdf8' : pk.kind === 'shard' ? '#34d399' : '#4ade80';
        ctx.beginPath();
        ctx.arc(0, 0, pk.kind === 'xp' ? 5 : 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }

      // Shock rings
      for (const r of s.rings) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, r.alpha);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.lineWidth;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Beams
      for (const b of s.beams) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.alpha);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
        ctx.stroke();
        ctx.restore();
      }

      // Enemies
      for (const en of s.enemies) {
        ctx.save();
        ctx.translate(en.x, en.y);
        if (en.kind === 'boss') {
          // Doom Sovereign Shield Aura
          if (en.bossShield > 0) {
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 6]);
            ctx.beginPath();
            ctx.arc(0, 0, en.radius + 10, s.timeSec, s.timeSec + Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
          // Cloak / Mask Boss silhouette
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, -en.radius);
          ctx.lineTo(en.radius * 0.9, -en.radius * 0.25);
          ctx.lineTo(en.radius * 0.75, en.radius * 0.9);
          ctx.lineTo(-en.radius * 0.75, en.radius * 0.9);
          ctx.lineTo(-en.radius * 0.9, -en.radius * 0.25);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Glowing emerald eyes
          ctx.fillStyle = '#6ee7b7';
          ctx.fillRect(-12, -8, 8, 4);
          ctx.fillRect(4, -8, 8, 4);
        } else {
          ctx.fillStyle = en.stunTimer > 0 ? '#94a3b8' : en.color;
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 2;
          ctx.beginPath();
          if (en.kind === 'sentinel') {
            ctx.rect(-en.radius * 0.85, -en.radius * 0.85, en.radius * 1.7, en.radius * 1.7);
          } else {
            ctx.arc(0, 0, en.radius, 0, Math.PI * 2);
          }
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#020617';
          ctx.beginPath();
          ctx.arc(-4, -2, 2.3, 0, Math.PI * 2);
          ctx.arc(4, -2, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (en.kind !== 'boss' && en.hp < en.maxHp) {
          ctx.fillStyle = 'rgba(2,6,23,0.75)';
          ctx.fillRect(en.x - 16, en.y - en.radius - 9, 32, 4);
          ctx.fillStyle = '#fb7185';
          ctx.fillRect(en.x - 16, en.y - en.radius - 9, 32 * Math.max(0, en.hp / en.maxHp), 4);
        }
      }

      // Projectiles
      for (const p of s.projectiles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.color;
        if (p.pattern === 'cards') {
          ctx.rotate(Math.atan2(p.vy, p.vx));
          ctx.fillRect(-7, -4.5, 14, 9);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(-7, -4.5, 14, 9);
        } else if (p.pattern === 'shield') {
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // H.E.R.B.I.E. Companion Drone
      ctx.save();
      ctx.translate(s.herbieX, s.herbieY);
      ctx.fillStyle = '#0ea5e9';
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-10, -9, 20, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-5, -3, 3.5, 3.5);
      ctx.fillRect(1.5, -3, 3.5, 3.5);
      ctx.restore();

      // Player Active Hero
      const activeHeroId = s.squadIds[s.activeSlot];
      const activeHero = BATTLEWORLD_HEROES.find((h) => h.id === activeHeroId) || BATTLEWORLD_HEROES[0];

      if (s.aegisDomeTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#60a5fa';
        ctx.fillStyle = 'rgba(59, 130, 246, 0.16)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(s.playerX, s.playerY, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (s.novaRingTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(s.playerX, s.playerY, 108, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 6; k++) {
          const oa = s.timeSec * 4.5 + (k * Math.PI * 2) / 6;
          ctx.fillStyle = '#fdba74';
          ctx.beginPath();
          ctx.arc(s.playerX + Math.cos(oa) * 108, s.playerY + Math.sin(oa) * 108, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.translate(s.playerX, s.playerY);
      if (s.invulnTimer > 0 && Math.floor(s.timeSec * 16) % 2 === 0) {
        ctx.globalAlpha = 0.55;
      }
      // Hero Glow Ring
      ctx.strokeStyle = activeHero.accentColor;
      ctx.lineWidth = 3;
      ctx.fillStyle = activeHero.primaryColor;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Aim indicator chevron
      ctx.rotate(s.facingAngle);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(15, -6);
      ctx.lineTo(15, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Floating numbers
      ctx.textAlign = 'center';
      for (const f of s.floats) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, f.alpha);
        ctx.font = `800 ${Math.round(13 * f.scale)}px ui-monospace, SFMono-Regular, monospace`;
        ctx.fillStyle = f.color;
        ctx.strokeStyle = '#020617';
        ctx.lineWidth = 3;
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillText(f.text, f.x, f.y);
        ctx.restore();
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      stepSimulation(dt);
      drawCanvas();

      hudSyncTimer += dt;
      if (hudSyncTimer >= 0.08) {
        hudSyncTimer = 0;
        const s = simRef.current;
        const boss = s.enemies.find((e) => e.kind === 'boss');
        setHud((prev) => ({
          ...prev,
          wave: s.wave,
          totalWaves: s.sector.wavesCount,
          hp: Math.ceil(s.hp),
          maxHp: s.maxHp,
          shield: Math.ceil(s.shield),
          maxShield: s.maxShield,
          stability: Math.round(s.stability),
          xp: Math.floor(s.xp),
          xpNext: s.xpNext,
          runLevel: s.runLevel,
          ultCharge: Math.floor(s.ultCharge),
          dashCooldownPct: Math.round(
            Math.max(0, Math.min(100, (1 - s.dashCooldown / Math.max(0.1, s.dashMaxCooldown)) * 100))
          ),
          activeSlot: s.activeSlot,
          activeHeroId: s.squadIds[s.activeSlot],
          kills: s.kills,
          riftsSealed: s.riftsSealed,
          runShards: s.runShards,
          runDamage: Math.round(s.runDamage),
          techOverridesRun: s.techOverridesRun,
          bossName: boss ? (isEn ? s.sector.bossNameEn : s.sector.bossNameRo) : '',
          bossHp: boss ? Math.max(0, Math.ceil(boss.hp)) : 0,
          bossMaxHp: boss ? boss.maxHp : 0,
          bossShield: boss ? Math.max(0, Math.ceil(boss.bossShield)) : 0,
          bossMaxShield: boss ? boss.bossMaxShield : 0,
          overrideCooldownSec: Math.ceil(s.overrideCooldown),
        }));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finishRun, getSquadStats, isEn, mode]);

  const handleUnlockOrSelectHero = (hero: BattleworldHeroDef) => {
    const isUnlocked = save.unlockedHeroIds.includes(hero.id);
    if (!isUnlocked) {
      if (save.shards < hero.unlockCost) return;
      const next = checkAchievements({
        ...save,
        shards: save.shards - hero.unlockCost,
        unlockedHeroIds: [...save.unlockedHeroIds, hero.id],
        heroLevels: { ...save.heroLevels, [hero.id]: 1 },
      });
      persistSave(next, true);
      synthRef.current.playVictory();
      return;
    }

    // Toggle into squad (maintain exact 3 heroes)
    if (save.squadHeroIds.includes(hero.id)) return;
    const nextSquad = [...save.squadHeroIds.slice(1), hero.id];
    persistSave({ ...save, squadHeroIds: nextSquad });
    synthRef.current.playSwap();
  };

  const handleUpgradeHero = (heroId: string) => {
    const curLvl = save.heroLevels[heroId] || 1;
    const cost = 55 + curLvl * 35;
    if (save.shards < cost || curLvl >= 10) return;
    persistSave({
      ...save,
      shards: save.shards - cost,
      heroLevels: { ...save.heroLevels, [heroId]: curLvl + 1 },
    });
    synthRef.current.playPortalSeal();
  };

  const handleUpgradeHerbie = () => {
    const cost = 70 + save.herbieLevel * 45;
    if (save.shards < cost || save.herbieLevel >= 8) return;
    persistSave({
      ...save,
      shards: save.shards - cost,
      herbieLevel: save.herbieLevel + 1,
    });
    synthRef.current.playPortalSeal();
  };

  const handleCopyBattleReport = () => {
    const squadNames = save.squadHeroIds
      .map((id) => BATTLEWORLD_HEROES.find((h) => h.id === id)?.codename || id)
      .join(' + ');
    const text = isEn
      ? `Battleworld: Doomsday Incursion (${studentName}) · ${hud.isVictory ? 'SECTOR SEALED' : `Wave ${hud.wave}`} · Squad: ${squadNames} · Damage: ${hud.runDamage} · Tech Overrides: ${hud.techOverridesRun} · Rank Score: ${save.rankScore}/6000 on ArkyEdu`
      : `Battleworld: Doomsday Incursion (${studentName}) · ${hud.isVictory ? 'INCURSIUNE OPRITĂ' : `Val ${hud.wave}`} · Echipă: ${squadNames} · Daune: ${hud.runDamage} · Tech Override: ${hud.techOverridesRun} · Scor Clasament: ${save.rankScore}/6000 pe ArkyEdu`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).then(() => {
        setCopiedBanner(true);
        setTimeout(() => setCopiedBanner(false), 2200);
      });
    }
  };

  const activeSector = BATTLEWORLD_SECTORS.find((sec) => sec.id === selectedSectorId) || BATTLEWORLD_SECTORS[0];
  const fairXp = Math.min(3000, Math.round(save.rankScore * 0.5));

  return (
    <div className="w-full min-w-0 overflow-x-hidden min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Clean Single-Row Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur px-2 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => {
              simRef.current.running = false;
              onBack();
            }}
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Arcade' : 'Arcade'}</span>
          </button>
          <span className="text-sm sm:text-base font-bold text-white truncate whitespace-nowrap">
            Battleworld: Doomsday Incursion
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-xs font-mono tabular-nums">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-300 font-semibold whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5" />
            {save.shards} Shards
          </span>
          <span className="hidden md:inline-flex items-center gap-1 text-slate-400 whitespace-nowrap">
            <Cloud className="w-3.5 h-3.5 text-sky-400" />
            {cloudSavedAt ? (isEn ? 'Synced' : 'Salvat Cloud') : `${fairXp}/3000 XP`}
          </span>
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer shrink-0"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </header>

      {/* TITLE MENU / COMMAND HANGAR */}
      {mode === 'TITLE_MENU' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-0.5 sm:px-6 py-3 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* Left Hero & Active Squad Focal Panel */}
          <section className="min-w-0 lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col gap-5">
            {/* Custom Inline Multiverse Convergence SVG Visual (Zero Broken Image Guaranteed) */}
            <div className="relative rounded-xl overflow-hidden border border-emerald-500/30 bg-gradient-to-br from-emerald-950/70 via-slate-950 to-sky-950/60 p-4">
              <svg viewBox="0 0 420 180" className="w-full h-36" aria-hidden="true">
                <defs>
                  <radialGradient id="bwGlow" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#020617" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="420" height="180" fill="url(#bwGlow)" />
                <circle cx="90" cy="86" r="46" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 5" />
                <circle cx="90" cy="86" r="28" fill="#0c4a6e" fillOpacity="0.55" stroke="#7dd3fc" strokeWidth="1.5" />
                <circle cx="330" cy="86" r="46" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="8 5" />
                <circle cx="330" cy="86" r="28" fill="#78350f" fillOpacity="0.5" stroke="#fde68a" strokeWidth="1.5" />
                <path d="M90,86 Q210,18 330,86" fill="none" stroke="#34d399" strokeWidth="2.5" />
                <path d="M90,86 Q210,152 330,86" fill="none" stroke="#10b981" strokeWidth="1.8" opacity="0.65" />
                <polygon points="184,126 210,48 236,126" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
                <polygon points="196,86 207,89 199,93" fill="#6ee7b7" />
                <polygon points="224,86 213,89 221,93" fill="#6ee7b7" />
              </svg>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>{activeSector.earthLabel}</span>
                <span className="text-emerald-300 font-semibold">
                  {save.clearedSectorIds.length}/5 {isEn ? 'Sectors' : 'Sectoare'}
                </span>
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white leading-tight [text-wrap:balance]">
                {isEn ? activeSector.nameEn : activeSector.nameRo}
              </h1>
              <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                {isEn ? activeSector.subtitleEn : activeSector.subtitleRo}
              </p>
            </div>

            {/* Active 3-Hero Squad Display */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-sky-400" />
                  {isEn ? 'Active Strike Squad (Switch 1 · 2 · 3)' : 'Echipa Activă (Schimbă 1 · 2 · 3)'}
                </span>
                <span className="tabular-nums text-amber-300">
                  {isEn ? `Rank ${save.rankScore}/6000` : `Scor ${save.rankScore}/6000`}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {save.squadHeroIds.map((hid, idx) => {
                  const h = BATTLEWORLD_HEROES.find((hero) => hero.id === hid) || BATTLEWORLD_HEROES[0];
                  const lvl = save.heroLevels[hid] || 1;
                  return (
                    <div
                      key={hid}
                      className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{h.icon}</span>
                        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                          #{idx + 1} · Lv.{lvl}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white truncate">{h.codename}</div>
                      <div className="text-[10px] text-slate-400 truncate">{h.earth}</div>
                    </div>
                  );
                })}
              </div>

              {activeSynergies.length > 0 && (
                <div className="pt-1 space-y-1">
                  {activeSynergies.map((syn) => (
                    <div key={syn.id} className="text-xs text-slate-300 flex items-center gap-1.5">
                      <span>{syn.icon}</span>
                      <span className={`font-semibold ${syn.color}`}>
                        {isEn ? syn.nameEn : syn.nameRo}:
                      </span>
                      <span className="text-slate-400 truncate">{isEn ? syn.descEn : syn.descRo}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => startSectorRun(activeSector.id)}
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isEn ? 'Start Incursion' : 'Pornește Incursiunea'}</span>
            </button>

            <p className="text-xs text-slate-400 leading-relaxed">
              {isEn
                ? 'Move with WASD or Arrows · Switch heroes with 1/2/3 · Dash with Space · Trigger Ultimate with E · Use Tech Override [H] to shatter Doom Boss Shields.'
                : 'Mișcare WASD / Săgeți · Schimbă eroul cu 1/2/3 · Dash cu Space · Ultimată cu E · Folosește Tech Override [H] pentru a sparge scuturile Boșilor.'}
            </p>
          </section>

          {/* Right Hangar Tabs (Sectors | Hero Roster | Achievements) */}
          <section className="min-w-0 lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 overflow-x-auto max-w-full scrollbar-none">
              <button
                onClick={() => setHangarTab('sectors')}
                className={`flex-1 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  hangarTab === 'sectors' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isEn ? 'Battleworld Sectors' : 'Sectoare Battleworld'}
              </button>
              <button
                onClick={() => setHangarTab('squad')}
                className={`flex-1 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  hangarTab === 'squad' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isEn ? 'Multiverse Heroes' : 'Eroi & Upgrade-uri'}
              </button>
              <button
                onClick={() => setHangarTab('achievements')}
                className={`flex-1 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  hangarTab === 'achievements' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isEn ? 'Medals & Fair XP' : 'Medalii & Scor XP'}
              </button>
            </div>

            {hangarTab === 'sectors' && (
              <div className="space-y-2.5">
                {BATTLEWORLD_SECTORS.map((sec) => {
                  const prevSector = BATTLEWORLD_SECTORS.find((p) => p.index === sec.index - 1);
                  const unlocked =
                    sec.index === 1 || sec.isEndless || (prevSector ? save.clearedSectorIds.includes(prevSector.id) : true);
                  const cleared = save.clearedSectorIds.includes(sec.id);
                  const selected = selectedSectorId === sec.id;
                  const bestW = sec.isEndless ? save.bestEndlessWave : save.bestWaveBySector[sec.id] || 0;

                  return (
                    <div
                      key={sec.id}
                      className={`rounded-xl border p-3.5 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        selected
                          ? 'bg-slate-950 border-emerald-500/70'
                          : unlocked
                            ? 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                            : 'bg-slate-950/40 border-slate-800/60 opacity-60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                          <span>{sec.earthLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {sec.isEndless
                              ? isEn
                                ? `Record: Wave ${bestW}`
                                : `Record: Val ${bestW}`
                              : `${sec.wavesCount} ${isEn ? 'Waves' : 'Valuri'}`}
                          </span>
                          {cleared && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-400 font-semibold">
                                {isEn ? 'Sealed' : 'Securizat'}
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-white mt-0.5 truncate">
                          {isEn ? sec.nameEn : sec.nameRo}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">
                          {isEn ? `Boss: ${sec.bossNameEn}` : `Boss: ${sec.bossNameRo}`} · +{sec.rewardShards} Shards
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          disabled={!unlocked}
                          onClick={() => setSelectedSectorId(sec.id)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap disabled:cursor-not-allowed ${
                            selected
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                          }`}
                        >
                          {selected ? (isEn ? 'Selected' : 'Selectat') : unlocked ? (isEn ? 'Select' : 'Alege') : isEn ? 'Locked' : 'Blocat'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {hangarTab === 'squad' && (
              <div className="space-y-3">
                {/* H.E.R.B.I.E. Drone Upgrade Row */}
                <div className="rounded-xl border border-sky-500/30 bg-slate-950 p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-sky-300">
                      H.E.R.B.I.E. · Lv.{save.herbieLevel}/8
                    </div>
                    <div className="text-sm font-bold text-white">
                      {isEn ? 'Companion Drone & Tech Override Core' : 'Dronă Companion & Nucleu Tech Override'}
                    </div>
                    <div className="text-xs text-slate-400">
                      {isEn ? '+22% Drone damage per level + faster rift sweeps' : '+22% daune dronă per nivel'}
                    </div>
                  </div>
                  <button
                    disabled={save.herbieLevel >= 8 || save.shards < 70 + save.herbieLevel * 45}
                    onClick={handleUpgradeHerbie}
                    className="px-3.5 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-xs cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                  >
                    {save.herbieLevel >= 8
                      ? 'MAX'
                      : `${isEn ? 'Upgrade' : 'Upgrade'} (${70 + save.herbieLevel * 45})`}
                  </button>
                </div>

                {/* 6 Playable Heroes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BATTLEWORLD_HEROES.map((hero) => {
                    const unlocked = save.unlockedHeroIds.includes(hero.id);
                    const inSquad = save.squadHeroIds.includes(hero.id);
                    const lvl = save.heroLevels[hero.id] || 1;
                    const upgCost = 55 + lvl * 35;

                    return (
                      <div
                        key={hero.id}
                        className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 bg-slate-950 ${
                          inSquad ? 'border-emerald-500/70' : 'border-slate-800'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                            <span>{hero.earth}</span>
                            <span>{unlocked ? `Lv.${lvl}/10` : `${hero.unlockCost} Shards`}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xl">{hero.icon}</span>
                            <div>
                              <h4 className="text-sm font-bold text-white leading-tight">
                                {isEn ? hero.nameEn : hero.nameRo}
                              </h4>
                              <p className="text-[11px] text-slate-400">{isEn ? hero.roleEn : hero.roleRo}</p>
                            </div>
                          </div>
                          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                            {isEn ? hero.weaponEn : hero.weaponRo}
                          </p>
                          <p className="text-[11px] text-sky-300 mt-1">
                            TIC: {isEn ? hero.csConceptEn : hero.csConceptRo}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                          <button
                            disabled={!unlocked && save.shards < hero.unlockCost}
                            onClick={() => handleUnlockOrSelectHero(hero)}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-50 ${
                              inSquad
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : unlocked
                                  ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            }`}
                          >
                            {inSquad
                              ? isEn
                                ? 'In Squad'
                                : 'În Echipă'
                              : unlocked
                                ? isEn
                                  ? 'Equip'
                                  : 'Adaugă'
                                : `${isEn ? 'Unlock' : 'Deblochează'} (${hero.unlockCost})`}
                          </button>

                          {unlocked && (
                            <button
                              disabled={lvl >= 10 || save.shards < upgCost}
                              onClick={() => handleUpgradeHero(hero.id)}
                              className="py-2 px-3 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 disabled:opacity-40 text-sky-200 border border-sky-500/30 text-xs font-mono font-bold cursor-pointer whitespace-nowrap tabular-nums"
                            >
                              {lvl >= 10 ? 'MAX' : `+1 (${upgCost})`}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {hangarTab === 'achievements' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2 tabular-nums">
                  <span>
                    {isEn ? 'Leaderboard Cap' : 'Plafon Clasament'}:{' '}
                    <strong className="text-white">{save.rankScore} / 6000 pts</strong> →{' '}
                    <strong className="text-emerald-400">{fairXp} / 3000 XP</strong>
                  </span>
                  <span>
                    {isEn ? 'Bosses' : 'Boși'}: <strong className="text-white">{save.totalBossesDefeated}</strong> ·{' '}
                    {isEn ? 'Tech Overrides' : 'Tech Override'}:{' '}
                    <strong className="text-sky-300">{save.techOverridesSolved}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BATTLEWORLD_ACHIEVEMENTS.map((ach) => {
                    const done = save.unlockedAchievements.includes(ach.id);
                    return (
                      <div
                        key={ach.id}
                        className={`rounded-xl border p-3 flex items-start gap-3 ${
                          done ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-slate-950 border-slate-800 opacity-75'
                        }`}
                      >
                        <span className="text-xl shrink-0">{ach.icon}</span>
                        <div>
                          <div className="text-xs font-bold text-white">
                            {isEn ? ach.titleEn : ach.titleRo}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {isEn ? ach.descEn : ach.descRo}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </main>
      )}

      {/* ACTIVE COMBAT ARENA */}
      {(mode === 'PLAYING' || mode === 'PAUSED') && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-0.5 sm:px-6 py-2 sm:py-4 flex flex-col gap-3">
          {/* Tidy Top Arena HUD */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-white font-bold">
                {hud.hp}/{hud.maxHp} HP
                {hud.shield > 0 ? ` · ${hud.shield} SHD` : ''}
              </span>
              <span className="text-emerald-300 font-semibold">
                {isEn ? 'Stability' : 'Stabilitate'}: {hud.stability}%
              </span>
              <span className="text-sky-300 font-semibold">
                {isEn ? 'Wave' : 'Val'} {hud.wave}
                {hud.totalWaves < 900 ? `/${hud.totalWaves}` : ''}
              </span>
              <span className="text-amber-300">
                Lv.{hud.runLevel} · +{hud.runShards} Shards
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setAutoAim((v) => !v)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer whitespace-nowrap"
              >
                {autoAim ? (isEn ? 'Auto-Aim' : 'Țintire Auto') : isEn ? 'Mouse Aim' : 'Țintire Mouse'}
              </button>
              <button
                onClick={openTechOverrideChallenge}
                disabled={hud.overrideCooldownSec > 0}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold cursor-pointer whitespace-nowrap flex items-center gap-1"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>
                  {hud.overrideCooldownSec > 0
                    ? `Override (${hud.overrideCooldownSec}s)`
                    : 'Tech Override [H]'}
                </span>
              </button>
              <button
                onClick={() => {
                  const nextPaused = mode === 'PLAYING';
                  simRef.current.paused = nextPaused;
                  setMode(nextPaused ? 'PAUSED' : 'PLAYING');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold cursor-pointer flex items-center gap-1 whitespace-nowrap"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>{isEn ? 'Pause' : 'Pauză'}</span>
              </button>
            </div>
          </div>

          {/* Boss Health & Quantum Shield Strip (only shown when Boss is active) */}
          {hud.bossMaxHp > 0 && (
            <div className="bg-slate-900 border border-emerald-500/40 rounded-xl px-4 py-2 flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="font-bold text-amber-300">{hud.bossName}</span>
                <span className="text-slate-300">
                  {hud.bossHp}/{hud.bossMaxHp} HP
                  {hud.bossShield > 0
                    ? ` · ${isEn ? 'Shield' : 'Scut'}: ${hud.bossShield} (${isEn ? 'Press H for Tech Override' : 'Apasă H pentru Tech Override'})`
                    : ''}
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-rose-500 transition-all duration-75"
                  style={{ width: `${Math.max(0, (hud.bossHp / hud.bossMaxHp) * 100)}%` }}
                />
              </div>
              {hud.bossShield > 0 && (
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-75"
                    style={{ width: `${Math.max(0, (hud.bossShield / hud.bossMaxShield) * 100)}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Main 16:9 Canvas Stage */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                simRef.current.aimX = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
                simRef.current.aimY = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
              }}
              onPointerDown={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                simRef.current.aimX = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
                simRef.current.aimY = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
                simRef.current.pointerDown = true;
              }}
              onPointerUp={() => {
                simRef.current.pointerDown = false;
              }}
              className="w-full aspect-video block select-none touch-none cursor-crosshair"
            />

            {/* Level-Up Roguelite Tech Card Draft Modal */}
            {techDraftChoices && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 z-20">
                <div className="max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4">
                  <div className="text-center">
                    <div className="text-xs font-mono text-amber-300">
                      {isEn ? `SQUAD LEVEL ${hud.runLevel}` : `NIVEL ECHIPĂ ${hud.runLevel}`}
                    </div>
                    <h2 className="text-lg font-bold text-white mt-0.5">
                      {isEn ? 'Choose 1 Quantum Tech Upgrade' : 'Alege 1 Upgrade Tehnologic'}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {techDraftChoices.map((card) => (
                      <button
                        key={card.id}
                        onClick={() => pickTechCard(card)}
                        className={`text-left p-4 rounded-xl border bg-gradient-to-br ${card.color} hover:brightness-110 transition cursor-pointer flex flex-col justify-between gap-2`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                            <span className="text-2xl">{card.icon}</span>
                            <span>{card.csTag}</span>
                          </div>
                          <h3 className="text-sm font-bold text-white mt-2">
                            {isEn ? card.titleEn : card.titleRo}
                          </h3>
                          <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                            {isEn ? card.descEn : card.descRo}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-white pt-1">
                          {isEn ? 'Install Module →' : 'Instalează →'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* H.E.R.B.I.E. Tech Override CS/TIC Challenge Modal */}
            {activeTechChallenge && (
              <div className="absolute inset-0 bg-slate-950/88 backdrop-blur-sm flex items-center justify-center p-4 z-20">
                <div className="max-w-lg w-full bg-slate-900 border border-emerald-500/50 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
                    <span>H.E.R.B.I.E. TECH OVERRIDE</span>
                    <span>{isEn ? activeTechChallenge.topicEn : activeTechChallenge.topicRo}</span>
                  </div>

                  <p className="text-sm font-semibold text-white leading-relaxed">
                    {isEn ? activeTechChallenge.promptEn : activeTechChallenge.promptRo}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    {activeTechChallenge.options.map((opt, idx) => (
                      <button
                        key={opt}
                        disabled={challengeFeedback !== null}
                        onClick={() => handleAnswerTechChallenge(idx)}
                        className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition ${
                          challengeFeedback && idx === activeTechChallenge.correctIdx
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                            : challengeFeedback === 'wrong'
                              ? 'bg-slate-950 border-slate-800 text-slate-500'
                              : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {challengeFeedback && (
                    <p
                      className={`text-xs font-semibold ${
                        challengeFeedback === 'correct' ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {challengeFeedback === 'correct'
                        ? `+35 Shards · ${isEn ? activeTechChallenge.explanationEn : activeTechChallenge.explanationRo}`
                        : isEn
                          ? activeTechChallenge.explanationEn
                          : activeTechChallenge.explanationRo}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Pause Overlay */}
            {mode === 'PAUSED' && !techDraftChoices && !activeTechChallenge && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-20">
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full text-center space-y-4">
                  <h2 className="text-xl font-bold text-white">{isEn ? 'Paused' : 'Joc în Pauză'}</h2>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        simRef.current.paused = false;
                        setMode('PLAYING');
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
                    >
                      {isEn ? 'Resume' : 'Continuă'}
                    </button>
                    <button
                      onClick={() => startSectorRun(simRef.current.sector.id)}
                      className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm cursor-pointer"
                    >
                      {isEn ? 'Restart Sector' : 'Reîncepe Sectorul'}
                    </button>
                    <button
                      onClick={() => {
                        simRef.current.running = false;
                        setMode('TITLE_MENU');
                      }}
                      className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-sm cursor-pointer"
                    >
                      {isEn ? 'Return to Hangar' : 'Înapoi la Hangar'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Squad Dock & Mobile Touch Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Switchable 3-Hero Slots */}
            <div className="min-w-0 md:col-span-7 grid grid-cols-3 gap-1.5 sm:gap-2">
              {save.squadHeroIds.map((hid, idx) => {
                const h = BATTLEWORLD_HEROES.find((hero) => hero.id === hid) || BATTLEWORLD_HEROES[0];
                const isActive = hud.activeSlot === idx;
                return (
                  <button
                    key={hid}
                    onClick={() => switchHeroSlot(idx)}
                    className={`min-w-0 min-h-[52px] px-2 sm:px-3 py-2 rounded-xl border text-left flex items-center gap-1.5 sm:gap-2 cursor-pointer transition ${
                      isActive
                        ? 'bg-slate-800 border-emerald-400 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-lg sm:text-xl shrink-0">{h.icon}</span>
                    <div className="min-w-0">
                      <div className="text-[11px] sm:text-xs font-bold truncate">
                        [{idx + 1}] {h.codename}
                      </div>
                      <div className="text-[10px] font-mono truncate">{h.earth}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Action & Virtual Mobile Controls */}
            <div className="min-w-0 md:col-span-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
              {/* Compact Touch Directional Pad for Mobile/Tablets */}
              <div className="grid grid-cols-3 gap-1 shrink-0 sm:hidden" style={{ touchAction: 'none' }}>
                <div />
                <button
                  onPointerDown={() => (simRef.current.joyY = -1)}
                  onPointerUp={() => (simRef.current.joyY = 0)}
                  onPointerLeave={() => (simRef.current.joyY = 0)}
                  className="w-10 h-10 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center"
                >
                  ▲
                </button>
                <div />
                <button
                  onPointerDown={() => (simRef.current.joyX = -1)}
                  onPointerUp={() => (simRef.current.joyX = 0)}
                  onPointerLeave={() => (simRef.current.joyX = 0)}
                  className="w-10 h-10 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center"
                >
                  ◀
                </button>
                <button
                  onPointerDown={() => (simRef.current.joyY = 1)}
                  onPointerUp={() => (simRef.current.joyY = 0)}
                  onPointerLeave={() => (simRef.current.joyY = 0)}
                  className="w-10 h-10 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center"
                >
                  ▼
                </button>
                <button
                  onPointerDown={() => (simRef.current.joyX = 1)}
                  onPointerUp={() => (simRef.current.joyX = 0)}
                  onPointerLeave={() => (simRef.current.joyX = 0)}
                  className="w-10 h-10 rounded-lg bg-slate-800 text-white font-bold flex items-center justify-center"
                >
                  ▶
                </button>
              </div>

              <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={triggerDash}
                  disabled={hud.dashCooldownPct < 100}
                  className="flex-1 min-h-[46px] sm:min-h-[52px] px-2.5 sm:px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 disabled:opacity-50 border border-sky-400/40 text-sky-200 font-bold text-xs cursor-pointer sm:whitespace-nowrap tabular-nums"
                >
                  <Zap className="w-3.5 h-3.5 inline mr-1" />
                  Dash [Space] · {hud.dashCooldownPct}%
                </button>

                <button
                  onClick={triggerUltimate}
                  disabled={hud.ultCharge < 100}
                  className={`flex-1 min-h-[46px] sm:min-h-[52px] px-2.5 sm:px-3 py-2 rounded-xl font-bold text-xs cursor-pointer sm:whitespace-nowrap tabular-nums ${
                    hud.ultCharge >= 100
                      ? 'bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 shadow-lg'
                      : 'bg-slate-900 border border-slate-800 text-slate-400'
                  }`}
                >
                  <Swords className="w-3.5 h-3.5 inline mr-1" />
                  {isEn ? 'Ult [E]' : 'Ultimată [E]'} · {hud.ultCharge}%
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* VICTORY / GAME OVER SUMMARY */}
      {(mode === 'ROUND_SUMMARY' || mode === 'GAME_OVER') && (
        <main className="flex-1 max-w-2xl w-full mx-auto px-0.5 sm:px-4 py-6 sm:py-10 flex items-center justify-center">
          <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-3xl">
              {hud.isVictory ? <Trophy className="w-8 h-8 text-amber-400" /> : <Shield className="w-8 h-8 text-rose-400" />}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                {hud.isVictory
                  ? isEn
                    ? 'Incursion Sealed!'
                    : 'Incursiune Oprită!'
                  : isEn
                    ? 'Timeline Collapsed'
                    : 'Linie Temporală Colapsată'}
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {isEn ? activeSector.nameEn : activeSector.nameRo}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                <div className="text-slate-400">{isEn ? 'Wave' : 'Val'}</div>
                <div className="text-base font-bold text-white mt-0.5">{hud.wave}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                <div className="text-slate-400">{isEn ? 'Rifts Sealed' : 'Breșe Închise'}</div>
                <div className="text-base font-bold text-sky-300 mt-0.5">{hud.riftsSealed}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                <div className="text-slate-400">{isEn ? 'Shards Earned' : 'Shards Câștigate'}</div>
                <div className="text-base font-bold text-emerald-300 mt-0.5">+{hud.runShards}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                <div className="text-slate-400">{isEn ? 'Fair XP' : 'XP Clasament'}</div>
                <div className="text-base font-bold text-amber-300 mt-0.5">{fairXp}/3000</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => startSectorRun(activeSector.id)}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isEn ? 'Play Again' : 'Joacă din Nou'}</span>
              </button>
              <button
                onClick={handleCopyBattleReport}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {copiedBanner ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                <span>
                  {copiedBanner
                    ? isEn
                      ? 'Copied'
                      : 'Copiat'
                    : isEn
                      ? 'Share Report'
                      : 'Copiază Raport'}
                </span>
              </button>
              <button
                onClick={() => setMode('TITLE_MENU')}
                className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-sm cursor-pointer whitespace-nowrap"
              >
                {isEn ? 'Command Hangar' : 'Hangar Eroi'}
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
