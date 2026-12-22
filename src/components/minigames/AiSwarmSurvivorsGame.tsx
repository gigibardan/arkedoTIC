import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  Crosshair,
  Award,
  Layers,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { updateStudentArcadeScore } from '../../lib/studentAuthService';

interface AiSwarmSurvivorsGameProps {
  onBack: () => void;
  studentName?: string;
  studentAvatar?: string;
  onAwardXP?: (xp: number, reason?: string) => void;
  onSaveScore?: (score: number) => void;
}

type GamePhase = 'menu' | 'playing' | 'paused' | 'levelup' | 'gameover';
type HeroId = 'kernel_knight' | 'neural_ghost' | 'volt_tank';
type ArenaId = 'server_grid' | 'gpu_forge' | 'darknet_core';
type WeaponId =
  | 'plasma_bolt'
  | 'firewall_orbit'
  | 'quantum_shuriken'
  | 'tesla_arc'
  | 'nano_drones'
  | 'cryo_pulse';
type PassiveId =
  | 'overclock_core'
  | 'titan_plating'
  | 'neodymium_magnet'
  | 'neural_crit'
  | 'multi_thread'
  | 'liquid_cryo';

type EnemyKind =
  | 'botnet'
  | 'injector'
  | 'fork_bomb'
  | 'fork_child'
  | 'trojan'
  | 'sniper'
  | 'boss';

interface HeroSpec {
  id: HeroId;
  nameRo: string;
  nameEn: string;
  roleRo: string;
  roleEn: string;
  descRo: string;
  descEn: string;
  color: string;
  glow: string;
  baseHp: number;
  baseSpeed: number;
  baseArmor: number;
  baseCrit: number;
  baseMagnet: number;
  damageMult: number;
  startWeapon: WeaponId;
}

interface ArenaSpec {
  id: ArenaId;
  nameRo: string;
  nameEn: string;
  descRo: string;
  descEn: string;
  bgBase: string;
  gridColor: string;
  accentColor: string;
  enemySpeedMult: number;
  spawnMult: number;
  rewardMult: number;
}

interface WeaponSpec {
  id: WeaponId;
  nameRo: string;
  nameEn: string;
  evoNameRo: string;
  evoNameEn: string;
  synergyPassive: PassiveId;
  color: string;
  evoColor: string;
  descRo: string;
  descEn: string;
  evoDescRo: string;
  evoDescEn: string;
}

interface PassiveSpec {
  id: PassiveId;
  nameRo: string;
  nameEn: string;
  color: string;
  descRo: string;
  descEn: string;
}

interface UpgradeChoice {
  kind: 'weapon' | 'passive' | 'evolution' | 'heal';
  id: string;
  titleRo: string;
  titleEn: string;
  subtitleRo: string;
  subtitleEn: string;
  descRo: string;
  descEn: string;
  color: string;
  nextLevel?: number;
  synergyHintRo?: string;
  synergyHintEn?: string;
}

interface ArmoryLevels {
  hp: number;
  fireRate: number;
  crit: number;
  xpGain: number;
  magnet: number;
  dash: number;
}

interface MetaSaveData {
  shards: number;
  highScore: number;
  bestWave: number;
  totalKills: number;
  armory: ArmoryLevels;
}

interface EnemyEntity {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  xpValue: number;
  scoreValue: number;
  color: string;
  hitFlash: number;
  slowTimer: number;
  aiTimer: number;
  aimAngle: number;
  telegraphTimer: number;
  isCharging: boolean;
  bossName?: string;
}

interface ProjectileEntity {
  id: number;
  kind: 'plasma' | 'railgun' | 'shuriken' | 'chakram' | 'drone' | 'enemy_dart';
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  pierce: number;
  life: number;
  maxLife: number;
  color: string;
  isCrit: boolean;
  angle: number;
  spin: number;
  returnPhase?: number;
  hitIds: Set<number>;
  homingTargetId?: number;
}

interface GemEntity {
  id: number;
  kind: 'xp_small' | 'xp_med' | 'xp_big' | 'shard' | 'heal' | 'magnet_orb' | 'boss_chest';
  x: number;
  y: number;
  value: number;
  life: number;
  bobPhase: number;
}

interface HackTerminalEntity {
  id: number;
  x: number;
  y: number;
  radius: number;
  progress: number;
  kind: 'emp_wipe' | 'overdrive_fury' | 'xp_vortex' | 'nano_repair';
  life: number;
}

interface LightningBolt {
  points: { x: number; y: number }[];
  color: string;
  life: number;
  maxLife: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
}

interface ParticleEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

interface HudSnapshot {
  hp: number;
  maxHp: number;
  level: number;
  xp: number;
  xpNext: number;
  score: number;
  kills: number;
  wave: number;
  elapsedSec: number;
  shardsEarned: number;
  dashReadyRatio: number;
  furyTimer: number;
  weapons: { id: WeaponId; level: number; evolved: boolean }[];
  passives: { id: PassiveId; level: number }[];
  boss: { name: string; hp: number; maxHp: number } | null;
  bannerText: string;
  terminalHint: string;
}

const META_STORAGE_KEY = 'arkyedu_ai_swarm_armory';
const HIGHSCORE_STORAGE_KEY = 'arkyedu_highscore_ai_swarm_survivors';
const VIEW_W = 1000;
const VIEW_H = 600;
const WORLD_HALF = 1750;

const HEROES: HeroSpec[] = [
  {
    id: 'kernel_knight',
    nameRo: 'Kernel Knight',
    nameEn: 'Kernel Knight',
    roleRo: 'Asalt Echilibrat',
    roleEn: 'Balanced Striker',
    descRo: 'Nucleu stabil cu daune +15% pe toate armele și Plasma Bolt de mare viteză.',
    descEn: 'Balanced combat core with +15% weapon damage and rapid Plasma Bolt fire.',
    color: '#38bdf8',
    glow: '#0ea5e9',
    baseHp: 120,
    baseSpeed: 225,
    baseArmor: 1,
    baseCrit: 0.08,
    baseMagnet: 92,
    damageMult: 1.15,
    startWeapon: 'plasma_bolt',
  },
  {
    id: 'neural_ghost',
    nameRo: 'Neural Ghost',
    nameEn: 'Neural Ghost',
    roleRo: 'Asasin Cibernetic',
    roleEn: 'Cyber Assassin',
    descRo: 'Viteză superioară, +18% Crit, rază magnet mărită și Quantum Shuriken penetrant.',
    descEn: 'High mobility, +18% Crit chance, expanded magnet & piercing Quantum Shuriken.',
    color: '#e879f9',
    glow: '#c026d3',
    baseHp: 98,
    baseSpeed: 268,
    baseArmor: 0,
    baseCrit: 0.18,
    baseMagnet: 125,
    damageMult: 1.05,
    startWeapon: 'quantum_shuriken',
  },
  {
    id: 'volt_tank',
    nameRo: 'Volt Tank',
    nameEn: 'Volt Tank',
    roleRo: 'Fortăreață & Scut',
    roleEn: 'Armored Bastion',
    descRo: '165 HP, armură ridicată (+3) și Firewall Orbit activ din prima secundă.',
    descEn: '165 HP, heavy +3 armor plating and orbiting Firewall shields from second one.',
    color: '#34d399',
    glow: '#10b981',
    baseHp: 165,
    baseSpeed: 196,
    baseArmor: 3,
    baseCrit: 0.06,
    baseMagnet: 88,
    damageMult: 1.0,
    startWeapon: 'firewall_orbit',
  },
];

const ARENAS: ArenaSpec[] = [
  {
    id: 'server_grid',
    nameRo: 'Server Rack Grid',
    nameEn: 'Server Rack Grid',
    descRo: 'Rețea echilibrată de noduri albastre. Ideală pentru combo-uri și evoluții rapide.',
    descEn: 'Balanced blue circuit grid. Ideal for build crafting and fast evolutions.',
    bgBase: '#050b18',
    gridColor: 'rgba(56, 189, 248, 0.11)',
    accentColor: '#38bdf8',
    enemySpeedMult: 1.0,
    spawnMult: 1.0,
    rewardMult: 1.0,
  },
  {
    id: 'gpu_forge',
    nameRo: 'GPU Overclock Forge',
    nameEn: 'GPU Overclock Forge',
    descRo: 'Inamici +10% mai rapizi, dar +25% XP & Data Shards pe tot parcursul misiunii.',
    descEn: 'Enemies move +10% faster, but +25% XP & Data Shards throughout the run.',
    bgBase: '#140907',
    gridColor: 'rgba(251, 146, 60, 0.12)',
    accentColor: '#fb923c',
    enemySpeedMult: 1.1,
    spawnMult: 1.12,
    rewardMult: 1.25,
  },
  {
    id: 'darknet_core',
    nameRo: 'Darknet Core',
    nameEn: 'Darknet Core',
    descRo: 'Valuri dense (+22% inamici), scor și recompense +40% pentru maeștrii roguelike.',
    descEn: 'Dense swarm waves (+22% enemies) with +40% score & shard yield for pros.',
    bgBase: '#0c0518',
    gridColor: 'rgba(192, 132, 252, 0.12)',
    accentColor: '#c084fc',
    enemySpeedMult: 1.14,
    spawnMult: 1.22,
    rewardMult: 1.4,
  },
];

const WEAPONS: Record<WeaponId, WeaponSpec> = {
  plasma_bolt: {
    id: 'plasma_bolt',
    nameRo: 'Plasma Bolt',
    nameEn: 'Plasma Bolt',
    evoNameRo: 'Orbital Railgun',
    evoNameEn: 'Orbital Railgun',
    synergyPassive: 'overclock_core',
    color: '#38bdf8',
    evoColor: '#fde047',
    descRo: 'Trage proiectile automate spre cea mai apropiată amenințare.',
    descEn: 'Auto-fires high-speed plasma bolts at the closest threat.',
    evoDescRo: 'EVOLUȚIE: Raze railgun penetrante de mare putere în rafale rapide!',
    evoDescEn: 'EVOLUTION: Hyper-velocity piercing railgun beams in rapid bursts!',
  },
  firewall_orbit: {
    id: 'firewall_orbit',
    nameRo: 'Firewall Orbit',
    nameEn: 'Firewall Orbit',
    evoNameRo: 'Aegis Singularity',
    evoNameEn: 'Aegis Singularity',
    synergyPassive: 'titan_plating',
    color: '#34d399',
    evoColor: '#2dd4bf',
    descRo: 'Scuturi energetice ce orbitează eroul și lovesc inamicii apropiați.',
    descEn: 'Orbital firewall nodes spinning around you, shredding nearby foes.',
    evoDescRo: 'EVOLUȚIE: 6 sfere Aegis permanente la viteză dublă cu daune critice!',
    evoDescEn: 'EVOLUTION: 6 permanent high-velocity Aegis spheres with heavy knockback!',
  },
  quantum_shuriken: {
    id: 'quantum_shuriken',
    nameRo: 'Quantum Shuriken',
    nameEn: 'Quantum Shuriken',
    evoNameRo: 'Phantom Chakram',
    evoNameEn: 'Phantom Chakram',
    synergyPassive: 'neodymium_magnet',
    color: '#e879f9',
    evoColor: '#f43f5e',
    descRo: 'Lame boomerang care străpung valurile și se întorc la erou.',
    descEn: 'Piercing boomerang blades that slice through packs and return.',
    evoDescRo: 'EVOLUȚIE: Chakramuri gigantice cu penetrare infinită și rază extinsă!',
    evoDescEn: 'EVOLUTION: Giant crimson chakrams with infinite pierce and huge arc!',
  },
  tesla_arc: {
    id: 'tesla_arc',
    nameRo: 'Tesla Arc',
    nameEn: 'Tesla Arc',
    evoNameRo: 'Hyper-Voltage Storm',
    evoNameEn: 'Hyper-Voltage Storm',
    synergyPassive: 'neural_crit',
    color: '#facc15',
    evoColor: '#60a5fa',
    descRo: 'Fulgere în lanț ce sar instantaneu între 3–6 inamici din apropiere.',
    descEn: 'Chain lightning jumping instantaneously across 3–6 nearby enemies.',
    evoDescRo: 'EVOLUȚIE: Furtună electrică masivă cu descărcări critice în lanț!',
    evoDescEn: 'EVOLUTION: Massive lightning storm jumping across up to 10 targets!',
  },
  nano_drones: {
    id: 'nano_drones',
    nameRo: 'Nano Drones',
    nameEn: 'Nano Drones',
    evoNameRo: 'Sentinel Hive',
    evoNameEn: 'Sentinel Hive',
    synergyPassive: 'multi_thread',
    color: '#fb923c',
    evoColor: '#fb7185',
    descRo: 'Roi de micro-drone autonome care urmăresc țintele automat.',
    descEn: 'Autonomous homing micro-drones locking onto priority targets.',
    evoDescRo: 'EVOLUȚIE: Roi Sentinel de rachete ghidate cu explozie la impact!',
    evoDescEn: 'EVOLUTION: Sentinel missile swarm homing and detonating on impact!',
  },
  cryo_pulse: {
    id: 'cryo_pulse',
    nameRo: 'Cryo Pulse',
    nameEn: 'Cryo Pulse',
    evoNameRo: 'Absolute Zero Nova',
    evoNameEn: 'Absolute Zero Nova',
    synergyPassive: 'liquid_cryo',
    color: '#67e8f9',
    evoColor: '#a5f3fc',
    descRo: 'Undă de șoc criogenică ce încetinește și avariază toți inamicii din jur.',
    descEn: 'Cryogenic shockwave ring that damages and slows surrounding packs.',
    evoDescRo: 'EVOLUȚIE: Explozii Nova gigantice ce îngheață și sparg roiurile!',
    evoDescEn: 'EVOLUTION: Colossal frost novas freezing and shattering entire packs!',
  },
};

