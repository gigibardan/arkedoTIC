import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Crown,
  Eye,
  EyeOff,
  FileSearch,
  Flame,
  Image as ImageIcon,
  Lock,
  MessageSquareWarning,
  Play,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  Square,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
  Waves,
  XCircle,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  AudioProfile,
  REAL_OR_AI_CASES,
  RealOrAiCase,
  RealOrAiCategoryId,
  RealOrAiLang,
  RealOrAiVerdict,
  getRealOrAiCategory,
} from '../../data/realOrAiData';
import {
  DuelRoomData,
  RealOrAiDuelAttackType,
  RealOrAiDuelSyncEvent,
  sendRealOrAiDuelEvent,
  updateDuelProgress,
} from '../../lib/duelService';
import { recordStudentDuelResult } from '../../lib/studentAuthService';

interface RealOrAiDuelGameProps {
  roomData?: DuelRoomData | null;
  isHost?: boolean;
  studentName?: string;
  studentAvatar?: string;
  onFinish?: (score: number, won: boolean) => void;
  onBack?: () => void;
}

type DuelPhase = 'BOT_SETUP' | 'PLAYING' | 'WAITING_RIVAL' | 'ROUND_DEBRIEF' | 'MATCH_OVER';
type BotDifficulty = 'junior' | 'analyst' | 'chief';

interface RoundRecap {
  caseData: RealOrAiCase;
  myVerdict: RealOrAiVerdict | 'timeout';
  rivalVerdict: RealOrAiVerdict | 'timeout';
  myCorrect: boolean;
  rivalCorrect: boolean;
  myPoints: number;
  rivalPoints: number;
  myTimeMs: number;
  rivalTimeMs: number;
  firstStrike: 'me' | 'rival' | 'none';
  confidenceHigh: boolean;
}

const TOTAL_ROUNDS = 10;
const BLITZ_PENALTY_SEC = 4;
const MAX_FAIR_DUEL_XP = 1000;

const BOT_PROFILES: Record<
  BotDifficulty,
  {
    nameRo: string;
    nameEn: string;
    descRo: string;
    descEn: string;
    accuracy: [number, number, number];
    minMs: number;
    maxMs: number;
    sabotageChance: number;
  }
> = {
  junior: {
    nameRo: 'Junior OSINT',
    nameEn: 'Junior OSINT',
    descRo: 'Acuratețe ~60% · Ideal pentru încălzire',
    descEn: 'Accuracy ~60% · Great warm-up pace',
    accuracy: [0.72, 0.58, 0.45],
    minMs: 5200,
    maxMs: 9800,
    sabotageChance: 0.2,
  },
  analyst: {
    nameRo: 'Analyst C2PA',
    nameEn: 'Analyst C2PA',
    descRo: 'Acuratețe ~76% · Duel echilibrat',
    descEn: 'Accuracy ~76% · Balanced competitive duel',
    accuracy: [0.85, 0.76, 0.66],
    minMs: 3600,
    maxMs: 7400,
    sabotageChance: 0.35,
  },
  chief: {
    nameRo: 'Chief Forensic',
    nameEn: 'Chief Forensic',
    descRo: 'Acuratețe ~88% · Nivel expert 2026',
    descEn: 'Accuracy ~88% · Expert 2026 challenge',
    accuracy: [0.94, 0.88, 0.8],
    minMs: 2500,
    maxMs: 5800,
    sabotageChance: 0.48,
  },
};

const SABOTAGE_META: Array<{
  type: RealOrAiDuelAttackType;
  labelRo: string;
  labelEn: string;
  descRo: string;
  descEn: string;
  icon: React.ReactNode;
}> = [
  {
    type: 'redacted_mask',
    labelRo: 'Redacted Mask',
    labelEn: 'Redacted Mask',
    descRo: 'Acoperă proba rivalului (2 clickuri Decrypt)',
    descEn: 'Obscures rival evidence (2 Decrypt taps)',
    icon: <EyeOff className="w-3.5 h-3.5 shrink-0" />,
  },
  {
    type: 'blitz_clock',
    labelRo: 'Blitz -4s',
    labelEn: 'Blitz -4s',
    descRo: 'Taie 4s din cronometrul rivalului',
    descEn: 'Cuts 4s from rival countdown',
    icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
  },
  {
    type: 'metadata_jam',
    labelRo: 'Metadata Jam',
    labelEn: 'Metadata Jam',
    descRo: 'Blochează Peek-ul C2PA al rivalului',
    descEn: 'Blocks rival C2PA Quick-Peek',
    icon: <ShieldOff className="w-3.5 h-3.5 shrink-0" />,
  },
];

function createDuelSoundEngine() {
  let ctx: AudioContext | null = null;
  const ensure = () => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    return ctx;
  };
  const tone = (freq: number, endFreq: number, dur: number, type: OscillatorType, vol: number, delay = 0) => {
    const ac = ensure();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  };
  return {
    click: () => tone(520, 420, 0.05, 'triangle', 0.05),
    hit: (firstStrike: boolean) => {
      tone(523, 523, 0.1, 'triangle', 0.07);
      tone(659, 659, 0.12, 'triangle', 0.07, 0.06);
      if (firstStrike) tone(880, 1046, 0.18, 'sine', 0.08, 0.12);
    },
    miss: () => {
      tone(210, 140, 0.18, 'sawtooth', 0.06);
      tone(140, 95, 0.22, 'square', 0.04, 0.1);
    },
    sabotage: () => {
      tone(300, 740, 0.12, 'sawtooth', 0.05);
      tone(740, 260, 0.14, 'triangle', 0.04, 0.09);
    },
    shield: () => {
      tone(640, 960, 0.16, 'sine', 0.06);
      tone(960, 1280, 0.14, 'triangle', 0.04, 0.08);
    },
    win: () => {
      tone(440, 440, 0.11, 'triangle', 0.07, 0);
      tone(554, 554, 0.11, 'triangle', 0.07, 0.09);
      tone(659, 659, 0.12, 'triangle', 0.07, 0.18);
      tone(880, 880, 0.32, 'sine', 0.09, 0.28);
    },
    playAudioCue: (profile: AudioProfile, onDone: () => void) => {
      const ac = ensure();
      if (!ac) {
        onDone();
        return () => {};
      }
      const isSynth =
        profile.kind === 'vocoder_flat' ||
        profile.kind === 'clone_breathless' ||
        profile.kind === 'clone_prosody';
      const now = ac.currentTime;
      const dur = 2.2;
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = isSynth ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(profile.pitchHz, now);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(isSynth ? 1380 : 960, now);
      filter.Q.setValueAtTime(isSynth ? 3.5 : 1.4, now);
      gain.gain.setValueAtTime(0.0001, now);
      const pulses = isSynth ? [0, 0.32, 0.64, 0.96, 1.28, 1.6] : [0, 0.26, 0.68, 1.12, 1.54];
      pulses.forEach((p, idx) => {
        const peak = isSynth ? 0.05 : 0.045 + ((idx * 17) % 24) / 1000;
        gain.gain.linearRampToValueAtTime(peak, now + p + 0.03);
        gain.gain.linearRampToValueAtTime(isSynth ? 0.001 : 0.012, now + p + (isSynth ? 0.2 : 0.24));
      });
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);
      const t = window.setTimeout(onDone, dur * 1000 + 60);
      return () => {
        window.clearTimeout(t);
        try {
          osc.stop();
        } catch {}
      };
    },
  };
}

