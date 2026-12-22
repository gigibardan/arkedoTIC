import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Cloud,
  FastForward,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trash2,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { sounds } from '../../utils/audio';
import {
  getActiveStudent,
  loadBestNexusDefenseSave,
  saveNexusDefenseProgress,
} from '../../lib/studentAuthService';
import {
  buildTrackMask,
  computeNexusDefenseRankScore,
  createInitialNexusDefenseSave,
  ENEMY_DEFS,
  EnemyTypeId,
  generateWaveGroups,
  GridPoint,
  TACTICAL_AUDIT_QUESTIONS,
  TacticalAuditQuestion,
  TargetPriority,
  TD_GRID_COLS,
  TD_GRID_ROWS,
  TD_MAPS,
  TdMapDef,
  TOWER_DEFS,
  TowerDef,
  TowerId,
} from '../../data/nexusDefenseData';
import { NexusDefenseCloudSave } from '../../types';

interface NexusDefenseTDGameProps {
  studentName?: string;
  studentAvatar?: string;
  onBack: () => void;
}

type GameScreenState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'VICTORY_OR_ENDLESS' | 'GAME_OVER';

interface PlacedTower {
  uid: string;
  defId: TowerId;
  col: number;
  row: number;
  tier: 1 | 2 | 3;
  priority: TargetPriority;
  cooldown: number;
  angleRad: number;
  totalDamage: number;
  kills: number;
  investedCredits: number;
}

interface ActiveEnemy {
  uid: string;
  type: EnemyTypeId;
  pathIdx: number;
  waypointIdx: number;
  x: number;
  y: number;
  distTraveled: number;
  hp: number;
  maxHp: number;
  speed: number;
  armor: number;
  shreddedUntil: number;
  shredFactor: number;
  slowUntil: number;
  slowFactor: number;
  stunUntil: number;
  revealedUntil: number;
  stealth: boolean;
  isBoss: boolean;
  rewardCredits: number;
  coreDamage: number;
}

interface VisualBeam {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width: number;
  life: number;
  maxLife: number;
}

interface VisualRing {
  x: number;
  y: number;
  maxR: number;
  color: string;
  life: number;
  maxLife: number;
}

interface ProjectileOrb {
  x: number;
  y: number;
  tx: number;
  ty: number;
  speed: number;
  damage: number;
  splashPx: number;
  color: string;
  shredPct: number;
  revealSec: number;
  sourceUid: string;
}

