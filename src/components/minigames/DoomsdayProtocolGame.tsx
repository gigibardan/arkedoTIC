import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Cloud,
  Cpu,
  Flame,
  Layers,
  RotateCcw,
  Shield,
  Sparkles,
  Terminal,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { DoomsdayCloudSave } from '../../types';
import { sounds } from '../../utils/audio';
import {
  getActiveStudent,
  loadBestDoomsdaySave,
  saveDoomsdayProgress,
  updateStudentArcadeScore,
} from '../../lib/studentAuthService';
import {
  ARMOR_SUBSYSTEMS,
  COMPUTE_UNITS,
  CS_TECH_NODES,
  DOOMSDAY_ACHIEVEMENTS,
  MULTIVERSE_SECTORS,
  OverheatPuzzle,
  PRESTIGE_PERKS,
  TERMINAL_STRIKE_CHALLENGES,
  TerminalCommandChallenge,
  computeDoomsdayRankScore,
  createInitialDoomsdaySave,
  evalGate,
  formatFlops,
  generateOverheatPuzzle,
  getArmorUpgradeCost,
  getTechNodeCost,
  getUnitBulkCost,
  getUnitMilestoneMult,
} from '../../data/doomsdayProtocolData';

interface DoomsdayProtocolGameProps {
  studentName?: string;
  studentAvatar?: string;
  onBack: () => void;
  onGameComplete?: (score: number) => void;
}

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  color: string;
  alpha: number;
  scale: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
  alpha: number;
}

interface BreachOrb {
  id: number;
  rx: number; // normalized 0.14..0.86
  ry: number; // normalized 0.16..0.82
  progress: number; // 0..100 corruption
  kind: 'breach' | 'synapse';
}

interface ActiveBoss {
  nameRo: string;
  nameEn: string;
  maxHp: number;
  hp: number;
  timer: number;
  qteKey: 'F' | 'J' | 'K';
  terminalDone: boolean;
  sectorRewardShards: number;
  sectorRewardFlops: number;
  isSectorAdvance: boolean;
}

type GameModeState = 'TITLE_MENU' | 'PLAYING';
type DockTab = 'compute' | 'armor' | 'multiverse';
type BuyAmount = 1 | 10;