function getTierSeconds(tier: 1 | 2 | 3): number {
  if (tier === 1) return 18;
  if (tier === 2) return 16;
  return 14;
}

function buildDuelDeck(caseIds?: string[]): RealOrAiCase[] {
  if (caseIds && caseIds.length > 0) {
    const map = new Map(REAL_OR_AI_CASES.map((c) => [c.id, c]));
    const matched = caseIds.map((id) => map.get(id)).filter((c): c is RealOrAiCase => Boolean(c));
    if (matched.length >= TOTAL_ROUNDS) return matched.slice(0, TOTAL_ROUNDS);
  }
  const t1 = [...REAL_OR_AI_CASES.filter((c) => c.tier === 1)].sort(() => Math.random() - 0.5).slice(0, 4);
  const t2 = [...REAL_OR_AI_CASES.filter((c) => c.tier === 2)].sort(() => Math.random() - 0.5).slice(0, 3);
  const t3 = [...REAL_OR_AI_CASES.filter((c) => c.tier === 3)].sort(() => Math.random() - 0.5).slice(0, 3);
  const picked = [...t1, ...t2, ...t3];
  if (picked.filter((c) => c.category === 'visual').length < 2) {
    const extra = REAL_OR_AI_CASES.find((c) => c.category === 'visual' && !picked.some((p) => p.id === c.id));
    if (extra) picked[0] = extra;
  }
  return picked.slice(0, TOTAL_ROUNDS);
}

function computeRoundPoints(params: {
  tier: 1 | 2 | 3;
  correct: boolean;
  elapsedMs: number;
  maxSec: number;
  streakAfter: number;
  firstStrike: boolean;
  confidenceHigh: boolean;
}): number {
  const { tier, correct, elapsedMs, maxSec, streakAfter, firstStrike, confidenceHigh } = params;
  if (!correct) {
    return confidenceHigh ? -90 : 0;
  }
  const base = tier === 1 ? 180 : tier === 2 ? 230 : 280;
  const speedRatio = Math.max(0, Math.min(1, 1 - elapsedMs / (maxSec * 1000)));
  const speedBonus = Math.round(speedRatio * 90);
  const streakBonus = Math.min(streakAfter, 5) * 25;
  const fsBonus = firstStrike ? 75 : 0;
  const subtotal = base + speedBonus + streakBonus + fsBonus;
  return confidenceHigh ? Math.round(subtotal * 1.8) : subtotal;
}

const CategoryIcon: React.FC<{ category: RealOrAiCategoryId; className?: string }> = ({
  category,
  className = 'w-3.5 h-3.5',
}) => {
  switch (category) {
    case 'visual':
      return <ImageIcon className={className} />;
    case 'text':
      return <FileSearch className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'audio':
      return <Waves className={className} />;
    case 'scam':
      return <MessageSquareWarning className={className} />;
    case 'provenance':
      return <ShieldCheck className={className} />;
  }
};

