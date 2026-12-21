import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileWarning,
  Flag,
  Lightbulb,
  Link2,
  Mail,
  MessageSquare,
  PhoneCall,
  QrCode,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { Language } from '../../types';
import {
  DNSC_2027_FACTS,
  PHISH_CASES,
  PHISH_VECTOR_META,
  PhishActionOption,
  PhishCase,
  PhishClue,
  PhishVector,
} from '../../data/phishShield2027Data';
import { updateStudentArcadeScore } from '../../lib/studentAuthService';
import { sounds } from '../../utils/audio';
import { renderInlineText } from '../../utils/renderInlineText';

interface PhishShield2027GameProps {
  onBack: () => void;
  lang: Language;
}

type GameMode = 'shift' | 'vishing' | 'inbox' | 'marathon';
type Phase = 'menu' | 'playing' | 'summary';

interface LocalSave {
  bestScore: number;
  clearedIds: string[];
  totalRuns: number;
  bestAccuracy: number;
}

interface CaseRecord {
  caseId: string;
  vector: PhishVector;
  isThreat: boolean;
  verdictCorrect: boolean;
  redFlagsTotal: number;
  redFlagsFound: number;
  falseFlags: number;
  usedHint: boolean;
  pointsEarned: number;
}

const SAVE_KEY = 'arkyedu_phish_shield_save_v1';
const HIGHSCORE_KEY = 'arkyedu_highscore_phish_shield_2027';
const MAX_RAW_SCORE = 6000; // maps to 3,000 XP fair cap via * 0.5
const HERO_IMG = '/assets/og-phish-shield-2027.jpg';
const VISHING_IMG = '/assets/og-phish-vishing-2027.jpg';

function loadSave(): LocalSave {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { bestScore: 0, clearedIds: [], totalRuns: 0, bestAccuracy: 0 };
    const parsed = JSON.parse(raw) as Partial<LocalSave>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      clearedIds: Array.isArray(parsed.clearedIds)
        ? parsed.clearedIds.filter((x): x is string => typeof x === 'string')
        : [],
      totalRuns: typeof parsed.totalRuns === 'number' ? parsed.totalRuns : 0,
      bestAccuracy: typeof parsed.bestAccuracy === 'number' ? parsed.bestAccuracy : 0,
    };
  } catch {
    return { bestScore: 0, clearedIds: [], totalRuns: 0, bestAccuracy: 0 };
  }
}

function persistSave(save: LocalSave): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    const prevHigh = Number(localStorage.getItem(HIGHSCORE_KEY) || 0);
    if (save.bestScore > prevHigh) {
      localStorage.setItem(HIGHSCORE_KEY, String(save.bestScore));
    }
  } catch {
    // Ignore storage quota issues
  }
}

function seededShuffle<T>(arr: T[], seedStr: string): T[] {
  const out = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = out.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function playSyntheticCallPulse(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(425, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 650);
  } catch {
    // Silently ignore audio restriction
  }
}

function buildDeck(mode: GameMode, retryIds?: string[]): PhishCase[] {
  if (retryIds && retryIds.length > 0) {
    const set = new Set(retryIds);
    return PHISH_CASES.filter((c) => set.has(c.id));
  }
  if (mode === 'vishing') {
    return seededShuffle(
      PHISH_CASES.filter((c) => c.vector === 'vishing_ai'),
      `vishing-${Math.floor(Date.now() / 60000)}`
    );
  }
  if (mode === 'inbox') {
    return seededShuffle(
      PHISH_CASES.filter((c) => c.vector === 'email_ai' || c.vector === 'smishing' || c.vector === 'qrishing'),
      `inbox-${Math.floor(Date.now() / 60000)}`
    ).slice(0, 10);
  }
  if (mode === 'marathon') {
    return seededShuffle(PHISH_CASES, `marathon-${Math.floor(Date.now() / 60000)}`);
  }
  // Balanced 10-case shift: mix of every vector + at least 2 legitimate cases
  const threats = seededShuffle(
    PHISH_CASES.filter((c) => c.isThreat),
    `shift-t-${Math.floor(Date.now() / 60000)}`
  );
  const legits = seededShuffle(
    PHISH_CASES.filter((c) => !c.isThreat),
    `shift-l-${Math.floor(Date.now() / 60000)}`
  );
  const picked = [...threats.slice(0, 8), ...legits.slice(0, 2)];
  return seededShuffle(picked, `shift-mix-${Math.floor(Date.now() / 60000)}`);
}

const StylizedQrVisual: React.FC<{ hasSticker?: boolean }> = ({ hasSticker }) => (
  <div className="relative w-24 h-24 shrink-0 rounded-xl bg-slate-100 p-2 border border-slate-300 shadow-inner">
    <svg viewBox="0 0 21 21" className="w-full h-full" aria-hidden="true">
      <rect width="21" height="21" fill="#f8fafc" />
      {/* Finder squares */}
      <rect x="0" y="0" width="7" height="7" fill="#0f172a" />
      <rect x="1" y="1" width="5" height="5" fill="#f8fafc" />
      <rect x="2" y="2" width="3" height="3" fill="#0f172a" />
      <rect x="14" y="0" width="7" height="7" fill="#0f172a" />
      <rect x="15" y="1" width="5" height="5" fill="#f8fafc" />
      <rect x="16" y="2" width="3" height="3" fill="#0f172a" />
      <rect x="0" y="14" width="7" height="7" fill="#0f172a" />
      <rect x="1" y="15" width="5" height="5" fill="#f8fafc" />
      <rect x="2" y="16" width="3" height="3" fill="#0f172a" />
      {/* Data matrix pattern */}
      {[
        [8, 1], [10, 1], [12, 2], [9, 3], [11, 4], [8, 5], [10, 6],
        [1, 8], [3, 8], [5, 9], [7, 8], [9, 8], [11, 8], [13, 8], [15, 9], [18, 8],
        [2, 10], [4, 11], [6, 10], [8, 10], [10, 11], [12, 10], [14, 11], [17, 10], [19, 11],
        [1, 12], [5, 12], [8, 13], [11, 13], [13, 12], [15, 13], [18, 13],
        [9, 15], [11, 16], [13, 15], [16, 15], [19, 16],
        [8, 18], [10, 19], [12, 18], [15, 18], [17, 19], [20, 18],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="1.15" height="1.15" fill="#0f172a" />
      ))}
    </svg>
    {hasSticker && (
      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-amber-300 border border-amber-500 rotate-12 rounded-sm shadow-sm" />
    )}
  </div>
);