export const DoomsdayProtocolGame: React.FC<DoomsdayProtocolGameProps> = ({
  studentName,
  studentAvatar,
  onBack,
  onGameComplete,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const activeStudent = getActiveStudent();

  const initialData = useMemo(() => {
    const loaded = loadBestDoomsdaySave();
    if (!loaded) {
      return {
        save: createInitialDoomsdaySave(),
        offlineFlops: 0,
        offlineSeconds: 0,
        hasPrevious: false,
      };
    }
    const base = createInitialDoomsdaySave();
    const merged: DoomsdayCloudSave = {
      ...base,
      ...loaded,
      unitCounts: { ...loaded.unitCounts },
      techTreeLevels: { ...loaded.techTreeLevels },
      armorLevels: { ...loaded.armorLevels },
      prestigePerks: { ...loaded.prestigePerks },
      unlockedAchievements: Array.isArray(loaded.unlockedAchievements) ? loaded.unlockedAchievements : [],
    };
    const now = Date.now();
    const elapsedSec = Math.min(4 * 3600, Math.max(0, Math.floor((now - (merged.lastSavedAt || now)) / 1000)));
    let offlineFlops = 0;
    if (elapsedSec >= 30) {
      let rawFps = 0;
      for (const u of COMPUTE_UNITS) {
        const cnt = merged.unitCounts[u.id] || 0;
        if (cnt > 0) rawFps += u.baseFps * cnt * getUnitMilestoneMult(cnt);
      }
      const shieldLv = merged.armorLevels.quantum_shield || 0;
      const offlineRatio = Math.min(0.85, 0.25 + shieldLv * 0.04);
      const mult =
        (1 + (merged.infinityFragments || 0) * 0.25) *
        (1 + (merged.prestigePerks.perk_multiverse_core || 0) * 0.35);
      offlineFlops = Math.floor(rawFps * mult * elapsedSec * offlineRatio);
      merged.flops += offlineFlops;
      merged.lifetimeFlops += offlineFlops;
      merged.sectorProgress += offlineFlops;
    }
    merged.rankScore = computeDoomsdayRankScore(merged);
    return {
      save: merged,
      offlineFlops,
      offlineSeconds: elapsedSec,
      hasPrevious: merged.totalClicks > 0 || merged.lifetimeFlops > 0 || merged.prestigeCount > 0,
    };
  }, []);

  const [gameState, setGameState] = useState<GameModeState>('TITLE_MENU');
  const [save, setSave] = useState<DoomsdayCloudSave>(initialData.save);
  const saveRef = useRef(save);
  saveRef.current = save;

  const [dockTab, setDockTab] = useState<DockTab>('compute');
  const [buyAmount, setBuyAmount] = useState<BuyAmount>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(sounds.enabled);
  const [bannerImgOk, setBannerImgOk] = useState<boolean>(true);
  const [offlineClaimed, setOfflineClaimed] = useState<boolean>(false);

  // Live tactical telemetry
  const [heat, setHeat] = useState<number>(0);
  const [combo, setCombo] = useState<number>(1);
  const [throttleTimer, setThrottleTimer] = useState<number>(0);
  const [bossCountdown, setBossCountdown] = useState<number>(60);
  const [activeBoss, setActiveBoss] = useState<ActiveBoss | null>(null);
  const [terminalChallenge, setTerminalChallenge] = useState<TerminalCommandChallenge | null>(null);
  const [overheatPuzzle, setOverheatPuzzle] = useState<OverheatPuzzle | null>(null);
  const [puzzleTimer, setPuzzleTimer] = useState<number>(14);
  const [binaryBits, setBinaryBits] = useState<number[]>([0, 0, 0, 0, 0]);
  const [logicInputs, setLogicInputs] = useState<[0 | 1, 0 | 1, 0 | 1]>([0, 0, 0]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [cloudSavedFlash, setCloudSavedFlash] = useState<boolean>(false);

  // Tech cards cooldowns & durations
  const [cardsActive, setCardsActive] = useState({ overclock: 0, quantum: 0, swarm: 0 });
  const [cardsCd, setCardsCd] = useState({ overclock: 0, quantum: 0, swarm: 0 });

  // Canvas & real-time FX refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<FloatingParticle[]>([]);
  const ringsRef = useRef<ShockwaveRing[]>([]);
  const breachesRef = useRef<BreachOrb[]>([]);
  const shakeRef = useRef<number>(0);
  const nextIdRef = useRef<number>(1);
  const comboDecayRef = useRef<number>(0);
  const lastTapMsRef = useRef<number>(0);
  const autoTapAccumRef = useRef<number>(0);
  const swarmTapAccumRef = useRef<number>(0);
  const breachSpawnAccumRef = useRef<number>(0);
  const rankSyncLastRef = useRef<number>(initialData.save.rankScore || 0);
  const cloudSavedTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (cloudSavedTimerRef.current) clearTimeout(cloudSavedTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 3200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  // Derived real-time game multipliers & economy stats
  const stats = useMemo(() => {
    const sector =
      MULTIVERSE_SECTORS[Math.min(MULTIVERSE_SECTORS.length - 1, Math.max(0, save.currentSectorIdx))];
    const achBonusPct = save.unlockedAchievements.reduce((acc, id) => {
      const def = DOOMSDAY_ACHIEVEMENTS.find((a) => a.id === id);
      return acc + (def?.bonusPct || 0);
    }, 0);

    const fragmentMult = 1 + (save.infinityFragments || 0) * 0.25;
    const perkCoreMult = 1 + (save.prestigePerks.perk_multiverse_core || 0) * 0.35;
    const unitDiscount = Math.min(0.5, (save.prestigePerks.perk_quantum_boot || 0) * 0.06);

    const armorLidarLv = save.armorLevels.lidar_optics || 0;
    const armorThrustLv = save.armorLevels.flight_thrusters || 0;
    const armorAiLv = save.armorLevels.tactical_ai || 0;
    const armorShieldLv = save.armorLevels.quantum_shield || 0;

    let techFlatClick = 0;
    let techClickMult = 0;
    let techFpsMult = 0;
    let techCritChance = 0;
    let techCritMult = 0;
    let techHeatShield = 0;

    for (const node of CS_TECH_NODES) {
      const lv = save.techTreeLevels[node.id] || 0;
      if (lv <= 0) continue;
      techFlatClick += node.clickFlatBonus * lv;
      techClickMult += node.clickMultPct * lv;
      techFpsMult += node.fpsMultPct * lv;
      techCritChance += node.critChanceBonus * lv;
      techCritMult += node.critMultBonus * lv;
      techHeatShield += node.heatShieldBonus * lv;
    }

    let rawUnitsFps = 0;
    let totalUnits = 0;
    let autoPatchRate = 0;
    let unitCool = 0;

    for (const u of COMPUTE_UNITS) {
      const cnt = save.unitCounts[u.id] || 0;
      if (cnt <= 0) continue;
      totalUnits += cnt;
      rawUnitsFps += u.baseFps * cnt * getUnitMilestoneMult(cnt);
      if (u.autoPatchRate) autoPatchRate += u.autoPatchRate * cnt;
      if (u.coolBonus) unitCool += Math.min(0.35, u.coolBonus * cnt);
    }

    const globalBonus = (1 + achBonusPct / 100) * fragmentMult * perkCoreMult * sector.flopsMult;
    const overclockMult = cardsActive.overclock > 0 ? 3 : 1;
    const swarmFpsMult = cardsActive.swarm > 0 ? 3 : 1;
    const throttlePenalty = throttleTimer > 0 ? 0.7 : 1;

    const effectiveFps =
      rawUnitsFps *
      (1 + techFpsMult + armorAiLv * 0.35) *
      globalBonus *
      overclockMult *
      swarmFpsMult *
      throttlePenalty;

    const baseClick = 2 + techFlatClick + effectiveFps * 0.04;
    const clickPower =
      baseClick *
      (1 + techClickMult + armorThrustLv * 0.45) *
      globalBonus *
      overclockMult *
      combo *
      throttlePenalty;

    const critChance = Math.min(
      0.85,
      0.08 + techCritChance + armorLidarLv * 0.03 + (cardsActive.quantum > 0 ? 0.45 : 0)
    );
    const critMult = 2.2 + techCritMult + armorLidarLv * 0.4 + (cardsActive.quantum > 0 ? 1.8 : 0);
    const heatControl = Math.min(0.75, techHeatShield + unitCool + armorShieldLv * 0.05);
    const bossDamageMult = 1 + armorShieldLv * 0.25;

    const prestigeEligible = save.highestSectorIdx >= 4 || save.lifetimeFlops >= 2500000;
    const pendingFragments = prestigeEligible
      ? Math.max(
          1,
          Math.floor(Math.log10(Math.max(100000, save.lifetimeFlops)) - 5) +
            Math.max(0, save.highestSectorIdx - 3)
        )
      : 0;

    return {
      sector,
      totalUnits,
      unitDiscount,
      autoPatchRate,
      effectiveFps,
      clickPower,
      critChance,
      critMult,
      heatControl,
      bossDamageMult,
      prestigeEligible,
      pendingFragments,
      globalMultiplier: globalBonus,
    };
  }, [save, cardsActive, throttleTimer, combo]);

  const applySaveProgression = useCallback((candidate: DoomsdayCloudSave): DoomsdayCloudSave => {
    const unlocked = new Set(candidate.unlockedAchievements);
    const unitsSum = Object.values(candidate.unitCounts || {}).reduce((a, b) => a + (b || 0), 0);
    const armorMin2 = ARMOR_SUBSYSTEMS.every((s) => (candidate.armorLevels[s.id] || 0) >= 2);

    if (candidate.totalClicks >= 25) unlocked.add('ach_first_spark');
    if (unitsSum >= 25) unlocked.add('ach_hardware_architect');
    if (candidate.breachesPatched >= 5) unlocked.add('ach_firewall_guardian');
    if (candidate.bossesDefeated >= 3) unlocked.add('ach_boss_slayer');
    if (candidate.terminalStrikes >= 5) unlocked.add('ach_terminal_ninja');
    if (candidate.puzzlesSolved >= 4) unlocked.add('ach_binary_wizard');
    if (armorMin2) unlocked.add('ach_armor_forge');
    if (candidate.prestigeCount >= 1) unlocked.add('ach_multiverse_explorer');

    const unlockedArr = Array.from(unlocked);
    const nextRank = computeDoomsdayRankScore({
      ...candidate,
      unlockedAchievements: unlockedArr,
    });
    return {
      ...candidate,
      unlockedAchievements: unlockedArr,
      rankScore: Math.min(6000, Math.max(candidate.rankScore || 0, nextRank)),
    };
  }, []);

  // Periodic & unload auto-save
  useEffect(() => {
    const interval = setInterval(() => {
      const cur = saveRef.current;
      void saveDoomsdayProgress(cur);
      if (cur.rankScore > rankSyncLastRef.current) {
        rankSyncLastRef.current = cur.rankScore;
        onGameComplete?.(cur.rankScore);
        void updateStudentArcadeScore('doomsday_protocol', cur.rankScore);
      }
    }, 15000);
    return () => {
      clearInterval(interval);
      void saveDoomsdayProgress(saveRef.current, { forceCloud: true });
    };
  }, [onGameComplete]);

  const handleManualCloudSave = async () => {
    sounds.playClick();
    await saveDoomsdayProgress(saveRef.current, { forceCloud: true });
    onGameComplete?.(saveRef.current.rankScore);
    setCloudSavedFlash(true);
    if (cloudSavedTimerRef.current) clearTimeout(cloudSavedTimerRef.current);
    cloudSavedTimerRef.current = setTimeout(() => setCloudSavedFlash(false), 2000);
    showToast(isEn ? 'Multiverse progress saved cleanly!' : 'Progres salvat în siguranță!');
  };

  const spawnClickFX = useCallback((x: number, y: number, text: string, color: string, isCrit: boolean) => {
    if (particlesRef.current.length > 40) particlesRef.current.shift();
    particlesRef.current.push({
      id: nextIdRef.current++,
      x,
      y,
      vx: (Math.random() - 0.5) * 44,
      vy: isCrit ? -82 : -58,
      text,
      color,
      alpha: 1,
      scale: isCrit ? 1.24 : 1,
    });
    if (ringsRef.current.length > 10) ringsRef.current.shift();
    ringsRef.current.push({
      x,
      y,
      r: 8,
      maxR: isCrit ? 86 : 52,
      color,
      alpha: isCrit ? 0.9 : 0.55,
    });
    if (isCrit) {
      shakeRef.current = Math.min(7, shakeRef.current + 3.5);
    }
  }, []);

  const spawnBoss = useCallback(
    (sectorAdvance: boolean) => {
      const sector =
        MULTIVERSE_SECTORS[
          Math.min(MULTIVERSE_SECTORS.length - 1, Math.max(0, saveRef.current.currentSectorIdx))
        ];
      const scaleFactor = 1 + saveRef.current.bossesDefeated * 0.25;
      const bossHp = Math.max(120, Math.round(sector.bossBaseHp * scaleFactor));
      const keys: Array<'F' | 'J' | 'K'> = ['F', 'J', 'K'];
      setActiveBoss({
        nameRo: sector.bossNameRo,
        nameEn: sector.bossNameEn,
        maxHp: bossHp,
        hp: bossHp,
        timer: 26,
        qteKey: keys[Math.floor(Math.random() * keys.length)],
        terminalDone: false,
        sectorRewardShards: sector.shardReward + (saveRef.current.prestigePerks.perk_shard_magnet || 0),
        sectorRewardFlops: Math.max(sector.sectorGoalFlops * 0.45, stats.effectiveFps * 22),
        isSectorAdvance: sectorAdvance,
      });
      setBossCountdown(60);
      sounds.playRetro('boss_alert');
      showToast(
        isEn
          ? `DOOMSDAY BOSS DETECTED: ${sector.bossNameEn}!`
          : `ALERTĂ BOSS DOOMSDAY: ${sector.bossNameRo}!`
      );
    },
    [isEn, showToast, stats.effectiveFps]
  );

  const handleBossDefeated = useCallback(
    (boss: ActiveBoss) => {
      sounds.playVictory();
      setActiveBoss(null);
      setTerminalChallenge(null);
      setBossCountdown(60);
      shakeRef.current = 6;

      setSave((prev) => {
        const canAdvance =
          boss.isSectorAdvance || prev.sectorProgress >= stats.sector.sectorGoalFlops;
        const nextSectorIdx = canAdvance
          ? Math.min(MULTIVERSE_SECTORS.length - 1, prev.currentSectorIdx + 1)
          : prev.currentSectorIdx;
        const updated = applySaveProgression({
          ...prev,
          flops: prev.flops + boss.sectorRewardFlops,
          lifetimeFlops: prev.lifetimeFlops + boss.sectorRewardFlops,
          shards: prev.shards + boss.sectorRewardShards,
          bossesDefeated: prev.bossesDefeated + 1,
          currentSectorIdx: nextSectorIdx,
          highestSectorIdx: Math.max(prev.highestSectorIdx, nextSectorIdx),
          sectorProgress: nextSectorIdx !== prev.currentSectorIdx ? 0 : prev.sectorProgress,
        });
        void saveDoomsdayProgress(updated);
        return updated;
      });

      showToast(
        isEn
          ? `Virus neutralized! +${formatFlops(boss.sectorRewardFlops)} FLOPS & +${boss.sectorRewardShards} Shards!`
          : `Virus neutralizat! +${formatFlops(boss.sectorRewardFlops)} FLOPS și +${boss.sectorRewardShards} Shards!`
      );
    },
    [applySaveProgression, isEn, showToast, stats.sector.sectorGoalFlops]
  );

  const triggerCoreTap = useCallback(
    (clientX?: number, clientY?: number, isAuto = false, bonusMult = 1) => {
      const isCrit = Math.random() < stats.critChance;
      const critFactor = isCrit ? stats.critMult : 1;
      const earned = Math.max(1, Math.round(stats.clickPower * critFactor * bonusMult));

      const canvas = canvasRef.current;
      let canvasW = 480;
      let canvasH = 340;
      let localX = canvasW * 0.5;
      let localY = canvasH * 0.5;

      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        canvasW = rect.width || 480;
        canvasH = rect.height || 340;
        if (typeof clientX === 'number' && typeof clientY === 'number') {
          localX = clientX - rect.left;
          localY = clientY - rect.top;
        } else {
          localX = canvasW * 0.5 + (Math.random() - 0.5) * 70;
          localY = canvasH * 0.5 + (Math.random() - 0.5) * 50;
        }
      }

      // First check if user clicked directly on a Breach or Neural Synapse orb on canvas
      if (!isAuto && canvas && breachesRef.current.length > 0) {
        for (let i = breachesRef.current.length - 1; i >= 0; i--) {
          const orb = breachesRef.current[i];
          const ox = orb.rx * canvasW;
          const oy = orb.ry * canvasH;
          const dist = Math.hypot(localX - ox, localY - oy);
          if (dist <= 30) {
            breachesRef.current.splice(i, 1);
            if (orb.kind === 'breach') {
              const patchFlops = Math.max(40, Math.round(stats.clickPower * 12 + stats.effectiveFps * 8));
              const shardAdd = 1 + (saveRef.current.prestigePerks.perk_shard_magnet || 0);
              sounds.playCorrect();
              spawnClickFX(ox, oy, `PATCHED! +${formatFlops(patchFlops)}`, '#10b981', true);
              setHeat((h) => Math.max(0, h - 14));
              setSave((prev) =>
                applySaveProgression({
                  ...prev,
                  flops: prev.flops + patchFlops,
                  lifetimeFlops: prev.lifetimeFlops + patchFlops,
                  sectorProgress: prev.sectorProgress + patchFlops,
                  shards: prev.shards + shardAdd,
                  breachesPatched: prev.breachesPatched + 1,
                })
              );
            } else {
              const surgeFlops = Math.max(30, Math.round(stats.clickPower * 18 + stats.effectiveFps * 10));
              sounds.playPowerup();
              spawnClickFX(ox, oy, `NEURAL +${formatFlops(surgeFlops)}`, '#facc15', true);
              setSave((prev) =>
                applySaveProgression({
                  ...prev,
                  flops: prev.flops + surgeFlops,
                  lifetimeFlops: prev.lifetimeFlops + surgeFlops,
                  sectorProgress: prev.sectorProgress + surgeFlops,
                })
              );
            }
            return;
          }
        }
      }

      if (!isAuto) {
        const now = performance.now();
        if (now - lastTapMsRef.current < 900) {
          setCombo((prev) => Math.min(2.6, Number((prev + 0.08).toFixed(2))));
        } else {
          setCombo(1.06);
        }
        lastTapMsRef.current = now;
        comboDecayRef.current = 1.4;

        const heatGain = Math.max(0.4, 1.35 * (1 - stats.heatControl));
        setHeat((prev) => Math.min(100, prev + heatGain));

        if (isCrit) {
          sounds.playRetro('coin');
        } else {
          sounds.playClick();
        }
      }

      if (canvas) {
        spawnClickFX(
          localX,
          localY,
          `${isCrit ? 'CRIT ' : ''}+${formatFlops(earned)}`,
          isCrit ? '#facc15' : '#22d3ee',
          isCrit
        );
      }

      // Deal damage to active Boss if present
      if (activeBoss) {
        const bossDmg = Math.max(
          2,
          Math.round((stats.clickPower * 1.4 * critFactor * bonusMult) * stats.bossDamageMult)
        );
        const nextHp = activeBoss.hp - bossDmg;
        if (nextHp <= 0) {
          handleBossDefeated(activeBoss);
        } else {
          setActiveBoss((prev) => (prev ? { ...prev, hp: nextHp } : null));
        }
      }

      setSave((prev) =>
        applySaveProgression({
          ...prev,
          flops: prev.flops + earned,
          lifetimeFlops: prev.lifetimeFlops + earned,
          sectorProgress: prev.sectorProgress + earned,
          totalClicks: isAuto ? prev.totalClicks : prev.totalClicks + 1,
        })
      );
    },
    [
      activeBoss,
      applySaveProgression,
      handleBossDefeated,
      spawnClickFX,
      stats.bossDamageMult,
      stats.clickPower,
      stats.critChance,
      stats.critMult,
      stats.effectiveFps,
      stats.heatControl,
    ]
  );

  // Trigger Overheat / DDoS Binary or Logic Puzzle
  const launchOverheatPuzzle = useCallback(() => {
    const puzzle = generateOverheatPuzzle();
    setOverheatPuzzle(puzzle);
    setPuzzleTimer(14);
    if (puzzle.kind === 'binary') {
      setBinaryBits(new Array(puzzle.bits).fill(0));
    } else {
      setLogicInputs([0, 0, 0]);
    }
    sounds.playRetro('boss_alert');
  }, []);

  // Main 100ms simulation loop
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const dt = 0.1;
    const interval = setInterval(() => {
      // Decay combo
      if (comboDecayRef.current > 0) {
        comboDecayRef.current -= dt;
      } else {
        setCombo((prev) => (prev > 1.01 ? Math.max(1, Number((prev - 0.1).toFixed(2))) : 1));
      }

      // Ability timers & cooldowns
      setCardsActive((prev) => ({
        overclock: Math.max(0, prev.overclock - dt),
        quantum: Math.max(0, prev.quantum - dt),
        swarm: Math.max(0, prev.swarm - dt),
      }));
      setCardsCd((prev) => ({
        overclock: Math.max(0, prev.overclock - dt),
        quantum: Math.max(0, prev.quantum - dt),
        swarm: Math.max(0, prev.swarm - dt),
      }));
      setThrottleTimer((prev) => Math.max(0, prev - dt));

      // Cool down heat slowly when idle
      if (comboDecayRef.current <= 0) {
        setHeat((prev) => Math.max(0, prev - 0.65));
      }

      // Auto-trigger Overheat Puzzle when heat reaches 95+
      if (heat >= 95 && !overheatPuzzle && !terminalChallenge) {
        setHeat(55);
        launchOverheatPuzzle();
      }

      // Overheat puzzle countdown
      if (overheatPuzzle) {
        setPuzzleTimer((prev) => {
          if (prev - dt <= 0) {
            setOverheatPuzzle(null);
            setThrottleTimer(10);
            sounds.playWrong();
            showToast(
              isEn
                ? 'System Overheat! -30% FLOPS throttle for 10s!'
                : 'System Overheat! -30% producție FLOPS timp de 10s!'
            );
            return 14;
          }
          return prev - dt;
        });
      }

      // Passive FLOPS per second
      if (stats.effectiveFps > 0) {
        const gain = stats.effectiveFps * dt;
        setSave((prev) =>
          applySaveProgression({
            ...prev,
            flops: prev.flops + gain,
            lifetimeFlops: prev.lifetimeFlops + gain,
            sectorProgress: prev.sectorProgress + gain,
          })
        );
      }

      // Swarm or Prestige Auto-Pulse
      if (cardsActive.swarm > 0) {
        swarmTapAccumRef.current += dt * 4.5;
        if (swarmTapAccumRef.current >= 1) {
          swarmTapAccumRef.current -= 1;
          triggerCoreTap(undefined, undefined, true);
        }
      }
      const autoPulseLv = saveRef.current.prestigePerks.perk_auto_pulse || 0;
      if (autoPulseLv > 0) {
        autoTapAccumRef.current += dt * autoPulseLv;
        if (autoTapAccumRef.current >= 1.2) {
          autoTapAccumRef.current = 0;
          triggerCoreTap(undefined, undefined, true);
        }
      }

      // Dimensional Breaches & Neural Orbs spawning + corruption tick
      breachSpawnAccumRef.current += dt;
      if (breachSpawnAccumRef.current >= 4.5 && breachesRef.current.length < 3) {
        breachSpawnAccumRef.current = 0;
        const isSynapse = Math.random() < 0.35;
        const angle = Math.random() * Math.PI * 2;
        const rx = Math.max(0.14, Math.min(0.86, 0.5 + Math.cos(angle) * 0.3));
        const ry = Math.max(0.18, Math.min(0.82, 0.5 + Math.sin(angle) * 0.3));
        breachesRef.current.push({
          id: nextIdRef.current++,
          rx,
          ry,
          progress: 0,
          kind: isSynapse ? 'synapse' : 'breach',
        });
      }

      // Advance breaches + allow Tier 2 Bots to auto-patch
      for (let i = breachesRef.current.length - 1; i >= 0; i--) {
        const orb = breachesRef.current[i];
        orb.progress += dt * (orb.kind === 'synapse' ? 14 : 7.5);
        if (orb.kind === 'breach' && stats.autoPatchRate > 0 && Math.random() < stats.autoPatchRate * dt) {
          const patchBonus = Math.max(20, Math.round(stats.effectiveFps * 3 + stats.clickPower * 4));
          breachesRef.current.splice(i, 1);
          setSave((prev) =>
            applySaveProgression({
              ...prev,
              flops: prev.flops + patchBonus,
              lifetimeFlops: prev.lifetimeFlops + patchBonus,
              breachesPatched: prev.breachesPatched + 1,
            })
          );
          continue;
        }
        if (orb.progress >= 100) {
          breachesRef.current.splice(i, 1);
          if (orb.kind === 'breach') {
            setHeat((h) => Math.min(100, h + 15));
          }
        }
      }

      // 60-Second Boss Loop & Active Boss HP/Timer
      if (activeBoss) {
        setActiveBoss((prev) => {
          if (!prev) return null;
          const passiveDmg = stats.effectiveFps * 0.28 * stats.bossDamageMult * dt;
          const nextHp = prev.hp - passiveDmg;
          if (nextHp <= 0) {
            queueMicrotask(() => handleBossDefeated(prev));
            return null;
          }
          const nextTime = prev.timer - dt;
          if (nextTime <= 0) {
            sounds.playWrong();
            showToast(
              isEn
                ? 'Doomsday Boss escaped! Upgrade Armor or Terminal Counter-Strikes!'
                : 'Boss-ul Doomsday s-a retras! Întărește Armura și contraatacă!'
            );
            return null;
          }
          return { ...prev, hp: nextHp, timer: nextTime };
        });
      } else {
        setBossCountdown((prev) => {
          if (prev - dt <= 0) {
            queueMicrotask(() => spawnBoss(false));
            return 60;
          }
          return prev - dt;
        });
      }
    }, 100);

    return () => clearInterval(interval);
  }, [
    activeBoss,
    applySaveProgression,
    cardsActive.swarm,
    gameState,
    handleBossDefeated,
    heat,
    isEn,
    launchOverheatPuzzle,
    overheatPuzzle,
    showToast,
    spawnBoss,
    stats.autoPatchRate,
    stats.bossDamageMult,
    stats.clickPower,
    stats.effectiveFps,
    terminalChallenge,
    triggerCoreTap,
  ]);

  // Keyboard shortcuts (`SPACE` click, `F`/`J`/`K` Boss QTE, `1`/`2`/`3` Tech Cards)
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (overheatPuzzle || terminalChallenge) return;

      const key = e.key.toUpperCase();
      if (e.code === 'Space') {
        e.preventDefault();
        triggerCoreTap();
        return;
      }
      if (activeBoss && (key === 'F' || key === 'J' || key === 'K')) {
        if (key === activeBoss.qteKey) {
          const keys: Array<'F' | 'J' | 'K'> = ['F', 'J', 'K'];
          setActiveBoss((prev) =>
            prev ? { ...prev, qteKey: keys[Math.floor(Math.random() * keys.length)] } : null
          );
          triggerCoreTap(undefined, undefined, false, 3.2);
          sounds.playLaser();
        }
        return;
      }
      if (key === '1') activateTechCard('overclock');
      if (key === '2') activateTechCard('quantum');
      if (key === '3') activateTechCard('swarm');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // 60fps HTML5 Canvas Renderer
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let rafId = 0;

    const render = (timeMs: number) => {
      const parent = canvas.parentElement;
      if (parent) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = parent.clientWidth;
        const h = parent.clientHeight;
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          // Screen shake decay
          if (shakeRef.current > 0.1) {
            const sx = (Math.random() - 0.5) * shakeRef.current * 2;
            const sy = (Math.random() - 0.5) * shakeRef.current * 2;
            ctx.translate(sx, sy);
            shakeRef.current *= 0.86;
          } else {
            shakeRef.current = 0;
          }

          const cx = w * 0.5;
          const cy = h * 0.5;
          const t = timeMs * 0.001;

          // Deep Obsidian Space Background
          const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(w, h) * 0.72);
          bg.addColorStop(0, cardsActive.overclock > 0 ? '#172554' : '#0b172a');
          bg.addColorStop(0.55, '#07111e');
          bg.addColorStop(1, '#04070f');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Subtle Perspective Grid Floor
          ctx.strokeStyle =
            heat > 75
              ? 'rgba(245, 158, 11, 0.16)'
              : activeBoss
              ? 'rgba(16, 185, 129, 0.22)'
              : 'rgba(34, 211, 238, 0.12)';
          ctx.lineWidth = 1;
          for (let x = 0; x <= w; x += 38) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }
          for (let y = 0; y <= h; y += 38) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
          }

          // Outer Sector Shield Ring
          const coreR = Math.min(w, h) * 0.23;
          const sectorRatio = Math.min(
            1,
            saveRef.current.sectorProgress / Math.max(1, stats.sector.sectorGoalFlops)
          );
          const pulse = 1 + Math.sin(t * (cardsActive.overclock > 0 ? 10 : 3.5)) * 0.035;
          const r = coreR * pulse;

          // Glow aura
          const glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.75);
          glow.addColorStop(0, activeBoss ? 'rgba(16, 185, 129, 0.4)' : 'rgba(34, 211, 238, 0.36)');
          glow.addColorStop(0.6, 'rgba(245, 158, 11, 0.12)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 1.75, 0, Math.PI * 2);
          ctx.fill();

          // Progress Ring Track & Sector Fill
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.arc(cx, cy, r + 16, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = sectorRatio >= 1 ? '#f59e0b' : stats.sector.accentHex;
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(cx, cy, r + 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sectorRatio);
          ctx.stroke();

          // Orbiting Autonomous Hero Legion & Sentinel Dots
          const botCount = Math.min(18, Math.max(2, stats.totalUnits));
          for (let i = 0; i < botCount; i++) {
            const ang = t * (0.95 + (i % 3) * 0.22) + (i * Math.PI * 2) / botCount;
            const orbDist = r + 30 + (i % 2) * 10;
            const ox = cx + Math.cos(ang) * orbDist;
            const oy = cy + Math.sin(ang) * orbDist;
            ctx.fillStyle = i % 3 === 0 ? '#f59e0b' : i % 2 === 0 ? '#10b981' : '#22d3ee';
            ctx.beginPath();
            ctx.arc(ox, oy, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Hero-Tech Octagon Reactor Housing
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * 0.28);
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = 'rgba(11, 20, 38, 0.92)';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = cardsActive.overclock > 0 ? '#f59e0b' : '#22d3ee';
          ctx.stroke();

          // Inner Counter-Rotating Ring
          ctx.rotate(-t * 0.65);
          ctx.strokeStyle = activeBoss ? '#10b981' : '#f59e0b';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.66, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          // Reactor Center Text
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `900 ${Math.max(22, Math.floor(r * 0.48))}px sans-serif`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(activeBoss ? '👾' : '⚛️', cx, cy - 8);
          ctx.font = '700 11px monospace';
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(
            activeBoss
              ? isEn
                ? 'STRIKE CORE!'
                : 'ATACĂ NUCLEUL!'
              : `${Math.floor(sectorRatio * 100)}%`,
            cx,
            cy + r * 0.42
          );

          // Dimensional Breach Portals & Neural Synapse Nodes
          for (const orb of breachesRef.current) {
            const ox = orb.rx * w;
            const oy = orb.ry * h;
            const isBreach = orb.kind === 'breach';
            const radius = 20 + Math.sin(t * 7 + orb.id) * 2.5;

            ctx.save();
            ctx.beginPath();
            ctx.arc(ox, oy, radius, 0, Math.PI * 2);
            ctx.fillStyle = isBreach ? 'rgba(16, 185, 129, 0.25)' : 'rgba(250, 204, 21, 0.26)';
            ctx.fill();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = isBreach ? '#10b981' : '#facc15';
            ctx.stroke();

            // Saturation gauge arc
            ctx.beginPath();
            ctx.arc(ox, oy, radius + 5, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * orb.progress) / 100);
            ctx.lineWidth = 3;
            ctx.strokeStyle = isBreach ? '#ef4444' : '#22d3ee';
            ctx.stroke();

            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '700 10px monospace';
            ctx.fillStyle = '#ffffff';
            ctx.fillText(isBreach ? 'PATCH' : 'BOOST', ox, oy);
            ctx.restore();
          }

          // Expanding Shockwaves
          for (let i = ringsRef.current.length - 1; i >= 0; i--) {
            const ring = ringsRef.current[i];
            ring.r += 3.8;
            ring.alpha -= 0.032;
            if (ring.alpha <= 0 || ring.r >= ring.maxR) {
              ringsRef.current.splice(i, 1);
              continue;
            }
            ctx.strokeStyle = ring.color;
            ctx.globalAlpha = Math.max(0, ring.alpha);
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }

          // Floating Numbers
          for (let i = particlesRef.current.length - 1; i >= 0; i--) {
            const p = particlesRef.current[i];
            p.x += p.vx * 0.016;
            p.y += p.vy * 0.016;
            p.alpha -= 0.021;
            if (p.alpha <= 0) {
              particlesRef.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.font = `900 ${Math.round(13 * p.scale)}px monospace`;
            ctx.textAlign = 'center';
            ctx.fillStyle = p.color;
            ctx.fillText(p.text, p.x, p.y);
            ctx.restore();
          }

          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [activeBoss, cardsActive.overclock, gameState, heat, isEn, stats]);

  const activateTechCard = (card: 'overclock' | 'quantum' | 'swarm') => {
    if (cardsCd[card] > 0) return;
    sounds.playFrenzy();
    if (card === 'overclock') {
      setCardsActive((p) => ({ ...p, overclock: 15 }));
      setCardsCd((p) => ({ ...p, overclock: 42 }));
      showToast(isEn ? 'Thermal Overclock x3 active for 15s!' : 'Thermal Overclock x3 activ 15s!');
    } else if (card === 'quantum') {
      setCardsActive((p) => ({ ...p, quantum: 15 }));
      setCardsCd((p) => ({ ...p, quantum: 48 }));
      showToast(isEn ? 'Quantum Tunneling +45% Crit active!' : 'Quantum Tunneling +45% Crit activ!');
    } else {
      setCardsActive((p) => ({ ...p, swarm: 15 }));
      setCardsCd((p) => ({ ...p, swarm: 55 }));
      showToast(isEn ? 'Neural Swarm +200% FPS & Auto-Pulse active!' : 'Neural Swarm +200% Boți activ!');
    }
  };

  const handleBuyUnit = (unitId: string) => {
    const unit = COMPUTE_UNITS.find((u) => u.id === unitId);
    if (!unit) return;
    const owned = save.unitCounts[unitId] || 0;
    const cost = getUnitBulkCost(unit, owned, buyAmount, stats.unitDiscount);
    if (save.flops < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playCorrect();
    setSave((prev) =>
      applySaveProgression({
        ...prev,
        flops: prev.flops - cost,
        unitCounts: { ...prev.unitCounts, [unitId]: (prev.unitCounts[unitId] || 0) + buyAmount },
      })
    );
  };

  const handleUpgradeArmor = (subId: string) => {
    const sub = ARMOR_SUBSYSTEMS.find((s) => s.id === subId);
    if (!sub) return;
    const curLv = save.armorLevels[subId] || 0;
    if (curLv >= sub.maxLevel) return;
    const cost = getArmorUpgradeCost(sub, curLv);
    if (save.shards < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playLevelUp();
    setSave((prev) =>
      applySaveProgression({
        ...prev,
        shards: prev.shards - cost,
        armorLevels: { ...prev.armorLevels, [subId]: curLv + 1 },
      })
    );
  };

  const handleBuyTechNode = (nodeId: string) => {
    const node = CS_TECH_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    const curLv = save.techTreeLevels[nodeId] || 0;
    if (curLv >= node.maxLevel) return;
    const cost = getTechNodeCost(node, curLv);
    if (save.flops < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playCorrect();
    setSave((prev) =>
      applySaveProgression({
        ...prev,
        flops: prev.flops - cost,
        techTreeLevels: { ...prev.techTreeLevels, [nodeId]: curLv + 1 },
      })
    );
  };

  const handleBuyPrestigePerk = (perkId: string) => {
    const perk = PRESTIGE_PERKS.find((p) => p.id === perkId);
    if (!perk) return;
    const curLv = save.prestigePerks[perkId] || 0;
    if (curLv >= perk.maxLevel) return;
    const cost = perk.baseCost + curLv;
    if (save.infinityFragments < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playPowerup();
    setSave((prev) =>
      applySaveProgression({
        ...prev,
        infinityFragments: prev.infinityFragments - cost,
        prestigePerks: { ...prev.prestigePerks, [perkId]: curLv + 1 },
      })
    );
  };

  const handleMultiverseReset = () => {
    if (!stats.prestigeEligible || stats.pendingFragments <= 0) return;
    sounds.playVictory();
    setActiveBoss(null);
    setHeat(0);
    setSave((prev) => {
      const bootLv = prev.prestigePerks.perk_quantum_boot || 0;
      const startFlops = bootLv * 500;
      const resetState: DoomsdayCloudSave = {
        ...createInitialDoomsdaySave(),
        flops: startFlops,
        lifetimeFlops: prev.lifetimeFlops,
        shards: 3 + bootLv,
        infinityFragments: prev.infinityFragments + stats.pendingFragments,
        prestigeCount: prev.prestigeCount + 1,
        highestSectorIdx: prev.highestSectorIdx,
        bossesDefeated: prev.bossesDefeated,
        puzzlesSolved: prev.puzzlesSolved,
        breachesPatched: prev.breachesPatched,
        terminalStrikes: prev.terminalStrikes,
        totalClicks: prev.totalClicks,
        armorLevels: { ...prev.armorLevels },
        prestigePerks: { ...prev.prestigePerks },
        unlockedAchievements: [...prev.unlockedAchievements],
        rankScore: prev.rankScore,
      };
      const progressed = applySaveProgression(resetState);
      void saveDoomsdayProgress(progressed, { forceCloud: true });
      return progressed;
    });
    showToast(
      isEn
        ? `Multiverse Reset complete! +${stats.pendingFragments} Infinity Fragments!`
        : `Multiverse Reset finalizat! +${stats.pendingFragments} Fragmente Infinit!`
    );
  };

  const handleLaunchTerminalStrike = () => {
    if (!activeBoss || activeBoss.terminalDone) return;
    const ch =
      TERMINAL_STRIKE_CHALLENGES[Math.floor(Math.random() * TERMINAL_STRIKE_CHALLENGES.length)];
    setTerminalChallenge(ch);
    sounds.playClick();
  };

  const handleSubmitTerminalOption = (idx: number) => {
    if (!terminalChallenge || !activeBoss) return;
    const isCorrect = idx === terminalChallenge.correctIdx;
    setTerminalChallenge(null);
    if (isCorrect) {
      sounds.playCorrect();
      const megaDmg = Math.max(activeBoss.maxHp * 0.42, stats.clickPower * 16);
      const nextHp = activeBoss.hp - megaDmg;
      setSave((prev) =>
        applySaveProgression({
          ...prev,
          terminalStrikes: prev.terminalStrikes + 1,
        })
      );
      if (nextHp <= 0) {
        handleBossDefeated(activeBoss);
      } else {
        setActiveBoss((prev) => (prev ? { ...prev, hp: nextHp, terminalDone: true } : null));
        showToast(isEn ? 'Terminal Strike 8x CRITICAL HIT!' : 'Contraatac Terminal 8x CRITIC!');
      }
    } else {
      sounds.playWrong();
      setActiveBoss((prev) => (prev ? { ...prev, terminalDone: true } : null));
      showToast(isEn ? 'Invalid command! Keep tapping!' : 'Comandă greșită! Continuă atacul!');
    }
  };

  const currentBinaryValue = binaryBits.reduce(
    (sum, b, idx) => sum + b * Math.pow(2, binaryBits.length - 1 - idx),
    0
  );

  const evalCurrentLogicOut = () => {
    if (!overheatPuzzle || overheatPuzzle.kind !== 'logic') return 0;
    const [a, b, c] = logicInputs;
    const out1 = evalGate(overheatPuzzle.gate1, a, b);
    const out2 = evalGate(overheatPuzzle.gate2, b, c);
    return evalGate(overheatPuzzle.outGate, out1, out2);
  };

  const handleVerifyOverheatPuzzle = () => {
    if (!overheatPuzzle) return;
    const solved =
      overheatPuzzle.kind === 'binary'
        ? currentBinaryValue === overheatPuzzle.targetDecimal
        : evalCurrentLogicOut() === overheatPuzzle.targetOut;

    if (solved) {
      sounds.playCorrect();
      const bonusFlops = Math.max(120, Math.round(stats.clickPower * 18 + stats.effectiveFps * 12));
      const shardGain = 2 + (save.prestigePerks.perk_shard_magnet || 0);
      setOverheatPuzzle(null);
      setHeat(10);
      setSave((prev) =>
        applySaveProgression({
          ...prev,
          flops: prev.flops + bonusFlops,
          lifetimeFlops: prev.lifetimeFlops + bonusFlops,
          sectorProgress: prev.sectorProgress + bonusFlops,
          shards: prev.shards + shardGain,
          puzzlesSolved: prev.puzzlesSolved + 1,
        })
      );
      showToast(
        isEn
          ? `Overheat stabilized! +${formatFlops(bonusFlops)} FLOPS & +${shardGain} Shards!`
          : `Sistem răcit! +${formatFlops(bonusFlops)} FLOPS și +${shardGain} Shards!`
      );
    } else {
      sounds.playWrong();
    }
  };

  // TITLE SCREEN
  if (gameState === 'TITLE_MENU') {
    return (
      <div className="max-w-4xl mx-auto px-0.5 sm:px-6 py-2 sm:py-6">
        <div className="bg-slate-900 border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative h-56 sm:h-72 bg-slate-950 overflow-hidden">
            {bannerImgOk ? (
              <img
                src="/assets/og-doomsday-protocol.jpg"
                alt="Doomsday Protocol Multiverse Core Reactor"
                onError={() => setBannerImgOk(false)}
                className="w-full h-full object-cover object-center opacity-85"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-900 via-emerald-950/60 to-cyan-950/60 flex items-center justify-center">
                <span className="text-7xl">⚛️</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  onBack();
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-950/85 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer backdrop-blur"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-400" />
                <span>{isEn ? 'Back to Arcade' : 'Înapoi la Arcade'}</span>
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                {isEn ? 'Multiverse Cyber-Defense Clicker' : 'Clicker Strategic & Cyber-Defense'}
              </p>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight mt-1">
                Doomsday Protocol: Multiverse Core
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                {isEn
                  ? 'Power up the Quantum Core Reactor, deploy Autonomous Bots & 6G Cloud clusters, close Multiverse Firewall breaches, defeat 60-second Doomsday Bosses using real Linux terminal commands, and unlock Infinity Fragments.'
                  : 'Alimentează Reactorul Cuantic, extinde flota de Boți și Cloud 6G, închide breșele dimensionale din Firewall, înfrânge Boșii Doomsday Virus din 60 în 60s cu comenzi Linux și deblochează Fragmente Infinit.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="font-bold text-cyan-300 mb-1">
                  {isEn ? '1. Compute & Firewall' : '1. Reactor & Firewall'}
                </div>
                <p className="text-slate-400">
                  {isEn
                    ? 'Mine FLOPS, upgrade 10 Hardware/Bot/Cloud tiers and click breaches before 100%.'
                    : 'Generează FLOPS, crește 10 unități Hardware/Boți/Cloud și închide breșele pe hartă.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="font-bold text-emerald-300 mb-1">
                  {isEn ? '2. Bosses & Terminal' : '2. Boși & Terminal Linux'}
                </div>
                <p className="text-slate-400">
                  {isEn
                    ? 'Stop Doomsday Viruses every 60s with QTE strikes and real Linux security commands.'
                    : 'Neutralizează Boșii cu atacuri QTE și comenzi reale kill -9 / iptables / sha256sum.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="font-bold text-amber-300 mb-1">
                  {isEn ? '3. Fair Ranked Score' : '3. Punctaj Echitabil (3.000 XP)'}
                </div>
                <p className="text-slate-400">
                  {isEn
                    ? 'FLOPS scale to trillions inside the game while ArkyEdu Leaderboard XP stays balanced.'
                    : 'FLOPS cresc la trilioane în joc, dar scorul de clasament rămâne corect și salvat în Cloud.'}
                </p>
              </div>
            </div>

            {initialData.hasPrevious && (
              <div className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-500/35 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                <span className="text-emerald-200 font-semibold">
                  {isEn
                    ? `Saved Sector ${save.currentSectorIdx + 1} · Rank Score: ${save.rankScore.toLocaleString()} pts`
                    : `Progres salvat în Sectorul ${save.currentSectorIdx + 1} · Scor Rang: ${save.rankScore.toLocaleString()} pct`}
                </span>
                <span className="font-mono text-amber-300">
                  {save.infinityFragments} {isEn ? 'Infinity Fragments' : 'Fragmente Infinit'}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  sounds.playPowerup();
                  setGameState('PLAYING');
                }}
                className="min-h-[48px] px-7 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-emerald-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/25 cursor-pointer flex items-center gap-2 transition active:scale-95"
              >
                <Zap className="w-5 h-5" />
                <span>
                  {initialData.hasPrevious
                    ? isEn
                      ? 'Resume Multiverse Core'
                      : 'Continuă Reactorul'
                    : isEn
                    ? 'Initialize Quantum Reactor'
                    : 'Pornește Reactorul Cuantic'}
                </span>
              </button>

              <span className="text-xs text-slate-400 font-mono">
                {studentAvatar || '🎓'} {studentName || (isEn ? 'Guest Engineer' : 'Inginer Invitat')}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const sectorRatioPct = Math.min(
    100,
    Math.floor((save.sectorProgress / Math.max(1, stats.sector.sectorGoalFlops)) * 100)
  );
  const canEngageSectorBoss = !activeBoss && sectorRatioPct >= 100;

  return (
    <div className="max-w-7xl mx-auto px-0.5 sm:px-4 pb-10 space-y-3">
      {/* Top Command Bar */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-2.5 sm:p-3.5 flex flex-wrap items-center justify-between gap-2.5 shadow-xl">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              void saveDoomsdayProgress(saveRef.current, { forceCloud: true });
              onBack();
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>{isEn ? 'Arcade' : 'Arcade'}</span>
          </button>

          <div>
            <h2 className="text-sm sm:text-base font-black text-white font-heading leading-tight">
              Doomsday Protocol
            </h2>
            <p className="text-[11px] font-mono text-cyan-300 truncate max-w-[200px] sm:max-w-none">
              {isEn ? stats.sector.nameEn : stats.sector.nameRo}
            </p>
          </div>
        </div>

        {/* Key Numeric Metrics (tabular-nums) */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 tabular-nums text-xs">
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">FLOPS</div>
            <div className="text-base sm:text-lg font-black text-cyan-300 font-mono">
              {formatFlops(save.flops)}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">
              {isEn ? 'Per Second' : 'Pe Secundă'}
            </div>
            <div className="text-sm sm:text-base font-bold text-emerald-300 font-mono">
              +{formatFlops(stats.effectiveFps)}/s
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">Shards</div>
            <div className="text-sm sm:text-base font-bold text-amber-300 font-mono">
              💎 {save.shards}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">
              {isEn ? 'Rank XP' : 'Scor Rang'}
            </div>
            <div className="text-sm sm:text-base font-bold text-white font-mono">
              <Trophy className="w-3.5 h-3.5 inline text-amber-400 mr-1" />
              {save.rankScore.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {activeStudent && (
            <button
              type="button"
              onClick={handleManualCloudSave}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              title={isEn ? 'Save to Student Cloud Account' : 'Salvează în Contul de Elev'}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {cloudSavedFlash ? (isEn ? 'Saved!' : 'Salvat!') : isEn ? 'Cloud Save' : 'Salvare Cloud'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              const next = sounds.toggle();
              setSoundEnabled(next);
            }}
            aria-label={isEn ? 'Toggle Sound' : 'Comută Sunetul'}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>
        </div>
      </div>

      {/* Offline Claim Strip */}
      {initialData.offlineFlops > 0 && !offlineClaimed && (
        <div className="bg-cyan-950/60 border border-cyan-500/40 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-cyan-100 font-semibold tabular-nums">
            {isEn
              ? `Offline Autonomous Compute recovered +${formatFlops(initialData.offlineFlops)} FLOPS (${Math.floor(initialData.offlineSeconds / 60)}m idle).`
              : `Rețeaua autonomă a produs offline +${formatFlops(initialData.offlineFlops)} FLOPS (${Math.floor(initialData.offlineSeconds / 60)}m).`}
          </span>
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setOfflineClaimed(true);
            }}
            className="px-3 py-1 rounded-lg bg-cyan-500 text-slate-950 font-bold cursor-pointer"
          >
            {isEn ? 'Acknowledge' : 'Confirmă'}
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="bg-slate-900 border border-amber-400/60 text-amber-200 rounded-xl px-4 py-2 text-xs font-bold flex items-center gap-2 shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
        {/* LEFT COLUMN (7 cols): Interactive Reactor Canvas + Boss Bar + Tech Cards */}
        <div className="lg:col-span-7 space-y-3">
          {/* Boss Battle Banner OR Sector Charge Strip */}
          {activeBoss ? (
            <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900 to-rose-950/80 border-2 border-emerald-400/70 rounded-2xl p-3.5 shadow-xl space-y-2.5 tabular-nums">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                    {isEn ? 'DOOMSDAY PROTOCOL BOSS ACTIVE' : 'BOSS DOOMSDAY PROTOCOL ACTIV'}
                  </div>
                  <div className="text-base sm:text-lg font-black text-white font-heading">
                    👾 {isEn ? activeBoss.nameEn : activeBoss.nameRo}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-amber-300">
                    ⏱️ {activeBoss.timer.toFixed(1)}s
                  </span>
                  {!activeBoss.terminalDone && (
                    <button
                      type="button"
                      onClick={handleLaunchTerminalStrike}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer shadow"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Terminal Strike (8x DMG)' : 'Atac Terminal (8x)'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden border border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all duration-100"
                  style={{ width: `${Math.max(0, Math.min(100, (activeBoss.hp / activeBoss.maxHp) * 100))}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-200">
                  HP: {formatFlops(activeBoss.hp)} / {formatFlops(activeBoss.maxHp)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const keys: Array<'F' | 'J' | 'K'> = ['F', 'J', 'K'];
                    setActiveBoss((prev) =>
                      prev ? { ...prev, qteKey: keys[Math.floor(Math.random() * keys.length)] } : null
                    );
                    triggerCoreTap(undefined, undefined, false, 3.2);
                    sounds.playLaser();
                  }}
                  className="min-h-[36px] px-3 py-1 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs cursor-pointer"
                >
                  {isEn ? `QTE Strike [${activeBoss.qteKey}] (3.2x)` : `Lovitură QTE [${activeBoss.qteKey}] (3.2x)`}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 tabular-nums">
              <div className="flex-1 min-w-[180px]">
                <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-1">
                  <span>
                    {isEn ? 'Sector Encryption Target' : 'Progres Sector Curent'}: {sectorRatioPct}%
                  </span>
                  <span className="text-amber-300">
                    {isEn ? 'Next Virus Boss:' : 'Boss în:'} {Math.ceil(bossCountdown)}s
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-150"
                    style={{ width: `${sectorRatioPct}%` }}
                  />
                </div>
              </div>
              {canEngageSectorBoss && (
                <button
                  type="button"
                  onClick={() => spawnBoss(true)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer shadow"
                >
                  {isEn ? 'Challenge Sector Boss' : 'Înfruntă Boss Sector'}
                </button>
              )}
            </div>
          )}

          {/* Reactor Canvas Stage */}
          <div className="relative h-[300px] sm:h-[370px] bg-slate-950 border-2 border-slate-800 rounded-3xl overflow-hidden shadow-2xl select-none">
            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                triggerCoreTap(e.clientX, e.clientY);
              }}
              className="w-full h-full block cursor-pointer touch-manipulation"
            />

            {/* Minimal Non-Intrusive Canvas Corner Telemetry */}
            <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1 text-[11px] font-mono tabular-nums">
              <div className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700/80 text-slate-200">
                {isEn ? 'Click:' : 'Click:'} +{formatFlops(stats.clickPower)} FLOPS
                {combo > 1.05 ? ` · ${combo.toFixed(1)}x` : ''}
              </div>
              {throttleTimer > 0 && (
                <div className="px-2.5 py-1 rounded-lg bg-rose-950/90 border border-rose-500/60 text-rose-200 font-bold">
                  THROTTLE -30% ({Math.ceil(throttleTimer)}s)
                </div>
              )}
            </div>

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 text-[11px] font-mono tabular-nums">
              <div className="flex-1 max-w-[200px] bg-slate-950/80 border border-slate-800 rounded-lg px-2.5 py-1.5">
                <div className="flex justify-between text-[10px] mb-1">
                  <span className={heat >= 75 ? 'text-amber-300 font-bold' : 'text-slate-300'}>
                    <Flame className="w-3 h-3 inline mr-1" />
                    {isEn ? 'Reactor Heat' : 'Temperatură'}
                  </span>
                  <span className="text-white">{Math.floor(heat)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${heat >= 75 ? 'bg-amber-400' : 'bg-cyan-400'}`}
                    style={{ width: `${Math.min(100, heat)}%` }}
                  />
                </div>
              </div>

              <div className="px-2.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                {isEn ? 'Click Core / Space · Tap PATCH Orbs' : 'Click Nucleu / Space · Apasă PATCH'}
              </div>
            </div>
          </div>

          {/* Tactical Tech Cards Bar + Emergency Cooling Scan */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
            <button
              type="button"
              onClick={() => activateTechCard('overclock')}
              disabled={cardsCd.overclock > 0}
              className={`min-h-[52px] p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                cardsActive.overclock > 0
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : cardsCd.overclock > 0
                  ? 'bg-slate-900/60 border-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-900 border-slate-700 hover:border-amber-400 text-white'
              }`}
            >
              <div className="text-xs font-black">[1] Overclock x3</div>
              <div className="text-[10px] font-mono mt-0.5">
                {cardsActive.overclock > 0
                  ? `${Math.ceil(cardsActive.overclock)}s active`
                  : cardsCd.overclock > 0
                  ? `${Math.ceil(cardsCd.overclock)}s cd`
                  : '15s Surge'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => activateTechCard('quantum')}
              disabled={cardsCd.quantum > 0}
              className={`min-h-[52px] p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                cardsActive.quantum > 0
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : cardsCd.quantum > 0
                  ? 'bg-slate-900/60 border-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-900 border-slate-700 hover:border-cyan-400 text-white'
              }`}
            >
              <div className="text-xs font-black">[2] Quantum Crit</div>
              <div className="text-[10px] font-mono mt-0.5">
                {cardsActive.quantum > 0
                  ? `${Math.ceil(cardsActive.quantum)}s active`
                  : cardsCd.quantum > 0
                  ? `${Math.ceil(cardsCd.quantum)}s cd`
                  : '+45% Crit'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => activateTechCard('swarm')}
              disabled={cardsCd.swarm > 0}
              className={`min-h-[52px] p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                cardsActive.swarm > 0
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : cardsCd.swarm > 0
                  ? 'bg-slate-900/60 border-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-900 border-slate-700 hover:border-emerald-400 text-white'
              }`}
            >
              <div className="text-xs font-black">[3] Neural Boost</div>
              <div className="text-[10px] font-mono mt-0.5">
                {cardsActive.swarm > 0
                  ? `${Math.ceil(cardsActive.swarm)}s active`
                  : cardsCd.swarm > 0
                  ? `${Math.ceil(cardsCd.swarm)}s cd`
                  : '+200% Bots'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!overheatPuzzle) launchOverheatPuzzle();
              }}
              className="min-h-[52px] p-2.5 rounded-2xl bg-slate-900 border border-emerald-500/50 hover:border-emerald-400 text-left text-emerald-200 transition cursor-pointer"
            >
              <div className="text-xs font-black">
                {isEn ? 'Binary / Logic Scan' : 'Puzzle Binar / Logic'}
              </div>
              <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                {isEn ? 'Earn +2 Shards & Cool' : '+2 Shards & Răcire'}
              </div>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Modular Infrastructure, Armor & Tech Tree, Multiverse Reset */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-3.5 sm:p-4 shadow-xl space-y-3">
          {/* Sub-navigation Tabs */}
          <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setDockTab('compute');
              }}
              className={`min-h-[42px] px-2 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                dockTab === 'compute' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'Compute' : 'Hardware'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setDockTab('armor');
              }}
              className={`min-h-[42px] px-2 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                dockTab === 'armor' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'Armor & CS' : 'Armură & TIC'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setDockTab('multiverse');
              }}
              className={`min-h-[42px] px-2 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                dockTab === 'multiverse' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'Multiverse' : 'Multivers'}</span>
            </button>
          </div>

          {/* TAB 1: COMPUTE UNITS (3 Tiers) */}
          {dockTab === 'compute' && (
            <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              <div className="flex items-center justify-between text-xs px-1">
                <span className="text-slate-400 font-semibold">
                  {isEn ? 'Infrastructure Purchase Quantity' : 'Cantitate cumpărare unități'}
                </span>
                <div className="flex gap-1">
                  {([1, 10] as const).map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setBuyAmount(qty)}
                      className={`px-2.5 py-1 rounded-lg font-mono font-bold text-xs cursor-pointer ${
                        buyAmount === qty ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {qty}x
                    </button>
                  ))}
                </div>
              </div>

              {COMPUTE_UNITS.map((unit) => {
                const owned = save.unitCounts[unit.id] || 0;
                const locked = save.highestSectorIdx + 1 < unit.unlockSector;
                const cost = getUnitBulkCost(unit, owned, buyAmount, stats.unitDiscount);
                const canAfford = !locked && save.flops >= cost;
                const tierLabel =
                  unit.tier === 'hardware'
                    ? 'Tier 1 Hardware'
                    : unit.tier === 'automation'
                    ? 'Tier 2 Auto-Bot'
                    : 'Tier 3 Cloud';

                return (
                  <div
                    key={unit.id}
                    className={`p-3 rounded-2xl border transition flex items-center justify-between gap-2.5 tabular-nums ${
                      locked
                        ? 'bg-slate-950/40 border-slate-800/60 opacity-60'
                        : 'bg-slate-950/90 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl shrink-0">{unit.icon}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-black text-white truncate">
                            {isEn ? unit.nameEn : unit.nameRo}{' '}
                            <span className="text-cyan-300 font-mono">x{owned}</span>
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            {tierLabel} · +{formatFlops(unit.baseFps * getUnitMilestoneMult(owned))}/s
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {locked
                          ? isEn
                            ? `Unlocks in Sector ${unit.unlockSector}`
                            : `Se deblochează în Sectorul ${unit.unlockSector}`
                          : isEn
                          ? unit.descEn
                          : unit.descRo}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => handleBuyUnit(unit.id)}
                      className={`min-h-[44px] px-3 py-1.5 rounded-xl font-mono font-bold text-xs shrink-0 transition cursor-pointer ${
                        canAfford
                          ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {formatFlops(cost)}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: HERO ARMOR SUBSYSTEMS & CS TECH TREE */}
          {dockTab === 'armor' && (
            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              <div className="text-xs font-bold text-amber-300 px-1">
                {isEn ? 'Armor Modules (Upgrade with Infinity Shards)' : 'Module Armură Hero-Tech (cu Shards 💎)'}
              </div>

              <div className="space-y-2">
                {ARMOR_SUBSYSTEMS.map((sub) => {
                  const lv = save.armorLevels[sub.id] || 0;
                  const maxed = lv >= sub.maxLevel;
                  const cost = getArmorUpgradeCost(sub, lv);
                  const canAfford = !maxed && save.shards >= cost;
                  return (
                    <div
                      key={sub.id}
                      className="p-3 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-2.5 tabular-nums"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-white">
                          {sub.icon} {isEn ? sub.nameEn : sub.nameRo}{' '}
                          <span className="font-mono text-amber-300">Lv.{lv}/{sub.maxLevel}</span>
                        </div>
                        <div className="text-[10px] font-mono text-cyan-300 mt-0.5">
                          {isEn ? sub.csConceptEn : sub.csConceptRo}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {isEn ? sub.effectSummaryEn : sub.effectSummaryRo}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleUpgradeArmor(sub.id)}
                        className={`min-h-[42px] px-3 py-1.5 rounded-xl font-mono font-bold text-xs shrink-0 cursor-pointer ${
                          maxed
                            ? 'bg-emerald-950 text-emerald-300'
                            : canAfford
                            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {maxed ? 'MAX' : `💎 ${cost}`}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs font-bold text-cyan-300 px-1 pt-2 border-t border-slate-800">
                {isEn ? 'Computer Science Tech Tree (Upgrade with FLOPS)' : 'Arbore Tehnologic TIC (Upgrade cu FLOPS)'}
              </div>

              <div className="space-y-2">
                {CS_TECH_NODES.map((node) => {
                  const lv = save.techTreeLevels[node.id] || 0;
                  const maxed = lv >= node.maxLevel;
                  const cost = getTechNodeCost(node, lv);
                  const canAfford = !maxed && save.flops >= cost;
                  return (
                    <div
                      key={node.id}
                      className="p-3 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-2.5 tabular-nums"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-white">
                          {node.icon} {isEn ? node.nameEn : node.nameRo}{' '}
                          <span className="font-mono text-cyan-300">Lv.{lv}/{node.maxLevel}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {isEn ? node.descEn : node.descRo}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyTechNode(node.id)}
                        className={`min-h-[42px] px-3 py-1.5 rounded-xl font-mono font-bold text-xs shrink-0 cursor-pointer ${
                          maxed
                            ? 'bg-emerald-950 text-emerald-300'
                            : canAfford
                            ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {maxed ? 'MAX' : formatFlops(cost)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: MULTIVERSE RESET PRESTIGE & ACHIEVEMENTS */}
          {dockTab === 'multiverse' && (
            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-950/70 to-slate-950 border border-emerald-500/40 space-y-2 tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-white">
                    {isEn ? 'Multiverse Reset (Prestige)' : 'Multiverse Reset (Prestige)'}
                  </span>
                  <span className="font-mono text-xs text-emerald-300 font-bold">
                    ✨ {save.infinityFragments} {isEn ? 'Fragments' : 'Fragmente'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isEn
                    ? 'Unlock Sector 5 or reach 2.5M lifetime FLOPS to reset compute hardware and claim permanent Infinity Fragments (+25% FLOPS each, keeping Armor & Rank XP).'
                    : 'Atinge Sectorul 5 sau 2.5M FLOPS totali ca să resetezi hardware-ul pentru Fragmente Infinit permanente (+25% FLOPS fiecare, păstrând Armura și Scorul Rang).'}
                </p>
                <button
                  type="button"
                  disabled={!stats.prestigeEligible}
                  onClick={handleMultiverseReset}
                  className={`w-full min-h-[44px] py-2.5 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 cursor-pointer ${
                    stats.prestigeEligible
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>
                    {stats.prestigeEligible
                      ? isEn
                        ? `Trigger Multiverse Reset (+${stats.pendingFragments} Fragments)`
                        : `Activează Multiverse Reset (+${stats.pendingFragments} Fragmente)`
                      : isEn
                      ? 'Requires Sector 5 or 2.5M Lifetime FLOPS'
                      : 'Necesită Sector 5 sau 2.5M FLOPS Totali'}
                  </span>
                </button>
              </div>

              <div className="text-xs font-bold text-emerald-300 px-1">
                {isEn ? 'Permanent Infinity Perks' : 'Perk-uri Permanente Infinit'}
              </div>
              <div className="space-y-2">
                {PRESTIGE_PERKS.map((perk) => {
                  const lv = save.prestigePerks[perk.id] || 0;
                  const maxed = lv >= perk.maxLevel;
                  const cost = perk.baseCost + lv;
                  const canAfford = !maxed && save.infinityFragments >= cost;
                  return (
                    <div
                      key={perk.id}
                      className="p-3 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-2 tabular-nums"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-white">
                          {perk.icon} {isEn ? perk.nameEn : perk.nameRo}{' '}
                          <span className="font-mono text-emerald-300">Lv.{lv}/{perk.maxLevel}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {isEn ? perk.descEn : perk.descRo}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyPrestigePerk(perk.id)}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl font-mono font-bold text-xs shrink-0 cursor-pointer ${
                          maxed
                            ? 'bg-emerald-950 text-emerald-300'
                            : canAfford
                            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {maxed ? 'MAX' : `✨ ${cost}`}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs font-bold text-amber-300 px-1 pt-2 border-t border-slate-800">
                <Award className="w-3.5 h-3.5 inline mr-1" />
                {isEn
                  ? `Achievements (${save.unlockedAchievements.length}/${DOOMSDAY_ACHIEVEMENTS.length})`
                  : `Realizări (${save.unlockedAchievements.length}/${DOOMSDAY_ACHIEVEMENTS.length})`}
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {DOOMSDAY_ACHIEVEMENTS.map((ach) => {
                  const done = save.unlockedAchievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                        done
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-bold truncate">
                          {ach.icon} {isEn ? ach.nameEn : ach.nameRo} (+{ach.bonusPct}%)
                        </div>
                        <div className="text-[10px] opacity-80 truncate">
                          {isEn ? ach.descEn : ach.descRo}
                        </div>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* OVERHEAT / DDoS BINARY OR LOGIC GATE MODAL */}
      {overheatPuzzle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-slate-900 border-2 border-amber-400/70 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4 tabular-nums">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase text-amber-300">
                  {overheatPuzzle.kind === 'binary'
                    ? isEn
                      ? 'SYSTEM OVERHEAT · BINARY DECODER'
                      : 'SYSTEM OVERHEAT · DECODOR BINAR'
                    : isEn
                    ? 'DDoS SURGE · BOOLEAN LOGIC CIRCUIT'
                    : 'ATAC DDoS · CIRCUIT PORȚI LOGICE'}
                </div>
                <h3 className="text-lg font-black text-white font-heading">
                  {overheatPuzzle.kind === 'binary'
                    ? isEn
                      ? `Match Port Number ${overheatPuzzle.targetDecimal}`
                      : `Setează Portul Binar pentru ${overheatPuzzle.targetDecimal}`
                    : isEn
                    ? `Make Output OUT = ${overheatPuzzle.targetOut}`
                    : `Obține Ieșirea OUT = ${overheatPuzzle.targetOut}`}
                </h3>
              </div>
              <span className="font-mono text-sm font-black text-rose-400">
                ⏱️ {Math.ceil(puzzleTimer)}s
              </span>
            </div>

            {overheatPuzzle.kind === 'binary' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-5 gap-2">
                  {binaryBits.map((bit, idx) => {
                    const weight = Math.pow(2, binaryBits.length - 1 - idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          sounds.playClick();
                          setBinaryBits((prev) => prev.map((v, i) => (i === idx ? (v ? 0 : 1) : v)));
                        }}
                        className={`min-h-[64px] rounded-2xl border-2 flex flex-col items-center justify-center cursor-pointer transition ${
                          bit === 1
                            ? 'bg-cyan-500 border-cyan-300 text-slate-950 font-black'
                            : 'bg-slate-950 border-slate-700 text-slate-300'
                        }`}
                      >
                        <span className="text-[10px] font-mono opacity-80">{weight}</span>
                        <span className="text-xl font-mono font-black">{bit}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="text-center text-xs font-mono text-slate-300">
                  {isEn ? 'Current Binary Sum:' : 'Valoare Zecimală Curentă:'}{' '}
                  <strong className="text-cyan-300 text-sm">{currentBinaryValue}</strong> /{' '}
                  <strong className="text-amber-300 text-sm">{overheatPuzzle.targetDecimal}</strong>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
                  <div className="flex justify-around text-slate-300">
                    <span>
                      ({overheatPuzzle.gate1}: A={logicInputs[0]}, B={logicInputs[1]}) →{' '}
                      <strong className="text-cyan-300">
                        {evalGate(overheatPuzzle.gate1, logicInputs[0], logicInputs[1])}
                      </strong>
                    </span>
                    <span>
                      ({overheatPuzzle.gate2}: B={logicInputs[1]}, C={logicInputs[2]}) →{' '}
                      <strong className="text-cyan-300">
                        {evalGate(overheatPuzzle.gate2, logicInputs[1], logicInputs[2])}
                      </strong>
                    </span>
                  </div>
                  <div className="text-center text-sm font-black pt-1 border-t border-slate-800">
                    {overheatPuzzle.outGate} ⇒ OUT ={' '}
                    <span className={evalCurrentLogicOut() === 1 ? 'text-emerald-400' : 'text-rose-400'}>
                      {evalCurrentLogicOut()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(['A', 'B', 'C'] as const).map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setLogicInputs((prev) => {
                          const next = [...prev] as [0 | 1, 0 | 1, 0 | 1];
                          next[idx] = next[idx] ? 0 : 1;
                          return next;
                        });
                      }}
                      className={`min-h-[52px] rounded-xl border-2 font-mono font-black text-sm cursor-pointer ${
                        logicInputs[idx] === 1
                          ? 'bg-emerald-500 border-emerald-300 text-slate-950'
                          : 'bg-slate-950 border-slate-700 text-slate-300'
                      }`}
                    >
                      {label} = {logicInputs[idx]}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 text-center">
                  {isEn ? overheatPuzzle.hintEn : overheatPuzzle.hintRo}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleVerifyOverheatPuzzle}
              className="w-full min-h-[46px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm cursor-pointer"
            >
              {isEn ? 'Verify & Stabilize Reactor' : 'Verifică & Răcește Reactorul'}
            </button>
          </div>
        </div>
      )}

      {/* BOSS TERMINAL COUNTER-STRIKE MODAL */}
      {terminalChallenge && activeBoss && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-slate-900 border-2 border-emerald-400/70 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-mono font-bold uppercase">
              <Terminal className="w-4 h-4" />
              <span>{terminalChallenge.threatType} · LINUX COUNTER-STRIKE</span>
            </div>
            <p className="text-sm font-bold text-white leading-relaxed">
              {isEn ? terminalChallenge.symptomEn : terminalChallenge.symptomRo}
            </p>
            <div className="space-y-2">
              {terminalChallenge.options.map((opt, idx) => (
                <button
                  key={opt.cmd}
                  type="button"
                  onClick={() => handleSubmitTerminalOption(idx)}
                  className="w-full p-3.5 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400 text-left cursor-pointer transition"
                >
                  <div className="font-mono text-xs sm:text-sm font-bold text-emerald-300">
                    $ {opt.cmd}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {isEn ? opt.descEn : opt.descRo}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
