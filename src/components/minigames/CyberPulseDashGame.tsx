import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Cloud,
  Flag,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  getActiveStudent,
  loadBestCyberPulseDashSave,
  saveCyberPulseDashProgress,
} from '../../lib/studentAuthService';
import {
  computeCyberPulseDashRankScore,
  createInitialCyberPulseDashSave,
  DASH_CANVAS_H,
  DASH_CANVAS_W,
  DASH_CEILING_Y,
  DASH_GROUND_Y,
  DASH_LEVELS,
  DASH_PLAYER_SIZE,
  DASH_SKINS,
  DASH_TRAILS,
  DashLevelDef,
  DashSkinDef,
  DashTrailDef,
  DashVehicleMode,
  DashWorldObject,
  generateEndlessChunk,
} from '../../data/cyberPulseDashData';
import { CyberPulseDashCloudSave } from '../../types';

interface CyberPulseDashGameProps {
  studentName?: string;
  studentAvatar?: string;
  onBack: () => void;
}

type ScreenState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'LEVEL_COMPLETE' | 'GAME_OVER';
type MenuTab = 'levels' | 'garage';

interface PracticeCheckpoint {
  x: number;
  y: number;
  vy: number;
  mode: DashVehicleMode;
  gravDir: 1 | -1;
  speedMult: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface FloatingBanner {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
  life: number;
  maxLife: number;
}

interface DashAudioEngine {
  ctx: AudioContext | null;
  ensure: () => AudioContext | null;
  playBeatStep: (step: number, mode: DashVehicleMode, baseFreq: number) => void;
  playJump: () => void;
  playOrb: () => void;
  playPortal: () => void;
  playCoin: () => void;
  playBoolRight: () => void;
  playCrash: () => void;
  playVictory: () => void;
}

function createDashAudio(): DashAudioEngine {
  const engine: DashAudioEngine = {
    ctx: null,
    ensure() {
      if (typeof window === 'undefined') return null;
      if (!engine.ctx) {
        const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (Ctor) engine.ctx = new Ctor();
      }
      if (engine.ctx && engine.ctx.state === 'suspended') {
        void engine.ctx.resume().catch(() => {});
      }
      return engine.ctx;
    },
    playBeatStep(step, mode, baseFreq) {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const isKick = step % 4 === 0;
      const isHat = step % 2 === 1;

      if (isKick) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      }

      if (isHat) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(920 + (step % 3) * 180, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      }

      const scale = [1, 1.125, 1.25, 1.5, 1.667, 1.5, 1.25, 1.125];
      const noteFreq = baseFreq * scale[step % scale.length] * (mode === 'wave' ? 1.5 : mode === 'ship' ? 1.25 : 1);
      const lead = ctx.createOscillator();
      const leadGain = ctx.createGain();
      lead.type = step % 4 === 2 ? 'sawtooth' : 'square';
      lead.frequency.setValueAtTime(noteFreq, now);
      leadGain.gain.setValueAtTime(0.032, now);
      leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      lead.connect(leadGain);
      leadGain.connect(ctx.destination);
      lead.start(now);
      lead.stop(now + 0.12);
    },
    playJump() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    },
    playOrb() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.125);
    },
    playPortal() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    },
    playCoin() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [660, 990].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.1, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.15);
      });
    },
    playBoolRight() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523, 659, 784].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.09, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.13);
      });
    },
    playCrash() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.24);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    },
    playVictory() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523, 659, 784, 1046].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.11, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.26);
      });
    },
  };
  return engine;
}

