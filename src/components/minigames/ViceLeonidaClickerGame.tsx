import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Cpu,
  Lock,
  Shield,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Zap,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { sounds } from '../../utils/audio';
import { ViceClickerCloudSave } from '../../types';
import {
  getActiveStudent,
  loadBestViceClickerSave,
  saveViceClickerProgress,
  updateStudentArcadeScore,
} from '../../lib/studentAuthService';
import {
  BOTNET_RIGS,
  CLICK_TECH_UPGRADES,
  CLICKER_ACHIEVEMENTS,
  CREW_OPERATIVES,
  PRESTIGE_PERKS,
  SYNDICATE_DISTRICTS,
  TECH_VEHICLES,
  VICE_HEIST_CHALLENGES,
  TechHeistQuestion,
  computeViceClickerRankScore,
  createInitialViceClickerSave,
  formatCompactNumber,
  formatViceCash,
  getClickTechCost,
  getCrewShardCost,
  getMaxAffordableRigCount,
  getRigBulkCost,
  getRigMilestoneMultiplier,
} from '../../data/viceLeonidaClickerData';

export interface ViceLeonidaClickerGameProps {
  onBack: () => void;
  studentName?: string;
  studentAvatar?: string;
  onSaveScore?: (score: number) => void;
}

type ShopTab = 'rigs' | 'gear' | 'crew' | 'districts' | 'prestige';
type BuyMode = 1 | 10 | 'MAX';

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  color: string;
  alpha: number;
  scale: number;
}

interface PulseRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
  alpha: number;
}

interface ActiveModal {
  type: 'heist' | 'vcpd' | 'offline' | 'prestige' | 'help';
  question?: TechHeistQuestion;
  binaryTarget?: number;
  binaryBits?: number[];
  offlineEarned?: number;
  offlineSeconds?: number;
  feedback?: { ok: boolean; text: string } | null;
}

const ABILITY_BASE_COOLDOWNS = {
  emp: 22,
  swarm: 35,
  vpn: 32,
  quantum: 48,
};