interface FloatingTag {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface PendingSpawnEntry {
  type: EnemyTypeId;
  pathIdx: number;
  hpScale: number;
  delay: number;
}

const CELL = 60;
const CANVAS_W = TD_GRID_COLS * CELL; // 840
const CANVAS_H = TD_GRID_ROWS * CELL; // 540

const TOWER_BY_ID: Record<TowerId, TowerDef> = TOWER_DEFS.reduce((acc, t) => {
  acc[t.id] = t;
  return acc;
}, {} as Record<TowerId, TowerDef>);

function cellCenter(pt: GridPoint): { x: number; y: number } {
  return { x: (pt.c + 0.5) * CELL, y: (pt.r + 0.5) * CELL };
}

export const NexusDefenseTDGame: React.FC<NexusDefenseTDGameProps> = ({
  studentName,
  studentAvatar,
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const activeStudent = getActiveStudent();

  const [persistentSave, setPersistentSave] = useState<NexusDefenseCloudSave>(() => {
    return loadBestNexusDefenseSave() || createInitialNexusDefenseSave();
  });

  const [screen, setScreen] = useState<GameScreenState>('TITLE_MENU');
  const [selectedMapIdx, setSelectedMapIdx] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(() => sounds.enabled);
  const [speedMult, setSpeedMult] = useState<1 | 2 | 3>(1);
  const [autoWave, setAutoWave] = useState<boolean>(false);

  // Live HUD state mirrored from simulation
  const [credits, setCredits] = useState<number>(TD_MAPS[0].startingCredits);
  const [integrity, setIntegrity] = useState<number>(TD_MAPS[0].startingIntegrity);
  const [maxIntegrity, setMaxIntegrity] = useState<number>(TD_MAPS[0].startingIntegrity);
  const [wave, setWave] = useState<number>(0);
  const [waveActive, setWaveActive] = useState<boolean>(false);
  const [enemiesRemaining, setEnemiesRemaining] = useState<number>(0);
  const [runPurged, setRunPurged] = useState<number>(0);
  const [runBosses, setRunBosses] = useState<number>(0);
  const [runAuditsSolved, setRunAuditsSolved] = useState<number>(0);

  // Build / Inspector UI state
  const [selectedBuildId, setSelectedBuildId] = useState<TowerId | null>('firewall_laser');
  const [selectedTowerUid, setSelectedTowerUid] = useState<string | null>(null);
  const [towersSnapshot, setTowersSnapshot] = useState<PlacedTower[]>([]);
  const [empCooldown, setEmpCooldown] = useState<number>(0);
  const [overclockCooldown, setOverclockCooldown] = useState<number>(0);
  const [overclockActiveSec, setOverclockActiveSec] = useState<number>(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [coverImgFailed, setCoverImgFailed] = useState<boolean>(false);

  // Tactical Audit quiz state
  const [auditModal, setAuditModal] = useState<TacticalAuditQuestion | null>(null);
  const [auditPickedIdx, setAuditPickedIdx] = useState<number | null>(null);
  const [auditPendingOffer, setAuditPendingOffer] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoverCellRef = useRef<{ c: number; r: number } | null>(null);

  // Authoritative simulation ref (mutated inside RAF loop cleanly)
  const simRef = useRef<{
    map: TdMapDef;
    trackMask: Set<string>;
    blockedMask: Set<string>;
    towers: PlacedTower[];
    enemies: ActiveEnemy[];
    spawnQueue: PendingSpawnEntry[];
    spawnTimer: number;
    beams: VisualBeam[];
    rings: VisualRing[];
    orbs: ProjectileOrb[];
    tags: FloatingTag[];
    credits: number;
    integrity: number;
    maxIntegrity: number;
    wave: number;
    waveActive: boolean;
    elapsedTime: number;
    empCd: number;
    overclockCd: number;
    overclockLeft: number;
    purgedCount: number;
    bossesCount: number;
    auditsSolvedCount: number;
    victoryPromptShown: boolean;
    nextUid: number;
    lastSavedWave: number;
  }>({
    map: TD_MAPS[0],
    trackMask: buildTrackMask(TD_MAPS[0]),
    blockedMask: new Set(TD_MAPS[0].blockedPadKeys || []),
    towers: [],
    enemies: [],
    spawnQueue: [],
    spawnTimer: 0,
    beams: [],
    rings: [],
    orbs: [],
    tags: [],
    credits: TD_MAPS[0].startingCredits,
    integrity: TD_MAPS[0].startingIntegrity,
    maxIntegrity: TD_MAPS[0].startingIntegrity,
    wave: 0,
    waveActive: false,
    elapsedTime: 0,
    empCd: 0,
    overclockCd: 0,
    overclockLeft: 0,
    purgedCount: 0,
    bossesCount: 0,
    auditsSolvedCount: 0,
    victoryPromptShown: false,
    nextUid: 1,
    lastSavedWave: 0,
  });

  const persistentSaveRef = useRef(persistentSave);
  persistentSaveRef.current = persistentSave;
  const lastSavedPurgedRef = useRef(0);
  const lastSavedBossesRef = useRef(0);
  const lastSavedAuditsRef = useRef(0);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const syncHudFromSim = useCallback(() => {
    const s = simRef.current;
    setCredits(Math.floor(s.credits));
    setIntegrity(s.integrity);
    setMaxIntegrity(s.maxIntegrity);
    setWave(s.wave);
    setWaveActive(s.waveActive);
    setEnemiesRemaining(s.enemies.length + s.spawnQueue.length);
    setRunPurged(s.purgedCount);
    setRunBosses(s.bossesCount);
    setRunAuditsSolved(s.auditsSolvedCount);
    setEmpCooldown(Math.ceil(s.empCd));
    setOverclockCooldown(Math.ceil(s.overclockCd));
    setOverclockActiveSec(Math.ceil(s.overclockLeft));
    setTowersSnapshot(s.towers.map((t) => ({ ...t })));
  }, []);

  const persistProgressSnapshot = useCallback(
    (forceCloud = false) => {
      const s = simRef.current;
      const base = persistentSaveRef.current;
      const mapId = s.map.id;
      const highestWaveByMap = {
        ...base.highestWaveByMap,
        [mapId]: Math.max(base.highestWaveByMap[mapId] || 0, s.wave),
      };
      const clearedMapIds =
        s.wave >= 15 && s.victoryPromptShown && !base.clearedMapIds.includes(mapId)
          ? [...base.clearedMapIds, mapId]
          : base.clearedMapIds;

      // Apply only true deltas since previous snapshot in this run to prevent double-counting
      const deltaPurged = Math.max(0, s.purgedCount - lastSavedPurgedRef.current);
      const deltaBosses = Math.max(0, s.bossesCount - lastSavedBossesRef.current);
      const deltaAudits = Math.max(0, s.auditsSolvedCount - lastSavedAuditsRef.current);
      lastSavedPurgedRef.current = s.purgedCount;
      lastSavedBossesRef.current = s.bossesCount;
      lastSavedAuditsRef.current = s.auditsSolvedCount;

      const totalEnemiesPurged = base.totalEnemiesPurged + deltaPurged;
      const bossesDefeated = base.bossesDefeated + deltaBosses;
      const tacticalQuizzesSolved = base.tacticalQuizzesSolved + deltaAudits;
      const bestEndlessWave = Math.max(base.bestEndlessWave, s.wave > 15 ? s.wave : 0);

      const candidateRank = computeNexusDefenseRankScore({
        highestWaveByMap,
        clearedMapIds,
        bossesDefeated,
        tacticalQuizzesSolved,
        totalEnemiesPurged,
        bestEndlessWave,
      });

      const nextSave: NexusDefenseCloudSave = {
        version: 1,
        highestWaveByMap,
        clearedMapIds,
        totalEnemiesPurged,
        bossesDefeated,
        tacticalQuizzesSolved,
        bestEndlessWave,
        rankScore: Math.min(6000, Math.max(base.rankScore, candidateRank)),
        lastSavedAt: Date.now(),
      };

      persistentSaveRef.current = nextSave;
      setPersistentSave(nextSave);
      void saveNexusDefenseProgress(nextSave, { forceCloud });
    },
    []
  );

  const startNewRun = useCallback(
    (mapIndex: number) => {
      const mapDef = TD_MAPS[mapIndex] || TD_MAPS[0];
      simRef.current = {
        map: mapDef,
        trackMask: buildTrackMask(mapDef),
        blockedMask: new Set(mapDef.blockedPadKeys || []),
        towers: [],
        enemies: [],
        spawnQueue: [],
        spawnTimer: 0,
        beams: [],
        rings: [],
        orbs: [],
        tags: [],
        credits: mapDef.startingCredits,
        integrity: mapDef.startingIntegrity,
        maxIntegrity: mapDef.startingIntegrity,
        wave: 0,
        waveActive: false,
        elapsedTime: 0,
        empCd: 0,
        overclockCd: 0,
        overclockLeft: 0,
        purgedCount: 0,
        bossesCount: 0,
        auditsSolvedCount: 0,
        victoryPromptShown: false,
        nextUid: 1,
        lastSavedWave: 0,
      };
      lastSavedPurgedRef.current = 0;
      lastSavedBossesRef.current = 0;
      lastSavedAuditsRef.current = 0;
      setSelectedMapIdx(mapIndex);
      setSelectedBuildId('firewall_laser');
      setSelectedTowerUid(null);
      setAuditModal(null);
      setAuditPendingOffer(false);
      setScreen('PLAYING');
      syncHudFromSim();
      sounds.playClick();
    },
    [syncHudFromSim]
  );

  const launchNextWave = useCallback(() => {
    const s = simRef.current;
    if (s.waveActive || screen !== 'PLAYING') return;
    const nextWave = s.wave + 1;
    s.wave = nextWave;
    s.waveActive = true;
    const groups = generateWaveGroups(nextWave, s.map.index);
    const queue: PendingSpawnEntry[] = [];
    let laneToggle = 0;

    for (const grp of groups) {
      for (let i = 0; i < grp.count; i++) {
        const pathIdx = laneToggle % s.map.paths.length;
        laneToggle += 1;
        queue.push({
          type: grp.type,
          pathIdx,
          hpScale: grp.hpScale,
          delay: i === 0 && queue.length === 0 ? 0.15 : grp.intervalSec,
        });
      }
    }

    s.spawnQueue = queue;
    s.spawnTimer = 0.05;
    if (nextWave === 5 || nextWave === 10 || nextWave % 15 === 0) {
      sounds.playRetro('boss_alert');
      showToast(
        isEn
          ? `Boss Warning! Wave ${nextWave} incoming!`
          : `Alertă Boss! Valul ${nextWave} intră în rețea!`
      );
    } else {
      sounds.playClick();
    }
    syncHudFromSim();
  }, [isEn, screen, showToast, syncHudFromSim]);

  const triggerEmpSkill = useCallback(() => {
    const s = simRef.current;
    if (screen !== 'PLAYING' || s.empCd > 0) return;
    s.empCd = 22;
    let hits = 0;
    const empDmg = 95 + s.wave * 24;
    for (const en of s.enemies) {
      en.stunUntil = Math.max(en.stunUntil, s.elapsedTime + 2.4);
      en.revealedUntil = Math.max(en.revealedUntil, s.elapsedTime + 4.5);
      en.hp -= empDmg;
      hits += 1;
    }
    s.rings.push({
      x: CANVAS_W * 0.5,
      y: CANVAS_H * 0.5,
      maxR: 420,
      color: '#38bdf8',
      life: 0.55,
      maxLife: 0.55,
    });
    sounds.playPowerup();
    showToast(
      isEn
        ? `EMP Overload stunned ${hits} threats!`
        : `EMP Overload a blocat ${hits} amenințări timp de 2.4s!`
    );
    syncHudFromSim();
  }, [isEn, screen, showToast, syncHudFromSim]);

  const triggerOverclockSkill = useCallback(() => {
    const s = simRef.current;
    if (screen !== 'PLAYING' || s.overclockCd > 0) return;
    s.overclockCd = 28;
    s.overclockLeft = 7.5;
    s.integrity = Math.min(s.maxIntegrity, s.integrity + 1);
    sounds.playLevelUp();
    showToast(
      isEn
        ? 'System Overclock: +55% Tower Fire Rate (7.5s) & +1 Core Shield!'
        : 'Overclock Sistem: +55% viteză turele (7.5s) & +1 Integritate Nucleu!'
    );
    syncHudFromSim();
  }, [isEn, screen, showToast, syncHudFromSim]);

  const placeOrSelectAtCell = useCallback(
    (col: number, row: number) => {
      const s = simRef.current;
      if (screen !== 'PLAYING') return;
      if (col < 0 || col >= TD_GRID_COLS || row < 0 || row >= TD_GRID_ROWS) return;

      const existing = s.towers.find((t) => t.col === col && t.row === row);
      if (existing) {
        setSelectedTowerUid(existing.uid);
        setSelectedBuildId(null);
        sounds.playClick();
        return;
      }

      if (!selectedBuildId) {
        setSelectedTowerUid(null);
        return;
      }

      const key = `${col},${row}`;
      if (s.trackMask.has(key) || s.blockedMask.has(key)) {
        sounds.playWrong();
        showToast(
          isEn ? 'Cannot build on data lanes or server racks!' : 'Nu poți construi pe magistrala de date sau pe rack-uri!'
        );
        return;
      }

      const def = TOWER_BY_ID[selectedBuildId];
      if (!def) return;
      if (s.credits < def.buildCost) {
        sounds.playWrong();
        showToast(
          isEn
            ? `Need ${def.buildCost} ByteCredits for ${def.nameEn}`
            : `Ai nevoie de ${def.buildCost} Credite pentru ${def.nameRo}`
        );
        return;
      }

      s.credits -= def.buildCost;
      const newUid = `tw_${s.nextUid++}`;
      const tower: PlacedTower = {
        uid: newUid,
        defId: def.id,
        col,
        row,
        tier: 1,
        priority: def.id === 'antivirus_sniper' ? 'strongest' : 'first',
        cooldown: 0,
        angleRad: 0,
        totalDamage: 0,
        kills: 0,
        investedCredits: def.buildCost,
      };
      s.towers.push(tower);
      s.rings.push({
        x: (col + 0.5) * CELL,
        y: (row + 0.5) * CELL,
        maxR: def.tiers[0].rangeCells * CELL * 0.65,
        color: def.accentHex,
        life: 0.35,
        maxLife: 0.35,
      });
      setSelectedTowerUid(newUid);
      sounds.playRetro('coin');
      syncHudFromSim();
    },
    [isEn, screen, selectedBuildId, showToast, syncHudFromSim]
  );

  const upgradeSelectedTower = useCallback(() => {
    const s = simRef.current;
    if (!selectedTowerUid) return;
    const tw = s.towers.find((t) => t.uid === selectedTowerUid);
    if (!tw || tw.tier >= 3) return;
    const def = TOWER_BY_ID[tw.defId];
    const nextTierSpec = def.tiers[tw.tier]; // index 1 for tier2, 2 for tier3
    if (!nextTierSpec) return;

    if (s.credits < nextTierSpec.upgradeCost) {
      sounds.playWrong();
      showToast(
        isEn
          ? `Need ${nextTierSpec.upgradeCost} Creds to upgrade!`
          : `Ai nevoie de ${nextTierSpec.upgradeCost} Credite pentru upgrade!`
      );
      return;
    }

    s.credits -= nextTierSpec.upgradeCost;
    tw.investedCredits += nextTierSpec.upgradeCost;
    tw.tier = (tw.tier + 1) as 2 | 3;
    s.rings.push({
      x: (tw.col + 0.5) * CELL,
      y: (tw.row + 0.5) * CELL,
      maxR: nextTierSpec.rangeCells * CELL,
      color: def.accentHex,
      life: 0.45,
      maxLife: 0.45,
    });
    sounds.playLevelUp();
    syncHudFromSim();
  }, [isEn, selectedTowerUid, showToast, syncHudFromSim]);

  const cycleTowerPriority = useCallback(
    (priority: TargetPriority) => {
      const s = simRef.current;
      if (!selectedTowerUid) return;
      const tw = s.towers.find((t) => t.uid === selectedTowerUid);
      if (!tw) return;
      tw.priority = priority;
      sounds.playClick();
      syncHudFromSim();
    },
    [selectedTowerUid, syncHudFromSim]
  );

  const sellSelectedTower = useCallback(() => {
    const s = simRef.current;
    if (!selectedTowerUid) return;
    const idx = s.towers.findIndex((t) => t.uid === selectedTowerUid);
    if (idx === -1) return;
    const tw = s.towers[idx];
    const refund = Math.round(tw.investedCredits * 0.75);
    s.credits += refund;
    s.towers.splice(idx, 1);
    setSelectedTowerUid(null);
    sounds.playRetro('coin');
    showToast(isEn ? `Sold turret (+${refund} Credits)` : `Turelă vândută (+${refund} Credite)`);
    syncHudFromSim();
  }, [isEn, selectedTowerUid, showToast, syncHudFromSim]);

  const openTacticalAudit = useCallback(() => {
    const q = TACTICAL_AUDIT_QUESTIONS[Math.floor(Math.random() * TACTICAL_AUDIT_QUESTIONS.length)];
    setAuditPickedIdx(null);
    setAuditModal(q);
    setAuditPendingOffer(false);
    sounds.playClick();
  }, []);

  const answerTacticalAudit = useCallback(
    (idx: number) => {
      if (!auditModal || auditPickedIdx !== null) return;
      setAuditPickedIdx(idx);
      const s = simRef.current;
      if (idx === auditModal.correctIdx) {
        const bonus = auditModal.rewardCredits + s.wave * 10;
        s.credits += bonus;
        s.integrity = Math.min(s.maxIntegrity, s.integrity + 1);
        s.auditsSolvedCount += 1;
        sounds.playCorrect();
        persistProgressSnapshot(false);
        showToast(
          isEn
            ? `Patch Verified! +${bonus} Credits & +1 Core Integrity`
            : `Audit Validat! +${bonus} Credite & +1 Integritate Nucleu`
        );
      } else {
        sounds.playWrong();
      }
      syncHudFromSim();
    },
    [auditModal, auditPickedIdx, isEn, persistProgressSnapshot, showToast, syncHudFromSim]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (screen !== 'PLAYING') return;
      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        if (TOWER_DEFS[idx]) {
          setSelectedBuildId(TOWER_DEFS[idx].id);
          setSelectedTowerUid(null);
          sounds.playClick();
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        launchNextWave();
      } else if (e.key.toLowerCase() === 'q') {
        triggerEmpSkill();
      } else if (e.key.toLowerCase() === 'w') {
        triggerOverclockSkill();
      } else if (e.key.toLowerCase() === 'u') {
        upgradeSelectedTower();
      } else if (e.key === 'Escape') {
        setSelectedBuildId(null);
        setSelectedTowerUid(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [launchNextWave, screen, triggerEmpSkill, triggerOverclockSkill, upgradeSelectedTower]);

  // Core 60fps Tower Defense simulation + canvas renderer
  useEffect(() => {
    if (screen !== 'PLAYING' && screen !== 'PAUSED') return;

    let rafId = 0;
    let prevMs = performance.now();
    let hudSyncAccum = 0;

    const dealDamage = (
      en: ActiveEnemy,
      rawDmg: number,
      tower: PlacedTower | null,
      armorPierce: boolean,
      shredArmorPct?: number,
      slowPct?: number,
      slowDuration?: number,
      stunChance?: number,
      detectsStealth?: boolean
    ) => {
      const s = simRef.current;
      if (shredArmorPct && shredArmorPct > 0) {
        en.shredFactor = Math.max(en.shredFactor, shredArmorPct);
        en.shreddedUntil = Math.max(en.shreddedUntil, s.elapsedTime + 3.5);
      }
      if (detectsStealth) {
        en.revealedUntil = Math.max(en.revealedUntil, s.elapsedTime + 2.5);
      }
      if (slowPct && slowDuration) {
        en.slowFactor = Math.max(en.slowFactor, slowPct);
        en.slowUntil = Math.max(en.slowUntil, s.elapsedTime + slowDuration);
      }
      if (stunChance && Math.random() < stunChance) {
        en.stunUntil = Math.max(en.stunUntil, s.elapsedTime + (en.isBoss ? 0.35 : 0.75));
      }

      const activeArmor =
        s.elapsedTime < en.shreddedUntil ? Math.max(0, en.armor * (1 - en.shredFactor)) : en.armor;
      const mult = armorPierce ? 1 : 1 - activeArmor;
      const finalDmg = Math.max(1, rawDmg * mult);
      en.hp -= finalDmg;
      if (tower) tower.totalDamage += finalDmg;
    };

    const tickSimulation = (dt: number) => {
      const s = simRef.current;
      s.elapsedTime += dt;
      if (s.empCd > 0) s.empCd = Math.max(0, s.empCd - dt);
      if (s.overclockCd > 0) s.overclockCd = Math.max(0, s.overclockCd - dt);
      if (s.overclockLeft > 0) s.overclockLeft = Math.max(0, s.overclockLeft - dt);

      // 1. Spawn queued enemies
      if (s.waveActive && s.spawnQueue.length > 0) {
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const next = s.spawnQueue.shift()!;
          const def = ENEMY_DEFS[next.type];
          const path = s.map.paths[next.pathIdx] || s.map.paths[0];
          const startPos = cellCenter(path[0]);
          const maxHp = Math.round(def.baseHp * next.hpScale);
          s.enemies.push({
            uid: `en_${s.nextUid++}`,
            type: next.type,
            pathIdx: next.pathIdx,
            waypointIdx: 1,
            x: startPos.x,
            y: startPos.y,
            distTraveled: 0,
            hp: maxHp,
            maxHp,
            speed: def.speedCellsPerSec * CELL,
            armor: def.armor,
            shreddedUntil: 0,
            shredFactor: 0,
            slowUntil: 0,
            slowFactor: 0,
            stunUntil: 0,
            revealedUntil: 0,
            stealth: !!def.stealth,
            isBoss: !!def.isBoss,
            rewardCredits: def.rewardCredits,
            coreDamage: def.coreDamage,
          });
          s.spawnTimer = s.spawnQueue.length > 0 ? s.spawnQueue[0].delay : 0;
        }
      }

      // 2. Move enemies along circuit paths
      const newlySpawned: ActiveEnemy[] = [];
      for (let i = s.enemies.length - 1; i >= 0; i--) {
        const en = s.enemies[i];
        if (en.hp <= 0) {
          const def = ENEMY_DEFS[en.type];
          s.credits += en.rewardCredits;
          s.purgedCount += 1;
          if (en.isBoss) s.bossesCount += 1;
          s.tags.push({
            x: en.x,
            y: en.y - 10,
            text: `+${en.rewardCredits}`,
            color: '#fbbf24',
            life: 0.75,
          });
          s.rings.push({
            x: en.x,
            y: en.y,
            maxR: en.isBoss ? 48 : 22,
            color: def.colorHex,
            life: 0.28,
            maxLife: 0.28,
          });
          if (def.spawnOnDeath) {
            const childDef = ENEMY_DEFS[def.spawnOnDeath.type];
            for (let k = 0; k < def.spawnOnDeath.count; k++) {
              newlySpawned.push({
                uid: `en_${s.nextUid++}`,
                type: childDef.id,
                pathIdx: en.pathIdx,
                waypointIdx: en.waypointIdx,
                x: en.x + (k === 0 ? -10 : 10),
                y: en.y + (k === 0 ? -8 : 8),
                distTraveled: en.distTraveled - 6,
                hp: Math.round(childDef.baseHp * (1 + s.wave * 0.14)),
                maxHp: Math.round(childDef.baseHp * (1 + s.wave * 0.14)),
                speed: childDef.speedCellsPerSec * CELL,
                armor: childDef.armor,
                shreddedUntil: 0,
                shredFactor: 0,
                slowUntil: 0,
                slowFactor: 0,
                stunUntil: 0,
                revealedUntil: s.elapsedTime + 2,
                stealth: !!childDef.stealth,
                isBoss: false,
                rewardCredits: Math.max(4, Math.floor(childDef.rewardCredits * 0.65)),
                coreDamage: childDef.coreDamage,
              });
            }
          }
          s.enemies.splice(i, 1);
          continue;
        }

        if (s.elapsedTime < en.stunUntil) continue;

        const path = s.map.paths[en.pathIdx] || s.map.paths[0];
        const targetPt = path[en.waypointIdx];
        if (!targetPt) {
          // Reached Nexus Core!
          s.integrity = Math.max(0, s.integrity - en.coreDamage);
          s.rings.push({
            x: en.x,
            y: en.y,
            maxR: 38,
            color: '#f43f5e',
            life: 0.35,
            maxLife: 0.35,
          });
          sounds.playOof();
          s.enemies.splice(i, 1);
          continue;
        }

        const tp = cellCenter(targetPt);
        const dx = tp.x - en.x;
        const dy = tp.y - en.y;
        const dist = Math.hypot(dx, dy);
        const slowMult = s.elapsedTime < en.slowUntil ? 1 - en.slowFactor : 1;
        const step = en.speed * slowMult * dt;

        if (dist <= step) {
          en.x = tp.x;
          en.y = tp.y;
          en.distTraveled += dist;
          en.waypointIdx += 1;
        } else {
          en.x += (dx / dist) * step;
          en.y += (dy / dist) * step;
          en.distTraveled += step;
        }
      }
      if (newlySpawned.length > 0) {
        s.enemies.push(...newlySpawned);
      }

      // Check Game Over
      if (s.integrity <= 0) {
        s.integrity = 0;
        s.waveActive = false;
        persistProgressSnapshot(true);
        setScreen('GAME_OVER');
        sounds.playExplosion();
        syncHudFromSim();
        return;
      }

      // 3. Towers fire
      const overclockFactor = s.overclockLeft > 0 ? 1.55 : 1;
      for (const tw of s.towers) {
        const def = TOWER_BY_ID[tw.defId];
        const spec = def.tiers[tw.tier - 1];
        tw.cooldown -= dt * overclockFactor;
        if (tw.cooldown > 0) continue;

        const tx = (tw.col + 0.5) * CELL;
        const ty = (tw.row + 0.5) * CELL;
        const rangePx = spec.rangeCells * CELL;

        const candidates = s.enemies.filter((en) => {
          if (en.hp <= 0) return false;
          if (en.stealth && !spec.detectsStealth && s.elapsedTime >= en.revealedUntil) return false;
          return Math.hypot(en.x - tx, en.y - ty) <= rangePx;
        });

        if (candidates.length === 0) continue;

        // Cryo-Cooler pulses AoE around itself
        if (tw.defId === 'cryo_cooler') {
          for (const target of candidates) {
            dealDamage(
              target,
              spec.damage,
              tw,
              !!spec.armorPierce,
              spec.shredArmorPct,
              spec.slowPct,
              spec.slowDuration,
              spec.stunChance,
              spec.detectsStealth
            );
            if (target.hp <= 0) tw.kills += 1;
          }
          s.rings.push({
            x: tx,
            y: ty,
            maxR: rangePx,
            color: def.accentHex,
            life: 0.34,
            maxLife: 0.34,
          });
          tw.cooldown = 1 / spec.fireRate;
          continue;
        }

        // Priority selection
        candidates.sort((a, b) => {
          if (tw.priority === 'strongest') return b.hp - a.hp;
          if (tw.priority === 'closest') {
            return Math.hypot(a.x - tx, a.y - ty) - Math.hypot(b.x - tx, b.y - ty);
          }
          if (tw.priority === 'fastest') return b.speed - a.speed;
          return b.distTraveled - a.distTraveled; // 'first'
        });

        const primary = candidates[0];
        tw.angleRad = Math.atan2(primary.y - ty, primary.x - tx);
        tw.cooldown = 1 / spec.fireRate;

        if (tw.defId === 'regex_trap') {
          s.orbs.push({
            x: tx,
            y: ty,
            tx: primary.x,
            ty: primary.y,
            speed: 440,
            damage: spec.damage,
            splashPx: (spec.splashCells || 1.4) * CELL,
            color: def.accentHex,
            shredPct: spec.shredArmorPct || 0.25,
            revealSec: 3.5,
            sourceUid: tw.uid,
          });
          continue;
        }

        if (tw.defId === 'quantum_beam') {
          const maxChains = spec.chainTargets || 3;
          const hitList: ActiveEnemy[] = [primary];
          let prevEnemy = primary;
          for (let c = 1; c < maxChains; c++) {
            const nextHop = s.enemies
              .filter(
                (en) =>
                  en.hp > 0 &&
                  !hitList.includes(en) &&
                  Math.hypot(en.x - prevEnemy.x, en.y - prevEnemy.y) <= CELL * 2.5
              )
              .sort(
                (a, b) =>
                  Math.hypot(a.x - prevEnemy.x, a.y - prevEnemy.y) -
                  Math.hypot(b.x - prevEnemy.x, b.y - prevEnemy.y)
              )[0];
            if (!nextHop) break;
            hitList.push(nextHop);
            prevEnemy = nextHop;
          }

          let lx = tx;
          let ly = ty;
          hitList.forEach((tgt, idx) => {
            const decay = idx === 0 ? 1 : Math.max(0.55, 1 - idx * 0.12);
            dealDamage(
              tgt,
              spec.damage * decay,
              tw,
              true,
              spec.shredArmorPct,
              undefined,
              undefined,
              undefined,
              spec.detectsStealth
            );
            if (tgt.hp <= 0) tw.kills += 1;
            s.beams.push({
              x1: lx,
              y1: ly,
              x2: tgt.x,
              y2: tgt.y,
              color: '#c084fc',
              width: idx === 0 ? 3.5 : 2.3,
              life: 0.16,
              maxLife: 0.16,
            });
            lx = tgt.x;
            ly = tgt.y;
          });
          continue;
        }

        // Firewall Laser & Antivirus Sniper direct hit
        dealDamage(
          primary,
          spec.damage,
          tw,
          !!spec.armorPierce,
          spec.shredArmorPct,
          undefined,
          undefined,
          spec.stunChance,
          spec.detectsStealth
        );
        if (primary.hp <= 0) tw.kills += 1;
        s.beams.push({
          x1: tx + Math.cos(tw.angleRad) * 14,
          y1: ty + Math.sin(tw.angleRad) * 14,
          x2: primary.x,
          y2: primary.y,
          color: tw.defId === 'antivirus_sniper' ? '#34d399' : '#22d3ee',
          width: tw.defId === 'antivirus_sniper' ? 3.2 : 2.5,
          life: tw.defId === 'antivirus_sniper' ? 0.18 : 0.11,
          maxLife: tw.defId === 'antivirus_sniper' ? 0.18 : 0.11,
        });
      }

      // 4. Advance Regex Trap projectiles
      for (let i = s.orbs.length - 1; i >= 0; i--) {
        const orb = s.orbs[i];
        const dx = orb.tx - orb.x;
        const dy = orb.ty - orb.y;
        const dist = Math.hypot(dx, dy);
        const step = orb.speed * dt;
        if (dist <= step) {
          const owner = s.towers.find((t) => t.uid === orb.sourceUid) || null;
          const armorPierce = owner ? !!TOWER_BY_ID[owner.defId].tiers[owner.tier - 1].armorPierce : false;
          for (const en of s.enemies) {
            if (Math.hypot(en.x - orb.tx, en.y - orb.ty) <= orb.splashPx) {
              dealDamage(en, orb.damage, owner, armorPierce, orb.shredPct, undefined, undefined, undefined, true);
              if (en.hp <= 0 && owner) owner.kills += 1;
            }
          }
          s.rings.push({
            x: orb.tx,
            y: orb.ty,
            maxR: orb.splashPx,
            color: orb.color,
            life: 0.3,
            maxLife: 0.3,
          });
          s.orbs.splice(i, 1);
        } else {
          orb.x += (dx / dist) * step;
          orb.y += (dy / dist) * step;
        }
      }

      // 5. Update FX lifetimes
      for (let i = s.beams.length - 1; i >= 0; i--) {
        s.beams[i].life -= dt;
        if (s.beams[i].life <= 0) s.beams.splice(i, 1);
      }
      for (let i = s.rings.length - 1; i >= 0; i--) {
        s.rings[i].life -= dt;
        if (s.rings[i].life <= 0) s.rings.splice(i, 1);
      }
      for (let i = s.tags.length - 1; i >= 0; i--) {
        s.tags[i].life -= dt;
        s.tags[i].y -= 24 * dt;
        if (s.tags[i].life <= 0) s.tags.splice(i, 1);
      }

      // 6. Wave completion check
      if (s.waveActive && s.spawnQueue.length === 0 && s.enemies.length === 0) {
        s.waveActive = false;
        const waveBonus = 45 + s.wave * 11;
        s.credits += waveBonus;
        s.tags.push({
          x: CANVAS_W * 0.5,
          y: CANVAS_H * 0.45,
          text: isEn ? `Wave ${s.wave} Cleared (+${waveBonus})` : `Val ${s.wave} Curățat (+${waveBonus})`,
          color: '#34d399',
          life: 1.4,
        });
        sounds.playCorrect();

        if (s.wave === 15 && !s.victoryPromptShown) {
          s.victoryPromptShown = true;
          persistProgressSnapshot(true);
          setScreen('VICTORY_OR_ENDLESS');
          sounds.playVictory();
        } else {
          persistProgressSnapshot(s.wave % 5 === 0);
          if (s.wave % 4 === 0) {
            setAuditPendingOffer(true);
          }
          if (autoWave && s.wave !== 15) {
            setTimeout(() => {
              launchNextWave();
            }, 650);
          }
        }
        syncHudFromSim();
      }
    };

    const drawFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const s = simRef.current;

      // Background dark PCB board
      ctx.fillStyle = s.map.themeBgHex;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle circuit grid & solder pads
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      for (let c = 0; c <= TD_GRID_COLS; c++) {
        ctx.beginPath();
        ctx.moveTo(c * CELL, 0);
        ctx.lineTo(c * CELL, CANVAS_H);
        ctx.stroke();
      }
      for (let r = 0; r <= TD_GRID_ROWS; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * CELL);
        ctx.lineTo(CANVAS_W, r * CELL);
        ctx.stroke();
      }

      // Blocked server rack obstacle pads
      s.blockedMask.forEach((key) => {
        const [cs, rs] = key.split(',').map(Number);
        const px = cs * CELL + 8;
        const py = rs * CELL + 8;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.fillRect(px, py, CELL - 16, CELL - 16);
        ctx.strokeRect(px, py, CELL - 16, CELL - 16);
        ctx.fillStyle = '#475569';
        ctx.fillRect(px + 8, py + 12, CELL - 32, 4);
        ctx.fillRect(px + 8, py + 22, CELL - 32, 4);
        ctx.fillRect(px + 8, py + 32, CELL - 32, 4);
      });

      // Highlight valid build hover cell & range preview
      if (hoverCellRef.current && selectedBuildId && screen === 'PLAYING') {
        const { c, r } = hoverCellRef.current;
        const key = `${c},${r}`;
        const occupied =
          s.trackMask.has(key) ||
          s.blockedMask.has(key) ||
          s.towers.some((t) => t.col === c && t.row === r);
        const def = TOWER_BY_ID[selectedBuildId];
        ctx.fillStyle = occupied ? 'rgba(244,63,94,0.22)' : 'rgba(16,185,129,0.22)';
        ctx.fillRect(c * CELL + 2, r * CELL + 2, CELL - 4, CELL - 4);
        if (!occupied && def) {
          ctx.beginPath();
          ctx.arc((c + 0.5) * CELL, (r + 0.5) * CELL, def.tiers[0].rangeCells * CELL, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(34, 211, 238, 0.08)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Draw data-bus tracks
      for (const path of s.map.paths) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        path.forEach((pt, idx) => {
          const p = cellCenter(pt);
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = s.map.trackColorHex;
        ctx.lineWidth = CELL * 0.72;
        ctx.stroke();

        ctx.strokeStyle = s.map.accentHex + '44';
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 10]);
        ctx.lineDashOffset = -(s.elapsedTime * 32);
        ctx.stroke();
        ctx.setLineDash([]);

        // Entry portal marker
        const entry = cellCenter(path[0]);
        ctx.beginPath();
        ctx.arc(entry.x, entry.y, 17, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244,63,94,0.28)';
        ctx.fill();
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Exit Nexus Core marker
        const core = cellCenter(path[path.length - 1]);
        const pulse = 1 + Math.sin(s.elapsedTime * 4) * 0.08;
        ctx.beginPath();
        ctx.arc(core.x, core.y, 20 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(16,185,129,0.28)';
        ctx.fill();
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(core.x, core.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#6ee7b7';
        ctx.fill();
      }

      // Draw selected tower range ring
      if (selectedTowerUid) {
        const sel = s.towers.find((t) => t.uid === selectedTowerUid);
        if (sel) {
          const def = TOWER_BY_ID[sel.defId];
          const spec = def.tiers[sel.tier - 1];
          const cx = (sel.col + 0.5) * CELL;
          const cy = (sel.row + 0.5) * CELL;
          ctx.beginPath();
          ctx.arc(cx, cy, spec.rangeCells * CELL, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56,189,248,0.09)';
          ctx.fill();
          ctx.strokeStyle = def.accentHex;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }

      // Draw Towers
      for (const tw of s.towers) {
        const def = TOWER_BY_ID[tw.defId];
        const cx = (tw.col + 0.5) * CELL;
        const cy = (tw.row + 0.5) * CELL;

        // Pedestal
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = tw.uid === selectedTowerUid ? '#ffffff' : def.accentHex;
        ctx.lineWidth = tw.uid === selectedTowerUid ? 2.5 : 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Rotating barrel / emitter
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tw.angleRad);
        ctx.fillStyle = def.accentHex;
        if (tw.defId === 'antivirus_sniper') {
          ctx.fillRect(4, -3, 20, 6);
        } else if (tw.defId === 'firewall_laser') {
          ctx.fillRect(4, -4, 15, 8);
        } else if (tw.defId === 'regex_trap') {
          ctx.fillRect(-7, -7, 14, 14);
        } else if (tw.defId === 'quantum_beam') {
          ctx.beginPath();
          ctx.moveTo(15, 0);
          ctx.lineTo(-8, 10);
          ctx.lineTo(-8, -10);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, 10, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Tier pips
        for (let p = 0; p < tw.tier; p++) {
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(cx - 8 + p * 8, cy + 16, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Shockwave Rings
      for (const rg of s.rings) {
        const progress = 1 - rg.life / rg.maxLife;
        ctx.save();
        ctx.globalAlpha = Math.max(0, rg.life / rg.maxLife) * 0.75;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, Math.max(4, rg.maxR * progress), 0, Math.PI * 2);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      // Draw Enemies
      for (const en of s.enemies) {
        const def = ENEMY_DEFS[en.type];
        const radius = 14 * def.radiusScale;
        ctx.save();
        if (en.stealth && s.elapsedTime >= en.revealedUntil) {
          ctx.globalAlpha = 0.42;
        }
        ctx.fillStyle = def.colorHex;
        ctx.beginPath();
        if (en.isBoss) {
          ctx.rect(en.x - radius, en.y - radius, radius * 2, radius * 2);
        } else {
          ctx.arc(en.x, en.y, radius, 0, Math.PI * 2);
        }
        ctx.fill();

        // Armor or slow outline
        if (s.elapsedTime < en.slowUntil) {
          ctx.strokeStyle = '#93c5fd';
          ctx.lineWidth = 2.4;
          ctx.stroke();
        } else if (en.armor > 0.1 && s.elapsedTime >= en.shreddedUntil) {
          ctx.strokeStyle = '#f5d0fe';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.restore();

        // HP Bar
        const bw = en.isBoss ? 44 : 26;
        const bh = en.isBoss ? 5 : 4;
        const ratio = Math.max(0, Math.min(1, en.hp / en.maxHp));
        ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
        ctx.fillRect(en.x - bw / 2, en.y - radius - 9, bw, bh);
        ctx.fillStyle = ratio > 0.5 ? '#22c55e' : ratio > 0.25 ? '#f59e0b' : '#ef4444';
        ctx.fillRect(en.x - bw / 2, en.y - radius - 9, bw * ratio, bh);
      }

      // Draw Projectiles & Laser Beams
      for (const orb of s.orbs) {
        ctx.fillStyle = orb.color;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const bm of s.beams) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, bm.life / bm.maxLife);
        ctx.strokeStyle = bm.color;
        ctx.lineWidth = bm.width;
        ctx.beginPath();
        ctx.moveTo(bm.x1, bm.y1);
        ctx.lineTo(bm.x2, bm.y2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw floating tags
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      for (const tg of s.tags) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, tg.life * 1.4);
        ctx.fillStyle = tg.color;
        ctx.fillText(tg.text, tg.x, tg.y);
        ctx.restore();
      }
    };

    const loop = (nowMs: number) => {
      const rawDt = Math.min(0.05, Math.max(0, (nowMs - prevMs) / 1000));
      prevMs = nowMs;

      if (screen === 'PLAYING') {
        const scaledDt = rawDt * speedMult;
        // Split fast simulation steps at 3x for accurate collision & target locks
        const subSteps = speedMult === 3 ? 2 : 1;
        for (let i = 0; i < subSteps; i++) {
          tickSimulation(scaledDt / subSteps);
        }
        hudSyncAccum += rawDt;
        if (hudSyncAccum >= 0.14) {
          hudSyncAccum = 0;
          syncHudFromSim();
        }
      }
      drawFrame();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [autoWave, isEn, launchNextWave, persistProgressSnapshot, screen, selectedBuildId, selectedTowerUid, speedMult, syncHudFromSim]);

  const selectedTower = useMemo(
    () => towersSnapshot.find((t) => t.uid === selectedTowerUid) || null,
    [selectedTowerUid, towersSnapshot]
  );

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) * CANVAS_W) / rect.width;
    const y = ((e.clientY - rect.top) * CANVAS_H) / rect.height;
    hoverCellRef.current = {
      c: Math.max(0, Math.min(TD_GRID_COLS - 1, Math.floor(x / CELL))),
      r: Math.max(0, Math.min(TD_GRID_ROWS - 1, Math.floor(y / CELL))),
    };
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) * CANVAS_W) / rect.width;
    const y = ((e.clientY - rect.top) * CANVAS_H) / rect.height;
    const col = Math.max(0, Math.min(TD_GRID_COLS - 1, Math.floor(x / CELL)));
    const row = Math.max(0, Math.min(TD_GRID_ROWS - 1, Math.floor(y / CELL)));
    placeOrSelectAtCell(col, row);
  };

  const currentMap = TD_MAPS[selectedMapIdx] || TD_MAPS[0];
  const fairLeaderboardXp = Math.min(3000, Math.round(persistentSave.rankScore * 0.5));

  // ==================== TITLE MENU ====================
  if (screen === 'TITLE_MENU') {
    return (
      <div className="max-w-6xl mx-auto px-0.5 sm:px-6 py-2 sm:py-6 space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              onBack();
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 text-sm font-bold flex items-center gap-2 cursor-pointer transition whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Back to Arcade' : 'Înapoi la Arcade'}</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-300">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Cloud className="w-4 h-4 shrink-0" />
              <span>
                {activeStudent
                  ? isEn
                    ? `Cloud Sync: ${activeStudent.username}`
                    : `Salvare Cloud: ${activeStudent.username}`
                  : isEn
                  ? 'Local Save Ready'
                  : 'Salvare Locală Activă'}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-300 font-bold">
              {fairLeaderboardXp} / 3,000 XP
            </span>
          </div>
        </div>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-cyan-300 tracking-wide">
                {isEn
                  ? 'Tactical Tower Defense · 3 Maps & Endless Protocol'
                  : 'Tower Defense Strategic · 3 Hărți & Mod Endless'}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading text-balance">
                Nexus Defense TD
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {isEn
                  ? 'Place and upgrade 5 cybersecurity turrets along motherboard bus paths to purge Packet Worms, Stealth Zero-Days, Ransomware Tanks, and DDoS Sovereign Bosses.'
                  : 'Plasează și upgradează 5 turele cibernetice pe traseele plăcii de bază pentru a opri Viermii de Rețea, Troienii, Tancurile Ransomware și Boșii Suverani DDoS.'}
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-2 tabular-nums">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">{isEn ? 'Cleared Maps' : 'HărțiTerminate'}</div>
                  <div className="text-lg font-black text-emerald-400">
                    {persistentSave.clearedMapIds.length} / 3
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">{isEn ? 'Best Endless' : 'Record Endless'}</div>
                  <div className="text-lg font-black text-purple-400">
                    {persistentSave.bestEndlessWave > 15 ? `W${persistentSave.bestEndlessWave}` : '—'}
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">{isEn ? 'Arcade XP' : 'Scor XP'}</div>
                  <div className="text-lg font-black text-amber-300">{fairLeaderboardXp} XP</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startNewRun(selectedMapIdx)}
                className="min-h-[46px] px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-cyan-500/25 cursor-pointer transition flex items-center gap-2 whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>{isEn ? 'Start Defense' : 'Începe Apărarea'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = sounds.toggle();
                  setSoundOn(next);
                }}
                className="min-h-[46px] px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-bold flex items-center gap-2 cursor-pointer transition whitespace-nowrap"
              >
                {soundOn ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
                <span>{soundOn ? (isEn ? 'Sound On' : 'Sunet Pornit') : isEn ? 'Sound Off' : 'Sunet Oprit'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 min-h-[220px]">
            {!coverImgFailed ? (
              <img
                src="/assets/og-nexus-defense-td.jpg"
                alt={
                  isEn
                    ? 'Nexus Defense TD isometric cyber defense turrets defending the Nexus Core'
                    : 'Nexus Defense TD turele cibernetice apărând Nucleul Central Nexus'
                }
                referrerPolicy="no-referrer"
                onError={() => setCoverImgFailed(true)}
                className="w-full h-full object-cover aspect-video"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <Shield className="w-12 h-12 text-cyan-400 mb-2" />
                <div className="text-lg font-black text-white">Nexus Defense TD</div>
              </div>
            )}
          </div>
        </div>

        {/* Map Selector (3 Maps) */}
        <div className="space-y-3">
          <h2 className="text-lg font-black text-white font-heading">
            {isEn ? '01. Select Tactical Network Map' : '01. Alege Harta de Apărare'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TD_MAPS.map((m, idx) => {
              const bestW = persistentSave.highestWaveByMap[m.id] || 0;
              const cleared = persistentSave.clearedMapIds.includes(m.id);
              const active = selectedMapIdx === idx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedMapIdx(idx);
                  }}
                  className={`text-left p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between gap-3 ${
                    active
                      ? 'bg-slate-800/90 border-cyan-400 shadow-lg shadow-cyan-500/15'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono mb-1.5">
                      <span className="text-cyan-300 font-bold">{isEn ? m.difficultyEn : m.difficultyRo}</span>
                      <span className={cleared ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                        {cleared ? (isEn ? 'Cleared ★' : 'Câștigată ★') : bestW > 0 ? `W${bestW}/15` : isEn ? 'Unplayed' : 'Nouă'}
                      </span>
                    </div>
                    <div className="text-base font-black text-white">{isEn ? m.nameEn : m.nameRo}</div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {isEn ? m.subtitleEn : m.subtitleRo}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                    {m.paths.length === 2 ? (isEn ? 'Dual-Lane Split' : '2 Benzi Convergente') : isEn ? 'Single Circuit Lane' : 'Magistrală Unică'} · {m.startingIntegrity} HP
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tower Arsenal Overview */}
        <div className="space-y-3">
          <h2 className="text-lg font-black text-white font-heading">
            {isEn ? '02. Five Upgradeable Cyber Turrets' : '02. Cele 5 Turele Tehnologice (3 Niveluri Fiecare)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TOWER_DEFS.map((tw) => (
              <div key={tw.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-lg">{tw.icon}</span>
                  <span className="text-amber-300 font-bold tabular-nums">{tw.buildCost} Cr</span>
                </div>
                <div className="text-sm font-black text-white">{isEn ? tw.nameEn : tw.nameRo}</div>
                <div className="text-[11px] text-cyan-300">{isEn ? tw.roleEn : tw.roleRo}</div>
                <p className="text-[11px] text-slate-400 leading-snug">{isEn ? tw.csLessonEn : tw.csLessonRo}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE GAME VIEW ====================
  return (
    <div className="max-w-[1360px] mx-auto px-0.5 sm:px-4 py-1.5 sm:py-4 space-y-3 select-none">
      {/* Top Unobtrusive Tactical HUD */}
      <header className="bg-slate-900 border border-slate-800 rounded-2xl px-2.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              persistProgressSnapshot(true);
              setScreen('TITLE_MENU');
              sounds.playClick();
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-cyan-400 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>{isEn ? 'Maps' : 'Hărți'}</span>
          </button>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-black text-white truncate">
              {isEn ? currentMap.nameEn : currentMap.nameRo}
            </div>
            <div className="text-[11px] text-slate-400 font-mono truncate">
              {studentAvatar} {studentName || activeStudent?.username || (isEn ? 'Defender' : 'Apărător')}
            </div>
          </div>
        </div>

        {/* Core Telemetry Meters */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs sm:text-sm font-mono font-bold tabular-nums">
          <div className="flex items-center gap-1.5 text-rose-400" title={isEn ? 'Nexus Core Integrity' : 'Integritate Nucleu'}>
            <Heart className="w-4 h-4 fill-current shrink-0" />
            <span>
              {integrity}/{maxIntegrity}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300" title={isEn ? 'ByteCredits' : 'Credite Sistem'}>
            <Zap className="w-4 h-4 shrink-0" />
            <span>{credits}</span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300">
            <Shield className="w-4 h-4 shrink-0" />
            <span>
              {wave > 15 ? `W${wave} (ENDLESS)` : `W${wave}/15`}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-emerald-300">
            <Trophy className="w-4 h-4 shrink-0" />
            <span>{fairLeaderboardXp} XP</span>
          </div>
        </div>

        {/* Speed, Auto-Wave, Pause & Audio */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setSpeedMult((prev) => (prev === 1 ? 2 : prev === 2 ? 3 : 1));
            }}
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-cyan-400 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <FastForward className="w-3.5 h-3.5 shrink-0" />
            <span>{speedMult}×</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setAutoWave((v) => !v);
            }}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer whitespace-nowrap transition ${
              autoWave
                ? 'bg-emerald-600/25 border-emerald-400 text-emerald-300'
                : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {isEn ? 'Auto Wave' : 'Val Auto'}
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setScreen((s) => (s === 'PAUSED' ? 'PLAYING' : 'PAUSED'));
            }}
            aria-label={screen === 'PAUSED' ? 'Resume' : 'Pause'}
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-amber-400 text-slate-200 cursor-pointer"
          >
            {screen === 'PAUSED' ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              const next = sounds.toggle();
              setSoundOn(next);
            }}
            aria-label={isEn ? 'Toggle Sound' : 'Comută Sunetul'}
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>
        </div>
      </header>

      {/* Main Arena + Right Tactical Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
        {/* Battlefield Canvas */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-2.5">
          <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerMove={handleCanvasPointerMove}
              onPointerLeave={() => {
                hoverCellRef.current = null;
              }}
              onClick={handleCanvasClick}
              className="w-full h-auto block aspect-[14/9] cursor-crosshair touch-manipulation"
            />

            {/* Toast Banner inside Canvas edge */}
            {toastMsg && (
              <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 bg-slate-950/95 border border-cyan-400/70 text-cyan-200 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-lg whitespace-nowrap">
                {toastMsg}
              </div>
            )}

            {/* Pause Overlay */}
            {screen === 'PAUSED' && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-4 text-center">
                <h2 className="text-2xl font-black text-white">{isEn ? 'Defense Paused' : 'Apărare în Pauză'}</h2>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setScreen('PLAYING')}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm cursor-pointer"
                  >
                    {isEn ? 'Resume' : 'Continuă'}
                  </button>
                  <button
                    type="button"
                    onClick={() => startNewRun(selectedMapIdx)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer"
                  >
                    {isEn ? 'Restart Map' : 'Reîncepe Harta'}
                  </button>
                </div>
              </div>
            )}

            {/* Wave 15 Victory -> Choice to Continue Endless */}
            {screen === 'VICTORY_OR_ENDLESS' && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-5 text-center">
                <Trophy className="w-12 h-12 text-amber-400" />
                <h2 className="text-2xl sm:text-3xl font-black text-white text-balance">
                  {isEn ? 'Sector Secured! DDoS Sovereign Defeated' : 'Rețea Securizată! Suveranul DDoS Învins'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  {isEn
                    ? `You conquered all 15 waves on ${currentMap.nameEn} with ${integrity} Core Integrity left. Continue into Endless Mode (Waves 16+) for bonus leaderboard XP!`
                    : `Ai trecut toate cele 15 valuri pe ${currentMap.nameRo} cu ${integrity} Integritate rămasă. Continuă în Modul Endless (Valurile 16+) pentru XP suplimentar!`}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setScreen('PLAYING');
                      launchNextWave();
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-black text-sm cursor-pointer whitespace-nowrap"
                  >
                    {isEn ? 'Enter Endless Mode (Wave 16)' : 'Intră în Modul Endless (Valul 16)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('TITLE_MENU')}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer whitespace-nowrap"
                  >
                    {isEn ? 'Choose Another Map' : 'Alege Altă Hartă'}
                  </button>
                </div>
              </div>
            )}

            {/* Game Over Overlay */}
            {screen === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-slate-950/92 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-5 text-center">
                <h2 className="text-2xl sm:text-3xl font-black text-rose-400">
                  {isEn ? 'Nexus Core Breached' : 'Nucleul Nexus A Fost Compromis'}
                </h2>
                <div className="grid grid-cols-3 gap-3 text-xs tabular-nums">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5">
                    <div className="text-slate-400">{isEn ? 'Wave Reached' : 'Val Atins'}</div>
                    <div className="text-lg font-black text-cyan-300">W{wave}</div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5">
                    <div className="text-slate-400">{isEn ? 'Purged' : 'Eliminați'}</div>
                    <div className="text-lg font-black text-emerald-300">{runPurged}</div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5">
                    <div className="text-slate-400">{isEn ? 'Best XP' : 'Scor XP'}</div>
                    <div className="text-lg font-black text-amber-300">{fairLeaderboardXp} XP</div>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startNewRun(selectedMapIdx)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{isEn ? 'Play Again' : 'Joacă Din Nou'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('TITLE_MENU')}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer"
                  >
                    {isEn ? 'Back to Maps' : 'Înapoi la Hărți'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Commander Action Strip */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={waveActive}
                onClick={launchNextWave}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 transition whitespace-nowrap ${
                  waveActive
                    ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 cursor-pointer shadow-md'
                }`}
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>
                  {waveActive
                    ? isEn
                      ? `Wave ${wave} Active (${enemiesRemaining})`
                      : `Val ${wave} Activ (${enemiesRemaining})`
                    : wave === 0
                    ? isEn
                      ? 'Send Wave 1'
                      : 'Trimite Valul 1'
                    : isEn
                    ? `Send Wave ${wave + 1}`
                    : `Trimite Valul ${wave + 1}`}
                </span>
              </button>

              <button
                type="button"
                disabled={empCooldown > 0}
                onClick={triggerEmpSkill}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-bold whitespace-nowrap transition ${
                  empCooldown > 0
                    ? 'bg-slate-950 border-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-sky-500/15 border-sky-400/60 text-sky-300 hover:bg-sky-500/25 cursor-pointer'
                }`}
              >
                {empCooldown > 0 ? `EMP (${empCooldown}s)` : '⚡ EMP [Q]'}
              </button>

              <button
                type="button"
                disabled={overclockCooldown > 0}
                onClick={triggerOverclockSkill}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-bold whitespace-nowrap transition ${
                  overclockActiveSec > 0
                    ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                    : overclockCooldown > 0
                    ? 'bg-slate-950 border-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-amber-500/15 border-amber-400/60 text-amber-300 hover:bg-amber-500/25 cursor-pointer'
                }`}
              >
                {overclockActiveSec > 0
                  ? `Overclock +55% (${overclockActiveSec}s)`
                  : overclockCooldown > 0
                  ? `Overclock (${overclockCooldown}s)`
                  : '🔥 Overclock [W]'}
              </button>

              {auditPendingOffer && !waveActive && (
                <button
                  type="button"
                  onClick={openTacticalAudit}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 hover:bg-emerald-500/30 text-xs font-black flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Firewall Audit (+Credits)' : 'Audit Firewall (+Credite)'}</span>
                </button>
              )}
            </div>

            <div className="text-[11px] font-mono text-slate-400 tabular-nums">
              {isEn ? `Purged: ${runPurged} · Bosses: ${runBosses}` : `Eliminați: ${runPurged} · Boși: ${runBosses}`}
            </div>
          </div>
        </div>

        {/* Right Side: Tower Build Palette + Selected Turret Inspector */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-3">
          {/* Selected Tower Inspector */}
          {selectedTower && (() => {
            const def = TOWER_BY_ID[selectedTower.defId];
            const spec = def.tiers[selectedTower.tier - 1];
            const nextSpec = selectedTower.tier < 3 ? def.tiers[selectedTower.tier] : null;
            const sellVal = Math.round(selectedTower.investedCredits * 0.75);
            return (
              <div className="bg-slate-900 border border-cyan-500/50 rounded-2xl p-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-cyan-300">
                      Tier {selectedTower.tier}/3 · {def.icon} {isEn ? def.nameEn : def.nameRo}
                    </div>
                    <div className="text-sm font-black text-white">
                      {isEn ? spec.nameEn : spec.nameRo}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTowerUid(null)}
                    className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-lg bg-slate-950 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono tabular-nums text-center">
                  <div className="bg-slate-950 rounded-lg p-1.5">
                    <div className="text-slate-400">DMG</div>
                    <div className="text-white font-bold">{spec.damage}</div>
                  </div>
                  <div className="bg-slate-950 rounded-lg p-1.5">
                    <div className="text-slate-400">{isEn ? 'Rate' : 'Viteză'}</div>
                    <div className="text-cyan-300 font-bold">{spec.fireRate}/s</div>
                  </div>
                  <div className="bg-slate-950 rounded-lg p-1.5">
                    <div className="text-slate-400">{isEn ? 'Kills' : 'Elim.'}</div>
                    <div className="text-emerald-300 font-bold">{selectedTower.kills}</div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-300 leading-snug">
                  {isEn ? spec.perkEn : spec.perkRo}
                </p>

                {/* Target Priority Selector */}
                <div>
                  <div className="text-[11px] text-slate-400 mb-1">
                    {isEn ? 'Target Priority' : 'Prioritate Țintă'}
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {(
                      [
                        { id: 'first', ro: 'Primul', en: 'First' },
                        { id: 'strongest', ro: 'Dur', en: 'Strong' },
                        { id: 'closest', ro: 'Aproape', en: 'Close' },
                        { id: 'fastest', ro: 'Rapid', en: 'Fast' },
                      ] as const
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => cycleTowerPriority(p.id)}
                        className={`min-h-[32px] px-1.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                          selectedTower.priority === p.id
                            ? 'bg-cyan-500 text-slate-950'
                            : 'bg-slate-950 text-slate-300 hover:text-white'
                        }`}
                      >
                        {isEn ? p.en : p.ro}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upgrade & Sell */}
                <div className="flex items-center gap-2">
                  {nextSpec ? (
                    <button
                      type="button"
                      onClick={upgradeSelectedTower}
                      disabled={credits < nextSpec.upgradeCost}
                      className={`flex-1 min-h-[40px] px-3 py-2 rounded-xl text-xs font-black transition whitespace-nowrap ${
                        credits >= nextSpec.upgradeCost
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {isEn
                        ? `Upgrade Tier ${selectedTower.tier + 1} (${nextSpec.upgradeCost})`
                        : `Upgrade Niv. ${selectedTower.tier + 1} (${nextSpec.upgradeCost})`}
                    </button>
                  ) : (
                    <div className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center justify-center">
                      {isEn ? 'Max Tier III' : 'Nivel Maxim III'}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={sellSelectedTower}
                    title={isEn ? `Sell for ${sellVal} Credits` : `Vinde (+${sellVal} Credite)`}
                    className="min-h-[40px] px-3 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5 shrink-0" />
                    <span>+{sellVal}</span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Build 5 Cyber Turrets */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>{isEn ? 'Build Turret (Click Grid)' : 'Construiește Turelă (Click Hartă)'}</span>
              <span className="text-[11px] font-mono text-slate-400">[1–5]</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {TOWER_DEFS.map((tw) => {
                const isSelected = selectedBuildId === tw.id;
                const canAfford = credits >= tw.buildCost;
                return (
                  <button
                    key={tw.id}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedBuildId(isSelected ? null : tw.id);
                      setSelectedTowerUid(null);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-cyan-950/70 border-cyan-400 shadow-md'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xl shrink-0">{tw.icon}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-black text-white truncate">
                          [{tw.hotkey}] {isEn ? tw.nameEn : tw.nameRo}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {isEn ? tw.roleEn : tw.roleRo}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-mono font-black tabular-nums shrink-0 ${
                        canAfford ? 'text-amber-300' : 'text-rose-400'
                      }`}
                    >
                      {tw.buildCost}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* Tactical Firewall Audit Mini-Quiz Modal */}
      {auditModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-slate-900 border border-emerald-400/50 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
              <span>{isEn ? auditModal.topicEn : auditModal.topicRo}</span>
              <span className="text-amber-300 font-bold">
                +{auditModal.rewardCredits + wave * 10} Cr
              </span>
            </div>
            <h3 className="text-lg font-black text-white">
              {isEn ? auditModal.promptEn : auditModal.promptRo}
            </h3>
            <div className="space-y-2">
              {(isEn ? auditModal.optionsEn : auditModal.optionsRo).map((opt, idx) => {
                const picked = auditPickedIdx === idx;
                const isRight = idx === auditModal.correctIdx;
                let style = 'bg-slate-950 border-slate-700 text-slate-200 hover:border-cyan-400';
                if (auditPickedIdx !== null) {
                  if (isRight) style = 'bg-emerald-950/80 border-emerald-400 text-emerald-200';
                  else if (picked) style = 'bg-rose-950/80 border-rose-400 text-rose-200';
                  else style = 'bg-slate-950 border-slate-800 text-slate-500';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={auditPickedIdx !== null}
                    onClick={() => answerTacticalAudit(idx)}
                    className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {auditPickedIdx !== null && (
              <div className="space-y-3 pt-1">
                <p className="text-xs text-cyan-200 leading-relaxed">
                  {isEn ? auditModal.explainEn : auditModal.explainRo}
                </p>
                <button
                  type="button"
                  onClick={() => setAuditModal(null)}
                  className="w-full min-h-[42px] rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm cursor-pointer"
                >
                  {isEn ? 'Continue Defense' : 'Continuă Apărarea'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