export const CyberPulseDashGame: React.FC<CyberPulseDashGameProps> = ({
  studentName,
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const activeStudent = getActiveStudent();

  const [persistentSave, setPersistentSave] = useState<CyberPulseDashCloudSave>(() => {
    return loadBestCyberPulseDashSave() || createInitialCyberPulseDashSave();
  });

  const [screen, setScreen] = useState<ScreenState>('TITLE_MENU');
  const [menuTab, setMenuTab] = useState<MenuTab>('levels');
  const [selectedLevelId, setSelectedLevelId] = useState<string>(DASH_LEVELS[0].id);
  const [isEndless, setIsEndless] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);
  const [autoRetry, setAutoRetry] = useState(false);
  const [muted, setMuted] = useState(false);
  const [coverBroken, setCoverBroken] = useState(false);

  // HUD live snapshots
  const [hudPercent, setHudPercent] = useState(0);
  const [hudMeters, setHudMeters] = useState(0);
  const [hudAttempt, setHudAttempt] = useState(1);
  const [hudMode, setHudMode] = useState<DashVehicleMode>('cube');
  const [hudShieldSec, setHudShieldSec] = useState(0);
  const [hudCheckpoints, setHudCheckpoints] = useState(0);
  const [hudRunCoins, setHudRunCoins] = useState<number[]>([]);
  const [hudRunBits, setHudRunBits] = useState(0);
  const [hudNewBest, setHudNewBest] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<DashAudioEngine | null>(null);
  if (!audioRef.current) audioRef.current = createDashAudio();

  const persistentSaveRef = useRef(persistentSave);
  persistentSaveRef.current = persistentSave;

  const selectedLevel: DashLevelDef = useMemo(
    () => DASH_LEVELS.find((l) => l.id === selectedLevelId) || DASH_LEVELS[0],
    [selectedLevelId]
  );

  const equippedSkin: DashSkinDef = useMemo(
    () => DASH_SKINS.find((s) => s.id === persistentSave.equippedSkin) || DASH_SKINS[0],
    [persistentSave.equippedSkin]
  );

  const equippedTrail: DashTrailDef = useMemo(
    () => DASH_TRAILS.find((t) => t.id === persistentSave.equippedTrail) || DASH_TRAILS[0],
    [persistentSave.equippedTrail]
  );

  // Mutable simulation ref for 60fps Canvas loop
  const simRef = useRef({
    running: false,
    paused: false,
    isEndless: false,
    practice: false,
    level: DASH_LEVELS[0],
    objects: [] as DashWorldObject[],
    endlessNextX: 500,
    endlessChunkIdx: 0,
    playerX: 120,
    playerY: DASH_GROUND_Y - DASH_PLAYER_SIZE,
    vy: 0,
    rotDeg: 0,
    mode: 'cube' as DashVehicleMode,
    gravDir: 1 as 1 | -1,
    speedMult: 1,
    onGround: true,
    coyoteTimer: 0,
    jumpBuffer: 0,
    holdingInput: false,
    justPressedInput: false,
    shieldTimer: 0,
    shakeTimer: 0,
    flashTimer: 0,
    attempt: 1,
    jumpsInRun: 0,
    gatesSolvedInRun: 0,
    runBits: 0,
    runCoins: [] as number[],
    usedIds: new Set<string>(),
    checkpoints: [] as PracticeCheckpoint[],
    lastAutoCpPercent: 0,
    trailPoints: [] as Array<{ x: number; y: number; color: string }>,
    particles: [] as Particle[],
    banners: [] as FloatingBanner[],
    bannerSeq: 0,
    elapsedTime: 0,
    beatAccum: 0,
    beatStep: 0,
    beatPulse: 0,
  });

  const persistProgress = useCallback(
    (patch: Partial<CyberPulseDashCloudSave>, forceCloud = false) => {
      const cur = persistentSaveRef.current;
      const next: CyberPulseDashCloudSave = {
        ...cur,
        ...patch,
        lastSavedAt: Date.now(),
      };
      next.rankScore = Math.min(6000, Math.max(cur.rankScore || 0, computeCyberPulseDashRankScore(next)));
      persistentSaveRef.current = next;
      setPersistentSave(next);
      void saveCyberPulseDashProgress(next, { forceCloud });
    },
    []
  );

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 14) => {
    const sim = simRef.current;
    for (let i = 0; i < count; i += 1) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 80 + Math.random() * 240;
      sim.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
      });
    }
  }, []);

  const addBanner = useCallback((text: string, x: number, y: number, color: string) => {
    const sim = simRef.current;
    sim.bannerSeq += 1;
    sim.banners.push({
      id: sim.bannerSeq,
      text,
      x,
      y,
      color,
      life: 1.25,
      maxLife: 1.25,
    });
  }, []);

  const resetPlayerToStart = useCallback(
    (levelDef: DashLevelDef, endlessMode: boolean, practiceFlag: boolean, incrementAttempt: boolean) => {
      const sim = simRef.current;
      sim.isEndless = endlessMode;
      sim.practice = practiceFlag;
      sim.level = levelDef;

      if (endlessMode) {
        const initialObjs: DashWorldObject[] = [];
        let cursor = 560;
        for (let c = 0; c < 4; c += 1) {
          const gen = generateEndlessChunk(cursor, c);
          initialObjs.push(...gen.objects);
          cursor = gen.endX;
        }
        sim.objects = initialObjs;
        sim.endlessNextX = cursor;
        sim.endlessChunkIdx = 4;
      } else {
        sim.objects = levelDef.objects.map((o) => ({ ...o }));
      }

      const cp = practiceFlag && sim.checkpoints.length > 0 ? sim.checkpoints[sim.checkpoints.length - 1] : null;
      if (cp) {
        sim.playerX = cp.x;
        sim.playerY = cp.y;
        sim.vy = cp.vy;
        sim.mode = cp.mode;
        sim.gravDir = cp.gravDir;
        sim.speedMult = cp.speedMult;
      } else {
        sim.playerX = 120;
        sim.playerY = DASH_GROUND_Y - DASH_PLAYER_SIZE;
        sim.vy = 0;
        sim.mode = 'cube';
        sim.gravDir = 1;
        sim.speedMult = 1;
        sim.lastAutoCpPercent = 0;
      }

      sim.rotDeg = 0;
      sim.onGround = true;
      sim.coyoteTimer = 0.08;
      sim.jumpBuffer = 0;
      sim.holdingInput = false;
      sim.justPressedInput = false;
      sim.shieldTimer = cp ? 1.0 : 0;
      sim.flashTimer = 0.25;
      sim.trailPoints = [];
      sim.particles = [];
      sim.banners = [];
      sim.usedIds = new Set<string>();
      if (!cp) {
        sim.runCoins = [];
        sim.runBits = 0;
        sim.gatesSolvedInRun = 0;
      }
      if (incrementAttempt) {
        sim.attempt += 1;
      }

      setHudAttempt(sim.attempt);
      setHudMode(sim.mode);
      setHudShieldSec(sim.shieldTimer);
      setHudRunCoins([...sim.runCoins]);
      setHudRunBits(sim.runBits);
      setHudCheckpoints(sim.checkpoints.length);
    },
    []
  );

  const startRun = useCallback(
    (levelDef: DashLevelDef, endlessMode: boolean, practiceFlag: boolean) => {
      const sim = simRef.current;
      sim.attempt = 1;
      sim.checkpoints = [];
      sim.running = true;
      sim.paused = false;
      setIsEndless(endlessMode);
      setPracticeMode(practiceFlag);
      setHudNewBest(false);
      setHudPercent(0);
      setHudMeters(0);
      resetPlayerToStart(levelDef, endlessMode, practiceFlag, false);
      setScreen('PLAYING');
      if (!muted) audioRef.current?.ensure();
    },
    [muted, resetPlayerToStart]
  );

  const dropCheckpoint = useCallback(() => {
    const sim = simRef.current;
    if (!sim.running || !sim.practice) return;
    sim.checkpoints.push({
      x: Math.max(120, sim.playerX),
      y: sim.playerY,
      vy: 0,
      mode: sim.mode,
      gravDir: sim.gravDir,
      speedMult: sim.speedMult,
    });
    if (sim.checkpoints.length > 15) sim.checkpoints.shift();
    setHudCheckpoints(sim.checkpoints.length);
    addBanner('CHECKPOINT', sim.playerX, sim.playerY - 24, '#34d399');
    if (!muted) audioRef.current?.playCoin();
  }, [addBanner, muted]);

  const removeLastCheckpoint = useCallback(() => {
    const sim = simRef.current;
    if (!sim.practice || sim.checkpoints.length === 0) return;
    sim.checkpoints.pop();
    setHudCheckpoints(sim.checkpoints.length);
  }, []);

  const commitRunMetrics = useCallback(
    (cleared: boolean) => {
      const sim = simRef.current;
      const cur = persistentSaveRef.current;
      const nextBestPct = { ...cur.bestPercentByLevel };
      const nextCleared = [...cur.clearedLevelIds];
      const nextCoins = { ...cur.coinsByLevel };

      let isNewRecord = false;
      let endlessBest = cur.bestEndlessMeters;

      if (sim.isEndless) {
        const meters = Math.floor(Math.max(0, sim.playerX - 120) / 28);
        if (meters > endlessBest) {
          endlessBest = meters;
          isNewRecord = true;
        }
      } else {
        const pct = cleared
          ? 100
          : Math.min(99, Math.max(0, Math.round(((sim.playerX - 120) / (sim.level.lengthPx - 120)) * 100)));
        if (!sim.practice) {
          if (pct > (nextBestPct[sim.level.id] || 0)) {
            nextBestPct[sim.level.id] = pct;
            isNewRecord = true;
          }
          if (cleared && !nextCleared.includes(sim.level.id)) {
            nextCleared.push(sim.level.id);
            isNewRecord = true;
          }
          if (sim.runCoins.length > 0) {
            nextCoins[sim.level.id] = Array.from(new Set([...(nextCoins[sim.level.id] || []), ...sim.runCoins]));
          }
        }
      }

      const earnedBits = sim.runBits + (cleared ? (sim.practice ? 40 : 180) : Math.max(5, Math.floor(sim.playerX / 300)));
      if (isNewRecord) setHudNewBest(true);

      persistProgress(
        {
          bestPercentByLevel: nextBestPct,
          clearedLevelIds: nextCleared,
          coinsByLevel: nextCoins,
          totalAttempts: cur.totalAttempts + 1,
          totalJumps: cur.totalJumps + sim.jumpsInRun,
          boolGatesSolved: cur.boolGatesSolved + sim.gatesSolvedInRun,
          bestEndlessMeters: endlessBest,
          bits: cur.bits + earnedBits,
        },
        cleared || isNewRecord
      );
      sim.jumpsInRun = 0;
      sim.gatesSolvedInRun = 0;
    },
    [persistProgress]
  );

  // Input handlers
  const handlePressDown = useCallback(() => {
    const sim = simRef.current;
    if (screen !== 'PLAYING' || sim.paused) return;
    if (!sim.holdingInput) {
      sim.justPressedInput = true;
      sim.jumpBuffer = 0.1;
    }
    sim.holdingInput = true;
  }, [screen]);

  const handlePressUp = useCallback(() => {
    simRef.current.holdingInput = false;
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (screen === 'PLAYING') {
          e.preventDefault();
          handlePressDown();
        } else if (screen === 'GAME_OVER') {
          e.preventDefault();
          resetPlayerToStart(simRef.current.level, simRef.current.isEndless, simRef.current.practice, true);
          simRef.current.running = true;
          simRef.current.paused = false;
          setScreen('PLAYING');
        }
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        if (screen === 'PLAYING') {
          simRef.current.paused = true;
          setScreen('PAUSED');
        } else if (screen === 'PAUSED') {
          simRef.current.paused = false;
          setScreen('PLAYING');
        }
      } else if (e.code === 'KeyC' && screen === 'PLAYING' && simRef.current.practice) {
        e.preventDefault();
        dropCheckpoint();
      } else if (e.code === 'KeyX' && screen === 'PLAYING' && simRef.current.practice) {
        e.preventDefault();
        removeLastCheckpoint();
      } else if (e.code === 'KeyR' && (screen === 'PLAYING' || screen === 'GAME_OVER' || screen === 'PAUSED')) {
        e.preventDefault();
        resetPlayerToStart(simRef.current.level, simRef.current.isEndless, simRef.current.practice, true);
        simRef.current.running = true;
        simRef.current.paused = false;
        setScreen('PLAYING');
      } else if (e.code === 'KeyM') {
        setMuted((m) => !m);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        handlePressUp();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [dropCheckpoint, handlePressDown, handlePressUp, removeLastCheckpoint, resetPlayerToStart, screen]);

  // Main 60fps simulation & render loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const stepSimulation = (dt: number) => {
      const sim = simRef.current;
      if (!sim.running || sim.paused) return;

      sim.elapsedTime += dt;
      if (sim.shieldTimer > 0) sim.shieldTimer = Math.max(0, sim.shieldTimer - dt);
      if (sim.shakeTimer > 0) sim.shakeTimer = Math.max(0, sim.shakeTimer - dt);
      if (sim.flashTimer > 0) sim.flashTimer = Math.max(0, sim.flashTimer - dt);

      // Beat clock
      const stepSec = 60 / sim.level.bpm / 2; // eighth-note pulse
      sim.beatAccum += dt;
      if (sim.beatAccum >= stepSec) {
        sim.beatAccum -= stepSec;
        sim.beatStep += 1;
        sim.beatPulse = 1;
        if (!muted) {
          const baseFreq = 110 + sim.level.index * 18;
          audioRef.current?.playBeatStep(sim.beatStep, sim.mode, baseFreq);
        }
      }
      sim.beatPulse = Math.max(0, sim.beatPulse - dt * 4.5);

      // Endless procedural chunk append
      if (sim.isEndless && sim.playerX + 1800 > sim.endlessNextX) {
        const gen = generateEndlessChunk(sim.endlessNextX, sim.endlessChunkIdx);
        sim.objects.push(...gen.objects);
        sim.endlessNextX = gen.endX;
        sim.endlessChunkIdx += 1;
        // Prune far behind objects
        const cutoff = sim.playerX - 600;
        if (sim.objects.length > 90) {
          sim.objects = sim.objects.filter((o) => o.x + o.w > cutoff);
        }
      }

      const endlessBoost = sim.isEndless ? Math.min(1.55, 1 + sim.playerX / 18000) : 1;
      const moveSpeed = sim.level.baseSpeed * sim.speedMult * endlessBoost;
      sim.playerX += moveSpeed * dt;

      // Mode physics
      if (sim.coyoteTimer > 0) sim.coyoteTimer -= dt;
      if (sim.jumpBuffer > 0) sim.jumpBuffer -= dt;

      if (sim.mode === 'cube') {
        const gravity = 2150 * sim.gravDir;
        sim.vy += gravity * dt;
        sim.vy = Math.max(-950, Math.min(950, sim.vy));
        sim.playerY += sim.vy * dt;

        if ((sim.jumpBuffer > 0 || sim.holdingInput) && (sim.onGround || sim.coyoteTimer > 0)) {
          sim.vy = -660 * sim.gravDir;
          sim.onGround = false;
          sim.coyoteTimer = 0;
          sim.jumpBuffer = 0;
          sim.jumpsInRun += 1;
          if (!muted) audioRef.current?.playJump();
          spawnBurst(sim.playerX + 6, sim.playerY + (sim.gravDir === 1 ? DASH_PLAYER_SIZE : 0), equippedTrail.colorA, 6);
        }

        if (!sim.onGround) {
          sim.rotDeg += 340 * sim.gravDir * dt;
        } else {
          sim.rotDeg = Math.round(sim.rotDeg / 90) * 90;
        }
      } else if (sim.mode === 'ship') {
        const accel = sim.holdingInput ? -1420 * sim.gravDir : 1140 * sim.gravDir;
        sim.vy += accel * dt;
        sim.vy = Math.max(-420, Math.min(420, sim.vy));
        sim.playerY += sim.vy * dt;
        sim.rotDeg = (sim.vy / 420) * 28;
      } else if (sim.mode === 'wave') {
        const waveVy = (sim.holdingInput ? -1 : 1) * moveSpeed * 0.92 * sim.gravDir;
        sim.vy = waveVy;
        sim.playerY += sim.vy * dt;
        sim.rotDeg = (sim.vy >= 0 ? 1 : -1) * 35;
      } else if (sim.mode === 'ufo') {
        const gravity = 1650 * sim.gravDir;
        sim.vy += gravity * dt;
        if (sim.justPressedInput) {
          sim.vy = -475 * sim.gravDir;
          sim.jumpsInRun += 1;
          if (!muted) audioRef.current?.playJump();
          spawnBurst(sim.playerX + 10, sim.playerY + DASH_PLAYER_SIZE / 2, equippedTrail.colorA, 7);
        }
        sim.vy = Math.max(-620, Math.min(620, sim.vy));
        sim.playerY += sim.vy * dt;
        sim.rotDeg = Math.max(-22, Math.min(22, (sim.vy / 520) * 20));
      }

      // Ground & ceiling boundaries
      sim.onGround = false;
      if (sim.playerY + DASH_PLAYER_SIZE >= DASH_GROUND_Y) {
        sim.playerY = DASH_GROUND_Y - DASH_PLAYER_SIZE;
        if (sim.gravDir === 1) {
          sim.vy = 0;
          sim.onGround = true;
          sim.coyoteTimer = 0.085;
        } else if (sim.mode === 'cube') {
          sim.vy = 0;
          sim.onGround = false;
        } else {
          sim.vy = 0;
        }
      }
      if (sim.playerY <= DASH_CEILING_Y) {
        sim.playerY = DASH_CEILING_Y;
        if (sim.gravDir === -1) {
          sim.vy = 0;
          sim.onGround = true;
          sim.coyoteTimer = 0.085;
        } else {
          sim.vy = 0;
        }
      }

      // Trail sampling
      sim.trailPoints.push({
        x: sim.playerX + DASH_PLAYER_SIZE * 0.25,
        y: sim.playerY + DASH_PLAYER_SIZE * 0.5,
        color: sim.shieldTimer > 0 ? '#34d399' : equippedTrail.colorA,
      });
      if (sim.trailPoints.length > 34) sim.trailPoints.shift();

      // Player hitbox (slightly forgiving inner hitbox for crisp fair arcade feel)
      const px = sim.playerX + 5;
      const py = sim.playerY + 5;
      const pw = DASH_PLAYER_SIZE - 10;
      const ph = DASH_PLAYER_SIZE - 10;

      const triggerDeath = () => {
        if (sim.shieldTimer > 0) {
          sim.shieldTimer = 0;
          sim.shakeTimer = 0.22;
          sim.flashTimer = 0.2;
          addBanner(isEn ? 'SHIELD ABSORBED!' : 'SCUT ACTIVAT!', sim.playerX, sim.playerY - 24, '#34d399');
          spawnBurst(sim.playerX + 16, sim.playerY + 16, '#34d399', 18);
          if (!muted) audioRef.current?.playOrb();
          return;
        }
        sim.shakeTimer = 0.3;
        spawnBurst(sim.playerX + 16, sim.playerY + 16, '#f43f5e', 24);
        if (!muted) audioRef.current?.playCrash();
        commitRunMetrics(false);

        if (sim.practice || autoRetry) {
          resetPlayerToStart(sim.level, sim.isEndless, sim.practice, true);
        } else {
          sim.running = false;
          setScreen('GAME_OVER');
        }
      };

      // Object interactions & collisions
      for (const obj of sim.objects) {
        if (obj.x + obj.w < sim.playerX - 60 || obj.x > sim.playerX + 180) continue;

        let oy = obj.y;
        if (obj.type === 'moving_block' && obj.moveAmpY && obj.moveSpeed) {
          oy = obj.y + Math.sin(sim.elapsedTime * obj.moveSpeed) * obj.moveAmpY;
        }

        const hit = px < obj.x + obj.w && px + pw > obj.x && py < oy + obj.h && py + ph > oy;
        if (!hit) continue;

        if (obj.type === 'spike' || obj.type === 'spike_down') {
          // Forgiving inner triangle hitbox
          const sx = obj.x + 8;
          const sw = obj.w - 16;
          const sy = oy + 8;
          const sh = obj.h - 10;
          if (px < sx + sw && px + pw > sx && py < sy + sh && py + ph > sy) {
            triggerDeath();
            return;
          }
        } else if (obj.type === 'saw') {
          const cx = obj.x + obj.w / 2;
          const cy = oy + obj.h / 2;
          const pcx = sim.playerX + DASH_PLAYER_SIZE / 2;
          const pcy = sim.playerY + DASH_PLAYER_SIZE / 2;
          const dist = Math.hypot(cx - pcx, cy - pcy);
          if (dist < obj.w * 0.4 + 10) {
            triggerDeath();
            return;
          }
        } else if (obj.type === 'block' || obj.type === 'moving_block') {
          // Safe landing on top (normal gravity) or bottom (inverted gravity)
          const landingNormal =
            sim.gravDir === 1 && sim.vy >= -40 && sim.playerY + DASH_PLAYER_SIZE - sim.vy * dt <= oy + 16;
          const landingInverted =
            sim.gravDir === -1 && sim.vy <= 40 && sim.playerY - sim.vy * dt >= oy + obj.h - 16;

          if (landingNormal) {
            sim.playerY = oy - DASH_PLAYER_SIZE;
            sim.vy = 0;
            sim.onGround = true;
            sim.coyoteTimer = 0.085;
          } else if (landingInverted) {
            sim.playerY = oy + obj.h;
            sim.vy = 0;
            sim.onGround = true;
            sim.coyoteTimer = 0.085;
          } else if (sim.mode === 'wave') {
            triggerDeath();
            return;
          } else {
            triggerDeath();
            return;
          }
        } else if (obj.type === 'pad_yellow' && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          sim.vy = -820 * sim.gravDir;
          sim.onGround = false;
          if (!muted) audioRef.current?.playOrb();
          spawnBurst(obj.x + 20, oy, '#fbbf24', 10);
        } else if (obj.type === 'pad_gravity' && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          sim.gravDir = (sim.gravDir === 1 ? -1 : 1) as 1 | -1;
          sim.vy = -500 * sim.gravDir;
          if (!muted) audioRef.current?.playPortal();
          spawnBurst(obj.x + 20, oy, '#22d3ee', 12);
        } else if (obj.type === 'orb_yellow' && (sim.justPressedInput || sim.jumpBuffer > 0) && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          sim.vy = -690 * sim.gravDir;
          sim.jumpBuffer = 0;
          sim.jumpsInRun += 1;
          if (!muted) audioRef.current?.playOrb();
          spawnBurst(obj.x + 18, oy + 18, '#fbbf24', 12);
        } else if (obj.type === 'orb_gravity' && (sim.justPressedInput || sim.jumpBuffer > 0) && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          sim.gravDir = (sim.gravDir === 1 ? -1 : 1) as 1 | -1;
          sim.vy = -520 * sim.gravDir;
          sim.jumpBuffer = 0;
          sim.jumpsInRun += 1;
          if (!muted) audioRef.current?.playPortal();
          spawnBurst(obj.x + 18, oy + 18, '#e879f9', 14);
        } else if (obj.type.startsWith('portal_') && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          if (obj.type === 'portal_cube') sim.mode = 'cube';
          else if (obj.type === 'portal_ship') sim.mode = 'ship';
          else if (obj.type === 'portal_wave') sim.mode = 'wave';
          else if (obj.type === 'portal_ufo') sim.mode = 'ufo';
          else if (obj.type === 'portal_gravity_flip') sim.gravDir = -1;
          else if (obj.type === 'portal_gravity_norm') sim.gravDir = 1;
          else if (obj.type === 'portal_speed_1x') sim.speedMult = 1;
          else if (obj.type === 'portal_speed_fast') sim.speedMult = 1.32;
          else if (obj.type === 'portal_speed_hyper') sim.speedMult = 1.56;
          setHudMode(sim.mode);
          sim.flashTimer = 0.16;
          if (!muted) audioRef.current?.playPortal();
          spawnBurst(obj.x + 18, sim.playerY + 16, '#38bdf8', 16);
        } else if (obj.type === 'coin' && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          const idx = obj.coinIndex ?? 0;
          if (!sim.runCoins.includes(idx)) sim.runCoins.push(idx);
          sim.runBits += 120;
          setHudRunCoins([...sim.runCoins]);
          setHudRunBits(sim.runBits);
          addBanner('+120 BITS · COIN!', obj.x, oy - 14, '#fbbf24');
          if (!muted) audioRef.current?.playCoin();
          spawnBurst(obj.x + 16, oy + 16, '#fbbf24', 18);
        } else if (obj.type === 'bool_gate' && obj.boolChallenge && !sim.usedIds.has(obj.id)) {
          sim.usedIds.add(obj.id);
          const midY = (DASH_CEILING_Y + DASH_GROUND_Y) / 2;
          const chosenLane: 'top' | 'bottom' = sim.playerY + DASH_PLAYER_SIZE / 2 < midY ? 'top' : 'bottom';
          if (chosenLane === obj.boolChallenge.correctLane) {
            sim.gatesSolvedInRun += 1;
            sim.runBits += 150;
            sim.shieldTimer = 3.5;
            setHudRunBits(sim.runBits);
            setHudShieldSec(3.5);
            addBanner('+150 BITS + SHIELD!', obj.x, sim.playerY - 20, '#34d399');
            if (!muted) audioRef.current?.playBoolRight();
            spawnBurst(sim.playerX + 16, sim.playerY + 16, '#34d399', 16);
          } else {
            addBanner(isEn ? obj.boolChallenge.explainEn : obj.boolChallenge.explainRo, obj.x, sim.playerY - 20, '#fb7185');
          }
        } else if (obj.type === 'finish' && !sim.isEndless) {
          sim.running = false;
          if (!muted) audioRef.current?.playVictory();
          commitRunMetrics(true);
          setHudPercent(100);
          setScreen('LEVEL_COMPLETE');
          return;
        }
      }

      sim.justPressedInput = false;

      // Auto checkpoint every 15% in Practice Mode
      if (sim.practice && !sim.isEndless) {
        const pct = Math.min(99, Math.max(0, Math.round(((sim.playerX - 120) / (sim.level.lengthPx - 120)) * 100)));
        if (pct >= sim.lastAutoCpPercent + 15 && sim.onGround) {
          sim.lastAutoCpPercent = pct;
          sim.checkpoints.push({
            x: sim.playerX,
            y: sim.playerY,
            vy: 0,
            mode: sim.mode,
            gravDir: sim.gravDir,
            speedMult: sim.speedMult,
          });
          setHudCheckpoints(sim.checkpoints.length);
        }
      }

      // Particles & floating banners update
      sim.particles = sim.particles.filter((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        return p.life > 0;
      });
      sim.banners = sim.banners.filter((b) => {
        b.y -= 32 * dt;
        b.life -= dt;
        return b.life > 0;
      });

      // Throttled HUD sync
      if (sim.isEndless) {
        setHudMeters(Math.floor(Math.max(0, sim.playerX - 120) / 28));
      } else {
        const pct = Math.min(99, Math.max(0, Math.round(((sim.playerX - 120) / (sim.level.lengthPx - 120)) * 100)));
        setHudPercent(pct);
      }
      setHudShieldSec(sim.shieldTimer);
    };

    const drawCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const sim = simRef.current;
      const lvl = sim.level;

      ctx.save();
      if (sim.shakeTimer > 0) {
        const amp = sim.shakeTimer * 24;
        ctx.translate((Math.random() - 0.5) * amp, (Math.random() - 0.5) * amp);
      }

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, DASH_CANVAS_H);
      bgGrad.addColorStop(0, lvl.bgTopHex);
      bgGrad.addColorStop(1, lvl.bgBottomHex);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, DASH_CANVAS_W, DASH_CANVAS_H);

      const camX = sim.playerX - 210;

      // Beat-synced parallax cyber grid
      ctx.strokeStyle = lvl.gridHex;
      ctx.lineWidth = 1 + sim.beatPulse * 1.1;
      const gridStep = 64;
      const offsetX = -(camX * 0.45) % gridStep;
      for (let gx = offsetX; gx < DASH_CANVAS_W; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, DASH_CEILING_Y);
        ctx.lineTo(gx, DASH_GROUND_Y);
        ctx.stroke();
      }
      for (let gy = DASH_CEILING_Y; gy <= DASH_GROUND_Y; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(DASH_CANVAS_W, gy);
        ctx.stroke();
      }

      // Beat-reactive center pulse ring
      ctx.save();
      ctx.globalAlpha = 0.08 + sim.beatPulse * 0.14;
      ctx.strokeStyle = lvl.accentHex;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(DASH_CANVAS_W * 0.65, DASH_CANVAS_H * 0.48, 70 + sim.beatPulse * 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Ceiling & Ground neon rails
      ctx.fillStyle = '#050914';
      ctx.fillRect(0, 0, DASH_CANVAS_W, DASH_CEILING_Y);
      ctx.fillRect(0, DASH_GROUND_Y, DASH_CANVAS_W, DASH_CANVAS_H - DASH_GROUND_Y);

      ctx.strokeStyle = lvl.accentHex;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, DASH_CEILING_Y);
      ctx.lineTo(DASH_CANVAS_W, DASH_CEILING_Y);
      ctx.moveTo(0, DASH_GROUND_Y);
      ctx.lineTo(DASH_CANVAS_W, DASH_GROUND_Y);
      ctx.stroke();

      // Checkpoints flags in world
      for (const cp of sim.checkpoints) {
        const sx = cp.x - camX;
        if (sx < -40 || sx > DASH_CANVAS_W + 40) continue;
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.moveTo(sx, cp.y - 10);
        ctx.lineTo(sx + 10, cp.y + 6);
        ctx.lineTo(sx, cp.y + 22);
        ctx.lineTo(sx - 10, cp.y + 6);
        ctx.closePath();
        ctx.fill();
      }

      // World objects
      for (const obj of sim.objects) {
        const sx = obj.x - camX;
        if (sx + obj.w < -60 || sx > DASH_CANVAS_W + 80) continue;
        let oy = obj.y;
        if (obj.type === 'moving_block' && obj.moveAmpY && obj.moveSpeed) {
          oy = obj.y + Math.sin(sim.elapsedTime * obj.moveSpeed) * obj.moveAmpY;
        }

        if (obj.type === 'spike') {
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx + obj.w / 2, oy);
          ctx.lineTo(sx + obj.w, oy + obj.h);
          ctx.lineTo(sx, oy + obj.h);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (obj.type === 'spike_down') {
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx, oy);
          ctx.lineTo(sx + obj.w, oy);
          ctx.lineTo(sx + obj.w / 2, oy + obj.h);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (obj.type === 'block' || obj.type === 'moving_block') {
          ctx.fillStyle = obj.type === 'moving_block' ? '#1e1b4b' : '#0b1326';
          ctx.strokeStyle = obj.type === 'moving_block' ? '#c084fc' : lvl.accentHex;
          ctx.lineWidth = 2;
          ctx.fillRect(sx, oy, obj.w, obj.h);
          ctx.strokeRect(sx + 1, oy + 1, obj.w - 2, obj.h - 2);
        } else if (obj.type === 'saw') {
          const cx = sx + obj.w / 2;
          const cy = oy + obj.h / 2;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(sim.elapsedTime * 7);
          ctx.fillStyle = '#f43f5e';
          for (let k = 0; k < 8; k += 1) {
            ctx.rotate(Math.PI / 4);
            ctx.fillRect(-obj.w * 0.46, -4, obj.w * 0.92, 8);
          }
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(0, 0, obj.w * 0.22, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (obj.type === 'pad_yellow' || obj.type === 'pad_gravity') {
          ctx.fillStyle = obj.type === 'pad_yellow' ? '#fbbf24' : '#22d3ee';
          ctx.fillRect(sx, oy + 4, obj.w, obj.h - 4);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(sx + 6, oy, obj.w - 12, 4);
        } else if (obj.type === 'orb_yellow' || obj.type === 'orb_gravity') {
          const cx = sx + obj.w / 2;
          const cy = oy + obj.h / 2;
          ctx.strokeStyle = obj.type === 'orb_yellow' ? '#fbbf24' : '#e879f9';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(cx, cy, 16 + sim.beatPulse * 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = obj.type === 'orb_yellow' ? '#fde047' : '#f0abfc';
          ctx.beginPath();
          ctx.arc(cx, cy, 9, 0, Math.PI * 2);
          ctx.fill();
        } else if (obj.type.startsWith('portal_')) {
          const portalColor =
            obj.type === 'portal_ship'
              ? '#ec4899'
              : obj.type === 'portal_wave'
              ? '#38bdf8'
              : obj.type === 'portal_ufo'
              ? '#f59e0b'
              : obj.type.includes('gravity')
              ? '#a855f7'
              : obj.type.includes('speed')
              ? '#34d399'
              : '#22d3ee';
          ctx.save();
          ctx.strokeStyle = portalColor;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(sx + obj.w / 2, oy + obj.h / 2, obj.w * 0.45, obj.h * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = portalColor;
          ctx.globalAlpha = 0.2;
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.font = '700 10px monospace';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          const lbl = obj.type.replace('portal_', '').toUpperCase();
          ctx.fillText(lbl, sx + obj.w / 2, oy - 6);
          ctx.restore();
        } else if (obj.type === 'coin' && !sim.usedIds.has(obj.id)) {
          const cx = sx + obj.w / 2;
          const cy = oy + obj.h / 2 + Math.sin(sim.elapsedTime * 5) * 4;
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#78350f';
          ctx.font = '900 13px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('C', cx, cy + 1);
        } else if (obj.type === 'bool_gate' && obj.boolChallenge) {
          const midY = (DASH_CEILING_Y + DASH_GROUND_Y) / 2;
          // Top TRUE lane vs Bottom FALSE lane
          ctx.save();
          ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2;
          ctx.fillRect(sx, DASH_CEILING_Y + 8, obj.w, midY - DASH_CEILING_Y - 16);
          ctx.strokeRect(sx, DASH_CEILING_Y + 8, obj.w, midY - DASH_CEILING_Y - 16);

          ctx.fillStyle = 'rgba(244, 63, 94, 0.14)';
          ctx.strokeStyle = '#fb7185';
          ctx.fillRect(sx, midY + 8, obj.w, DASH_GROUND_Y - midY - 16);
          ctx.strokeRect(sx, midY + 8, obj.w, DASH_GROUND_Y - midY - 16);

          ctx.fillStyle = '#ffffff';
          ctx.font = '800 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('TRUE', sx + obj.w / 2, DASH_CEILING_Y + 34);
          ctx.fillText('FALSE', sx + obj.w / 2, DASH_GROUND_Y - 22);

          // Question banner above gate
          ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
          ctx.fillRect(sx - 68, DASH_CEILING_Y + 6, obj.w + 136, 22);
          ctx.strokeStyle = '#38bdf8';
          ctx.strokeRect(sx - 68, DASH_CEILING_Y + 6, obj.w + 136, 22);
          ctx.fillStyle = '#38bdf8';
          ctx.font = '800 12px monospace';
          ctx.fillText(obj.boolChallenge.expr, sx + obj.w / 2, DASH_CEILING_Y + 21);
          ctx.restore();
        } else if (obj.type === 'finish') {
          const grad = ctx.createLinearGradient(sx, oy, sx + obj.w, oy);
          grad.addColorStop(0, 'rgba(16, 185, 129, 0.1)');
          grad.addColorStop(1, 'rgba(56, 189, 248, 0.75)');
          ctx.fillStyle = grad;
          ctx.fillRect(sx, oy, obj.w, obj.h);
          ctx.fillStyle = '#34d399';
          ctx.font = '900 14px monospace';
          ctx.fillText('FINISH', sx - 8, oy + 24);
        }
      }

      // Vehicle ribbon trail
      if (sim.trailPoints.length > 1) {
        ctx.save();
        ctx.lineCap = 'round';
        for (let i = 1; i < sim.trailPoints.length; i += 1) {
          const a = sim.trailPoints[i - 1];
          const b = sim.trailPoints[i];
          ctx.strokeStyle = b.color;
          ctx.globalAlpha = (i / sim.trailPoints.length) * 0.75;
          ctx.lineWidth = sim.mode === 'wave' ? 6 : 10 * (i / sim.trailPoints.length);
          ctx.beginPath();
          ctx.moveTo(a.x - camX, a.y);
          ctx.lineTo(b.x - camX, b.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw Player Sprite by Vehicle Mode + Equipped Skin
      const psx = sim.playerX - camX;
      const psy = sim.playerY;
      ctx.save();
      ctx.translate(psx + DASH_PLAYER_SIZE / 2, psy + DASH_PLAYER_SIZE / 2);
      ctx.rotate((sim.rotDeg * Math.PI) / 180);

      if (sim.mode === 'cube') {
        ctx.fillStyle = equippedSkin.primaryHex;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.fillRect(-15, -15, 30, 30);
        ctx.strokeRect(-15, -15, 30, 30);
        ctx.fillStyle = equippedSkin.secondaryHex;
        ctx.fillRect(-7, -7, 14, 14);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-9, -6, 5, 5);
        ctx.fillRect(4, -6, 5, 5);
      } else if (sim.mode === 'ship') {
        ctx.fillStyle = equippedSkin.primaryHex;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.lineTo(-14, -12);
        ctx.lineTo(-8, 0);
        ctx.lineTo(-14, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (sim.mode === 'wave') {
        ctx.fillStyle = equippedSkin.primaryHex;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.lineTo(-12, -11);
        ctx.lineTo(-12, 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // UFO
        ctx.fillStyle = equippedSkin.primaryHex;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 4, 17, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(0, -3, 9, Math.PI, 0);
        ctx.fill();
      }
      ctx.restore();

      // Active Overclock Shield bubble
      if (sim.shieldTimer > 0) {
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(psx + DASH_PLAYER_SIZE / 2, psy + DASH_PLAYER_SIZE / 2, 24, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Particles
      for (const p of sim.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - camX - p.size / 2, p.y - p.size / 2, p.size, p.size);
        ctx.restore();
      }

      // Floating Popups
      for (const b of sim.banners) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
        ctx.fillStyle = b.color;
        ctx.font = '800 13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.text, b.x - camX, b.y);
        ctx.restore();
      }

      if (sim.flashTimer > 0) {
        ctx.fillStyle = `rgba(255,255,255,${sim.flashTimer * 0.45})`;
        ctx.fillRect(0, 0, DASH_CANVAS_W, DASH_CANVAS_H);
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.035, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      stepSimulation(dt);
      drawCanvas();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    addBanner,
    autoRetry,
    commitRunMetrics,
    equippedSkin,
    equippedTrail,
    isEn,
    muted,
    resetPlayerToStart,
    spawnBurst,
  ]);

  const handleBuyOrEquipSkin = (skin: DashSkinDef) => {
    if (persistentSave.unlockedSkins.includes(skin.id)) {
      persistProgress({ equippedSkin: skin.id }, true);
      return;
    }
    if (persistentSave.bits < skin.costBits) return;
    persistProgress(
      {
        bits: persistentSave.bits - skin.costBits,
        unlockedSkins: [...persistentSave.unlockedSkins, skin.id],
        equippedSkin: skin.id,
      },
      true
    );
    if (!muted) audioRef.current?.playCoin();
  };

  const handleBuyOrEquipTrail = (trail: DashTrailDef) => {
    if (persistentSave.unlockedTrails.includes(trail.id)) {
      persistProgress({ equippedTrail: trail.id }, true);
      return;
    }
    if (persistentSave.bits < trail.costBits) return;
    persistProgress(
      {
        bits: persistentSave.bits - trail.costBits,
        unlockedTrails: [...persistentSave.unlockedTrails, trail.id],
        equippedTrail: trail.id,
      },
      true
    );
    if (!muted) audioRef.current?.playCoin();
  };

  const totalCoinsOwned = useMemo(
    () =>
      (Object.values(persistentSave.coinsByLevel) as number[][]).reduce(
        (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
        0
      ),
    [persistentSave.coinsByLevel]
  );

  const normalizedXP = Math.min(3000, Math.round(persistentSave.rankScore * 0.5));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 px-2 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              simRef.current.running = false;
              onBack();
            }}
            className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Arcade</span>
          </button>
          <h1 className="text-base sm:text-xl font-black tracking-tight text-white truncate">
            Cyber Pulse Dash
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0 tabular-nums text-xs font-mono">
          <span className="hidden md:inline text-slate-400">
            {studentName || activeStudent?.username || (isEn ? 'Guest' : 'Vizitator')}
            {' · '}
            {normalizedXP}/3000 XP
          </span>
          <span className="text-amber-300 font-bold whitespace-nowrap">
            {persistentSave.bits} Bits
          </span>
          <span
            className="hidden sm:inline-flex items-center gap-1 text-emerald-300 whitespace-nowrap"
            title={activeStudent ? 'Cloud Sync Active' : 'Local Save'}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>{activeStudent ? 'Cloud' : 'Local'}</span>
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="min-h-[42px] min-w-[42px] rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-200 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-300" />}
          </button>
        </div>
      </header>

      {/* TITLE MENU */}
      {screen === 'TITLE_MENU' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-0.5 sm:px-4 py-3 sm:py-6 flex flex-col gap-4 sm:gap-6">
          {/* Hero Showcase Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6">
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-cyan-300 mb-1.5">
                  {isEn
                    ? 'Rhythm Platformer · 4 Physics Vehicles · Boolean Gates'
                    : 'Platformer Ritm · 4 Vehicule · Porți Logice Boolene'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight [text-wrap:balance]">
                  {isEn
                    ? '5 Beat-Synced Cyber Tracks & Endless Hyperdrive'
                    : '5 Nivele Sincronizate BPM & Mod Endless Hyperdrive'}
                </h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed max-w-2xl">
                  {isEn
                    ? 'Morph between Cube, Anti-Gravity Ship, 45° Wave, and Multi-Hop UFO. Choose TRUE/FALSE Computer Science gates mid-flight for Overclock Shields, collect 15 Data Coins, practice tough sections with checkpoints, and sync your rank fairly (max 3,000 XP).'
                    : 'Schimbă instant între Cub, Navă anti-gravitație, Wave 45° și UFO Multi-Hop. Alege corect porțile booleene în zbor pentru Scut Overclock, colectează cele 15 Monede Secrete, antrenează-te cu Checkpoints și sincronizează punctajul echitabil (max 3.000 XP).'}
                </p>
              </div>

              {/* Quick KPIs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs tabular-nums">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-slate-400">{isEn ? 'Cleared' : 'Finalizate'}</div>
                  <div className="text-lg font-black text-cyan-300 mt-0.5">
                    {persistentSave.clearedLevelIds.length}/{DASH_LEVELS.length}
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-slate-400">{isEn ? 'Data Coins' : 'Monede'}</div>
                  <div className="text-lg font-black text-amber-300 mt-0.5">{totalCoinsOwned}/15</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-slate-400">Endless</div>
                  <div className="text-lg font-black text-emerald-300 mt-0.5">
                    {persistentSave.bestEndlessMeters}m
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-slate-400">{isEn ? 'Rank XP' : 'Scor XP'}</div>
                  <div className="text-lg font-black text-white mt-0.5">{normalizedXP}/3000</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
              {!coverBroken ? (
                <img
                  src="/assets/og-cyber-pulse-dash.jpg"
                  alt="Cyber Pulse Dash neon rhythm track with cyber cube and logic gates"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverBroken(true)}
                  className="w-full h-full object-cover min-h-[190px]"
                />
              ) : (
                <div className="w-full h-full min-h-[190px] bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center">
                  <Zap className="w-10 h-10 text-cyan-300 mb-2" />
                  <span className="font-bold text-white">Cyber Pulse Dash</span>
                </div>
              )}
            </div>
          </section>

          {/* Segmented Tabs + Practice Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setMenuTab('levels')}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                  menuTab === 'levels' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isEn ? 'Tracks & Endless' : 'Nivele & Endless'}
              </button>
              <button
                type="button"
                onClick={() => setMenuTab('garage')}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-bold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
                  menuTab === 'garage' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Palette className="w-4 h-4" />
                <span>{isEn ? 'Skin & Trail Garage' : 'Garaj Skinuri & Urme'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPracticeMode((p) => !p)}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                  practiceMode
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                <Flag className="w-4 h-4" />
                <span>{isEn ? `Practice Mode: ${practiceMode ? 'ON' : 'OFF'}` : `Mod Antrenament: ${practiceMode ? 'PORNIT' : 'OPRIT'}`}</span>
              </button>
              <button
                type="button"
                onClick={() => setAutoRetry((a) => !a)}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                  autoRetry
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isEn ? `Auto-Retry: ${autoRetry ? 'ON' : 'OFF'}` : `Reluare Rapidă: ${autoRetry ? 'DA' : 'NU'}`}</span>
              </button>
            </div>
          </div>

          {menuTab === 'levels' ? (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DASH_LEVELS.map((lvl) => {
                const bestPct = persistentSave.bestPercentByLevel[lvl.id] || 0;
                const cleared = persistentSave.clearedLevelIds.includes(lvl.id);
                const levelCoins = persistentSave.coinsByLevel[lvl.id] || [];
                const isSelected = selectedLevelId === lvl.id && !isEndless;

                return (
                  <article
                    key={lvl.id}
                    className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-colors ${
                      isSelected
                        ? 'bg-slate-900 border-cyan-400'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
                        <span>
                          {lvl.bpm} BPM · {isEn ? lvl.difficultyEn : lvl.difficultyRo}
                        </span>
                        <span className="text-amber-300 font-bold">
                          {levelCoins.length}/3 Coins
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-white">
                        {isEn ? lvl.nameEn : lvl.nameRo}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                        {isEn ? lvl.subtitleEn : lvl.subtitleRo}
                      </p>

                      {/* Progress bar */}
                      <div className="mt-3">
                        <div className="flex justify-between text-[11px] font-mono mb-1 tabular-nums">
                          <span className="text-slate-400">{cleared ? (isEn ? 'CLEARED' : 'COMPLETAT') : (isEn ? 'Progress' : 'Progres')}</span>
                          <span className={cleared ? 'text-emerald-300 font-bold' : 'text-cyan-300 font-bold'}>
                            {cleared ? 100 : bestPct}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                          <div
                            className="h-full transition-all"
                            style={{
                              width: `${cleared ? 100 : bestPct}%`,
                              backgroundColor: cleared ? '#10b981' : lvl.accentHex,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLevelId(lvl.id);
                        startRun(lvl, false, practiceMode);
                      }}
                      className="min-h-[44px] w-full px-4 py-2.5 rounded-xl font-bold text-sm text-slate-950 inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                      style={{ backgroundColor: lvl.accentHex }}
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{isEn ? 'Start Level' : 'Pornește Nivelul'}</span>
                    </button>
                  </article>
                );
              })}

              {/* Endless Hyperdrive Card */}
              <article className="rounded-2xl border border-indigo-500/50 bg-slate-900 p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-indigo-300 mb-1.5">
                    <span>{isEn ? 'INFINITE PROCEDURAL' : 'INFINIT PROCEDURAL'}</span>
                    <span className="text-emerald-300 font-bold">
                      {isEn ? `Best: ${persistentSave.bestEndlessMeters}m` : `Record: ${persistentSave.bestEndlessMeters}m`}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white">
                    {isEn ? 'Endless Hyperdrive' : 'Endless Hyperdrive'}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {isEn
                      ? 'Adaptive procedural tracks cycling through Cube, Ship, Wave, UFO & Boolean Logic Gates with rising speed.'
                      : 'Traseu infinit generat procedural cu alternări Cub, Navă, Wave, UFO și Porți Boolene la viteză crescătoare.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startRun(DASH_LEVELS[2], true, false)}
                  className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isEn ? 'Launch Endless Run' : 'Pornește Endless'}</span>
                </button>
              </article>
            </section>
          ) : (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Skins */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
                <h3 className="text-base font-black text-white mb-3">
                  {isEn ? 'Cyber Cube Skins' : 'Skinuri Cub Cyber'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DASH_SKINS.map((skin) => {
                    const owned = persistentSave.unlockedSkins.includes(skin.id);
                    const equipped = persistentSave.equippedSkin === skin.id;
                    const canBuy = persistentSave.bits >= skin.costBits;
                    return (
                      <div
                        key={skin.id}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                          equipped ? 'bg-slate-950 border-cyan-400' : 'bg-slate-950/70 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-10 h-10 rounded-lg border-2 border-white shrink-0 flex items-center justify-center"
                            style={{ backgroundColor: skin.primaryHex }}
                          >
                            <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: skin.secondaryHex }} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-white truncate">
                              {isEn ? skin.nameEn : skin.nameRo}
                            </div>
                            <div className="text-xs font-mono text-amber-300">
                              {owned ? (equipped ? (isEn ? 'Equipped' : 'Echipat') : (isEn ? 'Owned' : 'Deblocat')) : `${skin.costBits} Bits`}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!owned && !canBuy}
                          onClick={() => handleBuyOrEquipSkin(skin)}
                          className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                            equipped
                              ? 'bg-cyan-500 text-slate-950'
                              : owned
                              ? 'bg-slate-800 hover:bg-slate-700 text-white'
                              : canBuy
                              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                              : 'bg-slate-800/50 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {equipped ? (isEn ? 'Active' : 'Activ') : owned ? (isEn ? 'Equip' : 'Echipează') : (isEn ? 'Unlock' : 'Cumpără')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Trails */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
                <h3 className="text-base font-black text-white mb-3">
                  {isEn ? 'Neon Trail Effects' : 'Urme Neon de Viteză'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DASH_TRAILS.map((trail) => {
                    const owned = persistentSave.unlockedTrails.includes(trail.id);
                    const equipped = persistentSave.equippedTrail === trail.id;
                    const canBuy = persistentSave.bits >= trail.costBits;
                    return (
                      <div
                        key={trail.id}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                          equipped ? 'bg-slate-950 border-cyan-400' : 'bg-slate-950/70 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-10 h-10 rounded-lg border border-slate-700 shrink-0"
                            style={{ background: `linear-gradient(135deg, ${trail.colorA}, ${trail.colorB})` }}
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-white truncate">
                              {isEn ? trail.nameEn : trail.nameRo}
                            </div>
                            <div className="text-xs font-mono text-amber-300">
                              {owned ? (equipped ? (isEn ? 'Equipped' : 'Echipat') : (isEn ? 'Owned' : 'Deblocat')) : `${trail.costBits} Bits`}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!owned && !canBuy}
                          onClick={() => handleBuyOrEquipTrail(trail)}
                          className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                            equipped
                              ? 'bg-cyan-500 text-slate-950'
                              : owned
                              ? 'bg-slate-800 hover:bg-slate-700 text-white'
                              : canBuy
                              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                              : 'bg-slate-800/50 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {equipped ? (isEn ? 'Active' : 'Activ') : owned ? (isEn ? 'Equip' : 'Echipează') : (isEn ? 'Unlock' : 'Cumpără')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </main>
      )}

      {/* GAME CANVAS VIEWPORT */}
      {screen !== 'TITLE_MENU' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-0.5 sm:px-6 py-2 sm:py-4 flex flex-col gap-3 justify-center">
          {/* HUD Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-bold text-white">
                {isEndless ? 'Endless Hyperdrive' : isEn ? selectedLevel.nameEn : selectedLevel.nameRo}
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-cyan-300 font-bold uppercase">{hudMode}</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300">Attempt #{hudAttempt}</span>
              {practiceMode && (
                <>
                  <span className="text-slate-500">·</span>
                  <span className="text-emerald-300 font-bold">
                    Practice ({hudCheckpoints} CP)
                  </span>
                </>
              )}
              {hudShieldSec > 0 && (
                <>
                  <span className="text-slate-500">·</span>
                  <span className="text-emerald-300 font-bold inline-flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" />
                    {hudShieldSec.toFixed(1)}s
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-amber-300 font-bold">
                {isEndless ? `${hudMeters}m` : `${hudPercent}%`}
              </span>
              {!isEndless && (
                <span className="text-amber-200">{hudRunCoins.length}/3 Coins</span>
              )}
              <span className="text-cyan-300">+{hudRunBits} Bits</span>
            </div>
          </div>

          {/* Interactive 16:9 Canvas Stage */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl select-none">
            <canvas
              ref={canvasRef}
              width={DASH_CANVAS_W}
              height={DASH_CANVAS_H}
              onPointerDown={(e) => {
                e.preventDefault();
                handlePressDown();
              }}
              onPointerUp={() => handlePressUp()}
              onPointerCancel={() => handlePressUp()}
              onPointerLeave={() => handlePressUp()}
              style={{ touchAction: 'none' }}
              className="w-full h-full block cursor-pointer"
            />

            {/* PAUSED OVERLAY */}
            {screen === 'PAUSED' && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full text-center flex flex-col gap-4">
                  <h2 className="text-xl font-black text-white">
                    {isEn ? 'Game Paused' : 'Joc în Pauză'}
                  </h2>
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        simRef.current.paused = false;
                        setScreen('PLAYING');
                      }}
                      className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm"
                    >
                      {isEn ? 'Resume' : 'Continuă'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetPlayerToStart(simRef.current.level, simRef.current.isEndless, simRef.current.practice, true);
                        simRef.current.running = true;
                        simRef.current.paused = false;
                        setScreen('PLAYING');
                      }}
                      className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
                    >
                      {isEn ? 'Restart Level' : 'Reîncepe Nivelul'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        simRef.current.running = false;
                        setScreen('TITLE_MENU');
                      }}
                      className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm"
                    >
                      {isEn ? 'Back to Menu' : 'Înapoi la Meniu'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {screen === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-rose-500/40 rounded-2xl p-6 max-w-md w-full text-center flex flex-col gap-4">
                  <div>
                    <div className="text-xs font-mono text-rose-300 mb-1">
                      {hudNewBest ? (isEn ? 'NEW PERSONAL BEST!' : 'RECORD NOU!') : `Attempt #${hudAttempt}`}
                    </div>
                    <h2 className="text-2xl font-black text-white">
                      {isEndless ? `${hudMeters}m` : `${hudPercent}%`}
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono tabular-nums">
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <div className="text-slate-400">{isEn ? 'Bits Earned' : 'Bits Câștigați'}</div>
                      <div className="text-amber-300 font-bold mt-0.5">+{hudRunBits}</div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <div className="text-slate-400">{isEn ? 'Rank XP' : 'Scor XP'}</div>
                      <div className="text-cyan-300 font-bold mt-0.5">{normalizedXP}/3000</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        resetPlayerToStart(simRef.current.level, simRef.current.isEndless, simRef.current.practice, true);
                        simRef.current.running = true;
                        simRef.current.paused = false;
                        setScreen('PLAYING');
                      }}
                      className="min-h-[44px] flex-1 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm"
                    >
                      {isEn ? 'Play Again' : 'Încearcă Din Nou'}
                    </button>
                    {!isEndless && (
                      <button
                        type="button"
                        onClick={() => startRun(selectedLevel, false, true)}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
                      >
                        {isEn ? 'Practice Mode' : 'Antrenament'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        simRef.current.running = false;
                        setScreen('TITLE_MENU');
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm"
                    >
                      {isEn ? 'Menu' : 'Meniu'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* LEVEL COMPLETE OVERLAY */}
            {screen === 'LEVEL_COMPLETE' && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-emerald-400/50 rounded-2xl p-6 max-w-md w-full text-center flex flex-col gap-4">
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-emerald-300 mb-1">
                      {practiceMode ? (isEn ? 'PRACTICE CLEARED' : 'ANTRENAMENT FINALIZAT') : (isEn ? 'LEVEL COMPLETE · 100%' : 'NIVEL COMPLETAT · 100%')}
                    </div>
                    <h2 className="text-2xl font-black text-white">
                      {isEn ? selectedLevel.nameEn : selectedLevel.nameRo}
                    </h2>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <div className="text-slate-400">Attempts</div>
                      <div className="text-white font-bold mt-0.5">{hudAttempt}</div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <div className="text-slate-400">Coins</div>
                      <div className="text-amber-300 font-bold mt-0.5">{hudRunCoins.length}/3</div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <div className="text-slate-400">XP</div>
                      <div className="text-emerald-300 font-bold mt-0.5">{normalizedXP}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {selectedLevel.index + 1 < DASH_LEVELS.length && (
                      <button
                        type="button"
                        onClick={() => {
                          const nextLvl = DASH_LEVELS[selectedLevel.index + 1];
                          setSelectedLevelId(nextLvl.id);
                          startRun(nextLvl, false, false);
                        }}
                        className="min-h-[44px] flex-1 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm"
                      >
                        {isEn ? 'Next Level' : 'Nivelul Următor'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => startRun(selectedLevel, false, false)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm"
                    >
                      {isEn ? 'Replay' : 'Rejoacă'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        simRef.current.running = false;
                        setScreen('TITLE_MENU');
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm"
                    >
                      {isEn ? 'Menu' : 'Meniu'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Controls Bar (Touch-Friendly >= 44px) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="text-slate-400 font-mono">
              {isEn
                ? 'Tap / Click / Space to Jump · Hold in Ship or Wave · [P] Pause · [R] Retry'
                : 'Atinge / Click / Space pentru Salt · Ține apăsat la Ship/Wave · [P] Pauză · [R] Reluare'}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {practiceMode && (
                <>
                  <button
                    type="button"
                    onClick={dropCheckpoint}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-emerald-600/25 border border-emerald-500/50 text-emerald-300 font-bold whitespace-nowrap"
                  >
                    + Checkpoint [C]
                  </button>
                  <button
                    type="button"
                    onClick={removeLastCheckpoint}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 font-bold whitespace-nowrap"
                  >
                    - CP [X]
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  if (screen === 'PLAYING') {
                    simRef.current.paused = true;
                    setScreen('PAUSED');
                  } else if (screen === 'PAUSED') {
                    simRef.current.paused = false;
                    setScreen('PLAYING');
                  }
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Pause className="w-4 h-4" />
                <span>{screen === 'PAUSED' ? (isEn ? 'Resume' : 'Continuă') : (isEn ? 'Pause' : 'Pauză')}</span>
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