const VECTOR_ICONS: Record<PhishVector, React.ReactNode> = {
  email_ai: <Mail className="w-4 h-4 shrink-0" />,
  smishing: <MessageSquare className="w-4 h-4 shrink-0" />,
  vishing_ai: <PhoneCall className="w-4 h-4 shrink-0" />,
  social_chat: <MessageSquare className="w-4 h-4 shrink-0" />,
  qrishing: <QrCode className="w-4 h-4 shrink-0" />,
};

export const PhishShield2027Game: React.FC<PhishShield2027GameProps> = ({ onBack, lang }) => {
  const isEn = lang === 'en';
  const [phase, setPhase] = useState<Phase>('menu');
  const [mode, setMode] = useState<GameMode>('shift');
  const [save, setSave] = useState<LocalSave>(() => loadSave());

  const [deck, setDeck] = useState<PhishCase[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [shields, setShields] = useState(3);
  const [records, setRecords] = useState<CaseRecord[]>([]);

  // Per-case interactive state
  const [flaggedClues, setFlaggedClues] = useState<Set<string>>(() => new Set());
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [urlRevealed, setUrlRevealed] = useState(false);
  const [qrDecoded, setQrDecoded] = useState(false);
  const [attachmentScanned, setAttachmentScanned] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [chosenActionId, setChosenActionId] = useState<string | null>(null);
  const [caseStartedAt, setCaseStartedAt] = useState<number>(Date.now());
  const audioTimerRef = useRef<number | null>(null);

  const currentCase = deck[currentIndex];
  const usesShields = mode === 'shift' || mode === 'marathon';

  useEffect(() => {
    return () => {
      if (audioTimerRef.current) {
        window.clearTimeout(audioTimerRef.current);
      }
    };
  }, []);

  const resetCaseState = useCallback(() => {
    setFlaggedClues(new Set());
    setInspectorOpen(false);
    setUrlRevealed(false);
    setQrDecoded(false);
    setAttachmentScanned(false);
    setAudioPlaying(false);
    setUsedHint(false);
    setSubmitted(false);
    setChosenActionId(null);
    setCaseStartedAt(Date.now());
    if (audioTimerRef.current) {
      window.clearTimeout(audioTimerRef.current);
      audioTimerRef.current = null;
    }
  }, []);

  const startSession = useCallback(
    (selectedMode: GameMode, retryIds?: string[]) => {
      sounds.playClick();
      const newDeck = buildDeck(selectedMode, retryIds);
      setMode(selectedMode);
      setDeck(newDeck);
      setCurrentIndex(0);
      setScore(0);
      setStreak(0);
      setShields(3);
      setRecords([]);
      resetCaseState();
      setPhase('playing');
    },
    [resetCaseState]
  );

  const shuffledActions = useMemo<PhishActionOption[]>(() => {
    if (!currentCase) return [];
    return seededShuffle(currentCase.actions, `act-${currentCase.id}`);
  }, [currentCase]);

  const clueMap = useMemo<Record<string, PhishClue>>(() => {
    const map: Record<string, PhishClue> = {};
    if (currentCase) {
      for (const c of currentCase.clues) {
        map[c.id] = c;
      }
    }
    return map;
  }, [currentCase]);

  const redFlagClues = useMemo<PhishClue[]>(() => {
    if (!currentCase) return [];
    return currentCase.clues.filter((c) => c.isRedFlag);
  }, [currentCase]);

  const headerClue = useMemo<PhishClue | undefined>(() => {
    if (!currentCase) return undefined;
    return currentCase.clues.find((c) => c.zone === 'header');
  }, [currentCase]);

  const toggleClue = useCallback(
    (clueId: string) => {
      if (submitted) return;
      sounds.playClick();
      setFlaggedClues((prev) => {
        const next = new Set(prev);
        if (next.has(clueId)) next.delete(clueId);
        else next.add(clueId);
        return next;
      });
    },
    [submitted]
  );

  const handlePlayVoicePreview = useCallback(() => {
    if (!muted) playSyntheticCallPulse();
    setAudioPlaying(true);
    if (audioTimerRef.current) window.clearTimeout(audioTimerRef.current);
    audioTimerRef.current = window.setTimeout(() => setAudioPlaying(false), 3200);
  }, [muted]);

  const finishSession = useCallback(
    (finalRecords: CaseRecord[], finalScore: number) => {
      const correctCount = finalRecords.filter((r) => r.verdictCorrect).length;
      const accuracy = Math.round((correctCount / Math.max(1, finalRecords.length)) * 100);
      const clearedSet = new Set<string>(save.clearedIds);
      finalRecords.forEach((r) => {
        if (r.verdictCorrect) clearedSet.add(r.caseId);
      });
      const clampedScore = Math.min(MAX_RAW_SCORE, Math.round(finalScore));
      const updatedSave: LocalSave = {
        bestScore: Math.max(save.bestScore, clampedScore),
        clearedIds: Array.from(clearedSet),
        totalRuns: save.totalRuns + 1,
        bestAccuracy: Math.max(save.bestAccuracy, accuracy),
      };
      setSave(updatedSave);
      persistSave(updatedSave);
      if (clampedScore > save.bestScore) {
        void updateStudentArcadeScore('phish_shield_2027', clampedScore);
      }
      sounds.playVictory();
      setPhase('summary');
    },
    [save]
  );

  const submitVerdict = useCallback(
    (actionId: string) => {
      if (!currentCase || submitted) return;
      const action = currentCase.actions.find((a) => a.id === actionId);
      if (!action) return;

      const verdictCorrect = action.isCorrect;
      let redFlagsFound = 0;
      let falseFlags = 0;
      flaggedClues.forEach((id) => {
        const clue = clueMap[id];
        if (!clue) return;
        if (clue.isRedFlag) redFlagsFound += 1;
        else falseFlags += 1;
      });

      const redFlagsTotal = redFlagClues.length;
      const elapsedSec = (Date.now() - caseStartedAt) / 1000;
      const speedBonus = verdictCorrect ? Math.max(0, Math.round(80 - elapsedSec * 1.1)) : 0;

      let rawPoints = 0;
      if (verdictCorrect) {
        const verdictPts = usedHint ? Math.round(250 * 0.7) : 250;
        const cluePts = currentCase.isThreat
          ? redFlagsFound * 75 - falseFlags * 25
          : falseFlags === 0
            ? 150
            : Math.max(0, 150 - falseFlags * 50);
        const nextStreak = streak + 1;
        const mult = nextStreak >= 5 ? 1.5 : nextStreak >= 3 ? 1.25 : 1;
        rawPoints = Math.max(50, Math.round((verdictPts + Math.max(0, cluePts) + speedBonus) * mult));
        setStreak(nextStreak);
        sounds.playCorrect();
      } else {
        rawPoints = Math.max(0, redFlagsFound * 25);
        setStreak(0);
        if (usesShields) setShields((s) => Math.max(0, s - 1));
        sounds.playWrong();
      }

      const nextScore = Math.min(MAX_RAW_SCORE, score + rawPoints);
      setScore(nextScore);
      setChosenActionId(actionId);
      setSubmitted(true);
      setInspectorOpen(true);
      if (currentCase.urlPreview) setUrlRevealed(true);
      if (currentCase.qrPayload) setQrDecoded(true);
      if (currentCase.attachment) setAttachmentScanned(true);

      setRecords((prev) => [
        ...prev,
        {
          caseId: currentCase.id,
          vector: currentCase.vector,
          isThreat: currentCase.isThreat,
          verdictCorrect,
          redFlagsTotal,
          redFlagsFound,
          falseFlags,
          usedHint,
          pointsEarned: rawPoints,
        },
      ]);
    },
    [currentCase, submitted, flaggedClues, clueMap, redFlagClues.length, caseStartedAt, usedHint, streak, usesShields, score]
  );

  const handleNext = useCallback(() => {
    if (phase !== 'playing' || !submitted) return;
    sounds.playClick();
    const outOfShields = usesShields && shields <= 0;
    if (outOfShields || currentIndex + 1 >= deck.length) {
      finishSession(records, score);
      return;
    }
    setCurrentIndex((i) => i + 1);
    resetCaseState();
  }, [phase, submitted, usesShields, shields, currentIndex, deck.length, finishSession, records, score, resetCaseState]);

  // =================== MENU VIEW ===================
  if (phase === 'menu') {
    const progressPct = Math.round((save.clearedIds.length / PHISH_CASES.length) * 100);
    return (
      <div className="w-full max-w-5xl mx-auto px-0.5 sm:px-5 py-2 sm:py-6 space-y-4 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              onBack();
            }}
            className="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-100 text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Back to Arcade' : 'Înapoi la Arcade'}</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-300 tabular-nums">
            <span>{isEn ? 'Best' : 'Record'}: <strong className="text-teal-300">{save.bestScore}</strong></span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{save.clearedIds.length}/{PHISH_CASES.length} {isEn ? 'cases' : 'cazuri'}</span>
          </div>
        </div>

        {/* Hero Split */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-4 sm:p-7 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-stretch">
            <div className="md:col-span-7 min-w-0 flex flex-col justify-center space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-teal-300">
                  {isEn ? 'Cyber Defense Simulator' : 'Simulator Apărare Cibernetică'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isEn ? '24 Interactive Scenarios' : '24 Scenarii Interactive'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Max 3.000 XP</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-white font-heading leading-tight text-balance">
                {isEn
                  ? 'PhishShield 2027: AI Attacks, Vishing & Inbox'
                  : 'PhishShield 2027: Atacuri AI, Vishing & Inbox'}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {isEn
                  ? 'Step inside a live message inbox, call-screening console, and QR scanner. Inspect headers, catch cloned AI voices, spot lookalike domains, and choose the right DNSC response without falling for legitimate alerts.'
                  : 'Intră într-un inbox real, un ecran de apeluri AI și un scanner QR. Inspectează headerele email, prinde vocile clonate, demască domeniile false și ia decizia corectă conform protocolului DNSC — fără să blochezi mesajele reale.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => startSession('shift')}
                  className="min-h-[46px] px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>{isEn ? 'Start Shift (10 Cases)' : 'Începe Tura (10 Cazuri)'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <span className="text-xs text-slate-400 font-mono tabular-nums">
                  {isEn ? `Mastery ${progressPct}%` : `Progres ${progressPct}%`}
                </span>
              </div>
            </div>

            <div className="md:col-span-5 min-w-0 relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800 aspect-video md:aspect-auto md:min-h-[240px]">
              <img
                src={HERO_IMG}
                alt={isEn ? 'PhishShield 2027 cyber defense shield artwork' : 'Ilustrație PhishShield 2027 scut cibernetic împotriva phishingului AI'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* DNSC 2027 Real-World Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-slate-800 py-4">
          {DNSC_2027_FACTS.map((fact, idx) => (
            <div key={idx} className="min-w-0 px-2 space-y-0.5">
              <div className="text-xl sm:text-2xl font-bold font-mono text-white tabular-nums">
                {isEn ? fact.valueEn : fact.valueRo}
              </div>
              <p className="text-xs text-slate-400 leading-snug">
                {isEn ? fact.labelEn : fact.labelRo}
              </p>
            </div>
          ))}
        </div>

        {/* 4 Mode Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => startSession('shift')}
            className="text-left min-w-0 rounded-2xl border border-teal-500/40 bg-slate-900 hover:bg-slate-800/90 p-5 transition-colors cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-teal-300 font-semibold">
              <span>{isEn ? 'Recommended · 10 Mixed Cases' : 'Recomandat · 10 Cazuri Mixte'}</span>
              <span className="font-mono text-slate-400">3 {isEn ? 'shields' : 'scuturi'}</span>
            </div>
            <h2 className="text-lg font-bold text-white font-heading">
              {isEn ? 'Full Triage Shift 2027' : 'Triaj Rapid 2027'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isEn
                ? 'Emails, SMS, WhatsApp/Discord lures, AI vishing calls, QR stickers, and real legitimate checks.'
                : 'Emailuri AI, SMS, WhatsApp/Discord, apeluri vishing, coduri QR și mesaje reale pentru testarea atenției.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => startSession('vishing')}
            className="text-left min-w-0 rounded-2xl border border-slate-800 bg-slate-900 hover:bg-slate-800/90 hover:border-rose-400/50 p-5 transition-colors cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-rose-300 font-semibold">
              <span>{isEn ? '7 Voice Scenarios' : '7 Apeluri Simulate'}</span>
              <span className="font-mono text-slate-400">{isEn ? 'Audio + Waveform' : 'Audio + Undă'}</span>
            </div>
            <h2 className="text-lg font-bold text-white font-heading">
              {isEn ? 'Anti-Vishing & Voice Clone Lab' : 'Scut Anti-Vishing & Clone Vocale'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isEn
                ? 'Focus on Romania’s #1 attack vector: fake bank calls, family voice clones, police impersonation, and safe callbacks.'
                : 'Antrenament intensiv pe vectorul #1 din România: bănci false, clone vocale de familie, poliție falsă și apeluri reale.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => startSession('inbox')}
            className="text-left min-w-0 rounded-2xl border border-slate-800 bg-slate-900 hover:bg-slate-800/90 hover:border-sky-400/50 p-5 transition-colors cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-sky-300 font-semibold">
              <span>{isEn ? '10 Technical Cases' : '10 Cazuri Tehnice'}</span>
              <span className="font-mono text-slate-400">SPF · DKIM · URL</span>
            </div>
            <h2 className="text-lg font-bold text-white font-heading">
              {isEn ? 'Inbox, Smishing & QR Inspector' : 'Inspector Inbox, SMS & QR'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isEn
                ? 'Decode masked URLs, spot double extensions (.pdf.exe), passworded ZIPs, and tampered QR stickers.'
                : 'Decodează linkuri mascate, detectează extensii duble (.pdf.exe), arhive parolate și stickere QR false.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => startSession('marathon')}
            className="text-left min-w-0 rounded-2xl border border-slate-800 bg-slate-900 hover:bg-slate-800/90 hover:border-amber-400/50 p-5 transition-colors cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-amber-300 font-semibold">
              <span>{isEn ? 'Full Certification · 24 Cases' : 'Certificare Completă · 24 Cazuri'}</span>
              <span className="font-mono text-slate-400">3 {isEn ? 'shields' : 'scuturi'}</span>
            </div>
            <h2 className="text-lg font-bold text-white font-heading">
              {isEn ? 'SOC Analyst Marathon' : 'Maraton SOC 2027'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isEn
                ? 'Clear every single threat and legit message in one run to push your score toward the 3,000 XP cap.'
                : 'Rezolvă toate cele 24 de scenarii la rând cu 3 scuturi și urcă scorul spre plafonul echitabil de 3.000 XP.'}
            </p>
          </button>
        </div>

        {/* Cross-link footer row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 pt-1">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={isEn ? '/arcade/phishing-ai-2027/en/' : '/arcade/phishing-ai-2027/'}
              className="hover:text-teal-300 underline underline-offset-4 transition-colors"
            >
              {isEn ? 'Full SEO Guide & DNSC Checklist →' : 'Ghid Complet & Checklist DNSC →'}
            </a>
            <a
              href={isEn ? '/arcade/real-sau-ai/en/' : '/arcade/real-sau-ai/'}
              className="hover:text-teal-300 underline underline-offset-4 transition-colors"
            >
              {isEn ? 'Pair with Real or AI? →' : 'Încearcă și Real sau AI? →'}
            </a>
          </div>
          <span className="font-mono">{isEn ? 'Fair XP Cap: 3,000' : 'Plafon Echitabil: 3.000 XP'}</span>
        </div>
      </div>
    );
  }

  // =================== SUMMARY VIEW ===================
  if (phase === 'summary') {
    const correctCount = records.filter((r) => r.verdictCorrect).length;
    const total = Math.max(1, records.length);
    const accuracy = Math.round((correctCount / total) * 100);
    const totalRedFound = records.reduce((acc, r) => acc + r.redFlagsFound, 0);
    const totalRedPossible = records.reduce((acc, r) => acc + r.redFlagsTotal, 0);
    const totalFalseFlags = records.reduce((acc, r) => acc + r.falseFlags, 0);
    const wrongIds = records.filter((r) => !r.verdictCorrect).map((r) => r.caseId);
    const fairXp = Math.min(3000, Math.round(score * 0.5));

    const rankTitle =
      accuracy >= 90
        ? isEn ? 'SOC Defense Specialist 2027' : 'Specialist SOC 2027'
        : accuracy >= 75
          ? isEn ? 'Anti-Phishing Shield' : 'Scut Anti-Phishing'
          : accuracy >= 55
            ? isEn ? 'Junior Threat Analyst' : 'Analist Junior'
            : isEn ? 'Vigilant Trainee' : 'Începător Vigilant';

    const byVector = (Object.keys(PHISH_VECTOR_META) as PhishVector[])
      .map((v) => {
        const subset = records.filter((r) => r.vector === v);
        if (subset.length === 0) return null;
        const ok = subset.filter((r) => r.verdictCorrect).length;
        return { vector: v, ok, total: subset.length, pct: Math.round((ok / subset.length) * 100) };
      })
      .filter(Boolean) as { vector: PhishVector; ok: number; total: number; pct: number }[];

    return (
      <div className="w-full max-w-4xl mx-auto px-0.5 sm:px-5 py-3 sm:py-8 space-y-4 sm:space-y-5">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-mono text-teal-300 font-semibold">
              {isEn ? 'Shift Complete' : 'Tură Finalizată'} · {records.length} {isEn ? 'cases analyzed' : 'cazuri analizate'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">{rankTitle}</h2>
            <p className="text-sm text-slate-400">
              {usesShields && shields <= 0
                ? isEn
                  ? 'All 3 shields broke — review missed threats below and retry.'
                  : 'Cele 3 scuturi au fost consumate — verifică erorile și reîncearcă.'
                : isEn
                  ? 'Review your detection rate by vector and lock in your new skills.'
                  : 'Analizează precizia pe fiecare tip de atac și consolidează reflexele.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-slate-800 py-4 text-center">
            <div>
              <div className="text-2xl font-bold font-mono text-teal-300 tabular-nums">{score}</div>
              <div className="text-xs text-slate-400">{isEn ? 'Raw Score' : 'Scor Brut'}</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono text-sky-300 tabular-nums">+{fairXp}</div>
              <div className="text-xs text-slate-400">{isEn ? 'Fair XP' : 'XP Echitabil'}</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono text-white tabular-nums">{accuracy}%</div>
              <div className="text-xs text-slate-400">{isEn ? 'Accuracy' : 'Precizie'}</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono text-amber-300 tabular-nums">
                {totalRedFound}/{totalRedPossible}
              </div>
              <div className="text-xs text-slate-400">
                {isEn ? `Clues (${totalFalseFlags} false)` : `Indicii (${totalFalseFlags} false)`}
              </div>
            </div>
          </div>

          {byVector.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">
                {isEn ? 'Accuracy by Attack Vector' : 'Performanță pe Vector de Atac'}
              </h3>
              <div className="space-y-2.5">
                {byVector.map((row) => (
                  <div key={row.vector} className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>{isEn ? PHISH_VECTOR_META[row.vector].labelEn : PHISH_VECTOR_META[row.vector].labelRo}</span>
                      <span className="font-mono tabular-nums">{row.ok}/{row.total} ({row.pct}%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all ${row.pct >= 75 ? 'bg-emerald-500' : row.pct >= 45 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {wrongIds.length > 0 && (
              <button
                type="button"
                onClick={() => startSession(mode, wrongIds)}
                className="min-h-[44px] px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>
                  {isEn ? `Retry Mistakes (${wrongIds.length})` : `Reia Greșelile (${wrongIds.length})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession(mode)}
              className="min-h-[44px] px-5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>{isEn ? 'Play Again' : 'Joacă Din Nou'}</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('menu')}
              className="min-h-[44px] px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm cursor-pointer transition-colors"
            >
              {isEn ? 'Change Mode' : 'Alt Mod'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =================== PLAYING VIEW ===================
  if (!currentCase) return null;

  const vMeta = PHISH_VECTOR_META[currentCase.vector];
  const progressPct = Math.round(((currentIndex + (submitted ? 1 : 0)) / Math.max(1, deck.length)) * 100);
  const chosenAction = currentCase.actions.find((a) => a.id === chosenActionId);
  const lastRecord = submitted ? records[records.length - 1] : undefined;
  const bodySegments = isEn ? currentCase.bodyEn : currentCase.bodyRo;

  return (
    <div className="w-full max-w-6xl mx-auto px-0.5 sm:px-5 py-2 sm:py-5 space-y-3 sm:space-y-4">
      {/* Compact HUD Bar */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/95 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setPhase('menu');
            }}
            className="min-h-[38px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isEn ? 'Menu' : 'Meniu'}</span>
          </button>

          <div className="text-xs font-mono text-slate-200 tabular-nums shrink-0">
            <strong>{currentIndex + 1}</strong>/{deck.length}
          </div>
          <span className="text-xs text-slate-400 truncate hidden xs:inline">
            {isEn ? vMeta.labelEn : vMeta.labelRo}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
          {usesShields && (
            <div className="flex items-center gap-1" aria-label={isEn ? `${shields} shields remaining` : `${shields} scuturi rămase`}>
              {[0, 1, 2].map((idx) => (
                <ShieldCheck
                  key={idx}
                  className={`w-4 h-4 ${idx < shields ? 'text-teal-400' : 'text-slate-700'}`}
                />
              ))}
            </div>
          )}
          {streak >= 2 && (
            <span className="text-amber-300 font-bold">×{streak >= 5 ? '1.5' : streak >= 3 ? '1.25' : '1'} ({streak})</span>
          )}
          <span className="text-teal-300 font-bold">{score} pts</span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? (isEn ? 'Unmute audio' : 'Pornește sunetul') : (isEn ? 'Mute audio' : 'Oprește sunetul')}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Hairline progress */}
      <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-teal-400 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* 2-Zone Forensic Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT ZONE: Interactive Simulated Artifact */}
        <div className="lg:col-span-7 min-w-0 space-y-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
            {/* Simulated Device / Client Header */}
            <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${vMeta.accent} ${vMeta.bgSoft}`}>
                  {VECTOR_ICONS[currentCase.vector]}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">{currentCase.senderDisplay}</div>
                  <div className="text-xs font-mono text-slate-400 truncate">
                    {currentCase.senderRaw} · {currentCase.timestamp}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setInspectorOpen((o) => !o)}
                  className="min-h-[36px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>{inspectorOpen ? (isEn ? 'Hide Tech' : 'Ascunde Detalii') : (isEn ? 'Inspect Tech' : 'Inspectează')}</span>
                </button>
              </div>
            </div>

            {/* Technical Header / VoIP Signal Inspector Drawer */}
            {inspectorOpen && (
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/90 space-y-2.5 text-xs font-mono">
                {currentCase.vector === 'email_ai' ? (
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-300">
                      <span className="break-all"><strong className="text-slate-500">From:</strong> {currentCase.senderRaw}</span>
                      {currentCase.replyTo && (
                        <span className="break-all">
                          <strong className="text-slate-500">Reply-To:</strong>{' '}
                          <span className={currentCase.replyTo !== currentCase.senderRaw ? 'text-amber-300 font-bold' : 'text-emerald-300'}>
                            {currentCase.replyTo}
                          </span>
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 tabular-nums">
                      <span>SPF: <strong className={currentCase.spf === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}>{currentCase.spf}</strong></span>
                      <span>DKIM: <strong className={currentCase.dkim === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}>{currentCase.dkim}</strong></span>
                      <span>DMARC: <strong className={currentCase.dmarc === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}>{currentCase.dmarc}</strong></span>
                    </div>
                  </div>
                ) : currentCase.callMeta ? (
                  <div className="space-y-1.5 text-slate-300">
                    <div><strong className="text-slate-500">{isEn ? 'Caller ID:' : 'Caller ID:'}</strong> {currentCase.callMeta.callerId}</div>
                    <div><strong className="text-slate-500">{isEn ? 'Routing:' : 'Origine:'}</strong> {isEn ? currentCase.callMeta.originEn : currentCase.callMeta.originRo}</div>
                    <div><strong className="text-slate-500">{isEn ? 'Acoustic Note:' : 'Semnal Vocal:'}</strong> {isEn ? currentCase.callMeta.voiceSignalEn : currentCase.callMeta.voiceSignalRo}</div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                      <span>{isEn ? 'Voice Latency:' : 'Latență:'} <strong className={currentCase.callMeta.latencyMs > 600 ? 'text-amber-300' : 'text-emerald-400'}>{currentCase.callMeta.latencyMs}ms</strong></span>
                      <span>Jitter: <strong className={currentCase.callMeta.jitterPct > 7 ? 'text-amber-300' : 'text-emerald-400'}>{currentCase.callMeta.jitterPct}%</strong></span>
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-300">
                    <strong className="text-slate-500">{isEn ? 'Sender Channel:' : 'Canal Expeditor:'}</strong> {currentCase.senderRaw}
                  </div>
                )}

                {headerClue && (
                  <button
                    type="button"
                    disabled={submitted}
                    onClick={() => toggleClue(headerClue.id)}
                    className={`mt-1 min-h-[36px] px-3 rounded-lg border text-xs font-sans font-semibold flex items-center gap-2 cursor-pointer transition-colors disabled:cursor-default ${
                      flaggedClues.has(headerClue.id)
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-400/60'
                    }`}
                  >
                    <Flag className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {flaggedClues.has(headerClue.id)
                        ? isEn ? 'Header / Signal Flagged' : 'Header / Semnal Marcat'
                        : isEn ? 'Flag Header / Signal Anomaly' : 'Marchează Anomalia Tehnică'}
                    </span>
                  </button>
                )}
              </div>
            )}

            {/* Case Subject / Title */}
            <div className="px-4 sm:px-5 pt-4 pb-2 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>{isEn ? currentCase.tagEn : currentCase.tagRo}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {currentCase.difficulty === 1
                    ? isEn ? 'Level 1' : 'Nivel 1'
                    : currentCase.difficulty === 2
                      ? isEn ? 'Level 2' : 'Nivel 2'
                      : isEn ? 'Level 3' : 'Nivel 3'}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white font-heading leading-snug">
                {currentCase.subjectRo && !isEn
                  ? currentCase.subjectRo
                  : currentCase.subjectEn && isEn
                    ? currentCase.subjectEn
                    : isEn ? currentCase.titleEn : currentCase.titleRo}
              </h2>
            </div>

            {/* Vishing Waveform Console */}
            {currentCase.vector === 'vishing_ai' && currentCase.callMeta && (
              <div className="mx-4 sm:mx-5 my-2 rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePlayVoicePreview}
                  className="min-h-[40px] px-3.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                  <span>{audioPlaying ? (isEn ? 'Playing Cue...' : 'Se redă...') : (isEn ? 'Play Call Tone' : 'Redă Ton Apel')}</span>
                </button>
                <div className="flex-1 min-w-[140px] flex items-center gap-[3px] h-9" aria-hidden="true">
                  {[14, 24, 34, 18, 30, 36, 12, 28, 32, 20, 26, 35, 16, 22, 30, 14, 26, 34, 18, 22].map((h, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: `${audioPlaying ? Math.max(20, (h + (idx % 3) * 14) % 100) : Math.max(22, h * 1.4)}%`,
                      }}
                      className={`flex-1 rounded-full transition-all duration-200 ${
                        audioPlaying ? 'bg-rose-400' : 'bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                  0:{String(currentCase.callMeta.durationSec).padStart(2, '0')}
                </span>
              </div>
            )}

            {/* Main Interactive Message Body / Transcript */}
            <div className="px-4 sm:px-5 py-3.5">
              <p className="text-[11px] font-mono text-slate-400 mb-2">
                {isEn
                  ? 'Tap suspicious phrases below to flag evidence:'
                  : 'Apasă direct pe frazele suspecte pentru a marca indiciile:'}
              </p>
              <div
                className={`rounded-xl p-4 text-sm sm:text-[15px] leading-relaxed ${
                  currentCase.vector === 'social_chat' || currentCase.vector === 'smishing'
                    ? 'bg-slate-800/70 border border-slate-700/70 text-slate-100'
                    : 'bg-slate-950/75 border border-slate-800 text-slate-100'
                }`}
              >
                {bodySegments.map((seg, i) => {
                  const text = isEn ? seg.textEn : seg.textRo;
                  if (!seg.clueId) return <span key={i}>{text}</span>;
                  const clue = clueMap[seg.clueId];
                  const isFlagged = flaggedClues.has(seg.clueId);

                  let highlight = 'underline decoration-dotted decoration-slate-500 underline-offset-4 hover:bg-amber-500/15 hover:text-amber-200';
                  if (submitted && clue) {
                    if (clue.isRedFlag) {
                      highlight = isFlagged
                        ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/60'
                        : 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/60';
                    } else if (isFlagged) {
                      highlight = 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/50';
                    } else {
                      highlight = 'text-slate-200';
                    }
                  } else if (isFlagged) {
                    highlight = 'bg-amber-500/25 text-amber-100 ring-1 ring-amber-400/80';
                  }

                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={submitted}
                      onClick={() => toggleClue(seg.clueId!)}
                      className={`inline text-left rounded px-1 py-0.5 transition-colors cursor-pointer disabled:cursor-default ${highlight}`}
                    >
                      {text}
                      {isFlagged && (
                        <Flag className="inline w-3 h-3 ml-1 -mt-0.5 text-amber-300" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive URL Decoder Widget */}
            {currentCase.urlPreview && (
              <div className="px-4 sm:px-5 pb-3.5">
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 text-xs sm:text-sm font-mono text-sky-300 truncate">
                      <Link2 className="w-4 h-4 shrink-0" />
                      <span className="truncate">{currentCase.urlPreview.displayText}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setUrlRevealed((r) => !r)}
                        className="min-h-[34px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                      >
                        {urlRevealed ? (isEn ? 'Hide URL' : 'Ascunde') : (isEn ? 'Inspect Link' : 'Vezi Link Real')}
                      </button>
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() => toggleClue(currentCase.urlPreview!.clueId)}
                        className={`min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:cursor-default ${
                          flaggedClues.has(currentCase.urlPreview.clueId)
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-400/60'
                        }`}
                      >
                        <Flag className="w-3 h-3" />
                        <span>{isEn ? 'Flag' : 'Suspect'}</span>
                      </button>
                    </div>
                  </div>
                  {urlRevealed && (
                    <div className="text-xs font-mono break-all pt-1.5 border-t border-slate-800/80 text-slate-300">
                      <span className="text-slate-500">{isEn ? 'Actual target: ' : 'Destinație reală: '}</span>
                      <span className={currentCase.isThreat ? 'text-rose-300 font-bold' : 'text-emerald-300 font-bold'}>
                        {currentCase.urlPreview.actualHref}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Interactive Attachment Scanner */}
            {currentCase.attachment && (
              <div className="px-4 sm:px-5 pb-3.5">
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileWarning className="w-4 h-4 text-amber-300 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-mono font-bold text-slate-100 truncate">
                          {currentCase.attachment.name}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">{currentCase.attachment.size}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setAttachmentScanned(true)}
                        className="min-h-[34px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                      >
                        {isEn ? 'Scan File' : 'Scanează Tipul'}
                      </button>
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() => toggleClue(currentCase.attachment!.clueId)}
                        className={`min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:cursor-default ${
                          flaggedClues.has(currentCase.attachment.clueId)
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-400/60'
                        }`}
                      >
                        <Flag className="w-3 h-3" />
                        <span>{isEn ? 'Flag' : 'Suspect'}</span>
                      </button>
                    </div>
                  </div>
                  {attachmentScanned && (
                    <div className="text-xs font-mono pt-1.5 border-t border-slate-800/80 text-rose-300 break-words">
                      <strong className="text-slate-400">{isEn ? 'Detected MIME: ' : 'Tip real detectat: '}</strong>
                      {currentCase.attachment.realType}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Interactive QR Scanner */}
            {currentCase.qrPayload && (
              <div className="px-4 sm:px-5 pb-4">
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <StylizedQrVisual hasSticker={currentCase.isThreat} />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="text-xs text-slate-300">
                      {isEn ? currentCase.qrPayload.contextEn : currentCase.qrPayload.contextRo}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQrDecoded(true)}
                        className="min-h-[36px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
                      >
                        {isEn ? 'Preview QR Link' : 'Decodifică QR'}
                      </button>
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() => toggleClue(currentCase.qrPayload!.clueId)}
                        className={`min-h-[36px] px-3 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:cursor-default ${
                          flaggedClues.has(currentCase.qrPayload.clueId)
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-400/60'
                        }`}
                      >
                        <Flag className="w-3 h-3" />
                        <span>{isEn ? 'Flag URL' : 'Suspect'}</span>
                      </button>
                    </div>
                    {qrDecoded && (
                      <div className="text-xs font-mono break-all text-slate-200 pt-1">
                        <span className={currentCase.isThreat ? 'text-rose-300 font-bold' : 'text-emerald-300 font-bold'}>
                          {currentCase.qrPayload.decodedUrl}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Subtle contextual Vishing visual banner */}
          {currentCase.vector === 'vishing_ai' && !submitted && (
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900 hidden sm:flex items-center gap-4 p-2.5">
              <img
                src={VISHING_IMG}
                alt={isEn ? 'Voice waveform filtering illustration' : 'Ilustrație filtrare semnal vocal sintetic'}
                referrerPolicy="no-referrer"
                className="w-28 h-16 rounded-lg object-cover shrink-0"
              />
              <div className="text-xs text-slate-300 leading-relaxed min-w-0">
                <strong className="text-white block mb-0.5">
                  {isEn ? 'DNSC Protocol: Stop · Verify · Escalate' : 'Protocol DNSC: Oprește · Verifică · Escaladează'}
                </strong>
                {isEn
                  ? 'Never trust Caller ID alone. Hang up and dial back via an official number or use your offline family safe-word.'
                  : 'Nu te baza niciodată doar pe numărul afișat. Închide și verifică pe un canal oficial sau prin parola secretă de familie.'}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT ZONE: Control & Decision Deck */}
        <div className="lg:col-span-5 min-w-0 space-y-3.5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-white">
                {isEn ? 'Step 1 · Evidence Collected' : 'Pasul 1 · Indicii Marcate'}
              </span>
              <span className="font-mono text-amber-300 tabular-nums font-bold">
                {flaggedClues.size} {isEn ? 'flagged' : 'marcate'}
              </span>
            </div>

            {flaggedClues.size > 0 && !submitted && (
              <div className="flex flex-wrap gap-1.5">
                {Array.from(flaggedClues).map((id) => {
                  const clue = clueMap[id];
                  if (!clue) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleClue(id)}
                      className="text-[11px] px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-amber-200 flex items-center gap-1 cursor-pointer"
                    >
                      <span className="truncate max-w-[200px]">{isEn ? clue.labelEn : clue.labelRo}</span>
                      <span aria-hidden="true">×</span>
                    </button>
                  );
                })}
              </div>
            )}

            {!submitted && (
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800">
                {!usedHint ? (
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setUsedHint(true);
                      setInspectorOpen(true);
                    }}
                    className="min-h-[38px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Forensic Hint (−30%)' : 'Indiciu Tehnic (−30%)'}</span>
                  </button>
                ) : (
                  <div className="text-xs text-amber-200 leading-relaxed flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      {isEn
                        ? currentCase.isThreat
                          ? `Inspect technical headers/URLs and look for ${redFlagClues.length} red flag(s).`
                          : 'Check if headers pass, URL matches, and zero credentials/money are demanded.'
                        : currentCase.isThreat
                          ? `Verifică detaliile tehnice/URL și caută ${redFlagClues.length} semnale de alarmă.`
                          : 'Verifică dacă SPF/DKIM trec, linkul coincide exact și nu se cer bani sau parole.'}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2.5 pt-2 border-t border-slate-800">
              <div className="text-xs font-semibold text-white">
                {isEn ? 'Step 2 · Choose the Right Action' : 'Pasul 2 · Alege Decizia Corectă'}
              </div>

              <div className="space-y-2">
                {shuffledActions.map((opt) => {
                  const isChosen = chosenActionId === opt.id;
                  let btnCls = 'bg-slate-950/75 border-slate-700/90 hover:border-teal-400/70 text-slate-100';
                  if (submitted) {
                    if (opt.isCorrect) {
                      btnCls = 'bg-emerald-950/45 border-emerald-500 text-emerald-100';
                    } else if (isChosen && !opt.isCorrect) {
                      btnCls = 'bg-rose-950/45 border-rose-500 text-rose-100';
                    } else {
                      btnCls = 'bg-slate-950/40 border-slate-800 text-slate-500';
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => submitVerdict(opt.id)}
                      className={`w-full min-h-[50px] text-left rounded-xl border px-3.5 py-3 text-xs sm:text-sm font-medium leading-snug transition-colors cursor-pointer disabled:cursor-default ${btnCls}`}
                    >
                      {isEn ? opt.labelEn : opt.labelRo}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Post-Answer Forensic Debrief */}
          {submitted && chosenAction && lastRecord && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                  {lastRecord.verdictCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span className="text-emerald-300">
                        {currentCase.isThreat
                          ? isEn ? 'Threat Stopped!' : 'Atac Oprit!'
                          : isEn ? 'Correctly Verified Safe!' : 'Verificat Corect: Sigur!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      <span className="text-rose-300">
                        {currentCase.isThreat
                          ? isEn ? 'Breach Risk!' : 'Risc de Compromitere!'
                          : isEn ? 'False Alarm' : 'Alarmă Falsă'}
                      </span>
                    </>
                  )}
                </div>
                <span className="font-mono text-xs font-bold text-teal-300 tabular-nums">
                  +{lastRecord.pointsEarned} pts
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {renderInlineText(isEn ? chosenAction.feedbackEn : chosenAction.feedbackRo)}
              </p>

              {/* All Clues Revealed */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <div className="text-xs font-semibold text-white">
                  {isEn
                    ? `Forensic Summary (${lastRecord.redFlagsFound}/${lastRecord.redFlagsTotal} red flags caught)`
                    : `Rezumat Forensic (${lastRecord.redFlagsFound}/${lastRecord.redFlagsTotal} semnale prinse)`}
                </div>
                <div className="space-y-1.5">
                  {currentCase.clues.map((clue) => {
                    const caught = flaggedClues.has(clue.id);
                    return (
                      <div key={clue.id} className="text-xs flex items-start gap-2 text-slate-300">
                        {clue.isRedFlag ? (
                          <AlertTriangle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${caught ? 'text-emerald-400' : 'text-rose-400'}`} />
                        ) : (
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-500" />
                        )}
                        <div className="min-w-0">
                          <strong className="text-slate-100">{isEn ? clue.labelEn : clue.labelRo}: </strong>
                          {renderInlineText(isEn ? clue.detailEn : clue.detailRo)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DNSC Emergency Steps */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <div className="text-xs font-semibold text-teal-300">
                  {isEn ? 'Action Checklist' : 'Ce faci concret'}
                </div>
                <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                  {(isEn ? currentCase.recoveryStepsEn : currentCase.recoveryStepsRo).map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ul>
              </div>

              {/* Related ArkyEdu Guide Link */}
              <a
                href={isEn ? currentCase.relatedLinkEn.href : currentCase.relatedLinkRo.href}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200 underline underline-offset-4"
              >
                <span>{isEn ? currentCase.relatedLinkEn.label : currentCase.relatedLinkRo.label}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleNext}
                className="w-full min-h-[46px] px-5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>
                  {usesShields && shields <= 0
                    ? isEn ? 'View Shift Report' : 'Vezi Raportul Final'
                    : currentIndex + 1 >= deck.length
                      ? isEn ? 'Finish & View Report' : 'Finalizează Tura'
                      : isEn ? 'Next Case' : 'Următorul Caz'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