export const ViceLeonidaClickerGame: React.FC<ViceLeonidaClickerGameProps> = ({
  onBack,
  studentName,
  studentAvatar,
  onSaveScore,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const activeStudent = getActiveStudent();
  const isLoggedIn = Boolean(activeStudent?.id);

  // Core Persistent Save State
  const [save, setSave] = useState<ViceClickerCloudSave>(() => {
    const loaded = loadBestViceClickerSave();
    return loaded ? { ...createInitialViceClickerSave(), ...loaded } : createInitialViceClickerSave();
  });

  // Live Transient Gameplay State
  const [activeTab, setActiveTab] = useState<ShopTab>('rigs');
  const [buyMode, setBuyMode] = useState<BuyMode>(1);
  const [soundOn, setSoundOn] = useState<boolean>(() => sounds.enabled);
  const [combo, setCombo] = useState<number>(1.0);
  const [overdriveCharge, setOverdriveCharge] = useState<number>(0); // 0..100
  const [overdriveTimer, setOverdriveTimer] = useState<number>(0); // seconds remaining
  const [heat, setHeat] = useState<number>(0); // 0..100
  const [vcpdAlertTimer, setVcpdAlertTimer] = useState<number>(0); // 0 = inactive, >0 = countdown to solve
  const [vcpdThrottleTimer, setVcpdThrottleTimer] = useState<number>(0); // penalty countdown
  const [swarmTimer, setSwarmTimer] = useState<number>(0);
  const [vpnTimer, setVpnTimer] = useState<number>(0);
  const [cooldowns, setCooldowns] = useState({ emp: 0, swarm: 0, vpn: 0, quantum: 0 });
  const [modal, setModal] = useState<ActiveModal | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [cloudStatus, setCloudStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const saveRef = useRef<ViceClickerCloudSave>(save);
  saveRef.current = save;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<FloatingParticle[]>([]);
  const ringsRef = useRef<PulseRing[]>([]);
  const comboDecayRef = useRef<number>(0);
  const lastClickTimeRef = useRef<number>(0);
  const autoCritTickRef = useRef<number>(0);
  const swarmClickAccumRef = useRef<number>(0);
  const vcpdCooldownRef = useRef<number>(12);
  const lastSyncedRankRef = useRef<number>(save.rankScore || 0);
  const cloudStatusTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (cloudStatusTimerRef.current) clearTimeout(cloudStatusTimerRef.current);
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

  // Derived Multipliers & Stats
  const stats = useMemo(() => {
    const district = SYNDICATE_DISTRICTS[Math.min(SYNDICATE_DISTRICTS.length - 1, Math.max(0, save.currentLevelIdx))];

    const prestigeBonusMult = 1 + (save.reputationTokens || 0) * 0.18;
    const achBonusPct = CLICKER_ACHIEVEMENTS.reduce((sum, a) => {
      return save.unlockedAchievements.includes(a.id) ? sum + a.globalBonusPct : sum;
    }, 0);
    const achMult = 1 + achBonusPct;

    const luciaLv = save.crewLevels.lucia || 0;
    const jasonLv = save.crewLevels.jason || 0;
    const calLv = save.crewLevels.cal_hampton || 0;
    const boobieLv = save.crewLevels.boobie_ike || 0;
    const drequanLv = save.crewLevels.drequan || 0;
    const raulLv = save.crewLevels.raul_bautista || 0;

    let vehicleDpsBonus = 0;
    let vehicleClickBonus = 0;
    let vehicleOfflineBonus = 0;
    for (const v of TECH_VEHICLES) {
      if (save.vehicleOwnedIds.includes(v.id)) {
        vehicleDpsBonus += v.dpsMultBonus;
        vehicleClickBonus += v.clickMultBonus;
        vehicleOfflineBonus += v.offlineBonus;
      }
    }

    const discountPct = Math.min(0.35, (save.prestigePerks.prestige_discount || 0) * 0.06);
    const cooldownScale = Math.max(0.55, 1 - (save.prestigePerks.cooldown_master || 0) * 0.1 - calLv * 0.025);
    const shardBonusMult = 1 + (save.prestigePerks.shard_magnet || 0) * 0.25;
    const offlineEfficiency = Math.min(
      0.85,
      0.35 + (save.prestigePerks.cloud_daemons || 0) * 0.08 + boobieLv * 0.04 + vehicleOfflineBonus
    );

    // Base Botnet DPS
    let rawDps = 0;
    let totalRigsCount = 0;
    for (const rig of BOTNET_RIGS) {
      const count = save.rigCounts[rig.id] || 0;
      totalRigsCount += count;
      if (count > 0) {
        rawDps += count * rig.baseDps * getRigMilestoneMultiplier(count);
      }
    }
    const jasonDpsMult = 1 + jasonLv * 0.28;
    const boobieCashMult = 1 + boobieLv * 0.20;
    const globalDpsMult = prestigeBonusMult * achMult * jasonDpsMult * (1 + vehicleDpsBonus);
    const baseDps = rawDps * globalDpsMult;

    // Click Power + Crit
    let flatClick = 5;
    let pctClick = 0;
    let critChance = 0.06;
    let critMult = 2.5 + luciaLv * 0.35;
    let heatControl = 0;
    for (const tech of CLICK_TECH_UPGRADES) {
      const lv = save.clickTechLevels[tech.id] || 0;
      if (lv > 0) {
        flatClick += tech.clickFlat * lv;
        pctClick += tech.clickPct * lv;
        critChance += tech.critChanceBonus * lv;
        critMult += tech.critMultBonus * lv;
        heatControl += tech.heatControlBonus * lv;
      }
    }
    const neuralLv = save.clickTechLevels.neural_pointer || 0;
    const dpsToClickSynergy = baseDps * (neuralLv * 0.015);
    const rawClickPower =
      (flatClick * (1 + pctClick) + dpsToClickSynergy) *
      prestigeBonusMult *
      achMult *
      (1 + raulLv * 0.18 + vehicleClickBonus);

    const wantedStars = Math.min(5, Math.floor(heat / 20));
    const heatBonusTable = [1.0, 1.15, 1.32, 1.55, 1.88, 2.35];
    const heatMult = heatBonusTable[wantedStars] || 1;
    const overdriveMult = overdriveTimer > 0 ? 3.0 : 1.0;
    const swarmMult = swarmTimer > 0 ? 4.0 : 1.0;
    const throttleMult = vcpdThrottleTimer > 0 ? 0.75 : 1.0;

    const effectiveDps =
      baseDps * district.cashMultiplier * boobieCashMult * heatMult * overdriveMult * swarmMult * throttleMult;
    const effectiveClickCash =
      rawClickPower * district.cashMultiplier * boobieCashMult * heatMult * overdriveMult * combo;
    const vaultDamagePerClick = rawClickPower * (1 + luciaLv * 0.25) * overdriveMult * combo;
    const vaultDamagePerSec = baseDps * (1 + luciaLv * 0.15) * overdriveMult * swarmMult;

    // Prestige Token Projection
    const potentialTokens = Math.max(
      0,
      Math.floor(Math.sqrt(Math.max(0, save.lifetimeCash) / 140000)) +
        save.highestLevelIdx -
        (save.reputationTokens || 0)
    );

    return {
      district,
      prestigeBonusMult,
      achMult,
      totalRigsCount,
      discountPct,
      cooldownScale,
      shardBonusMult,
      offlineEfficiency,
      baseDps,
      effectiveDps,
      effectiveClickCash,
      vaultDamagePerClick,
      vaultDamagePerSec,
      critChance: Math.min(0.65, critChance),
      critMult,
      heatControl: Math.min(0.75, heatControl),
      wantedStars,
      heatMult,
      overdriveMult,
      swarmMult,
      throttleMult,
      drequanLv,
      calLv,
      raulLv,
      potentialTokens,
    };
  }, [save, heat, overdriveTimer, swarmTimer, vcpdThrottleTimer, combo]);

  // Check offline earnings once on mount
  useEffect(() => {
    const now = Date.now();
    const diffSec = Math.floor((now - (save.lastSavedAt || now)) / 1000);
    if (diffSec >= 20 && stats.baseDps > 0) {
      const cappedSec = Math.min(8 * 3600, diffSec);
      const earned = Math.floor(
        stats.baseDps * stats.district.cashMultiplier * stats.offlineEfficiency * cappedSec
      );
      if (earned >= 15) {
        setModal({
          type: 'offline',
          offlineEarned: earned,
          offlineSeconds: cappedSec,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync achievements & Rank Score automatically
  const applyProgressionUpdates = useCallback((draft: ViceClickerCloudSave): ViceClickerCloudSave => {
    const unlocked = new Set(draft.unlockedAchievements || []);
    const rigTotal = Object.values(draft.rigCounts || {}).reduce((a, b) => a + (b || 0), 0);
    const crewUnlockedCount = Object.values(draft.crewLevels || {}).filter((v) => v > 0).length;

    if (draft.totalClicks >= 1) unlocked.add('first_click');
    if (draft.totalClicks >= 250) unlocked.add('clicks_250');
    if (draft.totalClicks >= 1500) unlocked.add('clicks_1500');
    if (draft.lifetimeCash >= 10000) unlocked.add('cash_10k');
    if (draft.lifetimeCash >= 1000000) unlocked.add('cash_1m');
    if (draft.lifetimeCash >= 1000000000) unlocked.add('cash_1b');
    if (draft.lifetimeCash >= 1000000000000) unlocked.add('cash_1t');
    if (draft.highestLevelIdx >= 2) unlocked.add('lv_3');
    if (draft.highestLevelIdx >= 5) unlocked.add('lv_6');
    if (draft.highestLevelIdx >= 8) unlocked.add('lv_9');
    if (draft.highestLevelIdx >= 11) unlocked.add('lv_12');
    if (draft.hacksSolved >= 5) unlocked.add('hacks_5');
    if (draft.hacksSolved >= 20) unlocked.add('hacks_20');
    if (draft.vcpdCleared >= 5) unlocked.add('vcpd_5');
    if (rigTotal >= 50) unlocked.add('rigs_50');
    if (rigTotal >= 200) unlocked.add('rigs_200');
    if (crewUnlockedCount >= 3) unlocked.add('crew_3');
    if (draft.vehicleOwnedIds.length >= 1) unlocked.add('vehicle_1');
    if (draft.vehicleOwnedIds.length >= TECH_VEHICLES.length) unlocked.add('vehicle_all');
    if (draft.prestigeCount >= 1) unlocked.add('prestige_1');

    const unlockedArr = Array.from(unlocked);
    const nextRankScore = computeViceClickerRankScore({
      highestLevelIdx: draft.highestLevelIdx,
      bossesDefeated: draft.bossesDefeated,
      hacksSolved: draft.hacksSolved,
      vcpdCleared: draft.vcpdCleared,
      rigCounts: draft.rigCounts,
      clickTechLevels: draft.clickTechLevels,
      crewLevels: draft.crewLevels,
      unlockedAchievements: unlockedArr,
      prestigeCount: draft.prestigeCount,
      lifetimeCash: draft.lifetimeCash,
    });

    return {
      ...draft,
      unlockedAchievements: unlockedArr,
      rankScore: Math.min(6000, Math.max(draft.rankScore || 0, nextRankScore)),
    };
  }, []);

  // Persist periodically + on page leave / unmount
  useEffect(() => {
    const interval = setInterval(() => {
      void saveViceClickerProgress(saveRef.current);
    }, 8000);

    const handlePageHide = () => {
      void saveViceClickerProgress(saveRef.current, { forceCloud: true });
      onSaveScore?.(saveRef.current.rankScore);
    };
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      clearInterval(interval);
      window.removeEventListener('pagehide', handlePageHide);
      void saveViceClickerProgress(saveRef.current, { forceCloud: true });
      if (saveRef.current.rankScore > lastSyncedRankRef.current) {
        lastSyncedRankRef.current = saveRef.current.rankScore;
        void updateStudentArcadeScore('vice_leonida_clicker', saveRef.current.rankScore);
        onSaveScore?.(saveRef.current.rankScore);
      }
    };
  }, [onSaveScore]);

  const handleManualCloudSave = async () => {
    sounds.playClick();
    setCloudStatus('saving');
    const synced = await saveViceClickerProgress(saveRef.current, { forceCloud: true });
    setCloudStatus('saved');
    showToast(
      synced
        ? isEn
          ? 'Empire progress & Arcade Rank synced to Cloud!'
          : 'Progresul Imperiului și Punctajul au fost salvate în Cloud!'
        : isEn
        ? 'Progress saved locally on this device.'
        : 'Progres salvat local pe acest dispozitiv.'
    );
    if (cloudStatusTimerRef.current) clearTimeout(cloudStatusTimerRef.current);
    cloudStatusTimerRef.current = setTimeout(() => setCloudStatus('idle'), 2200);
  };

  // Trigger Tech Heist Modal
  const openHeistModal = useCallback(() => {
    const useBinary = Math.random() < 0.35;
    if (useBinary) {
      const target = 5 + Math.floor(Math.random() * 26); // 5..30 (5-bit!)
      setModal({
        type: 'heist',
        binaryTarget: target,
        binaryBits: [0, 0, 0, 0, 0],
        feedback: null,
      });
    } else {
      const q = VICE_HEIST_CHALLENGES[Math.floor(Math.random() * VICE_HEIST_CHALLENGES.length)];
      setModal({
        type: 'heist',
        question: q,
        feedback: null,
      });
    }
  }, []);

  const openVcpdCounterModal = useCallback(() => {
    const q = VICE_HEIST_CHALLENGES[Math.floor(Math.random() * VICE_HEIST_CHALLENGES.length)];
    setModal({
      type: 'vcpd',
      question: q,
      feedback: null,
    });
  }, []);

  // Spawn canvas feedback particle
  const spawnClickFX = useCallback((x: number, y: number, label: string, color: string, isCrit: boolean) => {
    if (particlesRef.current.length > 45) {
      particlesRef.current.shift();
    }
    particlesRef.current.push({
      x: x + (Math.random() - 0.5) * 26,
      y: y - 10,
      vx: (Math.random() - 0.5) * 45,
      vy: isCrit ? -115 : -82,
      text: label,
      color,
      alpha: 1,
      scale: isCrit ? 1.25 : 1,
    });
    ringsRef.current.push({
      x,
      y,
      r: 12,
      maxR: isCrit ? 120 : 82,
      color,
      alpha: isCrit ? 0.85 : 0.55,
    });
  }, []);

  // Perform Click (or Phantom Auto-Click)
  const triggerVaultTap = useCallback(
    (clientX?: number, clientY?: number, isAutoPhantom: boolean = false) => {
      const isGuaranteedCrit = vpnTimer > 0;
      const isCrit = isGuaranteedCrit || Math.random() < stats.critChance;
      const critFactor = isCrit ? stats.critMult : 1;

      const earnedCash = Math.max(1, Math.round(stats.effectiveClickCash * critFactor));
      const vaultDmg = Math.max(1, Math.round(stats.vaultDamagePerClick * critFactor));

      if (!isAutoPhantom) {
        const now = performance.now();
        if (now - lastClickTimeRef.current < 900) {
          setCombo((prev) => Math.min(2.5, Number((prev + 0.08).toFixed(2))));
        } else {
          setCombo(1.08);
        }
        lastClickTimeRef.current = now;
        comboDecayRef.current = 1.4;

        // Overdrive charge
        if (overdriveTimer <= 0) {
          const chargeGain = 3.2 * (1 + stats.drequanLv * 0.2);
          setOverdriveCharge((prev) => {
            const next = prev + chargeGain;
            if (next >= 100) {
              sounds.playFrenzy();
              setOverdriveTimer(12 + stats.drequanLv * 2);
              showToast(isEn ? 'NEON OVERDRIVE x3 ACTIVATED!' : 'NEON OVERDRIVE x3 ACTIVAT!');
              return 0;
            }
            return next;
          });
        }

        // Heat buildup unless VPN active
        if (vpnTimer <= 0) {
          const heatAdd = Math.max(0.45, 1.35 * (1 - stats.heatControl));
          setHeat((prev) => Math.min(100, prev + heatAdd));
        }

        if (isCrit) {
          sounds.playRetro('coin');
        } else {
          sounds.playClick();
        }
      }

      // Compute Canvas Position for FX
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const fxX =
          typeof clientX === 'number'
            ? clientX - rect.left
            : rect.width * 0.5 + (Math.random() - 0.5) * 60;
        const fxY =
          typeof clientY === 'number'
            ? clientY - rect.top
            : rect.height * 0.5 + (Math.random() - 0.5) * 40;
        spawnClickFX(
          fxX,
          fxY,
          `${isCrit ? 'CRIT ' : ''}+${formatViceCash(earnedCash)}`,
          isCrit ? '#facc15' : overdriveTimer > 0 ? '#f472b6' : '#22d3ee',
          isCrit
        );
      }

      setSave((prev) => {
        const dist = SYNDICATE_DISTRICTS[Math.min(SYNDICATE_DISTRICTS.length - 1, prev.currentLevelIdx)];
        const nextDamage = Math.min(dist.vaultHp, prev.districtDamage + vaultDmg);
        return applyProgressionUpdates({
          ...prev,
          cash: prev.cash + earnedCash,
          lifetimeCash: prev.lifetimeCash + earnedCash,
          districtDamage: nextDamage,
          totalClicks: isAutoPhantom ? prev.totalClicks : prev.totalClicks + 1,
        });
      });
    },
    [
      stats,
      vpnTimer,
      overdriveTimer,
      spawnClickFX,
      applyProgressionUpdates,
      isEn,
      showToast,
    ]
  );

  // Check if current District Vault HP reached 100%
  const vaultBreachedReady = save.districtDamage >= stats.district.vaultHp;

  // Economy & Ability 100ms Tick Loop
  useEffect(() => {
    const dt = 0.1;
    const timer = setInterval(() => {
      // Decay combo
      if (comboDecayRef.current > 0) {
        comboDecayRef.current -= dt;
      } else {
        setCombo((prev) => (prev > 1.01 ? Math.max(1, Number((prev - 0.12).toFixed(2))) : 1));
      }

      // Overdrive, Swarm, VPN timers
      setOverdriveTimer((prev) => (prev > 0 ? Math.max(0, prev - dt) : 0));
      setSwarmTimer((prev) => (prev > 0 ? Math.max(0, prev - dt) : 0));
      setVpnTimer((prev) => (prev > 0 ? Math.max(0, prev - dt) : 0));
      setVcpdThrottleTimer((prev) => (prev > 0 ? Math.max(0, prev - dt) : 0));

      // Cooldowns
      setCooldowns((prev) => ({
        emp: prev.emp > 0 ? Math.max(0, prev.emp - dt) : 0,
        swarm: prev.swarm > 0 ? Math.max(0, prev.swarm - dt) : 0,
        vpn: prev.vpn > 0 ? Math.max(0, prev.vpn - dt) : 0,
        quantum: prev.quantum > 0 ? Math.max(0, prev.quantum - dt) : 0,
      }));

      // Heat natural cool-down when not clicking rapidly
      if (comboDecayRef.current <= 0 && vpnTimer <= 0) {
        setHeat((prev) => (prev > 0 ? Math.max(0, prev - 0.55) : 0));
      }

      // VCPD Alert Countdown / Trigger
      if (vcpdCooldownRef.current > 0) {
        vcpdCooldownRef.current -= dt;
      }
      setVcpdAlertTimer((prev) => {
        if (prev > 0) {
          const next = prev - dt;
          if (next <= 0) {
            setVcpdThrottleTimer(10);
            setHeat((h) => Math.max(0, h - 30));
            sounds.playWrong();
            showToast(
              isEn
                ? 'VCPD Trace hit! -25% Botnet bandwidth for 10s!'
                : 'Trasaj VCPD activ! -25% viteză Botnet timp de 10s!'
            );
            return 0;
          }
          return next;
        }
        return 0;
      });

      if (
        heat >= 62 &&
        vcpdAlertTimer <= 0 &&
        vcpdThrottleTimer <= 0 &&
        vcpdCooldownRef.current <= 0 &&
        !modal &&
        Math.random() < 0.04
      ) {
        vcpdCooldownRef.current = 35;
        setVcpdAlertTimer(16);
        sounds.playRetro('boss_alert');
      }

      // Passive Botnet DPS tick
      if (stats.effectiveDps > 0) {
        const cashTick = stats.effectiveDps * dt;
        const dmgTick = stats.vaultDamagePerSec * dt;
        setSave((prev) => {
          const dist = SYNDICATE_DISTRICTS[Math.min(SYNDICATE_DISTRICTS.length - 1, prev.currentLevelIdx)];
          return applyProgressionUpdates({
            ...prev,
            cash: prev.cash + cashTick,
            lifetimeCash: prev.lifetimeCash + cashTick,
            districtDamage: Math.min(dist.vaultHp, prev.districtDamage + dmgTick),
          });
        });
      }

      // Phantom Auto-Clicks from Botnet Swarm or Auto-Crit Matrix Perk
      if (swarmTimer > 0) {
        swarmClickAccumRef.current += dt * 6;
        if (swarmClickAccumRef.current >= 1) {
          swarmClickAccumRef.current -= 1;
          triggerVaultTap(undefined, undefined, true);
        }
      }
      const autoCritLv = saveRef.current.prestigePerks.auto_crit_matrix || 0;
      if (autoCritLv > 0) {
        autoCritTickRef.current += dt * autoCritLv;
        if (autoCritTickRef.current >= 1.5) {
          autoCritTickRef.current = 0;
          triggerVaultTap(undefined, undefined, true);
        }
      }
    }, 100);
    return () => clearInterval(timer);
  }, [
    stats.effectiveDps,
    stats.vaultDamagePerSec,
    heat,
    vpnTimer,
    swarmTimer,
    vcpdAlertTimer,
    vcpdThrottleTimer,
    modal,
    applyProgressionUpdates,
    triggerVaultTap,
    isEn,
    showToast,
  ]);

  // Canvas 60fps Renderer (Neon Vice Core + Orbiting Botnet Nodes + Particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let rafId = 0;

    const renderFrame = (timeMs: number) => {
      const parent = canvas.parentElement;
      if (parent) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = parent.clientWidth;
        const targetH = parent.clientHeight;
        if (canvas.width !== Math.floor(targetW * dpr) || canvas.height !== Math.floor(targetH * dpr)) {
          canvas.width = Math.floor(targetW * dpr);
          canvas.height = Math.floor(targetH * dpr);
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);
          const w = targetW;
          const h = targetH;
          const cx = w * 0.5;
          const cy = h * 0.5;
          const t = timeMs * 0.001;

          // Deep Night Vice Horizon Background
          const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
          bgGrad.addColorStop(0, '#090919');
          bgGrad.addColorStop(0.58, '#170b2b');
          bgGrad.addColorStop(1, '#071324');
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, w, h);

          // Perspective Synthwave Grid Floor
          ctx.strokeStyle = overdriveTimer > 0 ? 'rgba(244, 114, 182, 0.25)' : 'rgba(34, 211, 238, 0.16)';
          ctx.lineWidth = 1;
          const horizonY = h * 0.62;
          for (let i = -6; i <= 6; i++) {
            ctx.beginPath();
            ctx.moveTo(cx + i * 24, horizonY);
            ctx.lineTo(cx + i * 115, h);
            ctx.stroke();
          }
          const gridScroll = (t * 28) % 26;
          for (let y = horizonY; y < h; y += 22) {
            const gy = y + gridScroll * ((y - horizonY) / (h - horizonY));
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(w, gy);
            ctx.stroke();
          }

          // VCPD Siren Glow when high heat
          if (heat >= 60) {
            const sirenAlpha = 0.08 + 0.06 * Math.sin(t * 9);
            ctx.fillStyle = Math.sin(t * 9) > 0 ? `rgba(239, 68, 68, ${sirenAlpha})` : `rgba(59, 130, 246, ${sirenAlpha})`;
            ctx.fillRect(0, 0, w, h);
          }

          // Central Cyber-Vault Hexagon & Progress Ring
          const vaultRadius = Math.min(w, h) * 0.27;
          const hpRatio = Math.min(1, saveRef.current.districtDamage / Math.max(1, stats.district.vaultHp));
          const pulse = 1 + Math.sin(t * (overdriveTimer > 0 ? 10 : 3.2)) * 0.03;
          const r = vaultRadius * pulse;

          // Outer glow
          const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.65);
          glowGrad.addColorStop(0, overdriveTimer > 0 ? 'rgba(244, 114, 182, 0.42)' : 'rgba(6, 182, 212, 0.34)');
          glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glowGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 1.65, 0, Math.PI * 2);
          ctx.fill();

          // Progress Ring Track
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
          ctx.stroke();

          // Progress Ring Fill
          ctx.strokeStyle = hpRatio >= 1 ? '#10b981' : overdriveTimer > 0 ? '#f472b6' : stats.district.accentHex;
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(cx, cy, r + 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * hpRatio);
          ctx.stroke();

          // Orbiting Botnet Drone Dots
          const orbCount = Math.min(16, Math.max(2, stats.totalRigsCount));
          for (let i = 0; i < orbCount; i++) {
            const ang = t * (0.9 + (i % 3) * 0.25) + (i * Math.PI * 2) / orbCount;
            const dist = r + 28 + (i % 2) * 10;
            const ox = cx + Math.cos(ang) * dist;
            const oy = cy + Math.sin(ang) * dist;
            ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#f472b6';
            ctx.beginPath();
            ctx.arc(ox, oy, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }

          // Vault Core Octagon
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * 0.25);
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = overdriveTimer > 0 ? 'rgba(88, 28, 135, 0.85)' : 'rgba(15, 23, 42, 0.9)';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = overdriveTimer > 0 ? '#facc15' : '#22d3ee';
          ctx.stroke();
          ctx.restore();

          // Core Emblem Text
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `900 ${Math.max(22, Math.floor(r * 0.56))}px sans-serif`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(hpRatio >= 1 ? '🔓' : '💎', cx, cy - 6);
          ctx.font = '700 11px monospace';
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(
            hpRatio >= 1
              ? isEn
                ? 'VAULT READY!'
                : 'SEIF DEBLOCAT!'
              : `${Math.floor(hpRatio * 100)}%`,
            cx,
            cy + r * 0.45
          );

          // Expanding Pulse Rings
          for (let i = ringsRef.current.length - 1; i >= 0; i--) {
            const ring = ringsRef.current[i];
            ring.r += 3.6;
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

          // Floating Cash/Crit Particles
          for (let i = particlesRef.current.length - 1; i >= 0; i--) {
            const p = particlesRef.current[i];
            p.x += p.vx * 0.016;
            p.y += p.vy * 0.016;
            p.alpha -= 0.022;
            if (p.alpha <= 0) {
              particlesRef.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.font = `900 ${Math.round(13 * p.scale)}px ui-monospace, SFMono-Regular, monospace`;
            ctx.fillStyle = p.color;
            ctx.textAlign = 'center';
            ctx.fillText(p.text, p.x, p.y);
            ctx.restore();
          }

          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [overdriveTimer, heat, stats.district, stats.totalRigsCount, isEn]);

  // Active Skills (Q / W / E / R)
  const activateSkill = useCallback(
    (skill: 'emp' | 'swarm' | 'vpn' | 'quantum') => {
      if (cooldowns[skill] > 0) return;

      if (skill === 'emp') {
        sounds.playZap();
        const burstCash = Math.max(60, Math.round(stats.effectiveClickCash * 28 + stats.effectiveDps * 8));
        const burstDmg = Math.max(60, Math.round(stats.vaultDamagePerClick * 30));
        setHeat((h) => Math.max(0, h - 22));
        setCooldowns((c) => ({ ...c, emp: Number((ABILITY_BASE_COOLDOWNS.emp * stats.cooldownScale).toFixed(1)) }));
        setSave((prev) => {
          const dist = SYNDICATE_DISTRICTS[Math.min(SYNDICATE_DISTRICTS.length - 1, prev.currentLevelIdx)];
          return applyProgressionUpdates({
            ...prev,
            cash: prev.cash + burstCash,
            lifetimeCash: prev.lifetimeCash + burstCash,
            districtDamage: Math.min(dist.vaultHp, prev.districtDamage + burstDmg),
          });
        });
        showToast(isEn ? `EMP Surge! +${formatViceCash(burstCash)}` : `Explozie EMP! +${formatViceCash(burstCash)}`);
      } else if (skill === 'swarm') {
        sounds.playPowerup();
        setSwarmTimer(12);
        setCooldowns((c) => ({ ...c, swarm: Number((ABILITY_BASE_COOLDOWNS.swarm * stats.cooldownScale).toFixed(1)) }));
        showToast(isEn ? 'Botnet Swarm: 4x DPS + Auto-Tap 12s!' : 'Roi Botnet: 4x DPS + Auto-Click 12s!');
      } else if (skill === 'vpn') {
        sounds.playShield();
        setVpnTimer(10);
        setHeat((h) => Math.max(0, h - 35));
        setVcpdAlertTimer(0);
        setCooldowns((c) => ({ ...c, vpn: Number((ABILITY_BASE_COOLDOWNS.vpn * stats.cooldownScale).toFixed(1)) }));
        showToast(isEn ? 'Stealth VPN: 100% Crit & Heat Frozen!' : 'VPN Invizibil: 100% Crit & Fără Urmărire!');
      } else if (skill === 'quantum') {
        sounds.playLevelUp();
        setCooldowns((c) => ({ ...c, quantum: Number((ABILITY_BASE_COOLDOWNS.quantum * stats.cooldownScale).toFixed(1)) }));
        openHeistModal();
      }
    },
    [cooldowns, stats, applyProgressionUpdates, openHeistModal, isEn, showToast]
  );

  // Keyboard Controls (Space = Tap, Q/W/E/R = Skills)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modal) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === ' ') {
        e.preventDefault();
        triggerVaultTap();
      } else if (k === 'q') {
        activateSkill('emp');
      } else if (k === 'w') {
        activateSkill('swarm');
      } else if (k === 'e') {
        activateSkill('vpn');
      } else if (k === 'r') {
        activateSkill('quantum');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, triggerVaultTap, activateSkill]);

  // Buying Handlers
  const handleBuyRig = (rigId: string) => {
    const rig = BOTNET_RIGS.find((r) => r.id === rigId);
    if (!rig) return;
    const owned = save.rigCounts[rigId] || 0;
    let qty = 1;
    let cost = 0;

    if (buyMode === 1) {
      qty = 1;
      cost = getRigBulkCost(rig, owned, 1, stats.discountPct);
    } else if (buyMode === 10) {
      qty = 10;
      cost = getRigBulkCost(rig, owned, 10, stats.discountPct);
    } else {
      const res = getMaxAffordableRigCount(rig, owned, save.cash, stats.discountPct);
      qty = res.count;
      cost = res.cost;
    }

    if (qty <= 0 || save.cash < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playCraft();
    setSave((prev) =>
      applyProgressionUpdates({
        ...prev,
        cash: prev.cash - cost,
        rigCounts: {
          ...prev.rigCounts,
          [rigId]: (prev.rigCounts[rigId] || 0) + qty,
        },
      })
    );
  };

  const handleBuyTech = (techId: string) => {
    const tech = CLICK_TECH_UPGRADES.find((t) => t.id === techId);
    if (!tech) return;
    const lv = save.clickTechLevels[techId] || 0;
    if (lv >= tech.maxLevel) return;
    const cost = getClickTechCost(tech, lv);
    if (save.cash < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playCraft();
    setSave((prev) =>
      applyProgressionUpdates({
        ...prev,
        cash: prev.cash - cost,
        clickTechLevels: {
          ...prev.clickTechLevels,
          [techId]: lv + 1,
        },
      })
    );
  };

  const handleUpgradeCrew = (crewId: string) => {
    const crew = CREW_OPERATIVES.find((c) => c.id === crewId);
    if (!crew) return;
    const lv = save.crewLevels[crewId] || 0;
    if (lv >= crew.maxLevel) return;
    const shardCost = getCrewShardCost(crew, lv);
    if (save.shards < shardCost) {
      sounds.playWrong();
      return;
    }
    sounds.playPowerup();
    setSave((prev) =>
      applyProgressionUpdates({
        ...prev,
        shards: prev.shards - shardCost,
        crewLevels: {
          ...prev.crewLevels,
          [crewId]: lv + 1,
        },
      })
    );
  };

  const handleBuyVehicle = (vehId: string) => {
    const veh = TECH_VEHICLES.find((v) => v.id === vehId);
    if (!veh || save.vehicleOwnedIds.includes(vehId)) return;
    if (save.cash < veh.cashCost || save.shards < veh.shardCost) {
      sounds.playWrong();
      return;
    }
    sounds.playVictory();
    setSave((prev) =>
      applyProgressionUpdates({
        ...prev,
        cash: prev.cash - veh.cashCost,
        shards: prev.shards - veh.shardCost,
        vehicleOwnedIds: [...prev.vehicleOwnedIds, vehId],
      })
    );
    showToast(isEn ? `Unlocked ${veh.nameEn}!` : `Ai deblocat ${veh.nameRo}!`);
  };

  const handleBuyPrestigePerk = (perkId: string) => {
    const perk = PRESTIGE_PERKS.find((p) => p.id === perkId);
    if (!perk) return;
    const lv = save.prestigePerks[perkId] || 0;
    if (lv >= perk.maxLevel) return;
    const cost = perk.baseTokenCost + lv;
    if (save.reputationTokens < cost) {
      sounds.playWrong();
      return;
    }
    sounds.playEggHatch();
    setSave((prev) =>
      applyProgressionUpdates({
        ...prev,
        reputationTokens: prev.reputationTokens - cost,
        prestigePerks: {
          ...prev.prestigePerks,
          [perkId]: lv + 1,
        },
      })
    );
  };

  // Complete Boss Heist or VCPD Modal
  const finalizeHeistSuccess = (fromQuestion: boolean, wasVcpd: boolean) => {
    if (wasVcpd) {
      sounds.playVictory();
      const bountyCash = Math.max(450, Math.round(stats.effectiveDps * (26 + stats.calLv * 8) + stats.effectiveClickCash * 25));
      const bonusShards = Math.max(1, Math.round(1 * stats.shardBonusMult));
      setHeat((h) => Math.max(0, h - 50));
      setVcpdAlertTimer(0);
      setVcpdThrottleTimer(0);
      setSave((prev) => {
        const updated = applyProgressionUpdates({
          ...prev,
          cash: prev.cash + bountyCash,
          lifetimeCash: prev.lifetimeCash + bountyCash,
          shards: prev.shards + bonusShards,
          vcpdCleared: prev.vcpdCleared + 1,
          hacksSolved: fromQuestion ? prev.hacksSolved + 1 : prev.hacksSolved,
        });
        void saveViceClickerProgress(updated, { forceCloud: true });
        return updated;
      });
      setModal(null);
      showToast(
        isEn
          ? `VCPD Counter-Hack Cleared! +${formatViceCash(bountyCash)} & +${bonusShards} Shards`
          : `VCPD Contrahack Reușit! +${formatViceCash(bountyCash)} & +${bonusShards} Shards`
      );
      return;
    }

    sounds.playVictory();
    const dist = stats.district;
    const rewardCash = Math.max(
      dist.vaultHp * 0.45 * dist.cashMultiplier,
      stats.effectiveDps * 22
    );
    const baseShards = dist.shardReward + (stats.raulLv > 0 ? 1 : 0);
    const rewardShards = fromQuestion
      ? Math.max(1, Math.round(baseShards * stats.shardBonusMult))
      : Math.max(1, Math.floor(baseShards * 0.5));

    setSave((prev) => {
      const nextLevel = Math.min(SYNDICATE_DISTRICTS.length - 1, prev.currentLevelIdx + 1);
      const nextHighest = Math.max(prev.highestLevelIdx, prev.currentLevelIdx + 1);
      const updated = applyProgressionUpdates({
        ...prev,
        cash: prev.cash + rewardCash,
        lifetimeCash: prev.lifetimeCash + rewardCash,
        shards: prev.shards + rewardShards,
        currentLevelIdx: nextLevel,
        highestLevelIdx: nextHighest,
        districtDamage: 0,
        bossesDefeated: prev.bossesDefeated + 1,
        hacksSolved: fromQuestion ? prev.hacksSolved + 1 : prev.hacksSolved,
      });
      void saveViceClickerProgress(updated, { forceCloud: true });
      return updated;
    });
    setModal(null);
    showToast(
      isEn
        ? `Vault Cracked! +${formatViceCash(rewardCash)} & +${rewardShards} 💎`
        : `Seif Spars! +${formatViceCash(rewardCash)} & +${rewardShards} 💎`
    );
  };

  const handleAnswerModalOption = (optIdx: number) => {
    if (!modal?.question) return;
    const isRight = optIdx === modal.question.correctIdx;
    const explain = isEn ? modal.question.explainEn : modal.question.explainRo;
    if (isRight) {
      finalizeHeistSuccess(true, modal.type === 'vcpd');
    } else {
      sounds.playWrong();
      setModal({
        ...modal,
        feedback: {
          ok: false,
          text: `${isEn ? 'Not quite! Hint:' : 'Aproape! Explicație:'} ${explain}`,
        },
      });
    }
  };

  const handleToggleBinaryBit = (bitIdx: number) => {
    if (!modal || !modal.binaryBits) return;
    sounds.playClick();
    const nextBits = [...modal.binaryBits];
    nextBits[bitIdx] = nextBits[bitIdx] === 1 ? 0 : 1;
    const val =
      nextBits[0] * 16 + nextBits[1] * 8 + nextBits[2] * 4 + nextBits[3] * 2 + nextBits[4] * 1;
    if (val === modal.binaryTarget) {
      finalizeHeistSuccess(true, modal.type === 'vcpd');
    } else {
      setModal({ ...modal, binaryBits: nextBits });
    }
  };

  // Trigger Prestige Reboot
  const executePrestigeReboot = () => {
    if (stats.potentialTokens <= 0) return;
    sounds.playFanfare();
    const seedLv = save.prestigePerks.starter_seed || 0;
    const startCash = seedLv * 2500;
    const startLaptops = seedLv * 3;

    setHeat(0);
    setOverdriveCharge(0);
    setOverdriveTimer(0);
    setSwarmTimer(0);
    setVpnTimer(0);
    setVcpdAlertTimer(0);
    setVcpdThrottleTimer(0);

    setSave((prev) => {
      const updated = applyProgressionUpdates({
        ...prev,
        cash: startCash,
        lifetimeCash: prev.lifetimeCash,
        prestigeCount: prev.prestigeCount + 1,
        reputationTokens: prev.reputationTokens + stats.potentialTokens,
        currentLevelIdx: 0,
        districtDamage: 0,
        rigCounts: startLaptops > 0 ? { burner_laptop: startLaptops } : {},
        clickTechLevels: {},
      });
      void saveViceClickerProgress(updated, { forceCloud: true });
      return updated;
    });
    setModal(null);
    showToast(
      isEn
        ? `Syndicate Rebooted! +${stats.potentialTokens} ⭐ Rep Tokens!`
        : `Ciclu Prestige Activat! +${stats.potentialTokens} ⭐ Tokenuri Reputație!`
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 pb-10 flex flex-col gap-3.5 sm:gap-4 text-slate-100">
      {/* Top Bar HUD */}
      <div className="bg-slate-900/95 border border-fuchsia-500/35 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5 shadow-xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              void saveViceClickerProgress(saveRef.current, { forceCloud: true });
              onBack();
            }}
            className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 active:scale-95 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-pink-400" />
            <span>{isEn ? 'Arcade' : 'Înapoi'}</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-fuchsia-300 font-bold">
              <span>{studentAvatar || '💎'} GTA 6 SYNDICATE CLICKER</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-cyan-300">
                {isEn ? `CYCLE ${save.prestigeCount + 1}` : `CICLU ${save.prestigeCount + 1}`}
              </span>
            </div>
            <h1 className="text-base sm:text-xl font-black text-white font-heading truncate">
              Vice Leonida: Cyber Syndicate 💎
            </h1>
          </div>
        </div>

        {/* Fair Score + Cloud Save + Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/40 text-xs font-mono flex items-center gap-2 tabular-nums"
            title={
              isEn
                ? 'Balanced Arcade Leaderboard Score (normalized & capped fairly at 3,000 XP)'
                : 'Punctaj echitabil pentru Clasament Arcade (normalizat la max 3.000 XP)'
            }
          >
            <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-slate-400 hidden sm:inline">
              {isEn ? 'Fair Rank:' : 'Scor Clasament:'}
            </span>
            <span className="font-black text-amber-300">{save.rankScore.toLocaleString()} pts</span>
          </div>

          <button
            type="button"
            onClick={handleManualCloudSave}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap ${
              isLoggedIn
                ? 'bg-emerald-950/60 hover:bg-emerald-900/70 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
            title={
              isLoggedIn
                ? `${studentName || activeStudent?.username} — ${isEn ? 'Synced to Firestore Cloud' : 'Sincronizat în Cloud'}`
                : isEn
                ? 'Sign in with a Student Account to sync progress across devices'
                : 'Conectează-te cu Cont Elev pentru salvare pe orice dispozitiv'
            }
          >
            <Cloud className="w-4 h-4 shrink-0" />
            <span>
              {cloudStatus === 'saving'
                ? isEn
                  ? 'Saving...'
                  : 'Se salvează...'
                : cloudStatus === 'saved'
                ? isEn
                  ? 'Saved ✓'
                  : 'Salvat ✓'
                : isLoggedIn
                ? isEn
                  ? 'Cloud Save'
                  : 'Salvare Cloud'
                : isEn
                ? 'Local Save'
                : 'Salvat Local'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setModal({ type: 'help' })}
            aria-label={isEn ? 'Game Guide' : 'Reguli & Strategie'}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              const next = sounds.toggle();
              setSoundOn(next);
            }}
            aria-label={isEn ? 'Toggle Sound' : 'Sunet'}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
        </div>
      </div>

      {/* Live Toast Feedback */}
      {toastMsg && (
        <div className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-950/90 to-indigo-950/90 border border-fuchsia-400/50 text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* VCPD Cyber-Heat Alert Banner */}
      {vcpdAlertTimer > 0 && (
        <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-blue-950 border-2 border-rose-500/70 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl shrink-0">🚓</span>
            <div>
              <div className="text-xs font-mono font-black text-rose-300 uppercase tracking-wider tabular-nums">
                {isEn
                  ? `VCPD FIREWALL TRACE · ${vcpdAlertTimer.toFixed(0)}s REMAINING`
                  : `URMĂRIRE FIREWALL VCPD · ${vcpdAlertTimer.toFixed(0)}s RĂMASE`}
              </div>
              <p className="text-xs text-slate-200 mt-0.5">
                {isEn
                  ? 'Counter-hack the VCPD scanner to wipe Heat and steal a huge Cyber Bounty!'
                  : 'Sparge scanerul VCPD acum pentru a șterge alerta și a fura o recompensă uriașă!'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openVcpdCounterModal}
            className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap shadow-lg"
          >
            <Terminal className="w-4 h-4" />
            <span>{isEn ? 'Counter-Hack VCPD' : 'Contrahack VCPD'}</span>
          </button>
        </div>
      )}

      {/* Main 2-Column Syndicate Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT COLUMN: Economy Readout, Cyber-Vault Core, Heat, & Active Skills */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          {/* Currency & Income Strip */}
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  {isEn ? 'Syndicate ViceCredits' : 'Fonduri ViceCredits ($V)'}
                </div>
                <div className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-fuchsia-300 tabular-nums mt-0.5">
                  {formatViceCash(save.cash)}
                </div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-[11px] font-mono text-fuchsia-300 font-bold">
                  💎 {save.shards.toLocaleString()} {isEn ? 'Shards' : 'Shards'}
                </div>
                {save.reputationTokens > 0 && (
                  <div className="text-[11px] font-mono text-amber-300 font-bold mt-0.5">
                    ⭐ {save.reputationTokens} {isEn ? 'Rep' : 'Rep'} (+{save.reputationTokens * 18}%)
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
              <div className="bg-slate-950/80 rounded-xl p-2 border border-slate-800">
                <div className="text-[10px] text-slate-400">{isEn ? 'Botnet / sec' : 'Venit / sec'}</div>
                <div className="font-black text-cyan-300 truncate">{formatViceCash(stats.effectiveDps)}/s</div>
              </div>
              <div className="bg-slate-950/80 rounded-xl p-2 border border-slate-800">
                <div className="text-[10px] text-slate-400">{isEn ? 'Per Tap' : 'Per Click'}</div>
                <div className="font-black text-pink-300 truncate">{formatViceCash(stats.effectiveClickCash)}</div>
              </div>
              <div className="bg-slate-950/80 rounded-xl p-2 border border-slate-800">
                <div className="text-[10px] text-slate-400">{isEn ? 'Crit Chance' : 'Șansă Crit'}</div>
                <div className="font-black text-amber-300">
                  {vpnTimer > 0 ? '100%' : `${Math.round(stats.critChance * 100)}%`} · {stats.critMult.toFixed(1)}x
                </div>
              </div>
            </div>
          </div>

          {/* Current District & Vault Core Canvas */}
          <div className="bg-slate-900/95 border-2 border-cyan-500/35 rounded-2xl p-3.5 sm:p-4 shadow-2xl flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
                  {isEn ? `SECTOR ${stats.district.level}/12 · ${stats.district.regionEn}` : `NIVEL ${stats.district.level}/12 · ${stats.district.regionRo}`}
                </div>
                <h2 className="text-sm sm:text-base font-black text-white truncate">
                  {isEn ? stats.district.opNameEn : stats.district.opNameRo}
                </h2>
                <div className="text-[11px] text-slate-400 truncate">
                  {isEn ? stats.district.techFocusEn : stats.district.techFocusRo} · x{stats.district.cashMultiplier} $V
                </div>
              </div>
              <div className="text-right shrink-0 tabular-nums">
                <div className="text-[10px] font-mono text-slate-400">
                  {isEn ? 'Combo / Heat' : 'Combo / Alertă'}
                </div>
                <div className="text-xs font-black text-amber-300">
                  x{combo.toFixed(2)} · {'★'.repeat(stats.wantedStars)}{'☆'.repeat(5 - stats.wantedStars)}
                </div>
                <div className="text-[10px] font-mono text-emerald-300">
                  {stats.wantedStars > 0
                    ? `+${Math.round((stats.heatMult - 1) * 100)}% Cash`
                    : isEn
                    ? 'Low Heat'
                    : 'Calm'}
                </div>
              </div>
            </div>

            {/* Interactive Cyber Vault Canvas */}
            <div
              onPointerDown={(e) => {
                triggerVaultTap(e.clientX, e.clientY, false);
              }}
              role="button"
              tabIndex={0}
              aria-label={isEn ? 'Hack Vice Vault Core' : 'Sparge Nucleul Seifului Vice'}
              className="relative w-full h-60 sm:h-72 rounded-2xl overflow-hidden border border-slate-700/80 cursor-pointer select-none touch-manipulation active:scale-[0.99] transition-transform"
            >
              <canvas ref={canvasRef} className="w-full h-full block" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-300 pointer-events-none bg-slate-950/75 px-2.5 py-1 rounded-lg border border-slate-800/80 tabular-nums">
                <span>
                  {isEn ? 'Tap / [Space] to Breach' : 'Click / [Space] pentru Atac'}
                </span>
                <span className="font-bold text-cyan-300">
                  {formatCompactNumber(save.districtDamage)} / {formatCompactNumber(stats.district.vaultHp)} HP
                </span>
              </div>
            </div>

            {/* Breach Vault Action Button if Vault HP 100% */}
            {vaultBreachedReady && (
              <button
                type="button"
                onClick={openHeistModal}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 cursor-pointer animate-pulse"
              >
                <Terminal className="w-5 h-5" />
                <span>
                  {isEn
                    ? `BREACH BOSS VAULT (${stats.district.bossTitleEn}) · +${stats.district.shardReward}💎`
                    : `SPARGE SEIFUL BOSS (${stats.district.bossTitleRo}) · +${stats.district.shardReward}💎`}
                </span>
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Overdrive Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span className={overdriveTimer > 0 ? 'text-pink-300 font-black' : 'text-slate-400'}>
                  {overdriveTimer > 0
                    ? isEn
                      ? `NEON OVERDRIVE x3 ACTIVE · ${overdriveTimer.toFixed(1)}s`
                      : `NEON OVERDRIVE x3 ACTIV · ${overdriveTimer.toFixed(1)}s`
                    : isEn
                    ? 'Neon Overdrive Charge (Click Fast!)'
                    : 'Încărcare Neon Overdrive (Click Rapid!)'}
                </span>
                <span className="text-fuchsia-300 font-bold">
                  {overdriveTimer > 0 ? 'x3.00' : `${Math.floor(overdriveCharge)}%`}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-100 ${
                    overdriveTimer > 0
                      ? 'bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400'
                      : 'bg-gradient-to-r from-fuchsia-600 to-cyan-400'
                  }`}
                  style={{
                    width: `${overdriveTimer > 0 ? Math.min(100, (overdriveTimer / (12 + stats.drequanLv * 2)) * 100) : overdriveCharge}%`,
                  }}
                />
              </div>
            </div>

            {/* 4 Active Tactical Abilities */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {(
                [
                  {
                    id: 'emp' as const,
                    key: 'Q',
                    icon: '⚡',
                    ro: 'Explozie EMP',
                    en: 'EMP Surge',
                    active: false,
                  },
                  {
                    id: 'swarm' as const,
                    key: 'W',
                    icon: '🤖',
                    ro: 'Roi 4x DPS',
                    en: '4x Swarm',
                    active: swarmTimer > 0,
                  },
                  {
                    id: 'vpn' as const,
                    key: 'E',
                    icon: '🛡️',
                    ro: 'VPN 100% Crit',
                    en: 'Stealth Crit',
                    active: vpnTimer > 0,
                  },
                  {
                    id: 'quantum' as const,
                    key: 'R',
                    icon: '💎',
                    ro: 'Jaf Terminal',
                    en: 'Quantum Hack',
                    active: false,
                  },
                ] as const
              ).map((sk) => {
                const cd = cooldowns[sk.id];
                const disabled = cd > 0;
                return (
                  <button
                    key={sk.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => activateSkill(sk.id)}
                    className={`min-h-[46px] px-2 py-2 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer active:scale-95 tabular-nums ${
                      sk.active
                        ? 'bg-cyan-500/25 border-cyan-400 text-white shadow-md'
                        : disabled
                        ? 'bg-slate-950/70 border-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-black">
                      <span>
                        {sk.icon} [{sk.key}]
                      </span>
                      {cd > 0 && <span className="text-[10px] font-mono text-amber-400">{Math.ceil(cd)}s</span>}
                    </div>
                    <div className="text-[10px] font-semibold truncate mt-0.5">{isEn ? sk.en : sk.ro}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Multi-Tab Syndicate Economy */}
        <div className="lg:col-span-7 bg-slate-900/95 border border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xl flex flex-col gap-3">
          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
            {(
              [
                { id: 'rigs' as const, icon: Cpu, ro: 'Botnet Rigs', en: 'Botnet Rigs' },
                { id: 'gear' as const, icon: Zap, ro: 'Tech Click', en: 'Click Tech' },
                { id: 'crew' as const, icon: Users, ro: 'Echipaj GTA 6', en: 'Crew & Rides' },
                { id: 'districts' as const, icon: Shield, ro: `Districte (${save.highestLevelIdx + 1}/12)`, en: `Districts (${save.highestLevelIdx + 1}/12)` },
                { id: 'prestige' as const, icon: Star, ro: 'Prestige & Trofee', en: 'Prestige & Trophies' },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isAct = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab(tab.id);
                  }}
                  className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                    isAct
                      ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? tab.en : tab.ro}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: BOTNET RIGS */}
          {activeTab === 'rigs' && (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-300">
                  {isEn
                    ? 'Milestones at 10, 25, 50, 100 units double Rig output!'
                    : 'Pragurile de 10, 25, 50 și 100 unități dublează producția!'}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {([1, 10, 'MAX'] as const).map((m) => (
                    <button
                      key={String(m)}
                      type="button"
                      onClick={() => setBuyMode(m)}
                      className={`min-h-[34px] px-2.5 rounded-lg text-xs font-mono font-black cursor-pointer ${
                        buyMode === m
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {m === 'MAX' ? 'MAX' : `x${m}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[540px] overflow-y-auto pr-1">
                {BOTNET_RIGS.map((rig) => {
                  const owned = save.rigCounts[rig.id] || 0;
                  const lockedByLevel = save.highestLevelIdx + 1 < rig.unlockLevel;
                  const maxRes = getMaxAffordableRigCount(rig, owned, save.cash, stats.discountPct);
                  const qty = buyMode === 'MAX' ? Math.max(1, maxRes.count) : buyMode;
                  const cost =
                    buyMode === 'MAX'
                      ? maxRes.count > 0
                        ? maxRes.cost
                        : getRigBulkCost(rig, owned, 1, stats.discountPct)
                      : getRigBulkCost(rig, owned, qty, stats.discountPct);
                  const canAfford = !lockedByLevel && save.cash >= cost;
                  const milestoneMult = getRigMilestoneMultiplier(owned);
                  const unitDps = rig.baseDps * milestoneMult * stats.district.cashMultiplier;

                  return (
                    <div
                      key={rig.id}
                      className={`rounded-xl p-3 border flex flex-col justify-between gap-2.5 ${
                        lockedByLevel
                          ? 'bg-slate-950/40 border-slate-800/60 opacity-65'
                          : 'bg-slate-950/90 border-slate-800 hover:border-cyan-500/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                            {rig.icon}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xs sm:text-sm font-black text-white truncate">
                              {isEn ? rig.nameEn : rig.nameRo}
                            </h3>
                            <p className="text-[11px] text-slate-400 line-clamp-1">
                              {isEn ? rig.descEn : rig.descRo}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black text-cyan-300 shrink-0 tabular-nums">
                          {owned}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-800/70 tabular-nums">
                        <div className="text-[11px] font-mono text-emerald-300">
                          +{formatViceCash(unitDps)}/s {milestoneMult > 1 ? `(x${milestoneMult})` : ''}
                        </div>
                        {lockedByLevel ? (
                          <span className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                            <Lock className="w-3 h-3" /> Lv.{rig.unlockLevel}
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => handleBuyRig(rig.id)}
                            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black font-mono transition cursor-pointer whitespace-nowrap ${
                              canAfford
                                ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            {buyMode === 'MAX' && maxRes.count > 0 ? `+${maxRes.count} · ` : qty > 1 ? `+${qty} · ` : ''}
                            {formatViceCash(cost)}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: CLICK TECH & EXPLOITS */}
          {activeTab === 'gear' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[560px] overflow-y-auto pr-1">
              {CLICK_TECH_UPGRADES.map((tech) => {
                const lv = save.clickTechLevels[tech.id] || 0;
                const maxed = lv >= tech.maxLevel;
                const cost = getClickTechCost(tech, lv);
                const canAfford = !maxed && save.cash >= cost;

                return (
                  <div
                    key={tech.id}
                    className="rounded-xl p-3 bg-slate-950/90 border border-slate-800 hover:border-pink-500/40 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                          {tech.icon}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs sm:text-sm font-black text-white truncate">
                            {isEn ? tech.nameEn : tech.nameRo}
                          </h3>
                          <p className="text-[11px] text-slate-400 leading-snug">
                            {isEn ? tech.descEn : tech.descRo}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-pink-300 shrink-0 tabular-nums">
                        {lv}/{tech.maxLevel}
                      </span>
                    </div>

                    <div className="flex justify-end pt-1.5 border-t border-slate-800/70">
                      <button
                        type="button"
                        disabled={!canAfford || maxed}
                        onClick={() => handleBuyTech(tech.id)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black font-mono transition cursor-pointer tabular-nums ${
                          maxed
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                            : canAfford
                            ? 'bg-pink-500 hover:bg-pink-400 text-slate-950'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {maxed ? (isEn ? 'MAXED' : 'MAXIM') : formatViceCash(cost)}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: GTA 6 CREW & TECH VEHICLES */}
          {activeTab === 'crew' && (
            <div className="flex flex-col gap-3 max-h-[560px] overflow-y-auto pr-1">
              <div className="text-xs font-mono text-fuchsia-300 font-bold uppercase tracking-wider">
                {isEn
                  ? 'Leonida Syndicate Operatives (Upgrade with Encrypted Shards 💎)'
                  : 'Echipajul Sindicatului Leonida (Upgrade cu Shards 💎)'}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CREW_OPERATIVES.map((crew) => {
                  const lv = save.crewLevels[crew.id] || 0;
                  const maxed = lv >= crew.maxLevel;
                  const shardCost = getCrewShardCost(crew, lv);
                  const canAfford = !maxed && save.shards >= shardCost;
                  return (
                    <div
                      key={crew.id}
                      className={`rounded-xl p-3 bg-slate-950/90 border ${crew.accent} flex flex-col justify-between gap-2`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                            {crew.icon}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-sm font-black text-white truncate">{crew.name}</h4>
                            <div className="text-[10px] font-mono text-slate-400 truncate">
                              {isEn ? crew.roleEn : crew.roleRo}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-amber-300 shrink-0 tabular-nums">
                          Lv.{lv}/{crew.maxLevel}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-snug">
                        {isEn ? crew.perkSummaryEn : crew.perkSummaryRo}
                      </p>

                      <button
                        type="button"
                        disabled={!canAfford || maxed}
                        onClick={() => handleUpgradeCrew(crew.id)}
                        className={`w-full min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black font-mono cursor-pointer tabular-nums ${
                          maxed
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                            : canAfford
                            ? 'bg-fuchsia-600 hover:bg-fuchsia-500 text-white'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {maxed ? (isEn ? 'MAX OPERATIVE' : 'NIVEL MAXIM') : `${isEn ? 'Train' : 'Antrenează'} · ${shardCost} 💎`}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs font-mono text-cyan-300 font-bold uppercase tracking-wider pt-2 border-t border-slate-800">
                {isEn ? 'Syndicate Fleet & Safehouses' : 'Flota Tech & Baze Secrete'}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TECH_VEHICLES.map((v) => {
                  const owned = save.vehicleOwnedIds.includes(v.id);
                  const canAfford = !owned && save.cash >= v.cashCost && save.shards >= v.shardCost;
                  return (
                    <div
                      key={v.id}
                      className={`rounded-xl p-3 border flex flex-col justify-between gap-2 ${
                        owned ? 'bg-emerald-950/35 border-emerald-500/50' : 'bg-slate-950/90 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl shrink-0">{v.icon}</span>
                        <div className="min-w-0">
                          <h4 className="text-xs font-black text-white truncate">{isEn ? v.nameEn : v.nameRo}</h4>
                          <p className="text-[11px] text-slate-300">{isEn ? v.descEn : v.descRo}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={owned || !canAfford}
                        onClick={() => handleBuyVehicle(v.id)}
                        className={`w-full min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black font-mono cursor-pointer tabular-nums ${
                          owned
                            ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                            : canAfford
                            ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {owned
                          ? isEn
                            ? 'OWNED ✓'
                            : 'DEȚINUT ✓'
                          : `${formatViceCash(v.cashCost)} + ${v.shardCost} 💎`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: 12 DISTRICTS MAP & LEVEL SELECT */}
          {activeTab === 'districts' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[560px] overflow-y-auto pr-1">
              {SYNDICATE_DISTRICTS.map((dist, idx) => {
                const isUnlocked = idx <= save.highestLevelIdx;
                const isCurrent = idx === save.currentLevelIdx;
                const isCleared = idx < save.highestLevelIdx;

                return (
                  <div
                    key={dist.id}
                    className={`rounded-xl p-3 border flex flex-col justify-between gap-2 ${
                      isCurrent
                        ? 'bg-cyan-950/40 border-cyan-400'
                        : isUnlocked
                        ? 'bg-slate-950/90 border-slate-800'
                        : 'bg-slate-950/40 border-slate-800/50 opacity-60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-mono text-cyan-300 font-bold">
                          LV.{dist.level} · {isEn ? dist.regionEn : dist.regionRo}
                        </div>
                        <h4 className="text-xs sm:text-sm font-black text-white">
                          {isEn ? dist.opNameEn : dist.opNameRo}
                        </h4>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {isEn ? dist.techFocusEn : dist.techFocusRo}
                        </div>
                      </div>
                      {isCleared ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : !isUnlocked ? (
                        <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono pt-1.5 border-t border-slate-800/70 tabular-nums">
                      <span className="text-amber-300">x{dist.cashMultiplier} Cash · +{dist.shardReward}💎</span>
                      {isUnlocked && !isCurrent && (
                        <button
                          type="button"
                          onClick={() => {
                            sounds.playClick();
                            setSave((prev) => ({
                              ...prev,
                              currentLevelIdx: idx,
                              districtDamage: 0,
                            }));
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold cursor-pointer"
                        >
                          {isEn ? 'Deploy' : 'Selectează'}
                        </button>
                      )}
                      {isCurrent && (
                        <span className="text-cyan-300 font-bold">{isEn ? 'ACTIVE' : 'ACTIV'}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 5: PRESTIGE REBOOT, PERKS & 20 ACHIEVEMENTS */}
          {activeTab === 'prestige' && (
            <div className="flex flex-col gap-3 max-h-[560px] overflow-y-auto pr-1">
              {/* Syndicate Prestige Card */}
              <div className="rounded-xl p-4 bg-gradient-to-br from-amber-950/50 via-slate-950 to-fuchsia-950/50 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono font-black text-amber-300 uppercase">
                    {isEn ? 'SYNDICATE REBOOT (PRESTIGE)' : 'RESETARE STRATEGICĂ (PRESTIGE)'}
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    {isEn
                      ? `Restart cash & rigs to claim permanent +18% Reputation Tokens ⭐ (keeps Achievements, Crew, Vehicles & Fair Rank Score!).`
                      : `Resetează banii & rig-urile pentru Tokenuri de Reputație ⭐ permanente (+18% fiecare; păstrezi Trofeele, Echipajul, Vehiculele și Scorul!).`}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={stats.potentialTokens <= 0}
                  onClick={() => setModal({ type: 'prestige' })}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    stats.potentialTokens > 0
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {stats.potentialTokens > 0
                    ? `+${stats.potentialTokens} ⭐ ${isEn ? 'Reboot' : 'Prestige'}`
                    : isEn
                    ? 'Reach Lv.3+ to Unlock'
                    : 'Deblochează la Lv.3+'}
                </button>
              </div>

              {/* Prestige Perks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRESTIGE_PERKS.map((perk) => {
                  const lv = save.prestigePerks[perk.id] || 0;
                  const maxed = lv >= perk.maxLevel;
                  const cost = perk.baseTokenCost + lv;
                  const canAfford = !maxed && save.reputationTokens >= cost;
                  return (
                    <div
                      key={perk.id}
                      className="rounded-xl p-3 bg-slate-950/90 border border-slate-800 flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{perk.icon}</span>
                          <div>
                            <div className="text-xs font-black text-white">{isEn ? perk.nameEn : perk.nameRo}</div>
                            <div className="text-[11px] text-slate-400">{isEn ? perk.descEn : perk.descRo}</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-amber-300 font-bold shrink-0 tabular-nums">
                          {lv}/{perk.maxLevel}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={maxed || !canAfford}
                        onClick={() => handleBuyPrestigePerk(perk.id)}
                        className={`w-full min-h-[34px] rounded-lg text-xs font-black font-mono cursor-pointer ${
                          maxed
                            ? 'bg-emerald-950 text-emerald-300'
                            : canAfford
                            ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {maxed ? 'MAX' : `${cost} ⭐`}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Achievements Grid */}
              <div className="text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider pt-2 border-t border-slate-800">
                {isEn
                  ? `Syndicate Trophies (${save.unlockedAchievements.length}/${CLICKER_ACHIEVEMENTS.length})`
                  : `Trofee Sindicat (${save.unlockedAchievements.length}/${CLICKER_ACHIEVEMENTS.length})`}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CLICKER_ACHIEVEMENTS.map((ach) => {
                  const got = save.unlockedAchievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`rounded-xl p-2.5 border flex items-center gap-2.5 ${
                        got
                          ? 'bg-emerald-950/35 border-emerald-500/45 text-white'
                          : 'bg-slate-950/50 border-slate-800/70 text-slate-500 opacity-75'
                      }`}
                    >
                      <span className="text-lg shrink-0">{got ? ach.icon : '🔒'}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{isEn ? ach.nameEn : ach.nameRo}</div>
                        <div className="text-[10px] font-mono text-emerald-300">
                          {isEn ? ach.bonusDescEn : ach.bonusDescRo} · +35 Rank
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODALS: Tech Boss Heist / VCPD Counter-Hack / Offline Earnings / Prestige Confirm / Help */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="max-w-lg w-full bg-slate-900 border-2 border-cyan-500/50 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4">
            {/* Offline Welcome Back */}
            {modal.type === 'offline' && (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-2xl">
                    ☁️
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">
                      {isEn ? 'Welcome Back to Vice Leonida!' : 'Bine ai revenit în Vice Leonida!'}
                    </h3>
                    <p className="text-xs text-slate-400 tabular-nums">
                      {isEn
                        ? `Your Botnet mined autonomously for ${Math.floor((modal.offlineSeconds || 0) / 60)} min.`
                        : `Rețeaua ta Botnet a lucrat autonom ${Math.floor((modal.offlineSeconds || 0) / 60)} min.`}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 text-center tabular-nums">
                  <div className="text-xs font-mono text-slate-400">{isEn ? 'OFFLINE REVENUE' : 'CÂȘTIG OFFLINE'}</div>
                  <div className="text-3xl font-black text-emerald-300 mt-1">
                    +{formatViceCash(modal.offlineEarned || 0)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playVictory();
                    const earned = modal.offlineEarned || 0;
                    setSave((prev) =>
                      applyProgressionUpdates({
                        ...prev,
                        cash: prev.cash + earned,
                        lifetimeCash: prev.lifetimeCash + earned,
                      })
                    );
                    setModal(null);
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm cursor-pointer"
                >
                  {isEn ? 'Claim Revenue & Resume' : 'Colectează & Continuă'}
                </button>
              </>
            )}

            {/* Boss Heist / VCPD Tech Breach */}
            {(modal.type === 'heist' || modal.type === 'vcpd') && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-black text-cyan-300 uppercase">
                    <Terminal className="w-4 h-4" />
                    <span>
                      {modal.type === 'vcpd'
                        ? isEn
                          ? 'VCPD FIREWALL COUNTER-HACK'
                          : 'CONTRAHACK FIREWALL VCPD'
                        : isEn
                        ? `VAULT BREACH · ${stats.district.bossTitleEn}`
                        : `SPARGERE SEIF · ${stats.district.bossTitleRo}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    className="text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {modal.binaryTarget !== undefined && modal.binaryBits ? (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-200 font-semibold">
                      {isEn
                        ? `Set the 5-bit binary switches below to match decimal code ${modal.binaryTarget}:`
                        : `Comută biții binari de mai jos pentru a forma codul zecimal ${modal.binaryTarget}:`}
                    </p>
                    <div className="grid grid-cols-5 gap-2 tabular-nums">
                      {[16, 8, 4, 2, 1].map((weight, idx) => {
                        const on = modal.binaryBits![idx] === 1;
                        return (
                          <button
                            key={weight}
                            type="button"
                            onClick={() => handleToggleBinaryBit(idx)}
                            className={`min-h-[68px] rounded-xl border-2 flex flex-col items-center justify-center gap-1 font-mono cursor-pointer transition ${
                              on
                                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                : 'bg-slate-950 border-slate-700 text-slate-400'
                            }`}
                          >
                            <span className="text-xl font-black">{on ? '1' : '0'}</span>
                            <span className="text-[10px]">bit {weight}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-center text-xs font-mono text-amber-300 tabular-nums">
                      {isEn ? 'Current Value:' : 'Valoare Curentă:'}{' '}
                      {modal.binaryBits[0] * 16 +
                        modal.binaryBits[1] * 8 +
                        modal.binaryBits[2] * 4 +
                        modal.binaryBits[3] * 2 +
                        modal.binaryBits[4]}
                    </div>
                  </div>
                ) : modal.question ? (
                  <div className="space-y-3">
                    <div className="text-[11px] font-mono text-fuchsia-300 font-bold">
                      {isEn ? modal.question.topicEn : modal.question.topicRo}
                    </div>
                    <p className="text-sm font-bold text-white leading-relaxed">
                      {isEn ? modal.question.promptEn : modal.question.promptRo}
                    </p>
                    {modal.question.codeSnippet && (
                      <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto">
                        {modal.question.codeSnippet}
                      </pre>
                    )}
                    <div className="grid grid-cols-1 gap-2">
                      {(isEn ? modal.question.optionsEn : modal.question.optionsRo).map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAnswerModalOption(idx)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-950 border border-slate-700 hover:border-cyan-400 text-left text-xs sm:text-sm font-semibold text-slate-100 cursor-pointer transition"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {modal.feedback && (
                      <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200">
                        {modal.feedback.text}
                      </div>
                    )}
                  </div>
                ) : null}

                {modal.type === 'heist' && (
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400">
                      {isEn ? 'Solve correctly for 100% Shards 💎' : 'Rezolvă corect pentru 100% Shards 💎'}
                    </span>
                    <button
                      type="button"
                      onClick={() => finalizeHeistSuccess(false, false)}
                      className="text-xs font-mono text-amber-300 hover:text-amber-200 underline cursor-pointer"
                    >
                      {isEn ? 'Auto-Bypass (50% Shards)' : 'Bypass Rapid (50% Shards)'}
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Prestige Confirm */}
            {modal.type === 'prestige' && (
              <>
                <h3 className="text-lg font-black text-amber-300">
                  {isEn ? 'Confirm Syndicate Reboot?' : 'Confirmi Resetarea Strategică (Prestige)?'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isEn
                    ? `You will receive +${stats.potentialTokens} ⭐ Reputation Tokens (+${stats.potentialTokens * 18}% permanent global output!). Your Cash, Rigs & Click Tech reset, while Crew, Vehicles, Achievements, Shards & Arcade Rank stay forever.`
                    : `Vei primi +${stats.potentialTokens} ⭐ Tokenuri Reputație (+${stats.potentialTokens * 18}% putere permanentă!). Banii și Rig-urile se resetează, iar Echipajul, Vehiculele, Trofeele, Shards și Scorul Clasament rămân salvate!`}
                </p>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    className="flex-1 min-h-[42px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                  >
                    {isEn ? 'Cancel' : 'Anulează'}
                  </button>
                  <button
                    type="button"
                    onClick={executePrestigeReboot}
                    className="flex-1 min-h-[42px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    {isEn ? `Reboot (+${stats.potentialTokens} ⭐)` : `Confirmă (+${stats.potentialTokens} ⭐)`}
                  </button>
                </div>
              </>
            )}

            {/* Help Guide */}
            {modal.type === 'help' && (
              <>
                <h3 className="text-lg font-black text-white">
                  {isEn ? 'Vice Leonida Syndicate · Strategy Guide' : 'Ghid Strategic Vice Leonida Clicker'}
                </h3>
                <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-cyan-300">1. {isEn ? '12 Districts & Boss Heists:' : '12 Districte & Seifuri Boss:'}</strong>{' '}
                    {isEn
                      ? 'Tap the Cyber Vault or grow Botnet Rigs to crack Vault HP, then solve a quick CS/Binary/Cyber challenge for full Shards 💎!'
                      : 'Dă click pe Seif sau cumpără Rig-uri Botnet; la 100% HP spargi Seiful printr-o provocare TIC/C++/Binar pentru Shards 💎!'}
                  </li>
                  <li>
                    <strong className="text-pink-300">2. {isEn ? 'Cyber-Heat (1★–5★):' : 'Cyber-Heat (1★–5★):'}</strong>{' '}
                    {isEn
                      ? 'Fast clicking boosts Cash up to +135%! Counter-hack VCPD trace alerts for massive bounties.'
                      : 'Click-ul rapid crește câștigul până la +135%! Contrahack-uiește alertele VCPD pentru recompense uriașe.'}
                  </li>
                  <li>
                    <strong className="text-amber-300">3. {isEn ? 'Fair Cloud Rank:' : 'Clasament Echitabil & Cloud:'}</strong>{' '}
                    {isEn
                      ? 'Earn Millions/Trillions of $V inside the game, while your Arcade Rank progresses fairly by districts cleared, tech puzzles, crew & trophies. Signed-in students sync automatically to Cloud!'
                      : 'Câștigi Milioane/Trilioane de $V în joc, dar Scorul de Clasament se calculează echitabil din nivele, puzzle-uri, trofee și echipaj. Elevii logați au salvare automată în Cloud!'}
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="w-full min-h-[42px] rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs cursor-pointer"
                >
                  {isEn ? 'Got It!' : 'Am Înțeles!'}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