const CompactSpectrogram: React.FC<{
  profile: AudioProfile;
  isPlaying: boolean;
  lang: RealOrAiLang;
  onTogglePlay: () => void;
}> = ({ profile, isPlaying, lang, onTogglePlay }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const isSynth =
      profile.kind === 'vocoder_flat' ||
      profile.kind === 'clone_breathless' ||
      profile.kind === 'clone_prosody';
    let raf = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (isPlaying) phaseRef.current += 0.08;
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);
      const bars = 56;
      const bw = w / bars;
      const p = phaseRef.current;
      for (let i = 0; i < bars; i++) {
        let amp = 0.2;
        if (profile.kind === 'vocoder_flat') {
          amp = (i % 12 === 5 || i % 12 === 6 ? 0.03 : 1) * (0.58 + 0.14 * Math.sin(i * 0.9 + p * 2.2));
        } else if (profile.kind === 'clone_breathless') {
          amp = 0.65 + 0.09 * Math.cos(i * 0.7 + p * 2.4);
        } else if (profile.kind === 'clone_prosody') {
          amp = 0.35 + 0.38 * Math.abs(Math.sin(((i % 14) / 14) * Math.PI + p * 1.5));
        } else {
          const env = Math.max(0.12, Math.sin((i / bars) * Math.PI * 5 + 0.4 + p * 0.7) * 0.5 + 0.45);
          amp = Math.max(0.08, Math.min(0.95, env * 0.8 + Math.sin(i * 2.1 + p * 2) * 0.15));
        }
        const bh = Math.max(4, amp * h * 0.68);
        ctx.fillStyle = isSynth ? '#a78bfa' : '#34d399';
        ctx.fillRect(i * bw + 1, (h - bh) / 2, Math.max(2, bw - 2), bh);
      }
      if (isPlaying) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [profile, isPlaying]);

  return (
    <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950 p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono text-slate-300 break-words min-w-0">
          {profile.noiseFloorDb} · {profile.pauseVarianceMs}
        </span>
        <button
          type="button"
          onClick={onTogglePlay}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold whitespace-nowrap shrink-0 cursor-pointer ${
            isPlaying
              ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40'
              : 'bg-violet-500/20 text-violet-200 border border-violet-500/40'
          }`}
        >
          {isPlaying ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
          <span>{isPlaying ? (lang === 'en' ? 'Stop' : 'Oprește') : (lang === 'en' ? 'Play cue' : 'Redă')}</span>
        </button>
      </div>
      <canvas ref={canvasRef} width={560} height={110} className="w-full max-w-full h-24 sm:h-28 rounded-xl border border-slate-800 block" />
      <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed break-words">{profile.transcript[lang]}</p>
    </div>
  );
};

export const RealOrAiDuelGame: React.FC<RealOrAiDuelGameProps> = ({
  roomData,
  isHost = true,
  studentName = 'Detectiv TIC',
  studentAvatar = '🔍',
  onFinish,
  onBack,
}) => {
  const { lang: appLang } = useLanguage();
  const lang: RealOrAiLang = appLang === 'en' ? 'en' : 'ro';

  const isLivePvP = Boolean(roomData && roomData.guest && roomData.guest.id !== 'practice_bot');
  const soundRef = useRef<ReturnType<typeof createDuelSoundEngine> | null>(null);
  if (!soundRef.current && typeof window !== 'undefined') {
    soundRef.current = createDuelSoundEngine();
  }
  const stopAudioRef = useRef<(() => void) | null>(null);

  const [botDiff, setBotDiff] = useState<BotDifficulty>('analyst');
  const [deckSeed, setDeckSeed] = useState(0);
  const deck = useMemo(
    () => buildDuelDeck(roomData?.realOrAiDuelCaseIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roomData?.roomCode, roomData?.realOrAiDuelCaseIds?.join(','), deckSeed]
  );

  const opponentName = isLivePvP
    ? (isHost ? roomData?.guest?.name : roomData?.host?.name) || (lang === 'en' ? 'Rival Detective' : 'Adversar Forensic')
    : BOT_PROFILES[botDiff][lang === 'en' ? 'nameEn' : 'nameRo'];
  const opponentAvatar = isLivePvP
    ? (isHost ? roomData?.guest?.avatar : roomData?.host?.avatar) || '🕵️'
    : '🤖';

  const [phase, setPhase] = useState<DuelPhase>(isLivePvP ? 'PLAYING' : 'BOT_SETUP');
  const [roundIdx, setRoundIdx] = useState(0);
  const [muted, setMuted] = useState(false);

  // Scores & Momentum
  const [myScore, setMyScore] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [myStreak, setMyStreak] = useState(0);
  const [rivalStreak, setRivalStreak] = useState(0);
  const [myCorrectCount, setMyCorrectCount] = useState(0);
  const [rivalCorrectCount, setRivalCorrectCount] = useState(0);
  const [myFirstStrikes, setMyFirstStrikes] = useState(0);
  const [myTotalMs, setMyTotalMs] = useState(0);
  const [rivalTotalMs, setRivalTotalMs] = useState(0);

  // Tactical Resources
  const [empCells, setEmpCells] = useState(1);
  const [shieldAvailable, setShieldAvailable] = useState(true);
  const [shieldsBlocked, setShieldsBlocked] = useState(0);
  const [queuedAttackForMe, setQueuedAttackForMe] = useState<RealOrAiDuelAttackType | null>(null);
  const [activeMaskTaps, setActiveMaskTaps] = useState(0);
  const [metadataJammed, setMetadataJammed] = useState(false);
  const [peekOpen, setPeekOpen] = useState(false);
  const [sentAttackThisRound, setSentAttackThisRound] = useState(false);
  const [confidenceHigh, setConfidenceHigh] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Round Timer & Verdicts
  const [roundMaxSec, setRoundMaxSec] = useState(getTierSeconds(deck[0]?.tier ?? 1));
  const [timeLeft, setTimeLeft] = useState(getTierSeconds(deck[0]?.tier ?? 1));
  const roundStartRef = useRef<number>(Date.now());
  const [myChoice, setMyChoice] = useState<{ verdict: RealOrAiVerdict | 'timeout'; elapsedMs: number; confidenceHigh: boolean } | null>(null);
  const [rivalChoice, setRivalChoice] = useState<{ verdict: RealOrAiVerdict | 'timeout'; elapsedMs: number; confidenceHigh: boolean } | null>(null);
  const [lastRecap, setLastRecap] = useState<RoundRecap | null>(null);
  const [recaps, setRecaps] = useState<RoundRecap[]>([]);

  // Visual / Audio Helpers
  const [zoomed, setZoomed] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [copiedCard, setCopiedCard] = useState(false);
  const [awardedXpDisplay, setAwardedXpDisplay] = useState(0);

  // Firestore event sync logs
  const myEventsRef = useRef<RealOrAiDuelSyncEvent[]>([]);
  const processedRivalEventIds = useRef<Set<string>>(new Set());
  const recordedMatchRef = useRef(false);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const currentCase = deck[roundIdx];
  const currentCat = currentCase ? getRealOrAiCategory(currentCase.category) : null;

  const stopAudio = useCallback(() => {
    if (stopAudioRef.current) {
      stopAudioRef.current();
      stopAudioRef.current = null;
    }
    setIsAudioPlaying(false);
  }, []);

  useEffect(() => () => {
    stopAudio();
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, [stopAudio]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const broadcastEvent = useCallback(
    (event: Omit<RealOrAiDuelSyncEvent, 'id' | 'createdAt'>) => {
      if (!isLivePvP || !roomData?.roomCode) return;
      const full: RealOrAiDuelSyncEvent = {
        ...event,
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: Date.now(),
      };
      myEventsRef.current = [...myEventsRef.current.slice(-24), full];
      void sendRealOrAiDuelEvent(roomData.roomCode, isHost, myEventsRef.current);
    },
    [isHost, isLivePvP, roomData?.roomCode]
  );

  // Subscribe to rival events in Live PvP
  useEffect(() => {
    if (!isLivePvP || !roomData) return;
    const rivalEvents = (isHost ? roomData.guestRealOrAiEvents : roomData.hostRealOrAiEvents) || [];
    for (const ev of rivalEvents) {
      if (processedRivalEventIds.current.has(ev.id)) continue;
      processedRivalEventIds.current.add(ev.id);
      if (ev.kind === 'round_solved' && ev.roundIndex === roundIdx) {
        setRivalChoice({
          verdict: ev.verdict ?? 'timeout',
          elapsedMs: ev.elapsedMs ?? roundMaxSec * 1000,
          confidenceHigh: Boolean(ev.confidenceHigh),
        });
      } else if (ev.kind === 'redacted_mask' || ev.kind === 'blitz_clock' || ev.kind === 'metadata_jam') {
        setQueuedAttackForMe(ev.kind);
        showToast(
          lang === 'en'
            ? `Incoming sabotage queued for next round!`
            : `Sabotaj rival pregătit pentru runda următoare!`
        );
      }
    }
  }, [isHost, isLivePvP, lang, roomData, roundIdx, roundMaxSec, showToast]);

  // Begin a round cleanly applying any queued sabotage
  const beginRound = useCallback(
    (idx: number, incomingAttack: RealOrAiDuelAttackType | null) => {
      stopAudio();
      const nextCase = deck[idx];
      if (!nextCase) return;
      let maxSec = getTierSeconds(nextCase.tier);
      let maskTaps = 0;
      let jammed = false;

      if (incomingAttack === 'blitz_clock') {
        maxSec = Math.max(8, maxSec - BLITZ_PENALTY_SEC);
      } else if (incomingAttack === 'redacted_mask') {
        maskTaps = 2;
      } else if (incomingAttack === 'metadata_jam') {
        jammed = true;
      }

      setRoundIdx(idx);
      setRoundMaxSec(maxSec);
      setTimeLeft(maxSec);
      setActiveMaskTaps(maskTaps);
      setMetadataJammed(jammed);
      setQueuedAttackForMe(null);
      setPeekOpen(false);
      setSentAttackThisRound(false);
      setConfidenceHigh(false);
      setZoomed(false);
      setMyChoice(null);
      setRivalChoice(null);
      setLastRecap(null);
      roundStartRef.current = Date.now();
      setPhase('PLAYING');
    },
    [deck, stopAudio]
  );

  // Start match against Cyber-Bot
  const startBotMatch = (diff: BotDifficulty) => {
    setBotDiff(diff);
    setMyScore(0);
    setRivalScore(0);
    setMyStreak(0);
    setRivalStreak(0);
    setMyCorrectCount(0);
    setRivalCorrectCount(0);
    setMyFirstStrikes(0);
    setMyTotalMs(0);
    setRivalTotalMs(0);
    setEmpCells(1);
    setShieldAvailable(true);
    setShieldsBlocked(0);
    setRecaps([]);
    recordedMatchRef.current = false;
    setAwardedXpDisplay(0);
    if (!muted) soundRef.current?.click();
    beginRound(0, null);
  };

  // Cyber-Bot simulated verdict per round
  useEffect(() => {
    if (isLivePvP || (phase !== 'PLAYING' && phase !== 'WAITING_RIVAL') || !currentCase || rivalChoice) return;
    const profile = BOT_PROFILES[botDiff];
    const acc = profile.accuracy[currentCase.tier - 1];
    const delay = profile.minMs + Math.random() * (profile.maxMs - profile.minMs);
    const timer = window.setTimeout(() => {
      const right = Math.random() < acc;
      const verdict: RealOrAiVerdict = right
        ? currentCase.verdict
        : currentCase.verdict === 'real'
        ? 'ai'
        : 'real';
      const confHigh = right && Math.random() < 0.28;
      setRivalChoice({ verdict, elapsedMs: Math.round(delay), confidenceHigh: confHigh });
      if (Math.random() < profile.sabotageChance && roundIdx < TOTAL_ROUNDS - 1) {
        const attacks: RealOrAiDuelAttackType[] = ['redacted_mask', 'blitz_clock', 'metadata_jam'];
        setQueuedAttackForMe(attacks[Math.floor(Math.random() * attacks.length)]);
      }
    }, Math.min(delay, roundMaxSec * 920));
    return () => window.clearTimeout(timer);
  }, [botDiff, currentCase, isLivePvP, phase, rivalChoice, roundIdx, roundMaxSec]);

  // Countdown tick
  useEffect(() => {
    if (phase !== 'PLAYING' && phase !== 'WAITING_RIVAL') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))));
    }, 100);
    return () => window.clearInterval(id);
  }, [phase]);

  const lockMyVerdict = useCallback(
    (verdict: RealOrAiVerdict | 'timeout') => {
      if (phase !== 'PLAYING' || myChoice || !currentCase) return;
      stopAudio();
      const elapsedMs = Math.min(roundMaxSec * 1000, Date.now() - roundStartRef.current);
      const entry = { verdict, elapsedMs, confidenceHigh };
      setMyChoice(entry);
      if (!muted) {
        if (verdict === currentCase.verdict) soundRef.current?.click();
        else soundRef.current?.miss();
      }
      broadcastEvent({
        kind: 'round_solved',
        roundIndex: roundIdx,
        verdict,
        correct: verdict !== 'timeout' && verdict === currentCase.verdict,
        elapsedMs,
        confidenceHigh,
      });
      setPhase('WAITING_RIVAL');
    },
    [broadcastEvent, confidenceHigh, currentCase, muted, myChoice, phase, roundIdx, roundMaxSec, stopAudio]
  );

  // Timeout triggers lock for player (and rival if Live PvP hangs too long)
  useEffect(() => {
    if (timeLeft > 0) return;
    if (phase === 'PLAYING' && !myChoice) {
      lockMyVerdict('timeout');
    } else if (phase === 'WAITING_RIVAL' && !rivalChoice) {
      setRivalChoice({ verdict: 'timeout', elapsedMs: roundMaxSec * 1000, confidenceHigh: false });
    }
  }, [lockMyVerdict, myChoice, phase, rivalChoice, roundMaxSec, timeLeft]);

  // Resolve round once BOTH players locked
  useEffect(() => {
    if ((phase !== 'WAITING_RIVAL' && phase !== 'PLAYING') || !myChoice || !rivalChoice || !currentCase) return;

    const myCorrect = myChoice.verdict !== 'timeout' && myChoice.verdict === currentCase.verdict;
    const rivalCorrect = rivalChoice.verdict !== 'timeout' && rivalChoice.verdict === currentCase.verdict;

    let firstStrike: 'me' | 'rival' | 'none' = 'none';
    if (myCorrect && (!rivalCorrect || myChoice.elapsedMs <= rivalChoice.elapsedMs)) firstStrike = 'me';
    else if (rivalCorrect && (!myCorrect || rivalChoice.elapsedMs < myChoice.elapsedMs)) firstStrike = 'rival';

    const nextMyStreak = myCorrect ? myStreak + 1 : 0;
    const nextRivalStreak = rivalCorrect ? rivalStreak + 1 : 0;

    const myPts = computeRoundPoints({
      tier: currentCase.tier,
      correct: myCorrect,
      elapsedMs: myChoice.elapsedMs,
      maxSec: roundMaxSec,
      streakAfter: nextMyStreak,
      firstStrike: firstStrike === 'me',
      confidenceHigh: myChoice.confidenceHigh,
    });
    const rivalPts = computeRoundPoints({
      tier: currentCase.tier,
      correct: rivalCorrect,
      elapsedMs: rivalChoice.elapsedMs,
      maxSec: roundMaxSec,
      streakAfter: nextRivalStreak,
      firstStrike: firstStrike === 'rival',
      confidenceHigh: rivalChoice.confidenceHigh,
    });

    const newMyScore = Math.max(0, myScore + myPts);
    const newRivalScore = Math.max(0, rivalScore + rivalPts);

    setMyScore(newMyScore);
    setRivalScore(newRivalScore);
    setMyStreak(nextMyStreak);
    setRivalStreak(nextRivalStreak);
    if (myCorrect) {
      setMyCorrectCount((c) => c + 1);
      setEmpCells((e) => Math.min(3, e + 1));
      if (!muted) soundRef.current?.hit(firstStrike === 'me');
    }
    if (rivalCorrect) setRivalCorrectCount((c) => c + 1);
    if (firstStrike === 'me') setMyFirstStrikes((f) => f + 1);
    setMyTotalMs((t) => t + myChoice.elapsedMs);
    setRivalTotalMs((t) => t + rivalChoice.elapsedMs);

    const recap: RoundRecap = {
      caseData: currentCase,
      myVerdict: myChoice.verdict,
      rivalVerdict: rivalChoice.verdict,
      myCorrect,
      rivalCorrect,
      myPoints: myPts,
      rivalPoints: rivalPts,
      myTimeMs: myChoice.elapsedMs,
      rivalTimeMs: rivalChoice.elapsedMs,
      firstStrike,
      confidenceHigh: myChoice.confidenceHigh,
    };
    setLastRecap(recap);
    setRecaps((prev) => [...prev, recap]);
    setPhase('ROUND_DEBRIEF');

    if (isLivePvP && roomData?.roomCode) {
      void updateDuelProgress(roomData.roomCode, isHost, {
        score: newMyScore,
        progress: Math.round(((roundIdx + 1) / TOTAL_ROUNDS) * 100),
      });
    }
  }, [
    currentCase,
    isHost,
    isLivePvP,
    muted,
    myChoice,
    myScore,
    myStreak,
    phase,
    rivalChoice,
    rivalScore,
    rivalStreak,
    roomData?.roomCode,
    roundIdx,
    roundMaxSec,
  ]);

  const sendSabotage = (type: RealOrAiDuelAttackType) => {
    if (empCells <= 0 || sentAttackThisRound || roundIdx >= TOTAL_ROUNDS - 1) return;
    setEmpCells((e) => Math.max(0, e - 1));
    setSentAttackThisRound(true);
    if (!muted) soundRef.current?.sabotage();
    broadcastEvent({ kind: type });
    showToast(
      lang === 'en'
        ? `Dispatched ${type.replace('_', ' ')} for next round!`
        : `Sabotaj trimis pentru runda următoare!`
    );
  };

  const activateFirewallShield = () => {
    if (!shieldAvailable || !queuedAttackForMe) return;
    setShieldAvailable(false);
    setQueuedAttackForMe(null);
    setShieldsBlocked((b) => b + 1);
    if (!muted) soundRef.current?.shield();
    showToast(lang === 'en' ? 'Firewall Shield deflected incoming sabotage!' : 'Scutul Firewall a blocat sabotajul rival!');
  };

  const finalizeMatch = useCallback(() => {
    if (recordedMatchRef.current) {
      setPhase('MATCH_OVER');
      return;
    }
    recordedMatchRef.current = true;

    const myAvg = myTotalMs / Math.max(1, TOTAL_ROUNDS);
    const rivalAvg = rivalTotalMs / Math.max(1, TOTAL_ROUNDS);
    const won =
      myScore > rivalScore ||
      (myScore === rivalScore && myCorrectCount > rivalCorrectCount) ||
      (myScore === rivalScore && myCorrectCount === rivalCorrectCount && myAvg <= rivalAvg);

    const accBonus = Math.round((myCorrectCount / TOTAL_ROUNDS) * 280);
    const strikeBonus = Math.min(200, myFirstStrikes * 30 + shieldsBlocked * 40);
    const fairXP = Math.min(MAX_FAIR_DUEL_XP, Math.max(120, (won ? 320 : 120) + accBonus + strikeBonus));
    const actualAwardedXP = won ? fairXP : Math.round(fairXP / 4);

    setAwardedXpDisplay(actualAwardedXP);
    setPhase('MATCH_OVER');

    if (won) {
      if (!muted) soundRef.current?.win();
      void confetti({ particleCount: 70, spread: 68, origin: { y: 0.6 } });
    }
    recordStudentDuelResult(won, 'real_or_ai_duel', fairXP);
    onFinish?.(myScore, won);
  }, [
    muted,
    myCorrectCount,
    myFirstStrikes,
    myScore,
    myTotalMs,
    onFinish,
    rivalCorrectCount,
    rivalScore,
    rivalTotalMs,
    shieldsBlocked,
  ]);

  const advanceRound = useCallback(() => {
    if (phase !== 'ROUND_DEBRIEF') return;
    if (roundIdx + 1 >= TOTAL_ROUNDS) {
      finalizeMatch();
    } else {
      beginRound(roundIdx + 1, queuedAttackForMe);
    }
  }, [beginRound, finalizeMatch, phase, queuedAttackForMe, roundIdx]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === 'm') setMuted((m) => !m);
      else if (phase === 'PLAYING' && activeMaskTaps === 0) {
        if (k === 'r') lockMyVerdict('real');
        if (k === 'a' || k === 'i') lockMyVerdict('ai');
      } else if (phase === 'ROUND_DEBRIEF' && (k === 'enter' || k === ' ')) {
        e.preventDefault();
        advanceRound();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeMaskTaps, advanceRound, lockMyVerdict, phase]);

  const toggleAudioPlay = () => {
    if (!currentCase?.audioProfile) return;
    if (isAudioPlaying) {
      stopAudio();
      return;
    }
    setIsAudioPlaying(true);
    if (!muted && soundRef.current) {
      stopAudioRef.current = soundRef.current.playAudioCue(currentCase.audioProfile, () => {
        setIsAudioPlaying(false);
        stopAudioRef.current = null;
      });
    } else {
      const t = window.setTimeout(() => setIsAudioPlaying(false), 2200);
      stopAudioRef.current = () => window.clearTimeout(t);
    }
  };

  // Tug-of-war ratio (0..100, 50 = even)
  const diff = myScore - rivalScore;
  const tugPct = Math.max(8, Math.min(92, 50 + Math.max(-42, Math.min(42, diff / 28))));

  const handleCopyResult = () => {
    const myAvg = myTotalMs / Math.max(1, TOTAL_ROUNDS);
    const rivalAvg = rivalTotalMs / Math.max(1, TOTAL_ROUNDS);
    const myAvgSec = (myAvg / 1000).toFixed(1);
    const won =
      myScore > rivalScore ||
      (myScore === rivalScore && myCorrectCount > rivalCorrectCount) ||
      (myScore === rivalScore && myCorrectCount === rivalCorrectCount && myAvg <= rivalAvg);
    const text =
      lang === 'en'
        ? `Real or AI? 1v1 Forensic Duel — ${won ? 'WIN' : 'REMATCH'} | ${myScore} vs ${rivalScore} | ${myCorrectCount}/10 correct | Avg ${myAvgSec}s | ${myFirstStrikes} First-Strikes | ArkyEdu.com/duel/real-sau-ai-1v1/en/`
        : `Real sau AI? 1v1 Duelul Forensic — ${won ? 'VICTORIE' : 'REVANȘĂ'} | ${myScore} vs ${rivalScore} | ${myCorrectCount}/10 corecte | Medie ${myAvgSec}s | ${myFirstStrikes} First-Strike | ArkyEdu.com/duel/real-sau-ai-1v1/`;
    void navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedCard(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedCard(false);
      copyTimerRef.current = null;
    }, 2200);
  };

  // ==================== HEADER ====================
  const renderHeader = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-800">
      <div className="flex items-center gap-2.5 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={() => {
              stopAudio();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Duel Hub' : 'Arena Duel'}</span>
          </button>
        )}
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-bold text-white truncate">
            {lang === 'en' ? 'Real or AI? 1v1 Forensic Duel' : 'Real sau AI? 1v1: Duelul Forensic'}
          </div>
          <div className="text-[11px] font-mono text-slate-400 truncate">
            {isLivePvP
              ? lang === 'en'
                ? 'Live Cloud PvP · 10 Shared Cases'
                : 'PvP Live Cloud · 10 Cazuri Comune'
              : lang === 'en'
              ? 'Practice vs Cyber-Bot · Fair 1,000 XP Cap'
              : 'Duel vs Cyber-Bot · Scor Echitabil max 1.000 XP'}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? 'Unmute' : 'Mute'}
        className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800 cursor-pointer shrink-0"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );

  // ==================== BOT SETUP ====================
  if (phase === 'BOT_SETUP') {
    return (
      <div className="w-full min-w-0 max-w-4xl mx-auto p-1 sm:p-5 space-y-4 sm:space-y-5 overflow-x-hidden">
        {renderHeader()}

        <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 min-h-[210px] flex flex-col justify-end">
          <img
            src="/assets/og-real-or-ai-duel.jpg"
            alt={lang === 'en' ? 'Real or AI 1v1 forensic duel banner' : 'Real sau AI 1v1 duel forensic'}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="relative p-5 sm:p-7 space-y-2">
            <div className="text-xs font-mono text-amber-300 font-semibold">
              {lang === 'en'
                ? '10 Shared Cases · First-Strike +75 · Tactical Sabotages'
                : '10 Cazuri Comune · First-Strike +75 · Sabotaje Tactice'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {lang === 'en' ? 'Pick Your Forensic Rival' : 'Alege Dificultatea Rivalului'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
              {lang === 'en'
                ? 'Same 10 cases, zero RNG edge. Answer faster for +75 First-Strike, risk 1.8× All-In stakes, and use earned EMP cells for Redacted Mask, Blitz -4s, or Metadata Jam.'
                : 'Aceleași 10 cazuri pentru ambii jucători, zero noroc nedrept. Răspunde primul pentru +75 First-Strike, riscă 1.8× la All-In și blochează sabotajele cu Scutul Firewall.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {(['junior', 'analyst', 'chief'] as BotDifficulty[]).map((diffKey) => {
            const p = BOT_PROFILES[diffKey];
            const selected = botDiff === diffKey;
            return (
              <button
                key={diffKey}
                type="button"
                onClick={() => startBotMatch(diffKey)}
                className={`text-left rounded-2xl p-5 border transition-colors cursor-pointer space-y-2.5 ${
                  selected
                    ? 'border-amber-400/70 bg-amber-500/10 hover:bg-amber-500/15'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-white">{p[lang === 'en' ? 'nameEn' : 'nameRo']}</span>
                  <Swords className="w-4 h-4 text-amber-300 shrink-0" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{p[lang === 'en' ? 'descEn' : 'descRo']}</p>
                <div className="text-xs font-mono font-bold text-teal-300 pt-1">
                  {lang === 'en' ? 'Start Duel →' : 'Începe Duelul →'}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== MATCH OVER PODIUM ====================
  if (phase === 'MATCH_OVER') {
    const myAvg = myTotalMs / Math.max(1, TOTAL_ROUNDS);
    const rivalAvg = rivalTotalMs / Math.max(1, TOTAL_ROUNDS);
    const won =
      myScore > rivalScore ||
      (myScore === rivalScore && myCorrectCount > rivalCorrectCount) ||
      (myScore === rivalScore && myCorrectCount === rivalCorrectCount && myAvg <= rivalAvg);

    return (
      <div className="w-full min-w-0 max-w-4xl mx-auto p-1 sm:p-5 space-y-4 sm:space-y-5 overflow-x-hidden">
        {renderHeader()}

        <div className="rounded-3xl border border-slate-700/80 bg-slate-900/95 p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/40 text-amber-300 mb-1">
              {won ? <Crown className="w-7 h-7" /> : <Trophy className="w-7 h-7" />}
            </div>
            <div className="text-xs font-mono text-teal-300 font-semibold">
              {lang === 'en' ? 'Final Forensic Verdict' : 'Verdictul Final al Duelului'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {won
                ? lang === 'en'
                  ? 'Victory — Sharpest Analyst!'
                  : 'Victorie — Cel Mai Bun Detectiv!'
                : lang === 'en'
                ? 'Close Duel — Ready for Rematch?'
                : 'Duel Strâns — Hai la Revanșă!'}
            </h2>
            <p className="text-xs sm:text-sm text-amber-300 font-mono font-bold tabular-nums">
              +{awardedXpDisplay} XP ({lang === 'en' ? 'Fair Duel Cap' : 'Plafon Echitabil'} {MAX_FAIR_DUEL_XP} XP)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 tabular-nums">
            <div className={`rounded-2xl border p-4 space-y-2 ${won ? 'border-emerald-400/50 bg-emerald-950/25' : 'border-slate-800 bg-slate-950/80'}`}>
              <div className="flex items-center justify-between text-sm font-bold text-white">
                <span>{studentAvatar} {studentName}</span>
                <span className="text-amber-300 font-mono">{myScore} pts</span>
              </div>
              <div className="text-xs text-slate-300 flex flex-wrap gap-x-3 gap-y-1 font-mono">
                <span>{myCorrectCount}/{TOTAL_ROUNDS} {lang === 'en' ? 'correct' : 'corecte'}</span>
                <span>{(myAvg / 1000).toFixed(1)}s {lang === 'en' ? 'avg' : 'medie'}</span>
                <span>{myFirstStrikes} First-Strike</span>
              </div>
            </div>
            <div className={`rounded-2xl border p-4 space-y-2 ${!won ? 'border-rose-400/50 bg-rose-950/25' : 'border-slate-800 bg-slate-950/80'}`}>
              <div className="flex items-center justify-between text-sm font-bold text-white">
                <span>{opponentAvatar} {opponentName}</span>
                <span className="text-slate-300 font-mono">{rivalScore} pts</span>
              </div>
              <div className="text-xs text-slate-400 flex flex-wrap gap-x-3 gap-y-1 font-mono">
                <span>{rivalCorrectCount}/{TOTAL_ROUNDS} {lang === 'en' ? 'correct' : 'corecte'}</span>
                <span>{(rivalAvg / 1000).toFixed(1)}s {lang === 'en' ? 'avg' : 'medie'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMyScore(0);
                setRivalScore(0);
                setMyStreak(0);
                setRivalStreak(0);
                setMyCorrectCount(0);
                setRivalCorrectCount(0);
                setMyFirstStrikes(0);
                setMyTotalMs(0);
                setRivalTotalMs(0);
                setEmpCells(1);
                setShieldAvailable(true);
                setShieldsBlocked(0);
                setRecaps([]);
                setAwardedXpDisplay(0);
                recordedMatchRef.current = false;
                myEventsRef.current = [];
                processedRivalEventIds.current.clear();
                setDeckSeed((s) => s + 1);
                if (isLivePvP) beginRound(0, null);
                else setPhase('BOT_SETUP');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{lang === 'en' ? 'Rematch' : 'Revanșă'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyResult}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold text-sm cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>{copiedCard ? (lang === 'en' ? 'Copied!' : 'Copiat!') : (lang === 'en' ? 'Copy Match Card' : 'Copiază Rezultatul')}</span>
            </button>
            <a
              href={lang === 'en' ? '/arcade/real-sau-ai/en/' : '/arcade/real-sau-ai/'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-teal-500/40 text-teal-300 hover:text-teal-200 font-semibold text-sm"
            >
              <span>{lang === 'en' ? 'Solo 30-Case Lab →' : 'Antrenament Solo (30 Cazuri) →'}</span>
            </a>
          </div>

          {/* 10-Round Forensic Recap */}
          <div className="space-y-2.5 pt-3 border-t border-slate-800">
            <div className="text-xs font-mono text-slate-400">
              {lang === 'en' ? '10-Round Case Breakdown' : 'Recapitulare 10 Runde & Reguli 2026'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
              {recaps.map((r, i) => (
                <div key={r.caseData.id + i} className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white truncate">
                      {i + 1}. {r.caseData.title[lang]}
                    </span>
                    <span className={`font-mono font-bold shrink-0 ${r.myCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {r.myCorrect ? `+${r.myPoints}` : r.myPoints}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {r.caseData.verdict.toUpperCase()} · {r.caseData.rule2026.tag}
                    {r.firstStrike === 'me' ? ' · First-Strike' : ''}
                  </div>
                  <div className="text-slate-300 leading-relaxed">{r.caseData.rule2026.text[lang]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE ROUND & DEBRIEF ====================
  if (!currentCase || !currentCat) return null;
  const timerPct = Math.max(0, Math.min(100, (timeLeft / roundMaxSec) * 100));

  const renderEvidence = (revealHotspots: boolean) => {
    if (currentCase.category === 'visual' && currentCase.imageUrl) {
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-400">
              {lang === 'en' ? 'Educational forensic simulation' : 'Simulare forensic educațională'}
            </span>
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
              <span>{zoomed ? '1×' : '2×'}</span>
            </button>
          </div>
          <div
            onClick={() => setZoomed((z) => !z)}
            className="relative aspect-[4/3] w-full max-h-[360px] overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 cursor-zoom-in"
          >
            <img
              src={currentCase.imageUrl}
              alt={currentCase.imageAlt?.[lang] ?? currentCase.title[lang]}
              className={`w-full h-full object-cover transition-transform duration-300 ${zoomed ? 'scale-[1.75]' : 'scale-100'}`}
              draggable={false}
            />
            {revealHotspots &&
              currentCase.hotspots?.map((hs, idx) => (
                <div
                  key={idx}
                  className="absolute pointer-events-none flex items-center justify-center"
                  style={{
                    left: `${hs.x - hs.r / 2}%`,
                    top: `${hs.y - hs.r / 2}%`,
                    width: `${hs.r}%`,
                    height: `${hs.r * 1.25}%`,
                  }}
                >
                  <div
                    className={`w-full h-full rounded-full border-2 ${
                      currentCase.verdict === 'ai' ? 'border-rose-400 bg-rose-500/15' : 'border-emerald-400 bg-emerald-500/15'
                    }`}
                  />
                </div>
              ))}
          </div>
        </div>
      );
    }

    if (currentCase.category === 'audio' && currentCase.audioProfile) {
      return (
        <CompactSpectrogram
          profile={currentCase.audioProfile}
          isPlaying={isAudioPlaying}
          lang={lang}
          onTogglePlay={toggleAudioPlay}
        />
      );
    }

    if (currentCase.category === 'text' && currentCase.textPassage) {
      return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 sm:p-5 space-y-2.5">
          <div className="text-[11px] font-mono text-slate-400">{currentCase.textSourceMeta?.[lang]}</div>
          <blockquote className="text-sm sm:text-base leading-relaxed text-slate-100 font-serif">
            {currentCase.textPassage[lang]}
          </blockquote>
        </div>
      );
    }

    if (currentCase.category === 'code' && currentCase.codeEvidence) {
      const lines = currentCase.codeEvidence.snippet.split('\n');
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-[#070b12] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-slate-900 border-b border-slate-800 text-xs font-mono">
            <span className="text-emerald-300 font-semibold truncate min-w-0">{currentCase.codeEvidence.filename}</span>
            <span className="text-slate-400 uppercase shrink-0">{currentCase.codeEvidence.language}</span>
          </div>
          <pre className="p-3 sm:p-3.5 overflow-x-auto max-w-full text-xs sm:text-sm font-mono text-slate-100 leading-6">
            {lines.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-4 text-right text-slate-600 tabular-nums select-none shrink-0">{i + 1}</span>
                <code className="whitespace-pre">{line || ' '}</code>
              </div>
            ))}
          </pre>
        </div>
      );
    }

    if (currentCase.category === 'scam' && currentCase.scamEvidence) {
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950 p-3.5 sm:p-4 space-y-2.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-slate-800 pb-2">
            <span className="text-rose-300 font-bold break-all min-w-0">
              {currentCase.scamEvidence.channel} · {currentCase.scamEvidence.sender}
            </span>
            <span className="text-slate-400 shrink-0">{currentCase.scamEvidence.timestamp}</span>
          </div>
          <p className="text-slate-100 leading-relaxed break-words">{currentCase.scamEvidence.body[lang]}</p>
          {currentCase.scamEvidence.linkPreview && (
            <div className="rounded-lg bg-slate-900 border border-amber-500/30 px-3 py-1.5 font-mono text-xs text-amber-200 break-all">
              {currentCase.scamEvidence.linkPreview}
            </div>
          )}
        </div>
      );
    }

    if (currentCase.category === 'provenance' && currentCase.provenanceEvidence) {
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950 p-3.5 sm:p-4 space-y-2.5 text-sm">
          <div className="text-xs font-mono text-teal-300 font-bold break-words">{currentCase.provenanceEvidence.sourceLabel[lang]}</div>
          <p className="text-slate-100 leading-relaxed break-words">{currentCase.provenanceEvidence.scenario[lang]}</p>
          <div className="rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-slate-300 font-mono break-words">
            {currentCase.provenanceEvidence.observedBadge[lang]}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto p-1 sm:p-5 space-y-3 sm:space-y-4 overflow-x-hidden">
      {renderHeader()}

      {toast && (
        <div className="rounded-xl border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 text-center">
          {toast}
        </div>
      )}

      {/* Scoreboard & Live Tug-of-War Credibility Meter */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3 sm:p-3.5 space-y-2.5 tabular-nums">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-[11px] sm:text-sm">
          <div className="min-w-0">
            <div className="font-bold text-white truncate">{studentAvatar} {studentName}</div>
            <div className="font-mono text-emerald-300 font-bold truncate">{myScore} pts · {lang === 'en' ? 'Str' : 'Ser'} {myStreak}</div>
          </div>
          <div className="text-center shrink-0 px-1">
            <div className="font-mono font-black text-amber-300 text-xs">
              {roundIdx + 1}/{TOTAL_ROUNDS}
            </div>
            <div className={`text-[10px] sm:text-[11px] font-semibold ${currentCat.textClass} inline-flex items-center gap-1 whitespace-nowrap`}>
              <CategoryIcon category={currentCase.category} className="w-3 h-3 shrink-0" />
              <span>{currentCat.shortLabel[lang]}</span>
            </div>
          </div>
          <div className="text-right min-w-0">
            <div className="font-bold text-white truncate">{opponentName} {opponentAvatar}</div>
            <div className="font-mono text-rose-300 font-bold truncate">{rivalScore} pts · {lang === 'en' ? 'Str' : 'Ser'} {rivalStreak}</div>
          </div>
        </div>
        <div className="h-2.5 w-full rounded-full bg-rose-500/35 overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${tugPct}%` }}
          />
        </div>
      </div>

      {/* Main Arena Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Evidence & Verdict */}
        <div className="min-w-0 lg:col-span-8 space-y-3.5">
          <div className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900/75 p-3.5 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-white">{currentCase.title[lang]}</h3>
                <p className="text-xs text-slate-300">{currentCase.subtitle[lang]}</p>
              </div>
              <span className="text-xs font-mono text-slate-400 shrink-0">
                {lang === 'en' ? `Tier ${currentCase.tier}` : `Nivel ${currentCase.tier}`}
              </span>
            </div>

            {/* Redacted Mask Overlay if rival sabotaged */}
            <div className="relative">
              <div className={activeMaskTaps > 0 && phase === 'PLAYING' ? 'blur-md select-none pointer-events-none' : ''}>
                {renderEvidence(phase === 'ROUND_DEBRIEF')}
              </div>
              {activeMaskTaps > 0 && phase === 'PLAYING' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 rounded-2xl border border-rose-500/50 gap-2 p-4 text-center">
                  <Lock className="w-7 h-7 text-rose-400" />
                  <div className="text-sm font-bold text-white">
                    {lang === 'en' ? 'Rival deployed Redacted Mask!' : 'Rivalul a aplicat Redacted Mask!'}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveMaskTaps((t) => Math.max(0, t - 1))}
                    className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    {lang === 'en'
                      ? `Decrypt (${activeMaskTaps} taps left)`
                      : `Decriptează (${activeMaskTaps} clickuri rămase)`}
                  </button>
                </div>
              )}
            </div>

            {/* Phase Actions */}
            {phase === 'PLAYING' && (
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    disabled={metadataJammed}
                    onClick={() => setPeekOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-sky-300 hover:bg-slate-800 disabled:opacity-50 font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      {metadataJammed
                        ? lang === 'en'
                          ? 'C2PA Jammed!'
                          : 'C2PA Blocat!'
                        : peekOpen
                        ? lang === 'en'
                          ? 'C2PA Visible'
                          : 'C2PA Vizibil'
                        : lang === 'en'
                        ? 'Free C2PA Peek'
                        : 'Peek C2PA Gratuit'}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setConfidenceHigh(false)}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                        !confidenceHigh ? 'bg-slate-200 text-slate-950' : 'bg-slate-950 border border-slate-700 text-slate-300'
                      }`}
                    >
                      1×
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfidenceHigh(true)}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                        confidenceHigh ? 'bg-amber-400 text-slate-950' : 'bg-slate-950 border border-amber-500/40 text-amber-200'
                      }`}
                    >
                      {lang === 'en' ? 'All-In 1.8×' : 'All-In 1.8×'}
                    </button>
                  </div>
                </div>

                {peekOpen && !metadataJammed && (
                  <div className="rounded-xl border border-sky-500/35 bg-sky-950/25 px-3 py-2 text-xs text-sky-200">
                    {currentCase.metadata.c2paSummary[lang]}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={activeMaskTaps > 0}
                    onClick={() => lockMyVerdict('real')}
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm sm:text-base cursor-pointer"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>{lang === 'en' ? 'REAL' : 'REAL'}</span>
                    <kbd className="hidden sm:inline text-[10px] font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded">R</kbd>
                  </button>
                  <button
                    type="button"
                    disabled={activeMaskTaps > 0}
                    onClick={() => lockMyVerdict('ai')}
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-sm sm:text-base cursor-pointer"
                  >
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <span>AI</span>
                    <kbd className="hidden sm:inline text-[10px] font-mono bg-rose-950/60 px-1.5 py-0.5 rounded">A</kbd>
                  </button>
                </div>
              </div>
            )}

            {phase === 'WAITING_RIVAL' && (
              <div className="rounded-2xl border border-slate-700 bg-slate-950/90 p-5 text-center space-y-1.5">
                <div className="text-sm font-bold text-white">
                  {lang === 'en' ? 'Verdict Locked!' : 'Verdict Blocat!'}
                </div>
                <p className="text-xs text-slate-400">
                  {lang === 'en'
                    ? `Waiting for ${opponentName} to lock their answer...`
                    : `Așteptăm verdictul adversarului (${opponentName})...`}
                </p>
              </div>
            )}

            {phase === 'ROUND_DEBRIEF' && lastRecap && (
              <div className="rounded-2xl border border-slate-700 bg-slate-950/95 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-black text-white">
                    {lastRecap.myCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                    <span>{currentCase.verdictHeadline[lang]}</span>
                  </div>
                  {lastRecap.firstStrike === 'me' && (
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-amber-300">
                      <Zap className="w-3.5 h-3.5" /> First-Strike +75
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
                  <div className="min-w-0 rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 flex items-center justify-between gap-2">
                    <span className="text-slate-300 truncate min-w-0">{lang === 'en' ? 'You' : 'Tu'} ({lastRecap.myVerdict.toUpperCase()})</span>
                    <span className={`shrink-0 ${lastRecap.myCorrect ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}`}>
                      {lastRecap.myPoints >= 0 ? `+${lastRecap.myPoints}` : lastRecap.myPoints}
                    </span>
                  </div>
                  <div className="min-w-0 rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 flex items-center justify-between gap-2">
                    <span className="text-slate-300 truncate min-w-0">{opponentName} ({lastRecap.rivalVerdict.toUpperCase()})</span>
                    <span className={`shrink-0 ${lastRecap.rivalCorrect ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}`}>
                      {lastRecap.rivalPoints >= 0 ? `+${lastRecap.rivalPoints}` : lastRecap.rivalPoints}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-200 leading-relaxed">
                  <span className="font-mono font-bold text-sky-300 mr-1.5">{currentCase.rule2026.tag}</span>
                  {currentCase.rule2026.text[lang]}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={advanceRound}
                    className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    {roundIdx + 1 >= TOTAL_ROUNDS
                      ? lang === 'en'
                        ? 'Final Verdict'
                        : 'Vezi Podiumul'
                      : lang === 'en'
                      ? 'Next Round'
                      : 'Runda Următoare'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Live Bottom Timer */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 space-y-1">
            <div className="flex justify-between text-xs font-mono tabular-nums">
              <span className="text-slate-400">{lang === 'en' ? 'Round clock' : 'Timp rundă'}</span>
              <span className={timeLeft <= 4 ? 'text-rose-400 font-bold' : 'text-slate-200 font-bold'}>
                {timeLeft.toFixed(1)}s
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  timeLeft <= 4 ? 'bg-rose-500' : timeLeft <= 8 ? 'bg-amber-400' : 'bg-teal-400'
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tactical Sabotage & Defense Panel */}
        <div className="min-w-0 lg:col-span-4 space-y-3.5">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 space-y-3.5">
            <div className="flex items-center justify-between text-sm font-bold text-white">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-300" />
                {lang === 'en' ? 'EMP Sabotages' : 'Sabotaje EMP'}
              </span>
              <span className="font-mono text-xs text-amber-300 tabular-nums">{empCells}/3</span>
            </div>

            <div className="space-y-2">
              {SABOTAGE_META.map((s) => (
                <button
                  key={s.type}
                  type="button"
                  disabled={empCells <= 0 || sentAttackThisRound || roundIdx >= TOTAL_ROUNDS - 1 || phase === 'MATCH_OVER'}
                  onClick={() => sendSabotage(s.type)}
                  className="w-full text-left rounded-xl border border-slate-800 bg-slate-950/85 hover:border-amber-400/50 disabled:opacity-45 p-3 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      {s.icon}
                      {lang === 'en' ? s.labelEn : s.labelRo}
                    </span>
                    <span className="font-mono text-[10px] text-amber-300">1 EMP</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{lang === 'en' ? s.descEn : s.descRo}</p>
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200 inline-flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-sky-400" />
                  {lang === 'en' ? 'Firewall Shield' : 'Scut Anti-Sabotaj'}
                </span>
                <span className="font-mono text-slate-400">{shieldAvailable ? '1/1' : '0/1'}</span>
              </div>
              {queuedAttackForMe ? (
                <button
                  type="button"
                  disabled={!shieldAvailable}
                  onClick={activateFirewallShield}
                  className="w-full py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold text-xs cursor-pointer disabled:opacity-40"
                >
                  {shieldAvailable
                    ? lang === 'en'
                      ? 'Block Incoming Sabotage!'
                      : 'Blochează Sabotajul Rival!'
                    : lang === 'en'
                    ? 'Shield Used (Bracing...)'
                    : 'Scut Folosit'}
                </button>
              ) : (
                <div className="text-[11px] text-slate-500">
                  {lang === 'en' ? 'No incoming sabotage detected.' : 'Niciun sabotaj activ în coadă.'}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-3.5 text-[11px] text-slate-400 leading-relaxed space-y-1">
            <div className="font-semibold text-slate-200">
              {lang === 'en' ? 'Fair Scoring Rules' : 'Punctaj Echitabil'}
            </div>
            <p>
              {lang === 'en'
                ? 'Same 10 cases for both players. Accuracy + Speed + First-Strike (+75). Max 1,000 XP per duel.'
                : 'Aceleași 10 cazuri pentru ambii jucători. Acuratețe + Viteză + First-Strike (+75). Plafon 1.000 XP.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealOrAiDuelGame;
