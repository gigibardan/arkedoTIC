import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Flag,
  HelpCircle,
  Music2,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  getActiveStudent,
  loadBestCyberDashBeatWaveSave,
  saveCyberDashBeatWaveProgress,
} from '../../lib/studentAuthService';
import {
  BEAT_WAVE_CHASSIS,
  BEAT_WAVE_QUIZ_PROMPTS,
  BEAT_WAVE_STAGES,
  BEAT_WAVE_SYNTH_PACKS,
  BEAT_WAVE_TRAILS,
  BeatWaveChassisDef,
  BeatWaveObjectType,
  BeatWaveQuizPrompt,
  BeatWaveStageDef,
  BeatWaveSynthPackId,
  BeatWaveTrailDef,
  BeatWaveVehicleMode,
  BeatWaveWorldObject,
  BW_CANVAS_H,
  BW_CANVAS_W,
  BW_CEILING_Y,
  BW_GROUND_Y,
  BW_PLAYER_SIZE,
  computeBeatWaveRankScore,
  createInitialBeatWaveSave,
  generateBeatWaveEndlessChunk,
} from '../../data/cyberDashBeatWaveData';
import { CyberDashBeatWaveCloudSave } from '../../types';

interface CyberDashBeatWaveGameProps {
  studentName?: string;
  studentAvatar?: string;
  onBack: () => void;
}

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY' | 'GAME_OVER';
type HubTab = 'stages' | 'garage' | 'vault';

interface CheckpointNode {
  x: number;
  y: number;
  vy: number;
  mode: BeatWaveVehicleMode;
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

interface FloatingNotice {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
  life: number;
  maxLife: number;
}

interface BeatAudioEngine {
  ctx: AudioContext | null;
  ensure: () => AudioContext | null;
  playBeatStep: (step: number, mode: BeatWaveVehicleMode, baseFreq: number, pack: BeatWaveSynthPackId) => void;
  playJump: () => void;
  playOrb: () => void;
  playDash: () => void;
  playPortal: () => void;
  playCoin: () => void;
  playFlag: () => void;
  playCrash: () => void;
  playVictory: () => void;
}

function createBeatAudio(): BeatAudioEngine {
  const engine: BeatAudioEngine = {
    ctx: null,
    ensure() {
      if (typeof window === 'undefined') return null;
      if (!engine.ctx) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (Ctor) engine.ctx = new Ctor();
      }
      if (engine.ctx && engine.ctx.state === 'suspended') {
        void engine.ctx.resume().catch(() => {});
      }
      return engine.ctx;
    },
    playBeatStep(step, mode, baseFreq, pack) {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const isKick = step % 4 === 0;
      const isSnare = step % 8 === 4;
      const isHat = step % 2 === 1;

      if (isKick) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const kickStart = pack === 'hyper_bass' ? 155 : 132;
        osc.frequency.setValueAtTime(kickStart, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.12);
        gain.gain.setValueAtTime(pack === 'hyper_bass' ? 0.16 : 0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.14);
      }

      if (isSnare) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.08);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
      }

      if (isHat) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1040 + (step % 3) * 190, now);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.042);
      }

      const scale =
        pack === 'hyper_bass'
          ? [1, 1.189, 1.335, 1.498, 1.782, 1.498, 1.335, 1.189]
          : pack === 'synthwave_fm'
          ? [1, 1.122, 1.26, 1.498, 1.682, 1.498, 1.26, 1.122]
          : [1, 1.125, 1.25, 1.5, 1.667, 1.5, 1.25, 1.125];
      const modeMult =
        mode === 'wave' ? 1.5 : mode === 'ship' ? 1.25 : mode === 'ball' ? 1.125 : mode === 'ufo' ? 1.33 : 1;
      const lead = ctx.createOscillator();
      const leadGain = ctx.createGain();
      lead.type =
        pack === 'synthwave_fm'
          ? 'sawtooth'
          : pack === 'hyper_bass'
          ? step % 2 === 0
            ? 'triangle'
            : 'sawtooth'
          : step % 4 === 2
          ? 'sawtooth'
          : 'square';
      lead.frequency.setValueAtTime(baseFreq * scale[step % scale.length] * modeMult, now);
      leadGain.gain.setValueAtTime(0.03, now);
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
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.08);
      gain.gain.setValueAtTime(0.085, now);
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
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.11);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.125);
    },
    playDash() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    },
    playPortal() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(960, now + 0.17);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    },
    playCoin() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [680, 1020].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.095, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.15);
      });
    },
    playFlag() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.08, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.16);
      });
    },
    playCrash() {
      const ctx = engine.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.24);
      gain.gain.setValueAtTime(0.17, now);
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
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.11, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.3);
      });
    },
  };
  return engine;
}

const MODE_LABELS: Record<BeatWaveVehicleMode, { ro: string; en: string; color: string }> = {
  cube: { ro: 'CUB', en: 'CUBE', color: '#22d3ee' },
  ship: { ro: 'NAVĂ', en: 'SHIP', color: '#fb7185' },
  wave: { ro: 'WAVE 45°', en: 'WAVE 45°', color: '#34d399' },
  ball: { ro: 'BALL', en: 'BALL', color: '#fbbf24' },
  ufo: { ro: 'UFO', en: 'UFO', color: '#c084fc' },
};

function getSpeedLabel(mult: number): string {
  if (mult >= 1.75) return '1.8x';
  if (mult >= 1.35) return '1.4x';
  return '1x';
}