const PASSIVES: Record<PassiveId, PassiveSpec> = {
  overclock_core: {
    id: 'overclock_core',
    nameRo: 'Overclock Core',
    nameEn: 'Overclock Core',
    color: '#fbbf24',
    descRo: '+12% Viteză de tragere pe toate armele (Evoluează Plasma Bolt).',
    descEn: '+12% Fire Rate across all weapons (Evolves Plasma Bolt).',
  },
  titan_plating: {
    id: 'titan_plating',
    nameRo: 'Titan Plating',
    nameEn: 'Titan Plating',
    color: '#34d399',
    descRo: '+22 HP Maxim & +1 Armură pe nivel (Evoluează Firewall Orbit).',
    descEn: '+22 Max HP & +1 Armor per level (Evolves Firewall Orbit).',
  },
  neodymium_magnet: {
    id: 'neodymium_magnet',
    nameRo: 'Neodymium Magnet',
    nameEn: 'Neodymium Magnet',
    color: '#c084fc',
    descRo: '+35% Rază de colectare XP & +7% Viteză mișcare (Evoluează Quantum Shuriken).',
    descEn: '+35% XP Magnet Radius & +7% Move Speed (Evolves Quantum Shuriken).',
  },
  neural_crit: {
    id: 'neural_crit',
    nameRo: 'Neural Crit Lens',
    nameEn: 'Neural Crit Lens',
    color: '#f472b6',
    descRo: '+8% Șansă Crit & +12% Daune globale (Evoluează Tesla Arc).',
    descEn: '+8% Crit Chance & +12% Global Damage (Evolves Tesla Arc).',
  },
  multi_thread: {
    id: 'multi_thread',
    nameRo: 'Multi-Thread Bus',
    nameEn: 'Multi-Thread Bus',
    color: '#fb923c',
    descRo: '+1 Proiectil bonus pe atacurile armelor (Evoluează Nano Drones).',
    descEn: '+1 Bonus Projectile across weapon volleys (Evolves Nano Drones).',
  },
  liquid_cryo: {
    id: 'liquid_cryo',
    nameRo: 'Liquid Cryo Loop',
    nameEn: 'Liquid Cryo Loop',
    color: '#22d3ee',
    descRo: '+15% Rază AoE & -8% Cooldown arme (Evoluează Cryo Pulse).',
    descEn: '+15% AoE Area & -8% Weapon Cooldown (Evolves Cryo Pulse).',
  },
};

const DEFAULT_META: MetaSaveData = {
  shards: 0,
  highScore: 0,
  bestWave: 1,
  totalKills: 0,
  armory: {
    hp: 0,
    fireRate: 0,
    crit: 0,
    xpGain: 0,
    magnet: 0,
    dash: 0,
  },
};

function loadMeta(): MetaSaveData {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    const lsHigh = Number(localStorage.getItem(HIGHSCORE_STORAGE_KEY) || '0') || 0;
    if (!raw) return { ...DEFAULT_META, highScore: lsHigh };
    const parsed = JSON.parse(raw) as Partial<MetaSaveData>;
    return {
      shards: Math.max(0, Number(parsed.shards || 0)),
      highScore: Math.max(lsHigh, Number(parsed.highScore || 0)),
      bestWave: Math.max(1, Number(parsed.bestWave || 1)),
      totalKills: Math.max(0, Number(parsed.totalKills || 0)),
      armory: {
        hp: Math.min(5, Math.max(0, Number(parsed.armory?.hp || 0))),
        fireRate: Math.min(5, Math.max(0, Number(parsed.armory?.fireRate || 0))),
        crit: Math.min(5, Math.max(0, Number(parsed.armory?.crit || 0))),
        xpGain: Math.min(5, Math.max(0, Number(parsed.armory?.xpGain || 0))),
        magnet: Math.min(5, Math.max(0, Number(parsed.armory?.magnet || 0))),
        dash: Math.min(5, Math.max(0, Number(parsed.armory?.dash || 0))),
      },
    };
  } catch {
    return DEFAULT_META;
  }
}

function saveMeta(data: MetaSaveData): void {
  try {
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify(data));
    localStorage.setItem(HIGHSCORE_STORAGE_KEY, String(data.highScore));
  } catch {
    // ignore storage quota errors
  }
}