export const CyberDashBeatWaveGame: React.FC<CyberDashBeatWaveGameProps> = ({
  studentName,
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const activeStudent = getActiveStudent();

  const [saveData, setSaveData] = useState<CyberDashBeatWaveCloudSave>(() => {
    return loadBestCyberDashBeatWaveSave() || createInitialBeatWaveSave();
  });

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [hubTab, setHubTab] = useState<HubTab>('stages');
  const [selectedStageId, setSelectedStageId] = useState<string>(BEAT_WAVE_STAGES[0].id);
  const [isEndless, setIsEndless] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);
  const [obbyCheckpointsEnabled, setObbyCheckpointsEnabled] = useState(true);
  const [autoRetry, setAutoRetry] = useState(true);
  const [muted, setMuted] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Live HUD state (lightweight throttled sync from ref)
  const [hudPercent, setHudPercent] = useState(0);
  const [hudMeters, setHudMeters] = useState(0);
  const [hudAttempts, setHudAttempts] = useState(1);
  const [hudMode, setHudMode] = useState<BeatWaveVehicleMode>('cube');
  const [hudSpeedMult, setHudSpeedMult] = useState(1);
  const [hudGravFlip, setHudGravFlip] = useState(false);
  const [hudCombo, setHudCombo] = useState(0);
  const [hudRunShards, setHudRunShards] = useState(0);
  const [hudCheckpoints, setHudCheckpoints] = useState(0);
  const [runOutcomeText, setRunOutcomeText] = useState('');
  const [runEndRewardShards, setRunEndRewardShards] = useState(0);

  // Beat Vault Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizSolvedIds, setQuizSolvedIds] = useState<string[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<BeatAudioEngine | null>(null);
  const saveRef = useRef(saveData);
  saveRef.current = saveData;

  const equippedChassis: BeatWaveChassisDef = useMemo(
    () => BEAT_WAVE_CHASSIS.find((c) => c.id === saveData.equippedChassis) || BEAT_WAVE_CHASSIS[0],
    [saveData.equippedChassis]
  );
  const equippedTrail: BeatWaveTrailDef = useMemo(
    () => BEAT_WAVE_TRAILS.find((t) => t.id === saveData.equippedTrail) || BEAT_WAVE_TRAILS[0],
    [saveData.equippedTrail]
  );
  const selectedStage: BeatWaveStageDef = useMemo(
    () => BEAT_WAVE_STAGES.find((s) => s.id === selectedStageId) || BEAT_WAVE_STAGES[0],
    [selectedStageId]
  );

  // Mutable 60fps simulation engine state
  const simRef = useRef<{
    running: boolean;
    paused: boolean;
    stage: BeatWaveStageDef;
    endless: boolean;
    practice: boolean;
    obbyEnabled: boolean;
    autoRetry: boolean;
    muted: boolean;
    chassis: BeatWaveChassisDef;
    trail: BeatWaveTrailDef;
    synthPack: BeatWaveSynthPackId;
    worldX: number;
    playerY: number;
    playerVy: number;
    rotation: number;
    onGround: boolean;
    mode: BeatWaveVehicleMode;
    gravDir: 1 | -1;
    speedMult: number;
    holding: boolean;
    jumpBufferTimer: number;
    dashTimer: number;
    crashed: boolean;
    crashRespawnTimer: number;
    attempts: number;
    totalTapsRun: number;
    onBeatHitsRun: number;
    combo: number;
    bestComboRun: number;
    beatClockSec: number;
    lastBeatStep: number;
    beatPulse: number;
    runShards: number;
    collectedIds: Set<string>;
    coinsFoundRun: Set<number>;
    triggeredObbyIds: Set<string>;
    glitchTouchedAt: Record<string, number>;
    checkpoints: CheckpointNode[];
    autoCheckpointPct: number;
    objects: BeatWaveWorldObject[];
    endlessGeneratedUpToX: number;
    endlessChunkIdx: number;
    trailPoints: { x: number; y: number }[];
    particles: Particle[];
    notices: FloatingNotice[];
    noticeSeq: number;
    eqBars: number[];
    shakeMag: number;
    simTime: number;
  }>({
    running: false,
    paused: false,
    stage: BEAT_WAVE_STAGES[0],
    endless: false,
    practice: false,
    obbyEnabled: true,
    autoRetry: true,
    muted: false,
    chassis: BEAT_WAVE_CHASSIS[0],
    trail: BEAT_WAVE_TRAILS[0],
    synthPack: 'chiptune_8bit',
    worldX: 0,
    playerY: BW_GROUND_Y - BW_PLAYER_SIZE,
    playerVy: 0,
    rotation: 0,
    onGround: true,
    mode: 'cube',
    gravDir: 1,
    speedMult: 1,
    holding: false,
    jumpBufferTimer: 0,
    dashTimer: 0,
    crashed: false,
    crashRespawnTimer: 0,
    attempts: 1,
    totalTapsRun: 0,
    onBeatHitsRun: 0,
    combo: 0,
    bestComboRun: 0,
    beatClockSec: 0,
    lastBeatStep: -1,
    beatPulse: 0,
    runShards: 0,
    collectedIds: new Set(),
    coinsFoundRun: new Set(),
    triggeredObbyIds: new Set(),
    glitchTouchedAt: {},
    checkpoints: [],
    autoCheckpointPct: 0,
    objects: [],
    endlessGeneratedUpToX: 0,
    endlessChunkIdx: 0,
    trailPoints: [],
    particles: [],
    notices: [],
    noticeSeq: 1,
    eqBars: Array.from({ length: 24 }, () => 0.2),
    shakeMag: 0,
    simTime: 0,
  });

  useEffect(() => {
    simRef.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    simRef.current.chassis = equippedChassis;
    simRef.current.trail = equippedTrail;
    simRef.current.synthPack = (saveData.equippedSynth as BeatWaveSynthPackId) || 'chiptune_8bit';
  }, [equippedChassis, equippedTrail, saveData.equippedSynth]);

  useEffect(() => {
    simRef.current.practice = practiceMode;
    simRef.current.obbyEnabled = obbyCheckpointsEnabled;
    simRef.current.autoRetry = autoRetry;
  }, [practiceMode, obbyCheckpointsEnabled, autoRetry]);

  const persistProgress = useCallback(
    (patch: Partial<CyberDashBeatWaveCloudSave>, forceCloud = false) => {
      const current = saveRef.current;
      const merged: CyberDashBeatWaveCloudSave = {
        ...current,
        ...patch,
        lastSavedAt: Date.now(),
      };
      merged.rankScore = Math.min(6000, Math.max(current.rankScore, computeBeatWaveRankScore(merged)));
      saveRef.current = merged;
      setSaveData(merged);
      void saveCyberDashBeatWaveProgress(merged, { forceCloud });
    },
    []
  );

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 14) => {
    const sim = simRef.current;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 80 + Math.random() * 210;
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

  const pushNotice = useCallback((text: string, x: number, y: number, color: string) => {
    const sim = simRef.current;
    sim.notices.push({
      id: sim.noticeSeq++,
      text,
      x,
      y,
      color,
      life: 0.85,
      maxLife: 0.85,
    });
  }, []);

  const placeManualCheckpoint = useCallback(() => {
    const sim = simRef.current;
    if (!sim.running || sim.crashed) return;
    sim.checkpoints.push({
      x: sim.worldX,
      y: sim.playerY,
      vy: 0,
      mode: sim.mode,
      gravDir: sim.gravDir,
      speedMult: sim.speedMult,
    });
    setHudCheckpoints(sim.checkpoints.length);
    pushNotice('CHECKPOINT SAVED', sim.worldX, sim.playerY - 22, '#34d399');
    if (!sim.muted) audioRef.current?.playFlag();
  }, [pushNotice]);

  const removeLastCheckpoint = useCallback(() => {
    const sim = simRef.current;
    if (sim.checkpoints.length === 0) return;
    sim.checkpoints.pop();
    setHudCheckpoints(sim.checkpoints.length);
  }, []);

  const resetToAttemptOrCheckpoint = useCallback(() => {
    const sim = simRef.current;
    sim.attempts += 1;
    sim.crashed = false;
    sim.holding = false;
    sim.dashTimer = 0;
    sim.combo = 0;
    sim.trailPoints = [];
    sim.glitchTouchedAt = {};
    const cp = (sim.practice || sim.obbyEnabled) && sim.checkpoints.length > 0
      ? sim.checkpoints[sim.checkpoints.length - 1]
      : null;

    if (cp) {
      sim.worldX = cp.x;
      sim.playerY = cp.y;
      sim.playerVy = 0;
      sim.mode = cp.mode;
      sim.gravDir = cp.gravDir;
      sim.speedMult = cp.speedMult;
      sim.onGround = cp.gravDir === 1 ? cp.y >= BW_GROUND_Y - BW_PLAYER_SIZE - 2 : cp.y <= BW_CEILING_Y + 2;
    } else {
      sim.worldX = 0;
      sim.playerY = BW_GROUND_Y - BW_PLAYER_SIZE;
      sim.playerVy = 0;
      sim.rotation = 0;
      sim.onGround = true;
      sim.mode = 'cube';
      sim.gravDir = 1;
      sim.speedMult = 1;
      sim.collectedIds.clear();
      sim.coinsFoundRun.clear();
      sim.triggeredObbyIds.clear();
      sim.autoCheckpointPct = 0;
      if (sim.endless) {
        sim.objects = [];
        sim.endlessGeneratedUpToX = 240;
        sim.endlessChunkIdx = 0;
        for (let i = 0; i < 6; i++) {
          const chunk = generateBeatWaveEndlessChunk(sim.endlessChunkIdx++, sim.endlessGeneratedUpToX);
          sim.objects.push(...chunk.objects);
          sim.endlessGeneratedUpToX = chunk.endX;
        }
      }
    }

    setHudAttempts(sim.attempts);
    setHudMode(sim.mode);
    setHudSpeedMult(sim.speedMult);
    setHudGravFlip(sim.gravDir === -1);
    setHudCombo(0);
  }, []);

  const startStageRun = useCallback(
    (stageDef: BeatWaveStageDef, endlessMode: boolean, startInPractice: boolean) => {
      if (!audioRef.current) audioRef.current = createBeatAudio();
      audioRef.current.ensure();

      const sim = simRef.current;
      sim.stage = stageDef;
      sim.endless = endlessMode;
      sim.practice = startInPractice;
      sim.running = true;
      sim.paused = false;
      sim.worldX = 0;
      sim.playerY = BW_GROUND_Y - BW_PLAYER_SIZE;
      sim.playerVy = 0;
      sim.rotation = 0;
      sim.onGround = true;
      sim.mode = 'cube';
      sim.gravDir = 1;
      sim.speedMult = 1;
      sim.holding = false;
      sim.jumpBufferTimer = 0;
      sim.dashTimer = 0;
      sim.crashed = false;
      sim.crashRespawnTimer = 0;
      sim.attempts = 1;
      sim.totalTapsRun = 0;
      sim.onBeatHitsRun = 0;
      sim.combo = 0;
      sim.bestComboRun = 0;
      sim.beatClockSec = 0;
      sim.lastBeatStep = -1;
      sim.beatPulse = 0;
      sim.runShards = 0;
      sim.collectedIds = new Set();
      sim.coinsFoundRun = new Set();
      sim.triggeredObbyIds = new Set();
      sim.glitchTouchedAt = {};
      sim.checkpoints = [];
      sim.autoCheckpointPct = 0;
      sim.trailPoints = [];
      sim.particles = [];
      sim.notices = [];
      sim.shakeMag = 0;
      sim.simTime = 0;

      if (endlessMode) {
        sim.objects = [];
        sim.endlessGeneratedUpToX = 240;
        sim.endlessChunkIdx = 0;
        for (let i = 0; i < 6; i++) {
          const chunk = generateBeatWaveEndlessChunk(sim.endlessChunkIdx++, sim.endlessGeneratedUpToX);
          sim.objects.push(...chunk.objects);
          sim.endlessGeneratedUpToX = chunk.endX;
        }
      } else {
        sim.objects = stageDef.objects.map((o) => ({ ...o }));
      }

      setPracticeMode(startInPractice);
      setIsEndless(endlessMode);
      setSelectedStageId(stageDef.id);
      setHudPercent(0);
      setHudMeters(0);
      setHudAttempts(1);
      setHudMode('cube');
      setHudSpeedMult(1);
      setHudGravFlip(false);
      setHudCombo(0);
      setHudRunShards(0);
      setHudCheckpoints(0);
      setGameState('PLAYING');
    },
    []
  );

  // Beat accuracy evaluator whenever player taps
  const registerTapInput = useCallback(
    (isPressDown: boolean) => {
      const sim = simRef.current;
      if (!sim.running || sim.paused || sim.crashed) return;
      sim.holding = isPressDown;
      if (!isPressDown) return;

      if (!audioRef.current) audioRef.current = createBeatAudio();
      audioRef.current.ensure();

      sim.totalTapsRun += 1;
      sim.jumpBufferTimer = 0.14;

      // Measure phase alignment with BPM step
      const beatPeriod = 60 / sim.stage.bpm;
      const phase = (sim.beatClockSec % beatPeriod) / beatPeriod;
      const distFromBeat = Math.min(phase, 1 - phase);
      if (distFromBeat <= 0.19) {
        sim.onBeatHitsRun += 1;
        sim.combo += 1;
        if (sim.combo > sim.bestComboRun) sim.bestComboRun = sim.combo;
        if (sim.combo >= 2 && sim.combo % 3 === 0) {
          const mult = Math.min(4, 1 + Math.floor(sim.combo / 3));
          sim.runShards += mult * 2;
          pushNotice(`ON-BEAT x${mult}!`, sim.worldX, sim.playerY - 26, '#22d3ee');
        }
      } else {
        sim.combo = 0;
      }
      setHudCombo(sim.combo);

      // Immediate UFO hop / Ball snap / Orb trigger check
      if (sim.mode === 'ufo') {
        sim.playerVy = -450 * sim.gravDir;
        sim.onGround = false;
        spawnBurst(sim.worldX + BW_PLAYER_SIZE / 2, sim.playerY + BW_PLAYER_SIZE / 2, '#c084fc', 6);
        if (!sim.muted) audioRef.current?.playJump();
        sim.jumpBufferTimer = 0;
      } else if (sim.mode === 'ball' && sim.onGround) {
        sim.gravDir = sim.gravDir === 1 ? -1 : 1;
        sim.onGround = false;
        sim.playerVy = 180 * sim.gravDir;
        spawnBurst(sim.worldX + BW_PLAYER_SIZE / 2, sim.playerY + BW_PLAYER_SIZE / 2, '#fbbf24', 8);
        if (!sim.muted) audioRef.current?.playPortal();
        sim.jumpBufferTimer = 0;
      }
    },
    [pushNotice, spawnBurst]
  );

  // Keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING' && gameState !== 'PAUSED') return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (!e.repeat && gameState === 'PLAYING') registerTapInput(true);
      } else if (e.code === 'Escape') {
        e.preventDefault();
        simRef.current.paused = !simRef.current.paused;
        setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev));
      } else if (e.code === 'KeyP' && gameState === 'PLAYING') {
        e.preventDefault();
        setPracticeMode((p) => !p);
      } else if (e.code === 'KeyC' && gameState === 'PLAYING') {
        e.preventDefault();
        placeManualCheckpoint();
      } else if (e.code === 'KeyX' && gameState === 'PLAYING') {
        e.preventDefault();
        removeLastCheckpoint();
      } else if (e.code === 'KeyM') {
        e.preventDefault();
        setMuted((m) => !m);
      } else if (e.code === 'KeyR' && gameState === 'PLAYING') {
        e.preventDefault();
        simRef.current.checkpoints = [];
        setHudCheckpoints(0);
        resetToAttemptOrCheckpoint();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        simRef.current.holding = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [gameState, placeManualCheckpoint, registerTapInput, removeLastCheckpoint, resetToAttemptOrCheckpoint]);

  // Main 60fps requestAnimationFrame Physics + Canvas Renderer
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;

    const handleCrash = () => {
      const sim = simRef.current;
      if (sim.crashed) return;
      sim.crashed = true;
      sim.crashRespawnTimer = sim.autoRetry ? 0.36 : 0.99;
      sim.shakeMag = 10;
      spawnBurst(sim.worldX + BW_PLAYER_SIZE / 2, sim.playerY + BW_PLAYER_SIZE / 2, '#fb7185', 22);
      if (!sim.muted) audioRef.current?.playCrash();

      const pct = sim.endless
        ? Math.min(100, Math.round((sim.worldX / 4500) * 100))
        : Math.min(99, Math.round((sim.worldX / sim.stage.lengthPx) * 100));
      const meters = Math.round(sim.worldX / 16);

      const curr = saveRef.current;
      const nextBestPct = { ...curr.bestPercentByStage };
      if (!sim.endless) {
        nextBestPct[sim.stage.id] = Math.max(nextBestPct[sim.stage.id] || 0, pct);
      }
      persistProgress({
        bestPercentByStage: nextBestPct,
        totalAttempts: curr.totalAttempts + 1,
        totalTaps: curr.totalTaps + sim.totalTapsRun,
        onBeatHits: curr.onBeatHits + sim.onBeatHitsRun,
        bestCombo: Math.max(curr.bestCombo, sim.bestComboRun),
        bestEndlessMeters: sim.endless ? Math.max(curr.bestEndlessMeters, meters) : curr.bestEndlessMeters,
        shards: curr.shards + sim.runShards,
      });
      sim.totalTapsRun = 0;
      sim.onBeatHitsRun = 0;
      sim.runShards = 0;

      if (!sim.autoRetry) {
        sim.running = false;
        setRunOutcomeText(
          sim.endless
            ? `${meters} m`
            : `${pct}%`
        );
        setRunEndRewardShards(0);
        setGameState('GAME_OVER');
      }
    };

    const handleStageVictory = () => {
      const sim = simRef.current;
      sim.running = false;
      if (!sim.muted) audioRef.current?.playVictory();
      spawnBurst(sim.worldX + BW_PLAYER_SIZE / 2, sim.playerY, '#34d399', 30);

      const usedObbyAssist = sim.practice || (sim.obbyEnabled && sim.triggeredObbyIds.size > 0 && sim.attempts > 1);
      const curr = saveRef.current;
      const nextBestPct = { ...curr.bestPercentByStage, [sim.stage.id]: 100 };
      const nextCleared = !usedObbyAssist && !curr.clearedStageIds.includes(sim.stage.id)
        ? [...curr.clearedStageIds, sim.stage.id]
        : curr.clearedStageIds;
      const nextObbyCleared = !curr.obbyClearedStageIds.includes(sim.stage.id)
        ? [...curr.obbyClearedStageIds, sim.stage.id]
        : curr.obbyClearedStageIds;

      const prevCoins = curr.starsByStage[sim.stage.id] || [];
      const mergedCoins = Array.from(new Set([...prevCoins, ...Array.from(sim.coinsFoundRun)]));
      const nextStarsByStage = { ...curr.starsByStage, [sim.stage.id]: mergedCoins };

      const clearBonus = (usedObbyAssist ? 65 : 130) + sim.stage.stars * 18 + sim.runShards;

      persistProgress(
        {
          bestPercentByStage: nextBestPct,
          clearedStageIds: nextCleared,
          obbyClearedStageIds: nextObbyCleared,
          starsByStage: nextStarsByStage,
          totalAttempts: curr.totalAttempts + 1,
          totalTaps: curr.totalTaps + sim.totalTapsRun,
          onBeatHits: curr.onBeatHits + sim.onBeatHitsRun,
          bestCombo: Math.max(curr.bestCombo, sim.bestComboRun),
          shards: curr.shards + clearBonus,
        },
        true
      );

      setHudPercent(100);
      setRunEndRewardShards(clearBonus);
      setRunOutcomeText(
        usedObbyAssist
          ? isEn
            ? 'Obby Stage Cleared'
            : 'Nivel Terminat (Obby Checkpoints)'
          : isEn
          ? '100% Pure Rhythm Mastery'
          : '100% Maestrie Pură pe Beat'
      );
      setGameState('ROUND_SUMMARY');
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const sim = simRef.current;
      const canvas = canvasRef.current;
      if (!sim.running || !canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!sim.paused) {
        sim.simTime += dt;
        sim.beatClockSec += dt;
        sim.shakeMag = Math.max(0, sim.shakeMag - dt * 28);
        sim.beatPulse = Math.max(0, sim.beatPulse - dt * 3.8);

        // Synth sequencer step (8th notes per BPM)
        const eighthSec = 60 / (sim.stage.bpm * 2);
        const stepNow = Math.floor(sim.beatClockSec / eighthSec);
        if (stepNow !== sim.lastBeatStep) {
          sim.lastBeatStep = stepNow;
          if (stepNow % 2 === 0) sim.beatPulse = 1;
          for (let b = 0; b < sim.eqBars.length; b++) {
            sim.eqBars[b] =
              stepNow % 4 === 0
                ? 0.45 + Math.random() * 0.55
                : 0.18 + Math.random() * 0.45;
          }
          if (!sim.muted && !sim.crashed) {
            audioRef.current?.playBeatStep(stepNow, sim.mode, sim.stage.baseFreq, sim.synthPack);
          }
        }
        for (let b = 0; b < sim.eqBars.length; b++) {
          sim.eqBars[b] = Math.max(0.1, sim.eqBars[b] - dt * 1.45);
        }

        // Particles & Floating Notices update
        for (let i = sim.particles.length - 1; i >= 0; i--) {
          const p = sim.particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt;
          if (p.life <= 0) sim.particles.splice(i, 1);
        }
        for (let i = sim.notices.length - 1; i >= 0; i--) {
          const n = sim.notices[i];
          n.y -= 32 * dt;
          n.life -= dt;
          if (n.life <= 0) sim.notices.splice(i, 1);
        }

        if (sim.crashed) {
          sim.crashRespawnTimer -= dt;
          if (sim.crashRespawnTimer <= 0 && sim.autoRetry) {
            resetToAttemptOrCheckpoint();
          }
        } else {
          // Horizontal scroll
          const endlessRamp = sim.endless ? Math.min(1.38, 1 + sim.worldX / 22000) : 1;
          const vx = sim.stage.baseSpeed * sim.speedMult * endlessRamp;
          sim.worldX += vx * dt;

          if (sim.jumpBufferTimer > 0) sim.jumpBufferTimer -= dt;
          if (sim.dashTimer > 0) sim.dashTimer -= dt;

          // Generate more endless chunks ahead
          if (sim.endless && sim.worldX + 2400 > sim.endlessGeneratedUpToX) {
            const chunk = generateBeatWaveEndlessChunk(sim.endlessChunkIdx++, sim.endlessGeneratedUpToX);
            sim.objects.push(...chunk.objects);
            sim.endlessGeneratedUpToX = chunk.endX;
            if (sim.objects.length > 260) {
              sim.objects = sim.objects.filter((o) => o.x > sim.worldX - 400);
            }
          }

          // Practice auto-checkpoints every 12%
          if (sim.practice && !sim.endless) {
            const pctNow = Math.floor((sim.worldX / sim.stage.lengthPx) * 100);
            if (pctNow >= sim.autoCheckpointPct + 12 && pctNow < 96) {
              sim.autoCheckpointPct = pctNow;
              sim.checkpoints.push({
                x: sim.worldX,
                y: sim.playerY,
                vy: 0,
                mode: sim.mode,
                gravDir: sim.gravDir,
                speedMult: sim.speedMult,
              });
              setHudCheckpoints(sim.checkpoints.length);
            }
          }

          // Vertical physics per vehicle mode
          if (sim.dashTimer > 0) {
            sim.playerVy = 0;
          } else if (sim.mode === 'cube') {
            if ((sim.holding || sim.jumpBufferTimer > 0) && sim.onGround) {
              sim.playerVy = -620 * sim.gravDir;
              sim.onGround = false;
              sim.jumpBufferTimer = 0;
              if (!sim.muted) audioRef.current?.playJump();
            }
            sim.playerVy += 1980 * sim.gravDir * dt;
            if (sim.gravDir === 1) sim.playerVy = Math.min(820, sim.playerVy);
            else sim.playerVy = Math.max(-820, sim.playerVy);
            sim.playerY += sim.playerVy * dt;
            if (!sim.onGround) {
              sim.rotation += 6.6 * sim.gravDir * dt;
            } else {
              sim.rotation = Math.round(sim.rotation / (Math.PI / 2)) * (Math.PI / 2);
            }
          } else if (sim.mode === 'ship') {
            const thrust = sim.holding ? -1360 * sim.gravDir : 940 * sim.gravDir;
            sim.playerVy += thrust * dt;
            sim.playerVy = Math.max(-440, Math.min(440, sim.playerVy));
            sim.playerY += sim.playerVy * dt;
            sim.rotation = (sim.playerVy / 450) * 0.45;
            sim.onGround = false;
          } else if (sim.mode === 'wave') {
            const waveSpeed = vx * 0.92;
            const goingUp = sim.gravDir === 1 ? sim.holding : !sim.holding;
            sim.playerVy = goingUp ? -waveSpeed : waveSpeed;
            sim.playerY += sim.playerVy * dt;
            sim.rotation = Math.atan2(sim.playerVy, vx);
            sim.onGround = false;
          } else if (sim.mode === 'ball') {
            sim.playerVy += 1750 * sim.gravDir * dt;
            if (sim.gravDir === 1) sim.playerVy = Math.min(790, sim.playerVy);
            else sim.playerVy = Math.max(-790, sim.playerVy);
            sim.playerY += sim.playerVy * dt;
            sim.rotation += 8.2 * sim.gravDir * dt;
          } else if (sim.mode === 'ufo') {
            sim.playerVy += 1450 * sim.gravDir * dt;
            if (sim.gravDir === 1) sim.playerVy = Math.min(640, sim.playerVy);
            else sim.playerVy = Math.max(-640, sim.playerVy);
            sim.playerY += sim.playerVy * dt;
            sim.rotation = (sim.playerVy / 650) * 0.25;
            sim.onGround = false;
          }

          // Ground & Ceiling boundary clamping
          sim.onGround = false;
          if (sim.playerY + BW_PLAYER_SIZE >= BW_GROUND_Y) {
            sim.playerY = BW_GROUND_Y - BW_PLAYER_SIZE;
            if (sim.gravDir === 1) {
              sim.playerVy = 0;
              sim.onGround = true;
            } else {
              sim.playerVy = Math.min(0, sim.playerVy);
            }
          }
          if (sim.playerY <= BW_CEILING_Y) {
            sim.playerY = BW_CEILING_Y;
            if (sim.gravDir === -1) {
              sim.playerVy = 0;
              sim.onGround = true;
            } else {
              sim.playerVy = Math.max(0, sim.playerVy);
            }
          }

          // Trail history
          sim.trailPoints.push({
            x: sim.worldX + BW_PLAYER_SIZE * 0.4,
            y: sim.playerY + BW_PLAYER_SIZE * 0.5,
          });
          if (sim.trailPoints.length > 26) sim.trailPoints.shift();

          // Collision Pass
          const px = sim.worldX + 5;
          const py = sim.playerY + 4;
          const pw = BW_PLAYER_SIZE - 10;
          const ph = BW_PLAYER_SIZE - 8;

          for (const obj of sim.objects) {
            if (obj.x + obj.w < sim.worldX - 60 || obj.x > sim.worldX + 120) continue;

            let oy = obj.y;
            if ((obj.type === 'moving_block' || obj.type === 'laser_beam') && obj.moveAmpY && obj.moveSpeed) {
              oy = obj.y + Math.sin(sim.simTime * obj.moveSpeed + (obj.phaseOffset || 0)) * obj.moveAmpY;
            }

            // Roblox Obby disappearing glitch platform logic
            let glitchVanished = false;
            if (obj.type === 'glitch_platform') {
              const touchedAt = sim.glitchTouchedAt[obj.id];
              if (touchedAt !== undefined) {
                const elapsed = sim.simTime - touchedAt;
                if (elapsed > 0.72 && elapsed < 1.95) {
                  glitchVanished = true;
                } else if (elapsed >= 1.95) {
                  delete sim.glitchTouchedAt[obj.id];
                }
              }
            }

            if (obj.type === 'finish') {
              if (sim.worldX + BW_PLAYER_SIZE >= obj.x) {
                handleStageVictory();
                return;
              }
              continue;
            }

            const overlaps =
              px < obj.x + obj.w &&
              px + pw > obj.x &&
              py < oy + obj.h &&
              py + ph > oy;

            if (!overlaps) continue;

            if (obj.type === 'spike' || obj.type === 'spike_down') {
              // Forgiving inner triangle hitbox
              const hx = obj.x + 8;
              const hw = obj.w - 16;
              const hy = obj.type === 'spike' ? oy + 10 : oy + 4;
              const hh = obj.h - 14;
              if (px < hx + hw && px + pw > hx && py < hy + hh && py + ph > hy) {
                handleCrash();
                break;
              }
            } else if (obj.type === 'saw' || obj.type === 'laser_beam') {
              const margin = obj.type === 'saw' ? 9 : 3;
              if (
                px < obj.x + obj.w - margin &&
                px + pw > obj.x + margin &&
                py < oy + obj.h - margin &&
                py + ph > oy + margin
              ) {
                handleCrash();
                break;
              }
            } else if (obj.type === 'block' || obj.type === 'moving_block' || obj.type === 'glitch_platform') {
              if (glitchVanished) continue;
              const prevBottom = sim.playerY + BW_PLAYER_SIZE - sim.playerVy * dt;
              const prevTop = sim.playerY - sim.playerVy * dt;
              const landedFromTop = sim.gravDir === 1 && prevBottom <= oy + 12 && sim.playerVy >= -20;
              const landedFromBottom = sim.gravDir === -1 && prevTop >= oy + obj.h - 12 && sim.playerVy <= 20;

              if (landedFromTop) {
                sim.playerY = oy - BW_PLAYER_SIZE;
                sim.playerVy = 0;
                sim.onGround = true;
                if (obj.type === 'glitch_platform' && sim.glitchTouchedAt[obj.id] === undefined) {
                  sim.glitchTouchedAt[obj.id] = sim.simTime;
                }
              } else if (landedFromBottom) {
                sim.playerY = oy + obj.h;
                sim.playerVy = 0;
                sim.onGround = true;
                if (obj.type === 'glitch_platform' && sim.glitchTouchedAt[obj.id] === undefined) {
                  sim.glitchTouchedAt[obj.id] = sim.simTime;
                }
              } else if (sim.mode === 'ship' || sim.mode === 'ufo') {
                if (sim.playerY + BW_PLAYER_SIZE * 0.5 < oy + obj.h * 0.5) {
                  sim.playerY = oy - BW_PLAYER_SIZE;
                  sim.playerVy = Math.min(0, sim.playerVy);
                } else {
                  sim.playerY = oy + obj.h;
                  sim.playerVy = Math.max(0, sim.playerVy);
                }
              } else {
                handleCrash();
                break;
              }
            } else if (obj.type === 'pad_yellow') {
              sim.playerVy = -720 * sim.gravDir;
              sim.onGround = false;
              spawnBurst(obj.x + obj.w / 2, oy, '#fbbf24', 8);
              if (!sim.muted) audioRef.current?.playOrb();
            } else if (obj.type === 'pad_pink') {
              sim.playerVy = -530 * sim.gravDir;
              sim.onGround = false;
              spawnBurst(obj.x + obj.w / 2, oy, '#f472b6', 8);
              if (!sim.muted) audioRef.current?.playOrb();
            } else if (obj.type === 'pad_gravity') {
              if (!sim.collectedIds.has(obj.id)) {
                sim.collectedIds.add(obj.id);
                sim.gravDir = sim.gravDir === 1 ? -1 : 1;
                sim.playerVy = 420 * sim.gravDir;
                setHudGravFlip(sim.gravDir === -1);
                if (!sim.muted) audioRef.current?.playPortal();
              }
            } else if (obj.type === 'orb_yellow' || obj.type === 'orb_gravity' || obj.type === 'orb_dash') {
              if ((sim.holding || sim.jumpBufferTimer > 0) && !sim.collectedIds.has(obj.id)) {
                sim.collectedIds.add(obj.id);
                sim.jumpBufferTimer = 0;
                if (obj.type === 'orb_yellow') {
                  sim.playerVy = -640 * sim.gravDir;
                  if (!sim.muted) audioRef.current?.playOrb();
                } else if (obj.type === 'orb_gravity') {
                  sim.gravDir = sim.gravDir === 1 ? -1 : 1;
                  sim.playerVy = -260 * sim.gravDir;
                  setHudGravFlip(sim.gravDir === -1);
                  if (!sim.muted) audioRef.current?.playPortal();
                } else {
                  sim.dashTimer = 0.28;
                  sim.playerVy = 0;
                  if (!sim.muted) audioRef.current?.playDash();
                }
                spawnBurst(obj.x + obj.w / 2, oy + obj.h / 2, '#38bdf8', 10);
              }
            } else if (obj.type === 'obby_checkpoint') {
              if (!sim.triggeredObbyIds.has(obj.id)) {
                sim.triggeredObbyIds.add(obj.id);
                sim.runShards += 15;
                if (sim.obbyEnabled) {
                  sim.checkpoints.push({
                    x: obj.x,
                    y: Math.min(BW_GROUND_Y - BW_PLAYER_SIZE, Math.max(BW_CEILING_Y, sim.playerY)),
                    vy: 0,
                    mode: sim.mode,
                    gravDir: sim.gravDir,
                    speedMult: sim.speedMult,
                  });
                  setHudCheckpoints(sim.checkpoints.length);
                }
                pushNotice(`OBBY STAGE ${obj.stageNumber || 1} +15`, obj.x, oy - 14, '#34d399');
                spawnBurst(obj.x + 14, oy + 20, '#34d399', 12);
                if (!sim.muted) audioRef.current?.playFlag();
              }
            } else if (obj.type === 'beat_ring') {
              if (!sim.collectedIds.has(obj.id)) {
                sim.collectedIds.add(obj.id);
                sim.runShards += 12;
                pushNotice('+12 SHARDS', obj.x, oy - 10, '#22d3ee');
                spawnBurst(obj.x + 14, oy + 14, '#22d3ee', 8);
                if (!sim.muted) audioRef.current?.playCoin();
              }
            } else if (obj.type === 'star_coin') {
              if (!sim.collectedIds.has(obj.id)) {
                sim.collectedIds.add(obj.id);
                if (obj.coinIndex !== undefined) sim.coinsFoundRun.add(obj.coinIndex);
                sim.runShards += 45;
                pushNotice('STAR COIN +45', obj.x, oy - 14, '#fbbf24');
                spawnBurst(obj.x + 16, oy + 16, '#fbbf24', 14);
                if (!sim.muted) audioRef.current?.playCoin();
              }
            } else if (obj.type.startsWith('portal_') && !sim.collectedIds.has(obj.id)) {
              sim.collectedIds.add(obj.id);
              if (obj.type === 'portal_cube') sim.mode = 'cube';
              else if (obj.type === 'portal_ship') sim.mode = 'ship';
              else if (obj.type === 'portal_wave') sim.mode = 'wave';
              else if (obj.type === 'portal_ball') sim.mode = 'ball';
              else if (obj.type === 'portal_ufo') sim.mode = 'ufo';
              else if (obj.type === 'portal_gravity_flip') sim.gravDir = -1;
              else if (obj.type === 'portal_gravity_norm') sim.gravDir = 1;
              else if (obj.type === 'portal_speed_1x') sim.speedMult = 1;
              else if (obj.type === 'portal_speed_fast') sim.speedMult = 1.4;
              else if (obj.type === 'portal_speed_hyper') sim.speedMult = 1.8;
              setHudMode(sim.mode);
              setHudSpeedMult(sim.speedMult);
              setHudGravFlip(sim.gravDir === -1);
              spawnBurst(obj.x + 19, oy + obj.h / 2, '#38bdf8', 12);
              if (!sim.muted) audioRef.current?.playPortal();
            }
          }
        }
      }

      // Throttled HUD React sync
      hudSyncAccum += dt;
      if (hudSyncAccum >= 0.08) {
        hudSyncAccum = 0;
        const pct = sim.endless
          ? Math.min(100, Math.round(((sim.worldX % 3000) / 3000) * 100))
          : Math.min(100, Math.round((sim.worldX / sim.stage.lengthPx) * 100));
        setHudPercent(pct);
        setHudMeters(Math.round(sim.worldX / 16));
        setHudRunShards(sim.runShards);
      }

      // ============================
      // CANVAS RENDERING
      // ============================
      const camX = sim.worldX - 205;
      const sx = sim.shakeMag > 0 ? (Math.random() - 0.5) * sim.shakeMag : 0;
      const sy = sim.shakeMag > 0 ? (Math.random() - 0.5) * sim.shakeMag : 0;

      ctx.save();
      ctx.translate(sx, sy);

      // Sky gradient reacting subtly to beat pulse
      const skyGrad = ctx.createLinearGradient(0, 0, 0, BW_CANVAS_H);
      skyGrad.addColorStop(0, sim.stage.bgTopHex);
      skyGrad.addColorStop(1, sim.stage.bgBottomHex);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, BW_CANVAS_W, BW_CANVAS_H);

      if (sim.beatPulse > 0.05) {
        ctx.fillStyle = `${sim.stage.accentHex}${Math.round(sim.beatPulse * 22)
          .toString(16)
          .padStart(2, '0')}`;
        ctx.fillRect(0, 0, BW_CANVAS_W, BW_CANVAS_H);
      }

      // Parallax background grid
      ctx.strokeStyle = `${sim.stage.gridHex}44`;
      ctx.lineWidth = 1;
      const gridStep = 64;
      const offsetGrid = -((camX * 0.45) % gridStep);
      for (let gx = offsetGrid; gx < BW_CANVAS_W; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, BW_CEILING_Y);
        ctx.lineTo(gx, BW_GROUND_Y);
        ctx.stroke();
      }
      for (let gy = BW_CEILING_Y; gy <= BW_GROUND_Y; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(BW_CANVAS_W, gy);
        ctx.stroke();
      }

      // Audio-Reactive Equalizer Bars along bottom floor strip
      const barW = BW_CANVAS_W / sim.eqBars.length;
      for (let b = 0; b < sim.eqBars.length; b++) {
        const bh = sim.eqBars[b] * 72;
        ctx.fillStyle = b % 2 === 0 ? `${sim.stage.accentHex}55` : `${sim.stage.secondaryHex}55`;
        ctx.fillRect(b * barW + 4, BW_CANVAS_H - bh, barW - 8, bh);
      }

      // Ceiling & Floor Neon Borders
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, BW_CANVAS_W, BW_CEILING_Y);
      ctx.fillRect(0, BW_GROUND_Y, BW_CANVAS_W, BW_CANVAS_H - BW_GROUND_Y);
      ctx.strokeStyle = sim.stage.accentHex;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, BW_CEILING_Y);
      ctx.lineTo(BW_CANVAS_W, BW_CEILING_Y);
      ctx.moveTo(0, BW_GROUND_Y);
      ctx.lineTo(BW_CANVAS_W, BW_GROUND_Y);
      ctx.stroke();

      // Checkpoints flags placed in world
      for (const cp of sim.checkpoints) {
        const screenX = cp.x - camX;
        if (screenX < -30 || screenX > BW_CANVAS_W + 30) continue;
        ctx.fillStyle = '#34d399';
        ctx.fillRect(screenX + 6, cp.y - 10, 3, 42);
        ctx.beginPath();
        ctx.moveTo(screenX + 9, cp.y - 10);
        ctx.lineTo(screenX + 27, cp.y - 2);
        ctx.lineTo(screenX + 9, cp.y + 7);
        ctx.closePath();
        ctx.fill();
      }

      // World Objects Rendering
      for (const obj of sim.objects) {
        const sxObj = obj.x - camX;
        if (sxObj + obj.w < -40 || sxObj > BW_CANVAS_W + 40) continue;
        let oy = obj.y;
        if ((obj.type === 'moving_block' || obj.type === 'laser_beam') && obj.moveAmpY && obj.moveSpeed) {
          oy = obj.y + Math.sin(sim.simTime * obj.moveSpeed + (obj.phaseOffset || 0)) * obj.moveAmpY;
        }

        if (obj.type === 'spike' || obj.type === 'spike_down') {
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 2;
          ctx.beginPath();
          if (obj.type === 'spike') {
            ctx.moveTo(sxObj, oy + obj.h);
            ctx.lineTo(sxObj + obj.w / 2, oy);
            ctx.lineTo(sxObj + obj.w, oy + obj.h);
          } else {
            ctx.moveTo(sxObj, oy);
            ctx.lineTo(sxObj + obj.w / 2, oy + obj.h);
            ctx.lineTo(sxObj + obj.w, oy);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (obj.type === 'block' || obj.type === 'moving_block') {
          ctx.fillStyle = obj.type === 'moving_block' ? '#1e1b4b' : '#0f172a';
          ctx.strokeStyle = obj.type === 'moving_block' ? '#c084fc' : sim.stage.accentHex;
          ctx.lineWidth = 2;
          ctx.fillRect(sxObj, oy, obj.w, obj.h);
          ctx.strokeRect(sxObj, oy, obj.w, obj.h);
        } else if (obj.type === 'glitch_platform') {
          const touchedAt = sim.glitchTouchedAt[obj.id];
          let alpha = 1;
          let vanished = false;
          if (touchedAt !== undefined) {
            const elapsed = sim.simTime - touchedAt;
            if (elapsed > 0.72 && elapsed < 1.95) vanished = true;
            else if (elapsed <= 0.72) alpha = Math.sin(elapsed * 28) > 0 ? 0.95 : 0.35;
          }
          ctx.save();
          ctx.globalAlpha = vanished ? 0.16 : alpha;
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = touchedAt !== undefined ? '#fbbf24' : '#34d399';
          ctx.lineWidth = 2;
          ctx.setLineDash(vanished ? [6, 4] : []);
          ctx.fillRect(sxObj, oy, obj.w, obj.h);
          ctx.strokeRect(sxObj, oy, obj.w, obj.h);
          ctx.restore();
        } else if (obj.type === 'laser_beam') {
          ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
          ctx.fillRect(sxObj - 3, oy, obj.w + 6, obj.h);
          ctx.fillStyle = '#fb7185';
          ctx.fillRect(sxObj + 4, oy, obj.w - 8, obj.h);
        } else if (obj.type === 'saw') {
          const r = obj.w / 2;
          const cx = sxObj + r;
          const cy = oy + r;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(sim.simTime * 5.2);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let k = 0; k < 12; k++) {
            const a = (k * Math.PI * 2) / 12;
            const rad = k % 2 === 0 ? r : r * 0.65;
            if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else if (obj.type === 'pad_yellow' || obj.type === 'pad_pink' || obj.type === 'pad_gravity') {
          ctx.fillStyle =
            obj.type === 'pad_pink' ? '#f472b6' : obj.type === 'pad_gravity' ? '#38bdf8' : '#fbbf24';
          ctx.fillRect(sxObj, oy + 4, obj.w, obj.h - 4);
        } else if (obj.type === 'orb_yellow' || obj.type === 'orb_gravity' || obj.type === 'orb_dash') {
          const col = obj.type === 'orb_yellow' ? '#fbbf24' : obj.type === 'orb_gravity' ? '#38bdf8' : '#34d399';
          ctx.strokeStyle = col;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(sxObj + obj.w / 2, oy + obj.h / 2, obj.w * 0.45, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `${col}55`;
          ctx.fill();
        } else if (obj.type === 'obby_checkpoint') {
          const hit = sim.triggeredObbyIds.has(obj.id);
          ctx.fillStyle = hit ? '#34d399' : '#94a3b8';
          ctx.fillRect(sxObj + 4, oy, 4, obj.h);
          ctx.beginPath();
          ctx.moveTo(sxObj + 8, oy);
          ctx.lineTo(sxObj + 32, oy + 14);
          ctx.lineTo(sxObj + 8, oy + 28);
          ctx.closePath();
          ctx.fill();
        } else if (obj.type === 'beat_ring' && !sim.collectedIds.has(obj.id)) {
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(sxObj + 14, oy + 14, 10 + sim.beatPulse * 3, 0, Math.PI * 2);
          ctx.stroke();
        } else if (obj.type === 'star_coin' && !sim.collectedIds.has(obj.id)) {
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sxObj + 16, oy + 16, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (obj.type === 'finish') {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
          ctx.fillRect(sxObj, oy, obj.w, obj.h);
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 3;
          ctx.strokeRect(sxObj, oy, obj.w, obj.h);
        } else if (obj.type.startsWith('portal_')) {
          const portalColor =
            obj.type === 'portal_ship'
              ? '#fb7185'
              : obj.type === 'portal_wave'
              ? '#34d399'
              : obj.type === 'portal_ball'
              ? '#fbbf24'
              : obj.type === 'portal_ufo'
              ? '#c084fc'
              : obj.type.includes('gravity')
              ? '#38bdf8'
              : '#22d3ee';
          ctx.strokeStyle = portalColor;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(sxObj + obj.w / 2, oy + obj.h / 2, obj.w * 0.45, obj.h * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `${portalColor}22`;
          ctx.fill();
        }
      }

      // Neon Ribbon Trail
      if (sim.trailPoints.length > 1) {
        const trailGrad = ctx.createLinearGradient(0, 0, BW_CANVAS_W, 0);
        trailGrad.addColorStop(0, sim.trail.colorB);
        trailGrad.addColorStop(1, sim.trail.colorA);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = sim.mode === 'wave' ? 6 : 8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        sim.trailPoints.forEach((pt, idx) => {
          const tx = pt.x - camX;
          if (idx === 0) ctx.moveTo(tx, pt.y);
          else ctx.lineTo(tx, pt.y);
        });
        ctx.stroke();
      }

      // Player Chassis Sprite
      if (!sim.crashed) {
        const pxCenter = sim.worldX - camX + BW_PLAYER_SIZE / 2;
        const pyCenter = sim.playerY + BW_PLAYER_SIZE / 2;
        ctx.save();
        ctx.translate(pxCenter, pyCenter);
        ctx.rotate(sim.rotation);
        if (sim.gravDir === -1) ctx.scale(1, -1);

        ctx.fillStyle = sim.chassis.secondaryHex;
        ctx.strokeStyle = sim.chassis.primaryHex;
        ctx.lineWidth = 2.5;

        if (sim.mode === 'wave') {
          ctx.beginPath();
          ctx.moveTo(16, 0);
          ctx.lineTo(-14, -12);
          ctx.lineTo(-8, 0);
          ctx.lineTo(-14, 12);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (sim.mode === 'ship') {
          ctx.beginPath();
          ctx.moveTo(18, 2);
          ctx.lineTo(-14, -10);
          ctx.lineTo(-14, 12);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = sim.chassis.primaryHex;
          ctx.fillRect(-6, -12, 12, 8);
        } else if (sim.mode === 'ball') {
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-10, 0);
          ctx.lineTo(10, 0);
          ctx.moveTo(0, -10);
          ctx.lineTo(0, 10);
          ctx.stroke();
        } else if (sim.mode === 'ufo') {
          ctx.beginPath();
          ctx.ellipse(0, 4, 16, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, -3, 8, Math.PI, 0);
          ctx.stroke();
        } else {
          // Cube
          ctx.fillRect(-15, -15, 30, 30);
          ctx.strokeRect(-15, -15, 30, 30);
          ctx.fillStyle = sim.chassis.primaryHex;
          ctx.fillRect(-7, -7, 14, 14);
        }
        ctx.restore();
      }

      // Burst particles & floating beat notices
      for (const p of sim.particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - camX, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      for (const n of sim.notices) {
        ctx.globalAlpha = Math.max(0, n.life / n.maxLife);
        ctx.fillStyle = n.color;
        ctx.fillText(n.text, n.x - camX, n.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [gameState, isEn, persistProgress, pushNotice, resetToAttemptOrCheckpoint, spawnBurst]);

  const handleBuyOrEquipChassis = (item: BeatWaveChassisDef) => {
    if (saveData.unlockedChassis.includes(item.id)) {
      persistProgress({ equippedChassis: item.id }, true);
      return;
    }
    if (saveData.shards < item.costShards) return;
    persistProgress(
      {
        shards: saveData.shards - item.costShards,
        unlockedChassis: [...saveData.unlockedChassis, item.id],
        equippedChassis: item.id,
      },
      true
    );
    if (!muted) audioRef.current?.playCoin();
  };

  const handleBuyOrEquipTrail = (item: BeatWaveTrailDef) => {
    if (saveData.unlockedTrails.includes(item.id)) {
      persistProgress({ equippedTrail: item.id }, true);
      return;
    }
    if (saveData.shards < item.costShards) return;
    persistProgress(
      {
        shards: saveData.shards - item.costShards,
        unlockedTrails: [...saveData.unlockedTrails, item.id],
        equippedTrail: item.id,
      },
      true
    );
    if (!muted) audioRef.current?.playCoin();
  };

  const handleBuyOrEquipSynth = (id: BeatWaveSynthPackId, costShards: number) => {
    if (saveData.unlockedSynths.includes(id)) {
      persistProgress({ equippedSynth: id }, true);
      return;
    }
    if (saveData.shards < costShards) return;
    persistProgress(
      {
        shards: saveData.shards - costShards,
        unlockedSynths: [...saveData.unlockedSynths, id],
        equippedSynth: id,
      },
      true
    );
    if (!muted) audioRef.current?.playCoin();
  };

  const currentQuiz: BeatWaveQuizPrompt = BEAT_WAVE_QUIZ_PROMPTS[quizIndex % BEAT_WAVE_QUIZ_PROMPTS.length];

  const handleAnswerQuiz = (optIdx: number) => {
    if (quizChoice !== null) return;
    setQuizChoice(optIdx);
    if (optIdx === currentQuiz.correctIndex) {
      if (!muted) audioRef.current?.playCoin();
      if (!quizSolvedIds.includes(currentQuiz.id)) {
        setQuizSolvedIds((prev) => [...prev, currentQuiz.id]);
        persistProgress(
          {
            shards: saveData.shards + 120,
            vaultQuizzesSolved: saveData.vaultQuizzesSolved + 1,
          },
          true
        );
      }
    } else if (!muted) {
      audioRef.current?.playCrash();
    }
  };

  const normalizedXP = Math.min(3000, Math.round(saveData.rankScore * 0.5));
  const totalStarsCollected = useMemo(
    () =>
      (Object.values(saveData.starsByStage) as number[][]).reduce(
        (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
        0
      ),
    [saveData.starsByStage]
  );

  return (
    <div className="w-full min-w-0 overflow-x-hidden min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Compact Single-Row Top Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 px-2 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              simRef.current.running = false;
              onBack();
            }}
            className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Arcade</span>
          </button>
          <h1 className="text-base sm:text-xl font-black tracking-tight text-white truncate">
            Cyber Dash: Beat Wave
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0 tabular-nums text-xs font-mono">
          <span className="hidden md:inline text-slate-400">
            {studentName || activeStudent?.username || (isEn ? 'Guest' : 'Vizitator')}
            {' · '}
            {normalizedXP}/3000 XP
          </span>
          <span className="text-amber-300 font-bold whitespace-nowrap">
            {saveData.shards} Shards
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="min-h-[42px] min-w-[42px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-0.5 py-2 sm:p-6 flex flex-col gap-4 sm:gap-5">
        {gameState === 'TITLE_MENU' ? (
          <>
            {/* Hero Cover Banner */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="min-w-0 lg:col-span-5 relative min-h-[200px] bg-gradient-to-br from-slate-900 via-cyan-950/60 to-slate-950 flex items-center justify-center">
                {!heroImgFailed ? (
                  <img
                    src="/assets/og-cyber-dash-beat-wave.jpg"
                    alt={isEn ? 'Cyber Dash Beat Wave key artwork' : 'Ilustrație Cyber Dash Beat Wave'}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="p-6 text-center flex flex-col items-center justify-center gap-2">
                    <Music2 className="w-12 h-12 text-cyan-400" />
                    <span className="text-sm font-bold text-slate-200">Cyber Dash: Beat Wave</span>
                  </div>
                )}
              </div>

              <div className="min-w-0 lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-slate-400 mb-2 flex flex-wrap items-center gap-2">
                    <span>Geometry Dash × Roblox Obby</span>
                    <span aria-hidden="true">·</span>
                    <span>Web Audio BPM Synth</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <Cloud className="w-3.5 h-3.5" />
                      {activeStudent ? (isEn ? 'Cloud Synced' : 'Salvare Cloud') : isEn ? 'Local Save' : 'Salvare Locală'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight text-balance">
                    {isEn
                      ? 'One-Tap Rhythm Platformer & Obby Gravity Gauntlet'
                      : 'Rhythm & Gravity Dash Sincronizat pe Beat cu Obby Checkpoints'}
                  </h2>
                  <p className="text-slate-300 text-sm mt-2 leading-relaxed max-w-2xl">
                    {isEn
                      ? 'Time jumps, ship thrusts, 45° wave tunnels, gravity-ball ceiling snaps, and UFO hops to live synthesized tracks. Enable Practice or Obby Checkpoints to train hard laser towers.'
                      : 'Sincronizează săriturile cu Cubul, zborul cu Nava, zig-zag-ul Wave 45°, gravitația inversată la Ball și săriturile UFO pe muzică sintetizată live în Web Audio.'}
                  </p>
                </div>

                {/* Tabular Progress Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800 text-xs tabular-nums">
                  <div>
                    <div className="text-slate-400">{isEn ? 'Stages Cleared' : 'Nivele Terminate'}</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {saveData.clearedStageIds.length} / {BEAT_WAVE_STAGES.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">{isEn ? 'Star Coins' : 'Monede Star'}</div>
                    <div className="text-base font-bold text-amber-300 mt-0.5">{totalStarsCollected} / 18</div>
                  </div>
                  <div>
                    <div className="text-slate-400">{isEn ? 'Endless Best' : 'Record Endless'}</div>
                    <div className="text-base font-bold text-cyan-300 mt-0.5">{saveData.bestEndlessMeters} m</div>
                  </div>
                  <div>
                    <div className="text-slate-400">{isEn ? 'Leaderboard XP' : 'XP Clasament'}</div>
                    <div className="text-base font-bold text-emerald-300 mt-0.5">{normalizedXP} / 3000</div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => startStageRun(selectedStage, false, false)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isEn ? 'Start Game' : 'Începe Jocul'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startStageRun(selectedStage, false, true)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Flag className="w-4 h-4" />
                    <span>{isEn ? 'Practice Mode' : 'Mod Practice'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startStageRun(BEAT_WAVE_STAGES[2], true, false)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>{isEn ? 'Endless Obby' : 'Endless Obby'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Sub-Navigation Tabs + Obby Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto max-w-full scrollbar-none">
                <button
                  type="button"
                  onClick={() => setHubTab('stages')}
                  className={`min-h-[40px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    hubTab === 'stages' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isEn ? '6 Beat Stages' : '6 Nivele Beat'}
                </button>
                <button
                  type="button"
                  onClick={() => setHubTab('garage')}
                  className={`min-h-[40px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    hubTab === 'garage' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Palette className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Garage & Synth' : 'Garaj & Synth'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHubTab('vault')}
                  className={`min-h-[40px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    hubTab === 'vault' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Beat CS Vault' : 'Quiz TIC (+Shards)'}</span>
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-slate-300 font-medium cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={obbyCheckpointsEnabled}
                  onChange={(e) => setObbyCheckpointsEnabled(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 rounded"
                />
                <span>
                  {isEn
                    ? 'Obby Stage Flags Enabled'
                    : 'Activează Steaguri Checkpoint Obby'}
                </span>
              </label>
            </div>

            {/* Tab 1: 6 Progressive Stages */}
            {hubTab === 'stages' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {BEAT_WAVE_STAGES.map((lvl) => {
                  const pct = saveData.bestPercentByStage[lvl.id] || 0;
                  const pureClear = saveData.clearedStageIds.includes(lvl.id);
                  const obbyClear = saveData.obbyClearedStageIds.includes(lvl.id);
                  const coins = saveData.starsByStage[lvl.id]?.length || 0;
                  const isSelected = selectedStageId === lvl.id;

                  return (
                    <article
                      key={lvl.id}
                      onClick={() => setSelectedStageId(lvl.id)}
                      className={`rounded-2xl border p-4 sm:p-5 bg-slate-900 flex flex-col justify-between gap-4 cursor-pointer transition-colors ${
                        isSelected ? 'border-cyan-400' : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-mono text-slate-400 flex items-center justify-between gap-2 mb-1.5">
                          <span>
                            {lvl.bpm} BPM · {isEn ? lvl.difficultyEn : lvl.difficultyRo} · {lvl.stars}★
                          </span>
                          <span className="tabular-nums text-amber-300 font-bold">{coins}/3 ★</span>
                        </div>
                        <h3 className="text-lg font-extrabold text-white">
                          {isEn ? lvl.nameEn : lvl.nameRo}
                        </h3>
                        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                          {isEn ? lvl.subtitleEn : lvl.subtitleRo}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="text-xs font-mono text-slate-400 flex items-center justify-between tabular-nums">
                          <span>
                            {pureClear
                              ? isEn
                                ? '100% Pure Rhythm'
                                : '100% Ritm Pur'
                              : obbyClear
                              ? isEn
                                ? 'Obby Cleared'
                                : 'Terminat cu Obby'
                              : `${lvl.featuredModes.map((m) => MODE_LABELS[m].en).join(' / ')}`}
                          </span>
                          <span className="text-white font-bold">{pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                          <div
                            className="h-full transition-all"
                            style={{ width: `${pct}%`, backgroundColor: lvl.accentHex }}
                          />
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              startStageRun(lvl, false, false);
                            }}
                            className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isEn ? 'Play Stage' : 'Joacă Nivel'}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              startStageRun(lvl, false, true);
                            }}
                            className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Practice
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Tab 2: Garage & Web Audio Synth Packs */}
            {hubTab === 'garage' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-200 mb-3">
                    {isEn ? '01. Vehicle Chassis Skins' : '01. Skin-uri Șasiu Vehicul'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {BEAT_WAVE_CHASSIS.map((ch) => {
                      const owned = saveData.unlockedChassis.includes(ch.id);
                      const equipped = saveData.equippedChassis === ch.id;
                      const canAfford = saveData.shards >= ch.costShards;
                      return (
                        <div
                          key={ch.id}
                          className="rounded-2xl border border-slate-800 bg-slate-900 p-4 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="w-10 h-10 rounded-lg border-2 shrink-0"
                              style={{ backgroundColor: ch.secondaryHex, borderColor: ch.primaryHex }}
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-white truncate">
                                {isEn ? ch.nameEn : ch.nameRo}
                              </div>
                              <div className="text-xs text-slate-400 tabular-nums">
                                {owned
                                  ? equipped
                                    ? isEn
                                      ? 'Equipped'
                                      : 'Echipat'
                                    : isEn
                                    ? 'Unlocked'
                                    : 'Deblocat'
                                  : `${ch.costShards} Shards`}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={!owned && !canAfford}
                            onClick={() => handleBuyOrEquipChassis(ch)}
                            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                              equipped
                                ? 'bg-emerald-600 text-white'
                                : owned
                                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                : canAfford
                                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {equipped ? (isEn ? 'Active' : 'Activ') : owned ? (isEn ? 'Equip' : 'Echipează') : isEn ? 'Unlock' : 'Cumpără'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-200 mb-3">
                    {isEn ? '02. Ribbon Trails & Synth Audio Packs' : '02. Urme Neon & Pachete Audio Synth'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {BEAT_WAVE_TRAILS.map((tr) => {
                      const owned = saveData.unlockedTrails.includes(tr.id);
                      const equipped = saveData.equippedTrail === tr.id;
                      const canAfford = saveData.shards >= tr.costShards;
                      return (
                        <div
                          key={tr.id}
                          className="rounded-2xl border border-slate-800 bg-slate-900 p-4 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="w-10 h-3 rounded-full shrink-0"
                              style={{ background: `linear-gradient(90deg, ${tr.colorB}, ${tr.colorA})` }}
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-white truncate">
                                {isEn ? tr.nameEn : tr.nameRo}
                              </div>
                              <div className="text-xs text-slate-400 tabular-nums">
                                {owned ? (equipped ? (isEn ? 'Active Trail' : 'Activă') : isEn ? 'Unlocked' : 'Deblocată') : `${tr.costShards} Shards`}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={!owned && !canAfford}
                            onClick={() => handleBuyOrEquipTrail(tr)}
                            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                              equipped
                                ? 'bg-emerald-600 text-white'
                                : owned
                                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                : canAfford
                                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {equipped ? (isEn ? 'Active' : 'Activ') : owned ? (isEn ? 'Equip' : 'Echipează') : isEn ? 'Unlock' : 'Cumpără'}
                          </button>
                        </div>
                      );
                    })}

                    {BEAT_WAVE_SYNTH_PACKS.map((sp) => {
                      const owned = saveData.unlockedSynths.includes(sp.id);
                      const equipped = saveData.equippedSynth === sp.id;
                      const canAfford = saveData.shards >= sp.costShards;
                      return (
                        <div
                          key={sp.id}
                          className="rounded-2xl border border-slate-800 bg-slate-900 p-4 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-white truncate">
                              {isEn ? sp.nameEn : sp.nameRo}
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              {isEn ? sp.descEn : sp.descRo}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={!owned && !canAfford}
                            onClick={() => handleBuyOrEquipSynth(sp.id, sp.costShards)}
                            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                              equipped
                                ? 'bg-emerald-600 text-white'
                                : owned
                                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                : canAfford
                                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {equipped ? (isEn ? 'Active' : 'Activ') : owned ? (isEn ? 'Equip' : 'Activează') : `${sp.costShards} S`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Beat CS Vault (ICT Quiz for Bonus Shards & XP) */}
            {hubTab === 'vault' && (
              <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6 max-w-3xl">
                <div className="text-xs font-mono text-slate-400 mb-2 flex items-center justify-between gap-2">
                  <span>{isEn ? currentQuiz.topicEn : currentQuiz.topicRo}</span>
                  <span className="tabular-nums text-emerald-300">
                    {isEn ? `Solved: ${saveData.vaultQuizzesSolved}` : `Rezolvate: ${saveData.vaultQuizzesSolved}`} · +120 Shards
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
                  {isEn ? currentQuiz.questionEn : currentQuiz.questionRo}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuiz.options.map((opt, idx) => {
                    const picked = quizChoice === idx;
                    const isCorrect = idx === currentQuiz.correctIndex;
                    let cls = 'bg-slate-950 border-slate-800 hover:border-cyan-400 text-slate-200';
                    if (quizChoice !== null) {
                      if (isCorrect) cls = 'bg-emerald-950/60 border-emerald-400 text-emerald-200';
                      else if (picked) cls = 'bg-rose-950/60 border-rose-400 text-rose-200';
                      else cls = 'bg-slate-950 border-slate-800 text-slate-500';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerQuiz(idx)}
                        className={`min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizChoice !== null && (
                  <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-300">
                      {isEn ? currentQuiz.explainEn : currentQuiz.explainRo}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizChoice(null);
                        setQuizIndex((q) => (q + 1) % BEAT_WAVE_QUIZ_PROMPTS.length);
                      }}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isEn ? 'Next Question' : 'Următoarea Întrebare'}
                    </button>
                  </div>
                )}
              </section>
            )}
          </>
        ) : (
          /* ACTIVE PLAYFIELD & HUD */
          <div className="flex flex-col gap-3">
            {/* Clean Unobtrusive Top HUD */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-bold text-white truncate">
                  {isEndless
                    ? 'Endless Beat-Obby'
                    : isEn
                    ? selectedStage.nameEn
                    : selectedStage.nameRo}
                </span>
                <span className="text-cyan-300 font-bold">{MODE_LABELS[hudMode][isEn ? 'en' : 'ro']}</span>
                <span className="text-slate-400">
                  {getSpeedLabel(hudSpeedMult)}
                  {hudGravFlip ? ' · INV' : ''}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-emerald-300 font-bold">
                  {isEndless ? `${hudMeters} m` : `${hudPercent}%`}
                </span>
                <span className="text-slate-300">
                  {isEn ? `Att #${hudAttempts}` : `Înc #${hudAttempts}`}
                </span>
                {hudCombo >= 2 && (
                  <span className="text-amber-300 font-bold">Beat x{hudCombo}</span>
                )}
                <span className="text-cyan-300">+{hudRunShards} S</span>
              </div>
            </div>

            {/* Interactive 960x540 Canvas */}
            <div className="relative rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
              <canvas
                ref={canvasRef}
                width={BW_CANVAS_W}
                height={BW_CANVAS_H}
                style={{ touchAction: 'none' }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  registerTapInput(true);
                }}
                onPointerUp={() => {
                  simRef.current.holding = false;
                }}
                onPointerCancel={() => {
                  simRef.current.holding = false;
                }}
                className="w-full h-auto block cursor-pointer select-none"
              />

              {/* Pause Overlay */}
              {gameState === 'PAUSED' && (
                <div className="absolute inset-0 bg-slate-950/85 flex items-center justify-center p-4">
                  <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 max-w-sm w-full text-center space-y-4">
                    <h2 className="text-xl font-black text-white">{isEn ? 'Paused' : 'Pauză'}</h2>
                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          simRef.current.paused = false;
                          setGameState('PLAYING');
                        }}
                        className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm cursor-pointer"
                      >
                        {isEn ? 'Resume' : 'Continuă'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          simRef.current.paused = false;
                          simRef.current.checkpoints = [];
                          resetToAttemptOrCheckpoint();
                          setGameState('PLAYING');
                        }}
                        className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer"
                      >
                        {isEn ? 'Restart Stage' : 'Reîncepe Nivelul'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          simRef.current.running = false;
                          setGameState('TITLE_MENU');
                        }}
                        className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm cursor-pointer"
                      >
                        {isEn ? 'Stage Select' : 'Meniu Nivele'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Victory / Game Over Modal */}
              {(gameState === 'ROUND_SUMMARY' || gameState === 'GAME_OVER') && (
                <div className="absolute inset-0 bg-slate-950/88 flex items-center justify-center p-4">
                  <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 max-w-md w-full text-center space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mx-auto text-emerald-400">
                      {gameState === 'ROUND_SUMMARY' ? (
                        <Trophy className="w-7 h-7" />
                      ) : (
                        <Shield className="w-7 h-7 text-rose-400" />
                      )}
                    </div>
                    <h2 className="text-2xl font-black text-white">
                      {gameState === 'ROUND_SUMMARY'
                        ? isEn
                          ? 'Stage Complete'
                          : 'Nivel Complet!'
                        : isEn
                        ? 'Run Ended'
                        : 'Cursă Opritǎ'}
                    </h2>
                    <p className="text-sm text-slate-300 font-mono tabular-nums">
                      {runOutcomeText}
                      {runEndRewardShards > 0 ? ` · +${runEndRewardShards} Shards` : ''}
                      {' · '}
                      {isEn ? `Attempts: ${hudAttempts}` : `Încercări: ${hudAttempts}`}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => startStageRun(selectedStage, isEndless, practiceMode)}
                        className="min-h-[44px] px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isEn ? 'Play Again' : 'Joacă Din Nou'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setGameState('TITLE_MENU')}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isEn ? 'Stage Select' : 'Înapoi la Nivele'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Responsive Control Toolbar + Dedicated Mobile Tap Zone */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    simRef.current.paused = !simRef.current.paused;
                    setGameState((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
                  }}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                  <span>{isEn ? 'Pause' : 'Pauză'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPracticeMode((p) => !p)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    practiceMode
                      ? 'bg-emerald-600 border-emerald-400 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Flag className="w-4 h-4" />
                  <span>{practiceMode ? (isEn ? 'Practice On' : 'Practice Activ') : 'Practice'}</span>
                </button>
                <button
                  type="button"
                  onClick={placeManualCheckpoint}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  + Checkpoint ({hudCheckpoints})
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRetry((a) => !a)}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className={`w-4 h-4 ${autoRetry ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span>{isEn ? 'Auto-Retry' : 'Auto-Retry'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    simRef.current.checkpoints = [];
                    setHudCheckpoints(0);
                    resetToAttemptOrCheckpoint();
                  }}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isEn ? 'Reset Run' : 'Restart'}</span>
                </button>
              </div>

              <div className="text-xs text-slate-400 font-mono hidden sm:block">
                Space / Up / Click · [P] Practice · [C] Checkpoint · [M] Audio
              </div>
            </div>

            {/* Large Ergonomic Thumb Action Pad for Mobile/Touch */}
            <button
              type="button"
              style={{ touchAction: 'none' }}
              onPointerDown={(e) => {
                e.preventDefault();
                registerTapInput(true);
              }}
              onPointerUp={() => {
                simRef.current.holding = false;
              }}
              onPointerCancel={() => {
                simRef.current.holding = false;
              }}
              className="sm:hidden min-h-[68px] w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-black text-base tracking-wide select-none active:scale-[0.99] transition-transform"
            >
              {isEn ? 'TAP / HOLD TO JUMP & FLY' : 'APASĂ / ȚINE APĂSAT PENTRU RITM'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