export const AiSwarmSurvivorsGame: React.FC<AiSwarmSurvivorsGameProps> = ({
  onBack,
  studentName,
  onAwardXP,
  onSaveScore,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const [phase, setPhase] = useState<GamePhase>('menu');
  const [selectedHero, setSelectedHero] = useState<HeroId>('kernel_knight');
  const [selectedArena, setSelectedArena] = useState<ArenaId>('server_grid');
  const [meta, setMeta] = useState<MetaSaveData>(() => loadMeta());
  const [muted, setMuted] = useState(false);
  const [mouseFollow, setMouseFollow] = useState(false);
  const [showArmory, setShowArmory] = useState(false);
  const [choices, setChoices] = useState<UpgradeChoice[]>([]);

  const [hud, setHud] = useState<HudSnapshot>({
    hp: 120,
    maxHp: 120,
    level: 1,
    xp: 0,
    xpNext: 45,
    score: 0,
    kills: 0,
    wave: 1,
    elapsedSec: 0,
    shardsEarned: 0,
    dashReadyRatio: 1,
    furyTimer: 0,
    weapons: [{ id: 'plasma_bolt', level: 1, evolved: false }],
    passives: [],
    boss: null,
    bannerText: '',
    terminalHint: '',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const phaseRef = useRef<GamePhase>('menu');
  const mutedRef = useRef(false);
  const mouseFollowRef = useRef(false);
  const isEnRef = useRef(isEn);
  const metaRef = useRef<MetaSaveData>(meta);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    mouseFollowRef.current = mouseFollow;
  }, [mouseFollow]);

  useEffect(() => {
    isEnRef.current = isEn;
  }, [isEn]);

  useEffect(() => {
    metaRef.current = meta;
    saveMeta(meta);
  }, [meta]);

  // Input & Joystick Refs
  const keysRef = useRef<Record<string, boolean>>({});
  const mouseScreenRef = useRef<{ x: number; y: number; active: boolean }>({
    x: VIEW_W / 2,
    y: VIEW_H / 2,
    active: false,
  });
  const joystickRef = useRef<{
    active: boolean;
    pointerId: number | null;
    originX: number;
    originY: number;
    dx: number;
    dy: number;
  }>({
    active: false,
    pointerId: null,
    originX: 0,
    originY: 0,
    dx: 0,
    dy: 0,
  });

  // Complete mutable game world ref (60fps zero-alloc loop)
  const gameRef = useRef<{
    hero: HeroSpec;
    arena: ArenaSpec;
    player: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      facingX: number;
      facingY: number;
      hp: number;
      maxHp: number;
      armor: number;
      invuln: number;
      dashCooldown: number;
      dashMaxCooldown: number;
      dashTimer: number;
      dashDirX: number;
      dashDirY: number;
      afterimages: { x: number; y: number; alpha: number }[];
      level: number;
      xp: number;
      xpNext: number;
      magnetRadius: number;
      critBonus: number;
      damageBonus: number;
      fireRateBonus: number;
      areaBonus: number;
      speedBonus: number;
      extraProj: number;
      furyTimer: number;
    };
    weapons: Map<WeaponId, { level: number; evolved: boolean; cooldown: number; orbitAngle: number }>;
    passives: Map<PassiveId, number>;
    enemies: EnemyEntity[];
    projectiles: ProjectileEntity[];
    gems: GemEntity[];
    terminals: HackTerminalEntity[];
    bolts: LightningBolt[];
    rings: ShockwaveRing[];
    particles: ParticleEntity[];
    texts: FloatingText[];
    score: number;
    kills: number;
    shardsEarned: number;
    elapsed: number;
    wave: number;
    spawnTimer: number;
    terminalTimer: number;
    nextBossWave: number;
    nextEntityId: number;
    shake: number;
    bannerText: string;
    bannerTimer: number;
    terminalHint: string;
    terminalHintTimer: number;
    persistedThisRun: boolean;
  } | null>(null);

  // Web Audio Synth
  const playSfx = useCallback((type: 'shoot' | 'xp' | 'hit' | 'dash' | 'levelup' | 'boss' | 'zap' | 'evo') => {
    if (mutedRef.current) return;
    try {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (Ctx) audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'shoot') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.06);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.065);
      } else if (type === 'xp') {
        osc.type = 'sine';
        const pitch = 740 + Math.random() * 260;
        osc.frequency.setValueAtTime(pitch, now);
        osc.frequency.exponentialRampToValueAtTime(pitch * 1.35, now + 0.07);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'hit') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.11);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (type === 'dash') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (type === 'zap') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(980, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.08);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'levelup') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        osc.frequency.setValueAtTime(1046.5, now + 0.24);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.42);
      } else if (type === 'evo') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.09);
        osc.frequency.setValueAtTime(659.25, now + 0.18);
        osc.frequency.setValueAtTime(880, now + 0.27);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.52);
      } else if (type === 'boss') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.35);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now);
        osc.stop(now + 0.44);
      }
    } catch {
      // ignore blocked audio context
    }
  }, []);

  const persistRunStats = useCallback(
    (finalScore: number, bestWave: number, kills: number, shardsEarned: number, awardBonus = false) => {
      const cappedScore = Math.min(3000, Math.max(0, Math.round(finalScore)));
      const currentMeta = metaRef.current;
      const isNewHigh = cappedScore > currentMeta.highScore;
      const nextHigh = Math.max(currentMeta.highScore, cappedScore);
      const nextMeta: MetaSaveData = {
        ...currentMeta,
        shards: currentMeta.shards + shardsEarned,
        highScore: nextHigh,
        bestWave: Math.max(currentMeta.bestWave, bestWave),
        totalKills: currentMeta.totalKills + kills,
      };
      setMeta(nextMeta);
      metaRef.current = nextMeta;
      saveMeta(nextMeta);

      if (isNewHigh) {
        updateStudentArcadeScore('ai_swarm_survivors', cappedScore);
        onSaveScore?.(cappedScore);
      }
      if (awardBonus) {
        onAwardXP?.(120, 'AI Swarm Survivors Boss Mastery!');
      }
    },
    [onAwardXP, onSaveScore]
  );

  // Build Draft Choices when leveling up or opening Boss Chest
  const generateUpgradeChoices = useCallback((isChest = false): UpgradeChoice[] => {
    const g = gameRef.current;
    if (!g) return [];
    const pool: UpgradeChoice[] = [];

    // 1. Check Eligible Weapon Evolutions (Weapon Lv >= 4 + matching Passive >= 1)
    for (const [wId, wState] of g.weapons.entries()) {
      const spec = WEAPONS[wId];
      if (!wState.evolved && wState.level >= 4 && (g.passives.get(spec.synergyPassive) || 0) >= 1) {
        pool.push({
          kind: 'evolution',
          id: wId,
          titleRo: `EVOLUȚIE: ${spec.evoNameRo}`,
          titleEn: `EVOLUTION: ${spec.evoNameEn}`,
          subtitleRo: `${spec.nameRo} + ${PASSIVES[spec.synergyPassive].nameRo}`,
          subtitleEn: `${spec.nameEn} + ${PASSIVES[spec.synergyPassive].nameEn}`,
          descRo: spec.evoDescRo,
          descEn: spec.evoDescEn,
          color: spec.evoColor,
        });
      }
    }

    // If Boss chest and evolutions exist, prioritize evolution!
    if (isChest && pool.length > 0) {
      return pool.slice(0, 3);
    }

    // 2. Existing weapons < Lv 5 or unlocking new weapons (max 6 slots)
    (Object.keys(WEAPONS) as WeaponId[]).forEach((wId) => {
      const spec = WEAPONS[wId];
      const owned = g.weapons.get(wId);
      const syn = PASSIVES[spec.synergyPassive];
      if (owned) {
        if (!owned.evolved && owned.level < 5) {
          pool.push({
            kind: 'weapon',
            id: wId,
            titleRo: spec.nameRo,
            titleEn: spec.nameEn,
            subtitleRo: `Upgrade Armă → Lv ${owned.level + 1}`,
            subtitleEn: `Weapon Upgrade → Lv ${owned.level + 1}`,
            descRo: spec.descRo,
            descEn: spec.descEn,
            color: spec.color,
            nextLevel: owned.level + 1,
            synergyHintRo: `Evoluează la Lv4 cu ${syn.nameRo}`,
            synergyHintEn: `Evolves at Lv4 with ${syn.nameEn}`,
          });
        }
      } else if (g.weapons.size < 6) {
        pool.push({
          kind: 'weapon',
          id: wId,
          titleRo: spec.nameRo,
          titleEn: spec.nameEn,
          subtitleRo: 'Armă Nouă · Lv 1',
          subtitleEn: 'New Weapon · Lv 1',
          descRo: spec.descRo,
          descEn: spec.descEn,
          color: spec.color,
          nextLevel: 1,
          synergyHintRo: `Sinergie: ${syn.nameRo}`,
          synergyHintEn: `Synergy: ${syn.nameEn}`,
        });
      }
    });

    // 3. Passives (max 5 slots, up to Lv 4)
    (Object.keys(PASSIVES) as PassiveId[]).forEach((pId) => {
      const spec = PASSIVES[pId];
      const curLv = g.passives.get(pId) || 0;
      if (curLv > 0) {
        if (curLv < 4) {
          pool.push({
            kind: 'passive',
            id: pId,
            titleRo: spec.nameRo,
            titleEn: spec.nameEn,
            subtitleRo: `Chip Pasiv → Lv ${curLv + 1}`,
            subtitleEn: `Passive Chip → Lv ${curLv + 1}`,
            descRo: spec.descRo,
            descEn: spec.descEn,
            color: spec.color,
            nextLevel: curLv + 1,
          });
        }
      } else if (g.passives.size < 5) {
        pool.push({
          kind: 'passive',
          id: pId,
          titleRo: spec.nameRo,
          titleEn: spec.nameEn,
          subtitleRo: 'Chip Pasiv Nou · Lv 1',
          subtitleEn: 'New Passive Chip · Lv 1',
          descRo: spec.descRo,
          descEn: spec.descEn,
          color: spec.color,
          nextLevel: 1,
        });
      }
    });

    // Shuffle and take 3 (keep evolutions at front)
    const evos = pool.filter((c) => c.kind === 'evolution');
    const rest = pool.filter((c) => c.kind !== 'evolution').sort(() => Math.random() - 0.5);
    const picked = [...evos, ...rest].slice(0, 3);

    if (picked.length === 0) {
      picked.push(
        {
          kind: 'heal',
          id: 'nano_patch',
          titleRo: 'Nano Repair & Fury',
          titleEn: 'Nano Repair & Fury',
          subtitleRo: 'Supliment Sistem',
          subtitleEn: 'System Supplement',
          descRo: 'Vindecă +40 HP și oferă +250 Puncte Bonus!',
          descEn: 'Restores +40 HP and grants +250 Bonus Points!',
          color: '#34d399',
        },
        {
          kind: 'heal',
          id: 'shard_surge',
          titleRo: 'Data Shard Cache',
          titleEn: 'Data Shard Cache',
          subtitleRo: 'Resurse Armory',
          subtitleEn: 'Armory Cache',
          descRo: 'Primești instant +8 Data Shards și +350 Puncte!',
          descEn: 'Gain +8 Data Shards immediately plus +350 Points!',
          color: '#fbbf24',
        }
      );
    }
    return picked;
  }, []);

  const applyUpgradeChoice = useCallback(
    (choice: UpgradeChoice) => {
      const g = gameRef.current;
      if (!g) return;
      if (choice.kind === 'evolution') {
        const w = g.weapons.get(choice.id as WeaponId);
        if (w) {
          w.evolved = true;
          w.level = 5;
          playSfx('evo');
          g.bannerText = isEnRef.current
            ? `⚡ EVOLVED: ${WEAPONS[choice.id as WeaponId].evoNameEn}!`
            : `⚡ EVOLUȚIE: ${WEAPONS[choice.id as WeaponId].evoNameRo}!`;
          g.bannerTimer = 3.2;
          g.rings.push({
            x: g.player.x,
            y: g.player.y,
            radius: 16,
            maxRadius: 240,
            color: choice.color,
            life: 0.45,
            maxLife: 0.45,
          });
        }
      } else if (choice.kind === 'weapon') {
        const wId = choice.id as WeaponId;
        const existing = g.weapons.get(wId);
        if (existing) {
          existing.level = Math.min(5, existing.level + 1);
        } else {
          g.weapons.set(wId, { level: 1, evolved: false, cooldown: 0.1, orbitAngle: 0 });
        }
        playSfx('xp');
      } else if (choice.kind === 'passive') {
        const pId = choice.id as PassiveId;
        const nextLv = (g.passives.get(pId) || 0) + 1;
        g.passives.set(pId, nextLv);
        if (pId === 'overclock_core') g.player.fireRateBonus += 0.12;
        if (pId === 'titan_plating') {
          g.player.maxHp += 22;
          g.player.hp = Math.min(g.player.maxHp, g.player.hp + 22);
          g.player.armor += 1;
        }
        if (pId === 'neodymium_magnet') {
          g.player.magnetRadius *= 1.35;
          g.player.speedBonus += 0.07;
        }
        if (pId === 'neural_crit') {
          g.player.critBonus += 0.08;
          g.player.damageBonus += 0.12;
        }
        if (pId === 'multi_thread') {
          g.player.extraProj += 1;
        }
        if (pId === 'liquid_cryo') {
          g.player.areaBonus += 0.15;
          g.player.fireRateBonus += 0.08;
        }
        playSfx('xp');
      } else if (choice.kind === 'heal') {
        if (choice.id === 'nano_patch') {
          g.player.hp = Math.min(g.player.maxHp, g.player.hp + 40);
          g.score += 250;
        } else {
          g.shardsEarned += 8;
          g.score += 350;
        }
        playSfx('xp');
      }
      setPhase('playing');
      phaseRef.current = 'playing';
    },
    [playSfx]
  );

  // Trigger Dash
  const triggerDash = useCallback(() => {
    const g = gameRef.current;
    if (!g || phaseRef.current !== 'playing') return;
    if (g.player.dashCooldown > 0 || g.player.dashTimer > 0) return;
    g.player.dashTimer = 0.22;
    g.player.invuln = Math.max(g.player.invuln, 0.34);
    g.player.dashCooldown = g.player.dashMaxCooldown;
    g.player.dashDirX = g.player.facingX || 1;
    g.player.dashDirY = g.player.facingY || 0;
    playSfx('dash');
    g.rings.push({
      x: g.player.x,
      y: g.player.y,
      radius: 10,
      maxRadius: 95,
      color: g.hero.color,
      life: 0.25,
      maxLife: 0.25,
    });
  }, [playSfx]);

  // Start / Reset Run
  const startNewRun = useCallback(() => {
    const hero = HEROES.find((h) => h.id === selectedHero) || HEROES[0];
    const arena = ARENAS.find((a) => a.id === selectedArena) || ARENAS[0];
    const armory = metaRef.current.armory;

    const maxHp = hero.baseHp + armory.hp * 15;
    const dashMaxCooldown = Math.max(1.4, 2.8 * Math.pow(0.9, armory.dash));

    const weapons = new Map<WeaponId, { level: number; evolved: boolean; cooldown: number; orbitAngle: number }>();
    weapons.set(hero.startWeapon, { level: 1, evolved: false, cooldown: 0.1, orbitAngle: 0 });

    gameRef.current = {
      hero,
      arena,
      player: {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        facingX: 1,
        facingY: 0,
        hp: maxHp,
        maxHp,
        armor: hero.baseArmor,
        invuln: 0.5,
        dashCooldown: 0,
        dashMaxCooldown,
        dashTimer: 0,
        dashDirX: 1,
        dashDirY: 0,
        afterimages: [],
        level: 1,
        xp: 0,
        xpNext: 38,
        magnetRadius: hero.baseMagnet * (1 + armory.magnet * 0.2),
        critBonus: hero.baseCrit + armory.crit * 0.05,
        damageBonus: hero.damageMult,
        fireRateBonus: 1 + armory.fireRate * 0.06,
        areaBonus: 1,
        speedBonus: 1,
        extraProj: 0,
        furyTimer: 0,
      },
      weapons,
      passives: new Map(),
      enemies: [],
      projectiles: [],
      gems: [],
      terminals: [],
      bolts: [],
      rings: [],
      particles: [],
      texts: [],
      score: 0,
      kills: 0,
      shardsEarned: 0,
      elapsed: 0,
      wave: 1,
      spawnTimer: 0.2,
      terminalTimer: 11,
      nextBossWave: 3,
      nextEntityId: 1,
      shake: 0,
      bannerText: isEnRef.current
        ? `WAVE 1 · ${arena.nameEn.toUpperCase()}`
        : `VALUL 1 · ${arena.nameRo.toUpperCase()}`,
      bannerTimer: 2.5,
      terminalHint: '',
      terminalHintTimer: 0,
      persistedThisRun: false,
    };

    // Spawn 4 initial drones right away for immediate engagement
    const g = gameRef.current;
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI * 2 * i) / 6;
      const dist = 360 + Math.random() * 90;
      g.enemies.push({
        id: g.nextEntityId++,
        kind: 'botnet',
        x: Math.cos(ang) * dist,
        y: Math.sin(ang) * dist,
        vx: 0,
        vy: 0,
        radius: 13,
        hp: 20,
        maxHp: 20,
        speed: 82 * arena.enemySpeedMult,
        damage: 9,
        xpValue: 10,
        scoreValue: 25,
        color: '#fb7185',
        hitFlash: 0,
        slowTimer: 0,
        aiTimer: Math.random() * 2,
        aimAngle: 0,
        telegraphTimer: 0,
        isCharging: false,
      });
    }

    setChoices([]);
    setHud({
      hp: maxHp,
      maxHp,
      level: 1,
      xp: 0,
      xpNext: 38,
      score: 0,
      kills: 0,
      wave: 1,
      elapsedSec: 0,
      shardsEarned: 0,
      dashReadyRatio: 1,
      furyTimer: 0,
      weapons: [{ id: hero.startWeapon, level: 1, evolved: false }],
      passives: [],
      boss: null,
      bannerText: g.bannerText,
      terminalHint: '',
    });
    playSfx('dash');
    setPhase('playing');
    phaseRef.current = 'playing';
  }, [playSfx, selectedArena, selectedHero]);

  // Keyboard Listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keysRef.current[k] = true;
      if (phaseRef.current === 'playing' && (e.code === 'Space' || k === 'shift')) {
        e.preventDefault();
        triggerDash();
      } else if (k === 'p' || e.key === 'Escape') {
        if (phaseRef.current === 'playing') {
          setPhase('paused');
          phaseRef.current = 'paused';
        } else if (phaseRef.current === 'paused') {
          setPhase('playing');
          phaseRef.current = 'playing';
        }
      } else if (phaseRef.current === 'levelup' && (k === '1' || k === '2' || k === '3')) {
        const idx = Number(k) - 1;
        setChoices((prev) => {
          if (prev[idx]) {
            setTimeout(() => applyUpgradeChoice(prev[idx]), 0);
          }
          return prev;
        });
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [applyUpgradeChoice, triggerDash]);

  // Main 60fps Simulation & Canvas Render Loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let hudAccumulator = 0;

    const spawnParticles = (
      x: number,
      y: number,
      color: string,
      count: number,
      speed = 110
    ) => {
      const g = gameRef.current;
      if (!g || g.particles.length > 260) return;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = speed * (0.4 + Math.random() * 0.8);
        g.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          size: 2 + Math.random() * 2.5,
          color,
          life: 0.25 + Math.random() * 0.25,
          maxLife: 0.5,
        });
      }
    };

    const addFloatingText = (x: number, y: number, text: string, color: string, scale = 1) => {
      const g = gameRef.current;
      if (!g || g.texts.length > 45) return;
      g.texts.push({
        x,
        y,
        vy: -36,
        text,
        color,
        life: 0.55,
        maxLife: 0.55,
        scale,
      });
    };

    const damageEnemy = (enemy: EnemyEntity, rawDmg: number, isCrit: boolean, kbX = 0, kbY = 0) => {
      const g = gameRef.current;
      if (!g || enemy.hp <= 0) return;
      const dmg = Math.max(1, Math.round(rawDmg));
      enemy.hp -= dmg;
      enemy.hitFlash = 0.09;
      if (enemy.kind !== 'boss') {
        enemy.x += kbX;
        enemy.y += kbY;
      }
      addFloatingText(
        enemy.x + (Math.random() - 0.5) * 14,
        enemy.y - enemy.radius,
        isCrit ? `${dmg}!` : `${dmg}`,
        isCrit ? '#fde047' : '#f8fafc',
        isCrit ? 1.25 : 1
      );

      if (enemy.hp <= 0) {
        g.kills += 1;
        g.score += Math.round(enemy.scoreValue * g.arena.rewardMult);
        spawnParticles(enemy.x, enemy.y, enemy.color, enemy.kind === 'boss' ? 28 : 8, enemy.kind === 'boss' ? 200 : 115);

        // Fork bomb splits into 2 child processes!
        if (enemy.kind === 'fork_bomb' && g.enemies.length < 180) {
          for (let c = 0; c < 2; c++) {
            const ang = Math.random() * Math.PI * 2;
            g.enemies.push({
              id: g.nextEntityId++,
              kind: 'fork_child',
              x: enemy.x + Math.cos(ang) * 18,
              y: enemy.y + Math.sin(ang) * 18,
              vx: 0,
              vy: 0,
              radius: 9,
              hp: Math.max(10, enemy.maxHp * 0.32),
              maxHp: Math.max(10, enemy.maxHp * 0.32),
              speed: enemy.speed * 1.35,
              damage: 7,
              xpValue: 8,
              scoreValue: 18,
              color: '#a3e635',
              hitFlash: 0,
              slowTimer: 0,
              aiTimer: 0,
              aimAngle: 0,
              telegraphTimer: 0,
              isCharging: false,
            });
          }
        }

        // Drop XP / Shards / Boss Chest
        if (enemy.kind === 'boss') {
          g.gems.push({
            id: g.nextEntityId++,
            kind: 'boss_chest',
            x: enemy.x,
            y: enemy.y,
            value: 1,
            life: 120,
            bobPhase: 0,
          });
          g.shardsEarned += Math.round(12 * g.arena.rewardMult);
          persistRunStats(g.score, g.wave, 0, 0, true);
        } else {
          const xpKind =
            enemy.xpValue >= 40 ? 'xp_big' : enemy.xpValue >= 18 ? 'xp_med' : 'xp_small';
          g.gems.push({
            id: g.nextEntityId++,
            kind: xpKind,
            x: enemy.x,
            y: enemy.y,
            value: enemy.xpValue,
            life: 45,
            bobPhase: Math.random() * 6.28,
          });
          const roll = Math.random();
          if (roll < 0.085) {
            g.gems.push({
              id: g.nextEntityId++,
              kind: 'shard',
              x: enemy.x + 12,
              y: enemy.y - 8,
              value: Math.random() < 0.25 ? 2 : 1,
              life: 50,
              bobPhase: Math.random() * 6.28,
            });
          } else if (roll > 0.985) {
            g.gems.push({
              id: g.nextEntityId++,
              kind: 'heal',
              x: enemy.x - 10,
              y: enemy.y + 8,
              value: 25,
              life: 45,
              bobPhase: 0,
            });
          } else if (roll > 0.982 && roll <= 0.985) {
            g.gems.push({
              id: g.nextEntityId++,
              kind: 'magnet_orb',
              x: enemy.x,
              y: enemy.y,
              value: 1,
              life: 55,
              bobPhase: 0,
            });
          }
        }
      }
    };

    const spawnWaveEnemy = () => {
      const g = gameRef.current;
      if (!g || g.enemies.length >= 165) return;
      const w = g.wave;
      const ang = Math.random() * Math.PI * 2;
      const dist = 540 + Math.random() * 140;
      const sx = Math.max(-WORLD_HALF + 30, Math.min(WORLD_HALF - 30, g.player.x + Math.cos(ang) * dist));
      const sy = Math.max(-WORLD_HALF + 30, Math.min(WORLD_HALF - 30, g.player.y + Math.sin(ang) * dist));

      const roll = Math.random();
      let kind: EnemyKind = 'botnet';
      if (w >= 4 && roll > 0.88) kind = 'sniper';
      else if (w >= 3 && roll > 0.73) kind = 'trojan';
      else if (w >= 2 && roll > 0.56) kind = 'fork_bomb';
      else if (roll > 0.34) kind = 'injector';

      const hpScale = 1 + (w - 1) * 0.34 + g.elapsed * 0.004;
      const spdScale = g.arena.enemySpeedMult * (1 + Math.min(0.45, (w - 1) * 0.05));

      if (kind === 'botnet') {
        g.enemies.push({
          id: g.nextEntityId++,
          kind,
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          radius: 13,
          hp: 18 * hpScale,
          maxHp: 18 * hpScale,
          speed: 86 * spdScale,
          damage: 8 + w,
          xpValue: 10,
          scoreValue: 25,
          color: '#fb7185',
          hitFlash: 0,
          slowTimer: 0,
          aiTimer: Math.random() * 4,
          aimAngle: 0,
          telegraphTimer: 0,
          isCharging: false,
        });
      } else if (kind === 'injector') {
        g.enemies.push({
          id: g.nextEntityId++,
          kind,
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          radius: 12,
          hp: 15 * hpScale,
          maxHp: 15 * hpScale,
          speed: 124 * spdScale,
          damage: 9 + w,
          xpValue: 13,
          scoreValue: 35,
          color: '#e879f9',
          hitFlash: 0,
          slowTimer: 0,
          aiTimer: Math.random() * 6,
          aimAngle: 0,
          telegraphTimer: 0,
          isCharging: false,
        });
      } else if (kind === 'fork_bomb') {
        g.enemies.push({
          id: g.nextEntityId++,
          kind,
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          radius: 17,
          hp: 38 * hpScale,
          maxHp: 38 * hpScale,
          speed: 74 * spdScale,
          damage: 11 + w,
          xpValue: 20,
          scoreValue: 60,
          color: '#84cc16',
          hitFlash: 0,
          slowTimer: 0,
          aiTimer: 0,
          aimAngle: 0,
          telegraphTimer: 0,
          isCharging: false,
        });
      } else if (kind === 'trojan') {
        g.enemies.push({
          id: g.nextEntityId++,
          kind,
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          radius: 21,
          hp: 76 * hpScale,
          maxHp: 76 * hpScale,
          speed: 62 * spdScale,
          damage: 15 + w * 2,
          xpValue: 42,
          scoreValue: 110,
          color: '#f59e0b',
          hitFlash: 0,
          slowTimer: 0,
          aiTimer: 0,
          aimAngle: 0,
          telegraphTimer: 0,
          isCharging: false,
        });
      } else {
        // sniper malware
        g.enemies.push({
          id: g.nextEntityId++,
          kind: 'sniper',
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          radius: 14,
          hp: 28 * hpScale,
          maxHp: 28 * hpScale,
          speed: 72 * spdScale,
          damage: 12 + w,
          xpValue: 24,
          scoreValue: 75,
          color: '#22d3ee',
          hitFlash: 0,
          slowTimer: 0,
          aiTimer: 1.5,
          aimAngle: 0,
          telegraphTimer: 0,
          isCharging: false,
        });
      }
    };

    const spawnBoss = (waveNum: number) => {
      const g = gameRef.current;
      if (!g) return;
      const ang = Math.random() * Math.PI * 2;
      const dist = 420;
      const bx = Math.max(-WORLD_HALF + 80, Math.min(WORLD_HALF - 80, g.player.x + Math.cos(ang) * dist));
      const by = Math.max(-WORLD_HALF + 80, Math.min(WORLD_HALF - 80, g.player.y + Math.sin(ang) * dist));
      const bossNames = ['ZERO-DAY LEVIATHAN', 'KERNEL DREADNOUGHT', 'NEURAL HYDRA CORE'];
      const name = bossNames[Math.floor((waveNum / 3 - 1) % bossNames.length)];
      const hp = 680 + waveNum * 260;

      g.enemies.push({
        id: g.nextEntityId++,
        kind: 'boss',
        x: bx,
        y: by,
        vx: 0,
        vy: 0,
        radius: 36,
        hp,
        maxHp: hp,
        speed: 88 * g.arena.enemySpeedMult,
        damage: 22 + waveNum * 2,
        xpValue: 180,
        scoreValue: 900 + waveNum * 150,
        color: '#f43f5e',
        hitFlash: 0,
        slowTimer: 0,
        aiTimer: 2.2,
        aimAngle: 0,
        telegraphTimer: 0,
        isCharging: false,
        bossName: name,
      });
      g.bannerText = isEnRef.current ? `⚠ BOSS DETECTED: ${name}` : `⚠ ALERTĂ BOSS: ${name}`;
      g.bannerTimer = 3.2;
      g.shake = 0.35;
      playSfx('boss');
    };

    const updateSimulation = (dt: number) => {
      const g = gameRef.current;
      if (!g || phaseRef.current !== 'playing') return;
      const p = g.player;

      g.elapsed += dt;
      if (g.bannerTimer > 0) g.bannerTimer = Math.max(0, g.bannerTimer - dt);
      if (g.terminalHintTimer > 0) g.terminalHintTimer = Math.max(0, g.terminalHintTimer - dt);
      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 1.8);
      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);
      if (p.furyTimer > 0) p.furyTimer = Math.max(0, p.furyTimer - dt);

      // Wave progression every 24 seconds
      const targetWave = 1 + Math.floor(g.elapsed / 24);
      if (targetWave > g.wave) {
        g.wave = targetWave;
        g.bannerText = isEnRef.current
          ? `WAVE ${g.wave} · SWARM ESCALATING`
          : `VALUL ${g.wave} · ROIUL ACCELEREAZĂ`;
        g.bannerTimer = 2.6;
        if (g.wave >= g.nextBossWave) {
          spawnBoss(g.wave);
          g.nextBossWave += 3;
        }
      }

      // 1. Player Movement (WASD / Arrows / Touch Joystick / Optional Mouse Follow)
      let mx = 0;
      let my = 0;
      const keys = keysRef.current;
      if (keys['w'] || keys['arrowup']) my -= 1;
      if (keys['s'] || keys['arrowdown']) my += 1;
      if (keys['a'] || keys['arrowleft']) mx -= 1;
      if (keys['d'] || keys['arrowright']) mx += 1;

      if (joystickRef.current.active) {
        mx += joystickRef.current.dx;
        my += joystickRef.current.dy;
      } else if (mouseFollowRef.current && mouseScreenRef.current.active && mx === 0 && my === 0) {
        const dx = mouseScreenRef.current.x - VIEW_W / 2;
        const dy = mouseScreenRef.current.y - VIEW_H / 2;
        const d = Math.hypot(dx, dy);
        if (d > 22) {
          mx = dx / d;
          my = dy / d;
        }
      }

      const len = Math.hypot(mx, my);
      if (len > 0.05) {
        mx /= len;
        my /= len;
        p.facingX = mx;
        p.facingY = my;
      }

      if (p.dashTimer > 0) {
        p.dashTimer -= dt;
        const dashSpeed = g.hero.baseSpeed * 3.15;
        p.x += p.dashDirX * dashSpeed * dt;
        p.y += p.dashDirY * dashSpeed * dt;
        p.afterimages.push({ x: p.x, y: p.y, alpha: 0.75 });
      } else {
        const moveSpd = g.hero.baseSpeed * p.speedBonus;
        p.x += mx * moveSpd * dt;
        p.y += my * moveSpd * dt;
      }

      p.x = Math.max(-WORLD_HALF + 20, Math.min(WORLD_HALF - 20, p.x));
      p.y = Math.max(-WORLD_HALF + 20, Math.min(WORLD_HALF - 20, p.y));

      p.afterimages = p.afterimages
        .map((a) => ({ ...a, alpha: a.alpha - dt * 3.2 }))
        .filter((a) => a.alpha > 0.05);

      // 2. Spawn Enemies & Hack Terminals
      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        const batch = Math.min(4, 1 + Math.floor(g.wave / 3));
        for (let i = 0; i < batch; i++) spawnWaveEnemy();
        const baseInterval = Math.max(0.24, (1.15 - g.wave * 0.075) / g.arena.spawnMult);
        g.spawnTimer = baseInterval;
      }

      g.terminalTimer -= dt;
      if (g.terminalTimer <= 0 && g.terminals.length < 3) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 290 + Math.random() * 240;
        const kinds: HackTerminalEntity['kind'][] = ['emp_wipe', 'overdrive_fury', 'xp_vortex', 'nano_repair'];
        g.terminals.push({
          id: g.nextEntityId++,
          x: Math.max(-WORLD_HALF + 90, Math.min(WORLD_HALF - 90, p.x + Math.cos(ang) * dist)),
          y: Math.max(-WORLD_HALF + 90, Math.min(WORLD_HALF - 90, p.y + Math.sin(ang) * dist)),
          radius: 44,
          progress: 0,
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          life: 40,
        });
        g.terminalTimer = 18;
      }

      // Update Terminals Capture
      for (let i = g.terminals.length - 1; i >= 0; i--) {
        const t = g.terminals[i];
        t.life -= dt;
        const d = Math.hypot(p.x - t.x, p.y - t.y);
        if (d <= t.radius + 16) {
          t.progress = Math.min(1, t.progress + dt * 0.9);
          if (t.progress >= 1) {
            playSfx('evo');
            g.score += 180;
            g.shardsEarned += 3;
            g.rings.push({
              x: t.x,
              y: t.y,
              radius: 15,
              maxRadius: 210,
              color: '#38bdf8',
              life: 0.4,
              maxLife: 0.4,
            });
            if (t.kind === 'emp_wipe') {
              g.enemies.forEach((en) => {
                if (Math.hypot(en.x - p.x, en.y - p.y) < 340) {
                  damageEnemy(en, 65 * p.damageBonus, true);
                }
              });
              g.terminalHint = isEnRef.current ? '⚡ TERMINAL HACKED: EMP PULSE!' : '⚡ TERMINAL SPART: IMPULS EMP!';
            } else if (t.kind === 'overdrive_fury') {
              p.furyTimer = 8;
              g.terminalHint = isEnRef.current
                ? '🔥 TERMINAL HACKED: +55% FIRE RATE (8s)!'
                : '🔥 TERMINAL SPART: OVERCLOCK +55% FOC (8s)!';
            } else if (t.kind === 'xp_vortex') {
              g.gems.forEach((gem) => {
                if (gem.kind !== 'boss_chest') gem.life = 90;
              });
              // Pull every XP orb aggressively
              g.gems.forEach((gem) => {
                if (gem.kind.startsWith('xp') || gem.kind === 'shard') {
                  gem.x = p.x + (gem.x - p.x) * 0.15;
                  gem.y = p.y + (gem.y - p.y) * 0.15;
                }
              });
              g.terminalHint = isEnRef.current
                ? '🧲 TERMINAL HACKED: XP MAGNET VORTEX!'
                : '🧲 TERMINAL SPART: VORTEX MAGNET XP!';
            } else {
              p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.35));
              g.terminalHint = isEnRef.current
                ? '💚 TERMINAL HACKED: +35% INTEGRITY RESTORED!'
                : '💚 TERMINAL SPART: +35% INTEGRITATE REFĂCUTĂ!';
            }
            g.terminalHintTimer = 2.8;
            g.terminals.splice(i, 1);
            continue;
          }
        } else {
          t.progress = Math.max(0, t.progress - dt * 0.25);
        }
        if (t.life <= 0) g.terminals.splice(i, 1);
      }

      // 3. Auto-Firing Modular Weapons
      const rateMult = p.fireRateBonus * (p.furyTimer > 0 ? 1.55 : 1);
      const rollCrit = () => Math.random() < p.critBonus;

      for (const [wId, w] of g.weapons.entries()) {
        const spec = WEAPONS[wId];
        w.cooldown -= dt * rateMult;

        if (wId === 'firewall_orbit') {
          const count = w.evolved ? 6 : 1 + w.level + Math.min(2, p.extraProj);
          const spinSpd = w.evolved ? 4.3 : 2.5 + w.level * 0.22;
          const orbitRad = (w.evolved ? 96 : 74 + w.level * 4) * p.areaBonus;
          w.orbitAngle = (w.orbitAngle + dt * spinSpd) % (Math.PI * 2);

          if (w.cooldown <= 0) {
            w.cooldown = w.evolved ? 0.18 : 0.28;
            for (let i = 0; i < count; i++) {
              const a = w.orbitAngle + (Math.PI * 2 * i) / count;
              const ox = p.x + Math.cos(a) * orbitRad;
              const oy = p.y + Math.sin(a) * orbitRad;
              for (const en of g.enemies) {
                if (en.hp <= 0) continue;
                const d = Math.hypot(en.x - ox, en.y - oy);
                if (d < en.radius + (w.evolved ? 18 : 13)) {
                  const crit = rollCrit();
                  const base = (w.evolved ? 34 : 15 + w.level * 5) * p.damageBonus * (crit ? 1.85 : 1);
                  const push = 10 / Math.max(1, d);
                  damageEnemy(en, base, crit, (en.x - ox) * push, (en.y - oy) * push);
                }
              }
            }
          }
          continue;
        }

        if (w.cooldown > 0) continue;

        // Pick nearest enemy
        let nearest: EnemyEntity | null = null;
        let bestDist = Infinity;
        for (const en of g.enemies) {
          if (en.hp <= 0) continue;
          const d = Math.hypot(en.x - p.x, en.y - p.y);
          if (d < bestDist) {
            bestDist = d;
            nearest = en;
          }
        }
        if (!nearest || bestDist > 680) {
          w.cooldown = 0.12;
          continue;
        }

        const baseAngle = Math.atan2(nearest.y - p.y, nearest.x - p.x);

        if (wId === 'plasma_bolt') {
          w.cooldown = w.evolved ? 0.22 : Math.max(0.32, 0.72 - w.level * 0.075);
          const shots = (w.evolved ? 3 : 1 + Math.floor((w.level - 1) / 2)) + p.extraProj;
          playSfx('shoot');
          for (let s = 0; s < shots; s++) {
            const offset = (s - (shots - 1) / 2) * 0.14;
            const ang = baseAngle + offset;
            const crit = rollCrit();
            const spd = w.evolved ? 720 : 470;
            g.projectiles.push({
              id: g.nextEntityId++,
              kind: w.evolved ? 'railgun' : 'plasma',
              x: p.x,
              y: p.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              radius: w.evolved ? 9 : 6,
              damage: (w.evolved ? 54 : 20 + w.level * 7) * p.damageBonus * (crit ? 1.85 : 1),
              pierce: w.evolved ? 8 : w.level >= 4 ? 2 : 1,
              life: 1.4,
              maxLife: 1.4,
              color: w.evolved ? spec.evoColor : spec.color,
              isCrit: crit,
              angle: ang,
              spin: 0,
              hitIds: new Set(),
            });
          }
        } else if (wId === 'quantum_shuriken') {
          w.cooldown = w.evolved ? 0.65 : Math.max(0.75, 1.35 - w.level * 0.1);
          const count = (w.evolved ? 3 : 1 + Math.floor(w.level / 2)) + p.extraProj;
          playSfx('shoot');
          for (let s = 0; s < count; s++) {
            const ang = baseAngle + (s - (count - 1) / 2) * 0.45;
            const crit = rollCrit();
            const spd = w.evolved ? 480 : 370;
            g.projectiles.push({
              id: g.nextEntityId++,
              kind: w.evolved ? 'chakram' : 'shuriken',
              x: p.x,
              y: p.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              radius: (w.evolved ? 17 : 11) * p.areaBonus,
              damage: (w.evolved ? 46 : 19 + w.level * 6) * p.damageBonus * (crit ? 1.9 : 1),
              pierce: 99,
              life: 1.65,
              maxLife: 1.65,
              color: w.evolved ? spec.evoColor : spec.color,
              isCrit: crit,
              angle: ang,
              spin: 14,
              returnPhase: 0,
              hitIds: new Set(),
            });
          }
        } else if (wId === 'tesla_arc') {
          w.cooldown = w.evolved ? 0.55 : Math.max(0.75, 1.4 - w.level * 0.11);
          const jumps = (w.evolved ? 9 : 2 + w.level) + p.extraProj;
          const chainPts: { x: number; y: number }[] = [{ x: p.x, y: p.y }];
          const hitSet = new Set<number>();
          let curX = p.x;
          let curY = p.y;
          playSfx('zap');

          for (let j = 0; j < jumps; j++) {
            let nextTarget: EnemyEntity | null = null;
            let bestD = w.evolved ? 310 : 230;
            for (const en of g.enemies) {
              if (en.hp <= 0 || hitSet.has(en.id)) continue;
              const d = Math.hypot(en.x - curX, en.y - curY);
              if (d < bestD) {
                bestD = d;
                nextTarget = en;
              }
            }
            if (!nextTarget) break;
            hitSet.add(nextTarget.id);
            chainPts.push({ x: nextTarget.x, y: nextTarget.y });
            const crit = rollCrit();
            const dmg = (w.evolved ? 48 : 20 + w.level * 6) * p.damageBonus * (crit ? 1.9 : 1);
            damageEnemy(nextTarget, dmg, crit);
            curX = nextTarget.x;
            curY = nextTarget.y;
          }
          if (chainPts.length > 1) {
            g.bolts.push({
              points: chainPts,
              color: w.evolved ? spec.evoColor : spec.color,
              life: 0.2,
              maxLife: 0.2,
            });
          }
        } else if (wId === 'nano_drones') {
          w.cooldown = w.evolved ? 0.48 : Math.max(0.65, 1.25 - w.level * 0.1);
          const count = (w.evolved ? 4 : 1 + Math.ceil(w.level / 2)) + p.extraProj;
          playSfx('shoot');
          for (let s = 0; s < count; s++) {
            const spread = (Math.PI * 2 * s) / count;
            const crit = rollCrit();
            g.projectiles.push({
              id: g.nextEntityId++,
              kind: 'drone',
              x: p.x + Math.cos(spread) * 14,
              y: p.y + Math.sin(spread) * 14,
              vx: Math.cos(spread) * 260,
              vy: Math.sin(spread) * 260,
              radius: w.evolved ? 8 : 6,
              damage: (w.evolved ? 42 : 17 + w.level * 5) * p.damageBonus * (crit ? 1.8 : 1),
              pierce: w.evolved ? 2 : 1,
              life: 2.3,
              maxLife: 2.3,
              color: w.evolved ? spec.evoColor : spec.color,
              isCrit: crit,
              angle: spread,
              spin: 0,
              hitIds: new Set(),
              homingTargetId: nearest.id,
            });
          }
        } else if (wId === 'cryo_pulse') {
          w.cooldown = w.evolved ? 1.45 : Math.max(1.75, 2.75 - w.level * 0.18);
          const rad = (w.evolved ? 235 : 135 + w.level * 18) * p.areaBonus;
          g.rings.push({
            x: p.x,
            y: p.y,
            radius: 18,
            maxRadius: rad,
            color: w.evolved ? spec.evoColor : spec.color,
            life: 0.35,
            maxLife: 0.35,
          });
          playSfx('zap');
          for (const en of g.enemies) {
            if (en.hp <= 0) continue;
            const d = Math.hypot(en.x - p.x, en.y - p.y);
            if (d <= rad + en.radius) {
              en.slowTimer = w.evolved ? 2.6 : 1.7;
              const crit = rollCrit();
              const dmg = (w.evolved ? 52 : 18 + w.level * 7) * p.damageBonus * (crit ? 1.8 : 1);
              damageEnemy(en, dmg, crit);
            }
          }
        }
      }

      // 4. Update Projectiles
      for (let i = g.projectiles.length - 1; i >= 0; i--) {
        const pr = g.projectiles[i];
        pr.life -= dt;
        pr.angle += pr.spin * dt;

        if (pr.kind === 'shuriken' || pr.kind === 'chakram') {
          const age = pr.maxLife - pr.life;
          if (age > pr.maxLife * 0.45) {
            const dx = p.x - pr.x;
            const dy = p.y - pr.y;
            const d = Math.max(1, Math.hypot(dx, dy));
            pr.vx += (dx / d) * 1450 * dt;
            pr.vy += (dy / d) * 1450 * dt;
            if (d < 20) {
              g.projectiles.splice(i, 1);
              continue;
            }
          }
        } else if (pr.kind === 'drone') {
          // Steer toward closest living enemy
          let target = g.enemies.find((e) => e.id === pr.homingTargetId && e.hp > 0);
          if (!target) {
            let best = 420;
            for (const en of g.enemies) {
              if (en.hp <= 0) continue;
              const d = Math.hypot(en.x - pr.x, en.y - pr.y);
              if (d < best) {
                best = d;
                target = en;
              }
            }
            if (target) pr.homingTargetId = target.id;
          }
          if (target) {
            const dx = target.x - pr.x;
            const dy = target.y - pr.y;
            const d = Math.max(1, Math.hypot(dx, dy));
            pr.vx += (dx / d) * 980 * dt;
            pr.vy += (dy / d) * 980 * dt;
            const vlen = Math.hypot(pr.vx, pr.vy);
            if (vlen > 380) {
              pr.vx = (pr.vx / vlen) * 380;
              pr.vy = (pr.vy / vlen) * 380;
            }
          }
        }

        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;

        if (pr.kind === 'enemy_dart') {
          if (Math.hypot(pr.x - p.x, pr.y - p.y) < pr.radius + 13) {
            if (p.invuln <= 0) {
              const taken = Math.max(2, pr.damage - p.armor);
              p.hp = Math.max(0, p.hp - taken);
              p.invuln = 0.42;
              g.shake = 0.25;
              playSfx('hit');
              spawnParticles(p.x, p.y, '#f43f5e', 8, 120);
            }
            g.projectiles.splice(i, 1);
            continue;
          }
        } else {
          let destroyed = false;
          for (const en of g.enemies) {
            if (en.hp <= 0 || pr.hitIds.has(en.id)) continue;
            const d = Math.hypot(en.x - pr.x, en.y - pr.y);
            if (d < en.radius + pr.radius) {
              pr.hitIds.add(en.id);
              damageEnemy(en, pr.damage, pr.isCrit, pr.vx * 0.015, pr.vy * 0.015);
              pr.pierce -= 1;
              if (pr.pierce <= 0) {
                destroyed = true;
                break;
              }
            }
          }
          if (destroyed) {
            g.projectiles.splice(i, 1);
            continue;
          }
        }

        if (pr.life <= 0) g.projectiles.splice(i, 1);
      }

      // 5. Update Enemies & Collisions
      for (let i = g.enemies.length - 1; i >= 0; i--) {
        const en = g.enemies[i];
        if (en.hp <= 0) {
          g.enemies.splice(i, 1);
          continue;
        }
        if (en.hitFlash > 0) en.hitFlash = Math.max(0, en.hitFlash - dt);
        if (en.slowTimer > 0) en.slowTimer = Math.max(0, en.slowTimer - dt);

        const dx = p.x - en.x;
        const dy = p.y - en.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const slowFactor = en.slowTimer > 0 ? 0.45 : 1.0;

        if (en.kind === 'injector') {
          en.aiTimer += dt * 4.5;
          const perpX = -dy / dist;
          const perpY = dx / dist;
          const zig = Math.sin(en.aiTimer) * 0.65;
          en.x += ((dx / dist) + perpX * zig) * en.speed * slowFactor * dt;
          en.y += ((dy / dist) + perpY * zig) * en.speed * slowFactor * dt;
        } else if (en.kind === 'sniper') {
          if (en.telegraphTimer > 0) {
            en.telegraphTimer -= dt;
            if (en.telegraphTimer <= 0) {
              g.projectiles.push({
                id: g.nextEntityId++,
                kind: 'enemy_dart',
                x: en.x,
                y: en.y,
                vx: Math.cos(en.aimAngle) * 320,
                vy: Math.sin(en.aimAngle) * 320,
                radius: 6,
                damage: en.damage,
                pierce: 1,
                life: 2.4,
                maxLife: 2.4,
                color: '#f43f5e',
                isCrit: false,
                angle: en.aimAngle,
                spin: 0,
                hitIds: new Set(),
              });
              en.aiTimer = 2.6;
            }
          } else {
            if (dist > 250) {
              en.x += (dx / dist) * en.speed * slowFactor * dt;
              en.y += (dy / dist) * en.speed * slowFactor * dt;
            } else if (dist < 170) {
              en.x -= (dx / dist) * en.speed * 0.7 * dt;
              en.y -= (dy / dist) * en.speed * 0.7 * dt;
            }
            en.aiTimer -= dt;
            if (en.aiTimer <= 0 && dist < 440) {
              en.aimAngle = Math.atan2(dy, dx);
              en.telegraphTimer = 0.75;
            }
          }
        } else if (en.kind === 'boss') {
          en.aiTimer -= dt;
          if (en.telegraphTimer > 0) {
            en.telegraphTimer -= dt;
            if (en.telegraphTimer <= 0) {
              // Boss fires radial burst!
              const spokes = 12;
              for (let s = 0; s < spokes; s++) {
                const a = (Math.PI * 2 * s) / spokes + g.elapsed;
                g.projectiles.push({
                  id: g.nextEntityId++,
                  kind: 'enemy_dart',
                  x: en.x,
                  y: en.y,
                  vx: Math.cos(a) * 235,
                  vy: Math.sin(a) * 235,
                  radius: 7,
                  damage: 14,
                  pierce: 1,
                  life: 2.8,
                  maxLife: 2.8,
                  color: '#fb7185',
                  isCrit: false,
                  angle: a,
                  spin: 0,
                  hitIds: new Set(),
                });
              }
              g.rings.push({
                x: en.x,
                y: en.y,
                radius: 20,
                maxRadius: 150,
                color: '#f43f5e',
                life: 0.35,
                maxLife: 0.35,
              });
              en.aiTimer = 3.2;
            }
          } else {
            en.x += (dx / dist) * en.speed * slowFactor * dt;
            en.y += (dy / dist) * en.speed * slowFactor * dt;
            if (en.aiTimer <= 0) {
              en.telegraphTimer = 0.85;
            }
          }
        } else {
          en.x += (dx / dist) * en.speed * slowFactor * dt;
          en.y += (dy / dist) * en.speed * slowFactor * dt;
        }

        // Player contact damage
        if (dist < en.radius + 14 && p.invuln <= 0) {
          const taken = Math.max(2, en.damage - p.armor);
          p.hp = Math.max(0, p.hp - taken);
          p.invuln = 0.45;
          g.shake = 0.28;
          playSfx('hit');
          spawnParticles(p.x, p.y, '#f43f5e', 10, 140);
          if (p.hp <= 0) {
            if (!g.persistedThisRun) {
              g.persistedThisRun = true;
              persistRunStats(g.score, g.wave, g.kills, g.shardsEarned, false);
            }
            setPhase('gameover');
            phaseRef.current = 'gameover';
            return;
          }
        }
      }

      if (p.hp <= 0) {
        if (!g.persistedThisRun) {
          g.persistedThisRun = true;
          persistRunStats(g.score, g.wave, g.kills, g.shardsEarned, false);
        }
        setPhase('gameover');
        phaseRef.current = 'gameover';
        return;
      }

      // 6. Gems & Pickups
      const xpMult = (1 + metaRef.current.armory.xpGain * 0.12) * g.arena.rewardMult;
      for (let i = g.gems.length - 1; i >= 0; i--) {
        const gem = g.gems[i];
        gem.life -= dt;
        gem.bobPhase += dt * 4;
        const dx = p.x - gem.x;
        const dy = p.y - gem.y;
        const d = Math.hypot(dx, dy);

        if (gem.kind !== 'boss_chest' && d < p.magnetRadius) {
          const pull = Math.max(240, (p.magnetRadius - d) * 6.5);
          gem.x += (dx / Math.max(1, d)) * pull * dt;
          gem.y += (dy / Math.max(1, d)) * pull * dt;
        }

        if (d < (gem.kind === 'boss_chest' ? 32 : 20)) {
          if (gem.kind === 'boss_chest') {
            g.gems.splice(i, 1);
            g.score += 450;
            const draft = generateUpgradeChoices(true);
            setChoices(draft);
            playSfx('levelup');
            setPhase('levelup');
            phaseRef.current = 'levelup';
            return;
          } else if (gem.kind === 'shard') {
            g.shardsEarned += gem.value;
            g.score += 35;
            addFloatingText(p.x, p.y - 22, `+${gem.value} ◈`, '#fbbf24', 1.1);
            playSfx('xp');
          } else if (gem.kind === 'heal') {
            p.hp = Math.min(p.maxHp, p.hp + gem.value);
            addFloatingText(p.x, p.y - 22, `+${gem.value} HP`, '#34d399', 1.1);
            playSfx('xp');
          } else if (gem.kind === 'magnet_orb') {
            for (const other of g.gems) {
              if (other.kind.startsWith('xp') || other.kind === 'shard') {
                other.x = p.x + (other.x - p.x) * 0.08;
                other.y = p.y + (other.y - p.y) * 0.08;
              }
            }
            addFloatingText(p.x, p.y - 24, 'MAGNET!', '#c084fc', 1.2);
            playSfx('evo');
          } else {
            p.xp += Math.round(gem.value * xpMult);
            g.score += 10;
            playSfx('xp');
          }
          g.gems.splice(i, 1);

          if (p.xp >= p.xpNext) {
            p.xp -= p.xpNext;
            p.level += 1;
            p.xpNext = Math.round(38 + p.level * 18 + Math.pow(p.level, 1.45) * 4);
            const draft = generateUpgradeChoices(false);
            setChoices(draft);
            playSfx('levelup');
            setPhase('levelup');
            phaseRef.current = 'levelup';
            return;
          }
          continue;
        }
        if (gem.life <= 0) g.gems.splice(i, 1);
      }

      // 7. Visual FX lifetimes
      g.bolts = g.bolts.filter((b) => {
        b.life -= dt;
        return b.life > 0;
      });
      g.rings = g.rings.filter((r) => {
        r.life -= dt;
        return r.life > 0;
      });
      g.particles = g.particles.filter((pt) => {
        pt.life -= dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        return pt.life > 0;
      });
      g.texts = g.texts.filter((tx) => {
        tx.life -= dt;
        tx.y += tx.vy * dt;
        return tx.life > 0;
      });
    };

    const renderCanvas = () => {
      const canvas = canvasRef.current;
      const g = gameRef.current;
      if (!canvas || !g) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const p = g.player;
      const shakeX = g.shake > 0 ? (Math.random() - 0.5) * 10 * g.shake : 0;
      const shakeY = g.shake > 0 ? (Math.random() - 0.5) * 10 * g.shake : 0;
      const camX = p.x - VIEW_W / 2 + shakeX;
      const camY = p.y - VIEW_H / 2 + shakeY;

      // Background
      ctx.fillStyle = g.arena.bgBase;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);

      // Procedural Grid
      const gridStep = 64;
      const startX = Math.floor(camX / gridStep) * gridStep;
      const startY = Math.floor(camY / gridStep) * gridStep;
      ctx.strokeStyle = g.arena.gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = startX; gx < camX + VIEW_W + gridStep; gx += gridStep) {
        const sx = gx - camX;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, VIEW_H);
      }
      for (let gy = startY; gy < camY + VIEW_H + gridStep; gy += gridStep) {
        const sy = gy - camY;
        ctx.moveTo(0, sy);
        ctx.lineTo(VIEW_W, sy);
      }
      ctx.stroke();

      ctx.save();
      ctx.translate(-camX, -camY);

      // Arena Boundary Border
      ctx.strokeStyle = g.arena.accentColor;
      ctx.lineWidth = 4;
      ctx.strokeRect(-WORLD_HALF, -WORLD_HALF, WORLD_HALF * 2, WORLD_HALF * 2);

      // Hack Terminals
      for (const t of g.terminals) {
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, t.radius, 0, Math.PI * 2);
        ctx.stroke();
        if (t.progress > 0) {
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(0, 0, t.radius + 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * t.progress);
          ctx.stroke();
        }
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-13, -13, 26, 26);
        ctx.strokeStyle = '#38bdf8';
        ctx.strokeRect(-13, -13, 26, 26);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CMD', 0, 0);
        ctx.restore();
      }

      // Gems & Pickups
      for (const gem of g.gems) {
        if (Math.abs(gem.x - p.x) > VIEW_W * 0.7 || Math.abs(gem.y - p.y) > VIEW_H * 0.7) continue;
        const bob = Math.sin(gem.bobPhase) * 2.5;
        ctx.save();
        ctx.translate(gem.x, gem.y + bob);
        if (gem.kind === 'boss_chest') {
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(-13, -10, 26, 20);
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2;
          ctx.strokeRect(-13, -10, 26, 20);
        } else if (gem.kind === 'shard') {
          ctx.fillStyle = '#fbbf24';
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-5, -5, 10, 10);
        } else if (gem.kind === 'heal') {
          ctx.fillStyle = '#34d399';
          ctx.fillRect(-6, -2, 12, 4);
          ctx.fillRect(-2, -6, 4, 12);
        } else if (gem.kind === 'magnet_orb') {
          ctx.fillStyle = '#c084fc';
          ctx.beginPath();
          ctx.arc(0, 0, 7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle =
            gem.kind === 'xp_big' ? '#f472b6' : gem.kind === 'xp_med' ? '#38bdf8' : '#22d3ee';
          ctx.beginPath();
          ctx.moveTo(0, -6);
          ctx.lineTo(5, 0);
          ctx.lineTo(0, 6);
          ctx.lineTo(-5, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Shockwave Rings
      for (const r of g.rings) {
        const t = 1 - r.life / r.maxLife;
        const curR = r.radius + (r.maxRadius - r.radius) * t;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = Math.max(0, r.life / r.maxLife);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(r.x, r.y, curR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Enemies
      for (const en of g.enemies) {
        if (Math.abs(en.x - p.x) > VIEW_W * 0.72 || Math.abs(en.y - p.y) > VIEW_H * 0.72) continue;

        // Sniper aim laser telegraph
        if (en.kind === 'sniper' && en.telegraphTimer > 0) {
          ctx.strokeStyle = 'rgba(244, 63, 94, 0.65)';
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(en.x, en.y);
          ctx.lineTo(en.x + Math.cos(en.aimAngle) * 380, en.y + Math.sin(en.aimAngle) * 380);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        // Boss danger telegraph ring
        if (en.kind === 'boss' && en.telegraphTimer > 0) {
          ctx.strokeStyle = 'rgba(244, 63, 94, 0.8)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(en.x, en.y, en.radius + 36 * (1 - en.telegraphTimer), 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(en.x, en.y);
        ctx.fillStyle = en.hitFlash > 0 ? '#ffffff' : en.slowTimer > 0 ? '#67e8f9' : en.color;
        if (en.kind === 'trojan' || en.kind === 'boss') {
          const sides = en.kind === 'boss' ? 8 : 6;
          ctx.beginPath();
          for (let s = 0; s < sides; s++) {
            const a = (Math.PI * 2 * s) / sides + g.elapsed * 0.7;
            const px = Math.cos(a) * en.radius;
            const py = Math.sin(a) * en.radius;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else if (en.kind === 'fork_bomb' || en.kind === 'injector') {
          ctx.rotate(g.elapsed * 2.5);
          ctx.fillRect(-en.radius * 0.8, -en.radius * 0.8, en.radius * 1.6, en.radius * 1.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, en.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Player Dash Afterimages
      for (const a of p.afterimages) {
        ctx.fillStyle = g.hero.color;
        ctx.globalAlpha = a.alpha * 0.45;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Player Hero Avatar
      ctx.save();
      ctx.translate(p.x, p.y);
      // Magnet faint indicator
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, p.magnetRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Hero Core
      ctx.fillStyle = p.invuln > 0 && Math.floor(g.elapsed * 20) % 2 === 0 ? '#ffffff' : g.hero.color;
      ctx.shadowBlur = 16;
      ctx.shadowColor = g.hero.glow;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Facing Visor
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(p.facingX * 6, p.facingY * 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Firewall Orbit Shields
      const fw = g.weapons.get('firewall_orbit');
      if (fw) {
        const count = fw.evolved ? 6 : 1 + fw.level + Math.min(2, p.extraProj);
        const orbitRad = (fw.evolved ? 96 : 74 + fw.level * 4) * p.areaBonus;
        for (let i = 0; i < count; i++) {
          const a = fw.orbitAngle + (Math.PI * 2 * i) / count;
          const ox = p.x + Math.cos(a) * orbitRad;
          const oy = p.y + Math.sin(a) * orbitRad;
          ctx.fillStyle = fw.evolved ? '#2dd4bf' : '#34d399';
          ctx.beginPath();
          ctx.arc(ox, oy, fw.evolved ? 11 : 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ecfdf5';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Projectiles
      for (const pr of g.projectiles) {
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(pr.angle);
        ctx.fillStyle = pr.color;
        if (pr.kind === 'railgun') {
          ctx.fillRect(-16, -3.5, 32, 7);
        } else if (pr.kind === 'shuriken' || pr.kind === 'chakram') {
          ctx.fillRect(-pr.radius, -3, pr.radius * 2, 6);
          ctx.fillRect(-3, -pr.radius, 6, pr.radius * 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, pr.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Chain Lightning Bolts
      for (const b of g.bolts) {
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        b.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x + (Math.random() - 0.5) * 8, pt.y + (Math.random() - 0.5) * 8);
        });
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Particles
      for (const pt of g.particles) {
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
        ctx.globalAlpha = 1;
      }

      // Floating Damage / XP Numbers
      ctx.textAlign = 'center';
      for (const tx of g.texts) {
        ctx.fillStyle = tx.color;
        ctx.globalAlpha = Math.max(0, tx.life / tx.maxLife);
        ctx.font = `bold ${Math.round(12 * tx.scale)}px monospace`;
        ctx.fillText(tx.text, tx.x, tx.y);
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      // Offscreen Terminal Direction Pointers
      for (const t of g.terminals) {
        const sx = t.x - camX;
        const sy = t.y - camY;
        if (sx < 15 || sx > VIEW_W - 15 || sy < 15 || sy > VIEW_H - 15) {
          const ang = Math.atan2(t.y - p.y, t.x - p.x);
          const ix = VIEW_W / 2 + Math.cos(ang) * (VIEW_W * 0.42);
          const iy = VIEW_H / 2 + Math.sin(ang) * (VIEW_H * 0.4);
          ctx.save();
          ctx.translate(ix, iy);
          ctx.rotate(ang);
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(10, 0);
          ctx.lineTo(-6, -6);
          ctx.lineTo(-6, 6);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      // Touch Virtual Joystick Indicator
      if (joystickRef.current.active) {
        const j = joystickRef.current;
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(j.originX, j.originY, 42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.beginPath();
        ctx.arc(j.originX + j.dx * 30, j.originY + j.dy * 30, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (phaseRef.current === 'playing') {
        updateSimulation(dt);
        hudAccumulator += dt;
        if (hudAccumulator >= 0.08 && gameRef.current) {
          hudAccumulator = 0;
          const g = gameRef.current;
          const activeBoss = g.enemies.find((e) => e.kind === 'boss' && e.hp > 0);
          setHud({
            hp: Math.ceil(g.player.hp),
            maxHp: g.player.maxHp,
            level: g.player.level,
            xp: g.player.xp,
            xpNext: g.player.xpNext,
            score: g.score,
            kills: g.kills,
            wave: g.wave,
            elapsedSec: Math.floor(g.elapsed),
            shardsEarned: g.shardsEarned,
            dashReadyRatio:
              g.player.dashCooldown <= 0
                ? 1
                : 1 - g.player.dashCooldown / g.player.dashMaxCooldown,
            furyTimer: g.player.furyTimer,
            weapons: Array.from(g.weapons.entries()).map(([id, st]) => ({
              id,
              level: st.level,
              evolved: st.evolved,
            })),
            passives: Array.from(g.passives.entries()).map(([id, level]) => ({ id, level })),
            boss: activeBoss
              ? {
                  name: activeBoss.bossName || 'ZERO-DAY BOSS',
                  hp: Math.max(0, Math.ceil(activeBoss.hp)),
                  maxHp: Math.ceil(activeBoss.maxHp),
                }
              : null,
            bannerText: g.bannerTimer > 0 ? g.bannerText : '',
            terminalHint: g.terminalHintTimer > 0 ? g.terminalHint : '',
          });
        }
      }

      if (phaseRef.current !== 'menu') {
        renderCanvas();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [generateUpgradeChoices, persistRunStats, playSfx]);

  // Canvas Pointer / Touch Joystick Handlers
  const toCanvasCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: VIEW_W / 2, y: VIEW_H / 2 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * VIEW_W,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * VIEW_H,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = toCanvasCoords(e.clientX, e.clientY);
    mouseScreenRef.current = { ...pt, active: true };
    if (e.pointerType === 'touch' || !mouseFollowRef.current) {
      joystickRef.current = {
        active: true,
        pointerId: e.pointerId,
        originX: pt.x,
        originY: pt.y,
        dx: 0,
        dy: 0,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = toCanvasCoords(e.clientX, e.clientY);
    mouseScreenRef.current = { ...pt, active: true };
    const j = joystickRef.current;
    if (j.active && j.pointerId === e.pointerId) {
      const dx = pt.x - j.originX;
      const dy = pt.y - j.originY;
      const d = Math.hypot(dx, dy);
      if (d > 4) {
        const clamped = Math.min(1, d / 42);
        j.dx = (dx / d) * clamped;
        j.dy = (dy / d) * clamped;
      } else {
        j.dx = 0;
        j.dy = 0;
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (joystickRef.current.pointerId === e.pointerId) {
      joystickRef.current.active = false;
      joystickRef.current.pointerId = null;
      joystickRef.current.dx = 0;
      joystickRef.current.dy = 0;
    }
  };

  // Armory Meta-Upgrade Purchase
  const buyArmoryUpgrade = (key: keyof ArmoryLevels, baseCost: number) => {
    const curLv = meta.armory[key];
    if (curLv >= 5) return;
    const cost = baseCost + curLv * baseCost;
    if (meta.shards < cost) return;
    playSfx('evo');
    const updated: MetaSaveData = {
      ...meta,
      shards: meta.shards - cost,
      armory: {
        ...meta.armory,
        [key]: curLv + 1,
      },
    };
    setMeta(updated);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const hpRatio = Math.max(0, Math.min(1, hud.hp / Math.max(1, hud.maxHp)));
  const hpStateLabel =
    hud.furyTimer > 0
      ? 'OVERCLOCKED'
      : hpRatio > 0.55
      ? 'STABLE'
      : hpRatio > 0.28
      ? 'CAUTION'
      : 'CRITICAL';

  const armoryItems: {
    key: keyof ArmoryLevels;
    baseCost: number;
    titleRo: string;
    titleEn: string;
    effectRo: string;
    effectEn: string;
  }[] = [
    {
      key: 'hp',
      baseCost: 8,
      titleRo: 'Integritate Core',
      titleEn: 'Core Integrity',
      effectRo: '+15 Max HP / nivel',
      effectEn: '+15 Max HP / level',
    },
    {
      key: 'fireRate',
      baseCost: 10,
      titleRo: 'Overclock Bus',
      titleEn: 'Clock Multiplier',
      effectRo: '+6% Viteză Foc / nivel',
      effectEn: '+6% Fire Rate / level',
    },
    {
      key: 'crit',
      baseCost: 10,
      titleRo: 'Lentilă Crit',
      titleEn: 'Optic Focus',
      effectRo: '+5% Șansă Crit / nivel',
      effectEn: '+5% Crit Chance / level',
    },
    {
      key: 'xpGain',
      baseCost: 9,
      titleRo: 'Condensator XP',
      titleEn: 'Flux Capacitor',
      effectRo: '+12% XP & Shards / nivel',
      effectEn: '+12% XP & Shards / level',
    },
    {
      key: 'magnet',
      baseCost: 7,
      titleRo: 'Bobină Magnet',
      titleEn: 'Mag-Coil Array',
      effectRo: '+20% Rază Magnet / nivel',
      effectEn: '+20% Magnet Radius / level',
    },
    {
      key: 'dash',
      baseCost: 11,
      titleRo: 'Propulsor Dash',
      titleEn: 'Thruster Boost',
      effectRo: '-10% Cooldown Dash / nivel',
      effectEn: '-10% Dash Cooldown / level',
    },
  ];

  return (
    <div className="flex flex-col gap-4 max-w-6xl mx-auto">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/95 border border-cyan-500/30 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (gameRef.current && !gameRef.current.persistedThisRun && gameRef.current.score > 0) {
                gameRef.current.persistedThisRun = true;
                persistRunStats(
                  gameRef.current.score,
                  gameRef.current.wave,
                  gameRef.current.kills,
                  gameRef.current.shardsEarned,
                  false
                );
              }
              onBack();
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>{isEn ? 'Arcade Hub' : 'Înapoi la Arcade'}</span>
          </button>

          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-black text-white font-heading truncate">
              AI Swarm Survivors: Rogue Protocol
            </h2>
            <p className="text-[11px] text-slate-400 font-mono truncate">
              {studentName || (isEn ? 'Cyber Cadet' : 'Cadet Cyber')} · {isEn ? 'Best Score' : 'Record'}:{' '}
              <span className="text-amber-300 font-bold tabular-nums">{meta.highScore.toLocaleString()}</span> ·{' '}
              <span className="text-cyan-300 font-bold tabular-nums">◈ {meta.shards}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {phase !== 'menu' && (
            <>
              <button
                type="button"
                onClick={() => setMouseFollow((v) => !v)}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-1.5 ${
                  mouseFollow
                    ? 'bg-cyan-600/30 border-cyan-400 text-cyan-200'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
                title={isEn ? 'Toggle Mouse Follow Movement' : 'Activează urmărire cursor cu mouse-ul'}
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isEn ? 'Mouse Move' : 'Mișcare Mouse'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (phase === 'playing') setPhase('paused');
                  else if (phase === 'paused') setPhase('playing');
                }}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold cursor-pointer flex items-center gap-1"
              >
                {phase === 'paused' ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
                <span className="hidden sm:inline">{phase === 'paused' ? (isEn ? 'Resume' : 'Continuă') : (isEn ? 'Pause' : 'Pauză')}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="min-h-[36px] w-9 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>
        </div>
      </div>

      {/* MENU / HANGAR STATE */}
      {phase === 'menu' && (
        <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl flex flex-col gap-6">
          {/* Header + Armory Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">
                {isEn ? 'BULLET-HEAVEN ROGUELIKE · 6 WEAPONS · 6 EVOLUTIONS' : 'ROGUELIKE DE ACȚIUNE · 6 ARME · 6 EVOLUȚII'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
                {isEn ? 'Survive the Rogue AI Swarm' : 'Supraviețuiește Roiului AI Scăpat de Sub Control'}
              </h1>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                {isEn
                  ? 'Weapons fire automatically while you dodge swarms with WASD/Arrows or Touch, dash through danger with Space, hack Terminals, and evolve modular weapons!'
                  : 'Armele trag automat în timp ce ferești roiurile cu WASD/Săgeți sau Touch, folosești Dash cu Space, spargi Terminale și evoluezi armele modulare!'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="px-4 py-2.5 rounded-2xl bg-slate-950 border border-amber-500/40 text-xs font-mono">
                <span className="text-slate-400">{isEn ? 'SHARDS:' : 'SHARDS:'}</span>{' '}
                <span className="text-amber-300 font-black text-sm tabular-nums">◈ {meta.shards}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowArmory((v) => !v)}
                className={`min-h-[42px] px-4 py-2 rounded-2xl font-bold text-xs border transition cursor-pointer flex items-center gap-2 ${
                  showArmory
                    ? 'bg-amber-500 text-slate-950 border-amber-300'
                    : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-amber-500/40'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{showArmory ? (isEn ? 'Back to Mission Setup' : 'Înapoi la Selecție') : (isEn ? 'Cyber Armory Upgrades' : 'Armurerie Upgrade-uri')}</span>
              </button>
            </div>
          </div>

          {showArmory ? (
            /* ARMORY META-UPGRADES */
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-white font-heading">
                  {isEn ? 'Permanent Cyber Armory (Persists Across Runs)' : 'Armurerie Permanentă (Rămâne între Runde)'}
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  {isEn ? 'Collect ◈ Data Shards in battle' : 'Colectează ◈ Data Shards în luptă'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {armoryItems.map((item) => {
                  const lv = meta.armory[item.key];
                  const maxed = lv >= 5;
                  const cost = item.baseCost + lv * item.baseCost;
                  const canBuy = !maxed && meta.shards >= cost;
                  return (
                    <div
                      key={item.key}
                      className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-black text-white text-sm">
                            {isEn ? item.titleEn : item.titleRo}
                          </span>
                          <span className="text-xs font-mono text-cyan-300 font-bold tabular-nums">
                            LV {lv}/5
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          {isEn ? item.effectEn : item.effectRo}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                        <div className="flex gap-1">
                          {[0, 1, 2, 3, 4].map((idx) => (
                            <span
                              key={idx}
                              className={`w-4 h-1.5 rounded-full ${
                                idx < lv ? 'bg-amber-400' : 'bg-slate-800'
                              }`}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          disabled={!canBuy}
                          onClick={() => buyArmoryUpgrade(item.key, item.baseCost)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                            maxed
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                              : canBuy
                              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {maxed ? 'MAXED' : `◈ ${cost}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* HERO & ARENA SELECTION */
            <>
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">
                  {isEn ? '1. Select Your Cyber Agent' : '1. Alege Agentul Cibernetic'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {HEROES.map((hero) => {
                    const active = selectedHero === hero.id;
                    const startW = WEAPONS[hero.startWeapon];
                    return (
                      <button
                        key={hero.id}
                        type="button"
                        onClick={() => setSelectedHero(hero.id)}
                        className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between gap-3 ${
                          active
                            ? 'bg-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/15'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-black text-white font-heading">
                              {isEn ? hero.nameEn : hero.nameRo}
                            </span>
                            <span
                              className="w-3.5 h-3.5 rounded-full shrink-0"
                              style={{ backgroundColor: hero.color }}
                            />
                          </div>
                          <div className="text-[11px] font-mono font-bold mt-0.5" style={{ color: hero.color }}>
                            {isEn ? hero.roleEn : hero.roleRo}
                          </div>
                          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                            {isEn ? hero.descEn : hero.descRo}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                          <span>HP {hero.baseHp} · SPD {hero.baseSpeed}</span>
                          <span className="text-cyan-300 font-bold">{isEn ? startW.nameEn : startW.nameRo}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">
                  {isEn ? '2. Select Deployment Sector' : '2. Alege Sectorul de Luptă'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ARENAS.map((arena) => {
                    const active = selectedArena === arena.id;
                    return (
                      <button
                        key={arena.id}
                        type="button"
                        onClick={() => setSelectedArena(arena.id)}
                        className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                          active
                            ? 'bg-slate-950 border-amber-400 shadow-lg shadow-amber-500/15'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-white">
                            {isEn ? arena.nameEn : arena.nameRo}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-amber-300 tabular-nums">
                            {Math.round(arena.rewardMult * 100)}% YIELD
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          {isEn ? arena.descEn : arena.descRo}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Start CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800">
                <div className="text-xs text-slate-400 font-mono flex flex-wrap gap-x-4 gap-y-1">
                  <span>🎮 WASD / {isEn ? 'Arrows' : 'Săgeți'} / Touch</span>
                  <span>⚡ SPACE = Dash (i-frames)</span>
                  <span>📡 {isEn ? 'Hack Cyan Terminals' : 'Sparge Terminale Cyan'}</span>
                </div>
                <button
                  type="button"
                  onClick={startNewRun}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 text-white font-black text-sm tracking-wide shadow-xl shadow-cyan-500/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isEn ? 'DEPLOY PROTOCOL' : 'PORNEȘTE MISIUNEA'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ACTIVE VIEWPORT (PLAYING / PAUSED / LEVELUP / GAMEOVER) */}
      {phase !== 'menu' && (
        <div className="relative bg-slate-950 border-2 border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          {/* Compact Unobtrusive HUD Strip */}
          <div className="bg-slate-900/95 border-b border-slate-800 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            {/* Health + Level + Dash */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="min-w-[165px]">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-1 tabular-nums">
                  <span className="flex items-center gap-1 text-rose-300">
                    <Heart className="w-3.5 h-3.5 text-rose-400" />
                    <span>
                      HP {hud.hp}/{hud.maxHp} · {hpStateLabel}
                    </span>
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all duration-150 ${
                      hpRatio > 0.55 ? 'bg-emerald-400' : hpRatio > 0.28 ? 'bg-amber-400' : 'bg-rose-500'
                    }`}
                    style={{ width: `${hpRatio * 100}%` }}
                  />
                </div>
              </div>

              <div className="min-w-[125px]">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-cyan-300 mb-1 tabular-nums">
                  <span>LV {hud.level}</span>
                  <span>{Math.floor((hud.xp / Math.max(1, hud.xpNext)) * 100)}% XP</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-150"
                    style={{ width: `${Math.min(100, (hud.xp / Math.max(1, hud.xpNext)) * 100)}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={triggerDash}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-[11px] font-mono font-bold border transition cursor-pointer tabular-nums ${
                  hud.dashReadyRatio >= 1
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 hover:bg-cyan-500/30'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                {hud.dashReadyRatio >= 1
                  ? '⚡ DASH READY'
                  : `DASH ${Math.round(hud.dashReadyRatio * 100)}%`}
              </button>
            </div>

            {/* Center Timer / Wave / Score */}
            <div className="flex items-center gap-3 text-xs font-mono font-bold tabular-nums">
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-indigo-300">
                W{hud.wave} · {formatTimer(hud.elapsedSec)}
              </span>
              <span className="text-rose-300">{hud.kills} KILLS</span>
              <span className="text-amber-300">{hud.score.toLocaleString()} PTS</span>
              <span className="text-cyan-300">◈ +{hud.shardsEarned}</span>
            </div>
          </div>

          {/* Active Arsenal Strip */}
          <div className="bg-slate-950/90 border-b border-slate-800/80 px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 uppercase mr-1">{isEn ? 'Weapons:' : 'Arme:'}</span>
              {hud.weapons.map((w) => {
                const sp = WEAPONS[w.id];
                return (
                  <span
                    key={w.id}
                    className="px-2 py-0.5 rounded-md bg-slate-900 border text-[10px] font-bold"
                    style={{
                      borderColor: w.evolved ? sp.evoColor : sp.color,
                      color: w.evolved ? sp.evoColor : '#e2e8f0',
                    }}
                  >
                    {w.evolved ? `★ ${isEn ? sp.evoNameEn : sp.evoNameRo}` : `${isEn ? sp.nameEn : sp.nameRo} Lv${w.level}`}
                  </span>
                );
              })}
            </div>

            {hud.passives.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-500 uppercase mr-1">{isEn ? 'Chips:' : 'Chip-uri:'}</span>
                {hud.passives.map((ps) => {
                  const sp = PASSIVES[ps.id];
                  return (
                    <span
                      key={ps.id}
                      className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-[10px] font-bold"
                      style={{ color: sp.color }}
                    >
                      {isEn ? sp.nameEn : sp.nameRo} Lv{ps.level}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Boss Docked Bar */}
          {hud.boss && (
            <div className="bg-rose-950/90 border-b border-rose-500/40 px-4 py-2 flex items-center gap-3">
              <span className="text-xs font-mono font-black text-rose-200 uppercase tracking-wider shrink-0">
                ⚠ {hud.boss.name}
              </span>
              <div className="flex-1 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-rose-500/40">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-100"
                  style={{ width: `${(hud.boss.hp / Math.max(1, hud.boss.maxHp)) * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono text-rose-200 tabular-nums shrink-0">
                {hud.boss.hp}/{hud.boss.maxHp}
              </span>
            </div>
          )}

          {/* Main HTML5 Canvas */}
          <div className="relative w-full aspect-[5/3] max-h-[68vh] bg-slate-950 select-none">
            <canvas
              ref={canvasRef}
              width={VIEW_W}
              height={VIEW_H}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-full block touch-none cursor-crosshair"
            />

            {/* Floating Event / Terminal Toast */}
            {(hud.bannerText || hud.terminalHint) && phase === 'playing' && (
              <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
                {hud.bannerText && (
                  <div className="px-4 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-400/50 text-cyan-200 text-xs font-mono font-black tracking-wider shadow-lg">
                    {hud.bannerText}
                  </div>
                )}
                {hud.terminalHint && (
                  <div className="px-4 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-400/60 text-emerald-200 text-xs font-mono font-bold shadow-lg">
                    {hud.terminalHint}
                  </div>
                )}
              </div>
            )}

            {/* Mobile Dash Touch Overlay Button */}
            {phase === 'playing' && (
              <button
                type="button"
                onClick={triggerDash}
                className="sm:hidden absolute bottom-3 right-3 px-4 py-2.5 rounded-2xl bg-cyan-600/80 active:bg-cyan-500 text-white font-mono font-black text-xs border border-cyan-300/60 shadow-lg"
              >
                ⚡ DASH
              </button>
            )}

            {/* LEVEL-UP 3-CARD DRAFT MODAL */}
            {phase === 'levelup' && (
              <div className="absolute inset-0 bg-slate-950/82 backdrop-blur-sm flex items-center justify-center p-4 z-20 overflow-y-auto">
                <div className="max-w-3xl w-full bg-slate-900 border-2 border-cyan-400/60 rounded-3xl p-5 sm:p-6 shadow-2xl">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold">
                        {isEn ? `SYSTEM LEVEL ${hud.level} REACHED` : `NIVEL SISTEM ${hud.level} ATINS`}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                        {isEn ? 'Choose Your Upgrade Module (Keys 1-3)' : 'Alege Modulul de Upgrade (Taste 1-3)'}
                      </h3>
                    </div>
                    <Sparkles className="w-7 h-7 text-amber-400 shrink-0" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {choices.map((ch, idx) => (
                      <button
                        key={`${ch.kind}_${ch.id}_${idx}`}
                        type="button"
                        onClick={() => applyUpgradeChoice(ch)}
                        className="text-left p-4 rounded-2xl bg-slate-950 hover:bg-slate-900 border-2 transition cursor-pointer flex flex-col justify-between gap-3 active:scale-[0.98]"
                        style={{ borderColor: ch.color }}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-1">
                            <span style={{ color: ch.color }}>
                              {ch.kind === 'evolution'
                                ? '★ EVOLUTION'
                                : isEn
                                ? ch.subtitleEn
                                : ch.subtitleRo}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">[{idx + 1}]</span>
                          </div>
                          <h4 className="text-base font-black text-white font-heading">
                            {isEn ? ch.titleEn : ch.titleRo}
                          </h4>
                          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                            {isEn ? ch.descEn : ch.descRo}
                          </p>
                        </div>
                        {(ch.synergyHintEn || ch.synergyHintRo) && (
                          <div className="pt-2 border-t border-slate-800 text-[10px] font-mono text-amber-300">
                            {isEn ? ch.synergyHintEn : ch.synergyHintRo}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PAUSED OVERLAY */}
            {phase === 'paused' && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-20">
                <div className="max-w-sm w-full bg-slate-900 border-2 border-amber-400/50 rounded-3xl p-6 text-center shadow-2xl">
                  <Pause className="w-10 h-10 text-amber-400 mx-auto mb-2" />
                  <h3 className="text-2xl font-black text-white font-heading">
                    {isEn ? 'Protocol Paused' : 'Misiune în Pauză'}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    {isEn ? 'Press P or Resume to continue fighting' : 'Apasă P sau Continuă pentru a relua'}
                  </p>
                  <div className="flex flex-col gap-2.5 mt-5">
                    <button
                      type="button"
                      onClick={() => setPhase('playing')}
                      className="w-full min-h-[42px] rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm cursor-pointer"
                    >
                      {isEn ? 'Resume Battle' : 'Continuă Lupta'}
                    </button>
                    <button
                      type="button"
                      onClick={startNewRun}
                      className="w-full min-h-[42px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
                    >
                      {isEn ? 'Restart Run' : 'Reîncepe Runda'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhase('menu')}
                      className="w-full min-h-[40px] rounded-xl bg-slate-950 border border-slate-700 text-slate-400 hover:text-white font-bold text-xs cursor-pointer"
                    >
                      {isEn ? 'Return to Hangar' : 'Înapoi la Hangar'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {phase === 'gameover' && (
              <div className="absolute inset-0 bg-slate-950/88 backdrop-blur-sm flex items-center justify-center p-4 z-20">
                <div className="max-w-md w-full bg-slate-900 border-2 border-rose-500/60 rounded-3xl p-6 text-center shadow-2xl">
                  <Award className="w-11 h-11 text-amber-400 mx-auto mb-2" />
                  <h3 className="text-2xl font-black text-white font-heading">
                    {isEn ? 'Protocol Terminated' : 'Protocol Întrerupt'}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    {isEn ? 'All earned Data Shards banked in Cyber Armory' : 'Toate Data Shards au fost salvate în Armurerie'}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 my-5 text-left">
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">{isEn ? 'Final Score' : 'Scor Final'}</div>
                      <div className="text-lg font-black text-amber-300 tabular-nums">{hud.score.toLocaleString()}</div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">{isEn ? 'Survived' : 'Supraviețuire'}</div>
                      <div className="text-lg font-black text-cyan-300 tabular-nums">
                        W{hud.wave} · {formatTimer(hud.elapsedSec)}
                      </div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">{isEn ? 'Threats Purged' : 'Amenințări'}</div>
                      <div className="text-lg font-black text-rose-300 tabular-nums">{hud.kills}</div>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">{isEn ? 'Banked Shards' : 'Shards Primite'}</div>
                      <div className="text-lg font-black text-emerald-300 tabular-nums">+◈ {hud.shardsEarned}</div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={startNewRun}
                      className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black text-sm cursor-pointer flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{isEn ? 'Play Again' : 'Joacă Din Nou'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowArmory(true);
                        setPhase('menu');
                      }}
                      className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm border border-amber-500/40 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Trophy className="w-4 h-4" />
                      <span>{isEn ? 'Armory Upgrades' : 'Armurerie'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
