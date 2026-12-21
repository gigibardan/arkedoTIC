import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  FileSearch,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  MessageSquareWarning,
  Pause,
  Play,
  RotateCcw,
  ScanSearch,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Square,
  Swords,
  Volume2,
  VolumeX,
  Waves,
  XCircle,
  Zap,
  ZoomIn,
  ZoomOut,
  Grid3x3,
  BookOpen,
} from 'lucide-react';
import { renderInlineText } from '../../utils/renderInlineText';
import {
  AudioProfile,
  REAL_OR_AI_ACHIEVEMENTS,
  REAL_OR_AI_BLITZ_SECONDS,
  REAL_OR_AI_CASEFILE_LENGTH,
  REAL_OR_AI_CASES,
  REAL_OR_AI_CATEGORIES,
  REAL_OR_AI_RANK_SCORE_CAP,
  RealOrAiCase,
  RealOrAiCategoryId,
  RealOrAiCloudSave,
  RealOrAiLang,
  RealOrAiMode,
  RealOrAiVerdict,
  computeRealOrAiRankScore,
  createInitialRealOrAiSave,
  getDetectiveRank,
  getRealOrAiCategory,
  pickForensicDeck,
} from '../../data/realOrAiData';
import {
  loadBestRealOrAiSave,
  saveRealOrAiProgress,
} from '../../lib/studentAuthService';
import { useLanguage } from '../../context/LanguageContext';

interface RealOrAiGameProps {
  onBack: () => void;
  studentName?: string;
}

type ScreenState = 'TITLE_MENU' | 'PLAYING' | 'DEBRIEF' | 'FINISHED';
type LobbyTab = 'arena' | 'vault' | 'badges';
type ToolKey = 'c2pa' | 'synthid' | 'hint';

function createSoundEngine() {
  let ctx: AudioContext | null = null;
  const ensure = () => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
    scan: () => {
      tone(320, 920, 0.16, 'sine', 0.05);
      tone(640, 1280, 0.18, 'triangle', 0.03, 0.06);
    },
    correct: (highStreak: boolean) => {
      tone(523.25, 523.25, 0.12, 'triangle', 0.07);
      tone(659.25, 659.25, 0.14, 'triangle', 0.07, 0.07);
      if (highStreak) tone(783.99, 1046.5, 0.22, 'sine', 0.08, 0.14);
    },
    wrong: () => {
      tone(210, 155, 0.18, 'sawtooth', 0.06);
      tone(155, 110, 0.24, 'square', 0.04, 0.12);
    },
    finish: () => {
      tone(440, 440, 0.12, 'triangle', 0.07, 0);
      tone(554.37, 554.37, 0.12, 'triangle', 0.07, 0.1);
      tone(659.25, 659.25, 0.14, 'triangle', 0.07, 0.2);
      tone(880, 880, 0.35, 'sine', 0.09, 0.32);
    },
    playAudioSample: (profile: AudioProfile, onDone: () => void) => {
      const ac = ensure();
      if (!ac) {
        onDone();
        return () => {};
      }
      const isSynthetic =
        profile.kind === 'vocoder_flat' ||
        profile.kind === 'clone_breathless' ||
        profile.kind === 'clone_prosody';
      const nodes: OscillatorNode[] = [];
      const dur = 2.6;
      const now = ac.currentTime;

      const carrier = ac.createOscillator();
      const master = ac.createGain();
      carrier.type = isSynthetic ? 'sawtooth' : 'triangle';
      carrier.frequency.setValueAtTime(profile.pitchHz, now);

      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(isSynthetic ? 1400 : 980, now);
      filter.Q.setValueAtTime(isSynthetic ? 3.8 : 1.4, now);

      master.gain.setValueAtTime(0.0001, now);
      // Modulate syllabic cadence: synthetic = metronomic flat pulses, human = irregular expressive pulses
      const pulses = isSynthetic ? [0, 0.34, 0.68, 1.02, 1.36, 1.7, 2.04] : [0, 0.28, 0.64, 1.15, 1.42, 1.98];
      pulses.forEach((p, idx) => {
        const len = isSynthetic ? 0.22 : 0.18 + ((idx * 37) % 14) / 100;
        const peak = isSynthetic ? 0.055 : 0.045 + ((idx * 19) % 25) / 1000;
        master.gain.linearRampToValueAtTime(peak, now + p + 0.03);
        master.gain.linearRampToValueAtTime(isSynthetic ? 0.001 : 0.012, now + p + len);
        const fShift = isSynthetic ? profile.pitchHz + (idx % 2 === 0 ? 3 : -3) : profile.pitchHz * (0.9 + ((idx * 17) % 26) / 100);
        carrier.frequency.linearRampToValueAtTime(fShift, now + p + len * 0.5);
      });
      master.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      carrier.connect(filter);
      filter.connect(master);
      master.connect(ac.destination);
      carrier.start(now);
      carrier.stop(now + dur + 0.05);
      nodes.push(carrier);

      // Subtle robotic harmonic buzz for synthetic samples
      if (isSynthetic) {
        const sub = ac.createOscillator();
        const subGain = ac.createGain();
        sub.type = 'square';
        sub.frequency.setValueAtTime(profile.pitchHz * 2, now);
        subGain.gain.setValueAtTime(0.008, now);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        sub.connect(subGain);
        subGain.connect(ac.destination);
        sub.start(now);
        sub.stop(now + dur + 0.05);
        nodes.push(sub);
      }

      const timer = window.setTimeout(onDone, dur * 1000 + 80);
      return () => {
        window.clearTimeout(timer);
        nodes.forEach((n) => {
          try {
            n.stop();
          } catch {}
        });
      };
    },
  };
}

const CategoryIcon: React.FC<{ category: RealOrAiCategoryId; className?: string }> = ({ category, className = 'w-4 h-4' }) => {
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

/** Canvas 2D Animated Spectrogram & Waveform Visualizer for Audio Cases */
const AudioSpectrogram: React.FC<{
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

    const isSynthetic =
      profile.kind === 'vocoder_flat' ||
      profile.kind === 'clone_breathless' ||
      profile.kind === 'clone_prosody';

    let rafId = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (isPlaying) phaseRef.current += 0.08;

      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);

      // Subtle reference grid
      ctx.strokeStyle = 'rgba(148,163,184,0.09)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Draw spectrogram bars
      const bars = 68;
      const barW = w / bars;
      const p = phaseRef.current;
      for (let i = 0; i < bars; i++) {
        const t = i / bars;
        let amp = 0;

        if (profile.kind === 'vocoder_flat') {
          // Metronomic digital cutoffs
          const gap = (i % 14 === 6 || i % 14 === 7) ? 0.03 : 1;
          amp = gap * (0.58 + 0.14 * Math.sin(i * 0.9 + p * 2.2));
        } else if (profile.kind === 'clone_breathless') {
          // Nonstop flat wall of loudness
          amp = 0.64 + 0.1 * Math.cos(i * 0.7 + p * 2.6);
        } else if (profile.kind === 'clone_prosody') {
          // Loop-like repeating hiss band every ~16 bars
          const loopVal = 0.35 + 0.38 * Math.abs(Math.sin(((i % 16) / 16) * Math.PI + p * 1.6));
          amp = loopVal;
        } else {
          // Organic human speech burstiness + natural floor
          const env = Math.max(0.12, Math.sin(t * Math.PI * 5 + 0.4 + p * 0.7) * 0.5 + 0.45);
          const jitter = Math.sin(i * 2.31 + p * 2.1) * 0.18 + Math.cos(i * 4.7) * 0.1;
          amp = Math.max(0.08, Math.min(0.95, env * 0.78 + jitter));
        }

        const bh = Math.max(4, amp * (h * 0.62));
        const by = (h - bh) / 2;
        const grad = ctx.createLinearGradient(0, by, 0, by + bh);
        if (isSynthetic) {
          grad.addColorStop(0, '#c084fc');
          grad.addColorStop(0.5, '#818cf8');
          grad.addColorStop(1, '#312e81');
        } else {
          grad.addColorStop(0, '#38bdf8');
          grad.addColorStop(0.5, '#34d399');
          grad.addColorStop(1, '#064e3b');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(i * barW + 1, by, Math.max(2, barW - 2.5), bh);

        // Draw fake noise-loop markers subtly on bottom edge
        if (profile.kind === 'clone_prosody' && i % 16 === 0) {
          ctx.fillStyle = 'rgba(244,63,94,0.35)';
          ctx.fillRect(i * barW, h - 10, 2, 10);
        }
      }

      // Playhead line when active
      if (isPlaying) {
        const px = ((phaseRef.current * 42) % w);
        ctx.strokeStyle = 'rgba(251,191,36,0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.stroke();
      }

      if (isPlaying) rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [profile, isPlaying]);

  return (
    <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950/90 p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-300 min-w-0">
          <Waves className="w-4 h-4 text-violet-300 shrink-0" />
          <span className="break-words">{profile.sampleRateLabel}</span>
          <span className="text-slate-600">·</span>
          <span className="tabular-nums">{profile.durationSec.toFixed(1)}s</span>
        </div>
        <button
          type="button"
          onClick={onTogglePlay}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            isPlaying
              ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40 hover:bg-rose-500/30'
              : 'bg-violet-500/20 text-violet-200 border border-violet-500/40 hover:bg-violet-500/30'
          }`}
        >
          {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isPlaying ? (lang === 'en' ? 'Stop sample' : 'Oprește') : (lang === 'en' ? 'Play acoustic cue' : 'Redă eșantion')}</span>
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={680}
        height={176}
        className="w-full max-w-full h-36 sm:h-44 rounded-xl border border-slate-800/90 block bg-[#090d16]"
        aria-label={lang === 'en' ? 'Audio waveform spectrogram' : 'Spectrogramă formă de undă audio'}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
          <div className="text-[11px] font-mono text-slate-400">
            {lang === 'en' ? 'Noise floor' : 'Zgomot de fond'}
          </div>
          <div className="text-slate-100 font-semibold tabular-nums mt-0.5">{profile.noiseFloorDb}</div>
        </div>
        <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2">
          <div className="text-[11px] font-mono text-slate-400">
            {lang === 'en' ? 'Pause variance' : 'Variație pauze'}
          </div>
          <div className="text-slate-100 font-semibold tabular-nums mt-0.5">{profile.pauseVarianceMs}</div>
        </div>
      </div>

      <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 px-3.5 py-2.5">
        <div className="text-[11px] font-mono text-slate-400 mb-1">
          {lang === 'en' ? 'Transcript excerpt' : 'Transcriere eșantion'}
        </div>
        <p className="text-sm text-slate-200 leading-relaxed italic">{profile.transcript[lang]}</p>
      </div>

      <p className="text-[11px] text-slate-400">
        {lang === 'en'
          ? 'Educational acoustic synthesis: compares organic amplitude variance against metronomic TTS cadences.'
          : 'Simulare acustică educațională: compară variația naturală cu cadența metronomică a vocilor sintetice.'}
      </p>
    </div>
  );
};

export const RealOrAiGame: React.FC<RealOrAiGameProps> = ({ onBack, studentName }) => {
  const { lang: appLang } = useLanguage();
  const lang: RealOrAiLang = appLang === 'en' ? 'en' : 'ro';

  const soundRef = useRef<ReturnType<typeof createSoundEngine> | null>(null);
  if (!soundRef.current && typeof window !== 'undefined') {
    soundRef.current = createSoundEngine();
  }
  const stopAudioRef = useRef<(() => void) | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const finalizedRef = useRef<boolean>(false);

  const [save, setSave] = useState<RealOrAiCloudSave>(() => loadBestRealOrAiSave() ?? createInitialRealOrAiSave());
  const [screen, setScreen] = useState<ScreenState>('TITLE_MENU');
  const [lobbyTab, setLobbyTab] = useState<LobbyTab>('arena');
  const [vaultQuery, setVaultQuery] = useState('');
  const [vaultCategory, setVaultCategory] = useState<'all' | RealOrAiCategoryId>('all');
  const [expandedVaultId, setExpandedVaultId] = useState<string | null>(null);

  const [mode, setMode] = useState<RealOrAiMode>('casefile');
  const [selectedLabCat, setSelectedLabCat] = useState<RealOrAiCategoryId>('visual');
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);

  // Active run state
  const [deck, setDeck] = useState<RealOrAiCase[]>([]);
  const [caseIndex, setCaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(32);
  const [lives, setLives] = useState(3);
  const [credits, setCredits] = useState(3);
  const [streak, setStreak] = useState(0);
  const [runBestStreak, setRunBestStreak] = useState(0);
  const [localScore, setLocalScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [toolsUsedRun, setToolsUsedRun] = useState(0);
  const [wagerWins, setWagerWins] = useState(0);
  const [timeRatioSum, setTimeRatioSum] = useState(0);
  const [wagerHigh, setWagerHigh] = useState(false);
  const [revealedTools, setRevealedTools] = useState<Record<ToolKey, boolean>>({
    c2pa: false,
    synthid: false,
    hint: false,
  });
  const [lastPick, setLastPick] = useState<RealOrAiVerdict | 'timeout' | null>(null);
  const [lastPointsDelta, setLastPointsDelta] = useState(0);
  const [newlyUnlockedIds, setNewlyUnlockedIds] = useState<string[]>([]);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [runSolvedIds, setRunSolvedIds] = useState<string[]>([]);
  const [runCategoryCorrect, setRunCategoryCorrect] = useState<Partial<Record<RealOrAiCategoryId, number>>>({});
  const [boldTier3Win, setBoldTier3Win] = useState(false);

  // Visual forensic inspection controls
  const [zoomed, setZoomed] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [loupePos, setLoupePos] = useState<{ x: number; y: number } | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const currentCase: RealOrAiCase | undefined = deck[caseIndex];
  const currentCat = currentCase ? getRealOrAiCategory(currentCase.category) : null;

  const stopSample = useCallback(() => {
    if (stopAudioRef.current) {
      stopAudioRef.current();
      stopAudioRef.current = null;
    }
    setIsAudioPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      stopSample();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, [stopSample]);

  const startRun = useCallback(
    (nextMode: RealOrAiMode, labCat?: RealOrAiCategoryId) => {
      finalizedRef.current = false;
      stopSample();
      if (!muted) soundRef.current?.click();
      const chosenCat = labCat ?? selectedLabCat;
      const freshDeck = pickForensicDeck(nextMode, save.solvedCaseIds, chosenCat);
      setMode(nextMode);
      if (labCat) setSelectedLabCat(labCat);
      setDeck(freshDeck);
      setCaseIndex(0);
      setTimeLeft(nextMode === 'blitz' ? REAL_OR_AI_BLITZ_SECONDS : freshDeck[0]?.timeLimitSec ?? 32);
      setLives(nextMode === 'blitz' ? 3 : 3);
      setCredits(nextMode === 'lab' ? 4 : 3);
      setStreak(0);
      setRunBestStreak(0);
      setLocalScore(0);
      setCorrectCount(0);
      setAnsweredCount(0);
      setToolsUsedRun(0);
      setWagerWins(0);
      setTimeRatioSum(0);
      setWagerHigh(false);
      setRevealedTools({ c2pa: false, synthid: false, hint: false });
      setLastPick(null);
      setLastPointsDelta(0);
      setNewlyUnlockedIds([]);
      setRunSolvedIds([]);
      setRunCategoryCorrect({});
      setBoldTier3Win(false);
      setZoomed(false);
      setShowGrid(false);
      setLoupePos(null);
      setPaused(false);
      setScreen('PLAYING');
    },
    [muted, save.solvedCaseIds, selectedLabCat, stopSample]
  );

  const finalizeRun = useCallback(
    async (params: {
      finalCorrect: number;
      finalAnswered: number;
      finalBestStreak: number;
      finalLocalScore: number;
      finalTimeRatioSum: number;
      finalWagerWins: number;
      finalToolsUsed: number;
      finalSolvedIds: string[];
      finalCatCorrect: Partial<Record<RealOrAiCategoryId, number>>;
      finalBoldTier3: boolean;
      activeMode: RealOrAiMode;
    }) => {
      if (finalizedRef.current) return;
      finalizedRef.current = true;
      stopSample();
      if (!muted) soundRef.current?.finish();

      const totalForAvg = Math.max(1, params.finalAnswered);
      const rankScore = computeRealOrAiRankScore({
        correctCount: params.finalCorrect,
        totalCases: params.activeMode === 'blitz' ? Math.max(params.finalAnswered, 8) : deck.length || REAL_OR_AI_CASEFILE_LENGTH,
        bestStreak: params.finalBestStreak,
        avgTimeRatio: Math.min(1, params.finalTimeRatioSum / totalForAvg),
        mode: params.activeMode,
        wagerWins: params.finalWagerWins,
        toolsUsed: params.finalToolsUsed,
      });

      const mergedSolved = Array.from(new Set([...save.solvedCaseIds, ...params.finalSolvedIds]));
      const mergedCatCorrect: Partial<Record<RealOrAiCategoryId, number>> = { ...save.categoryCorrect };
      (Object.keys(params.finalCatCorrect) as RealOrAiCategoryId[]).forEach((k) => {
        mergedCatCorrect[k] = (mergedCatCorrect[k] || 0) + (params.finalCatCorrect[k] || 0);
      });

      const unlockedSet = new Set<string>(save.unlockedAchievements);
      const earnedNow: string[] = [];
      const tryUnlock = (id: string, cond: boolean) => {
        if (cond && !unlockedSet.has(id)) {
          unlockedSet.add(id);
          earnedNow.push(id);
        }
      };

      tryUnlock('first_clearance', params.finalAnswered > 0);
      tryUnlock('streak_five', params.finalBestStreak >= 5);
      tryUnlock('no_tools_sharp', params.activeMode === 'casefile' && params.finalAnswered >= REAL_OR_AI_CASEFILE_LENGTH && params.finalToolsUsed === 0);
      tryUnlock('c2pa_specialist', (mergedCatCorrect.provenance || 0) >= 3);
      tryUnlock('bold_verdict', params.finalBoldTier3);
      tryUnlock('archive_master', mergedSolved.length >= 20);

      const nextSave: RealOrAiCloudSave = {
        version: 1,
        bestRankScore: Math.max(save.bestRankScore, rankScore),
        bestLocalScore: Math.max(save.bestLocalScore, params.finalLocalScore),
        bestStreak: Math.max(save.bestStreak, params.finalBestStreak),
        totalRuns: save.totalRuns + 1,
        totalCasesResolved: save.totalCasesResolved + params.finalAnswered,
        totalCorrect: save.totalCorrect + params.finalCorrect,
        solvedCaseIds: mergedSolved,
        unlockedAchievements: Array.from(unlockedSet),
        categoryCorrect: mergedCatCorrect,
        lastPlayedAt: new Date().toISOString(),
      };

      setSave(nextSave);
      setNewlyUnlockedIds(earnedNow);
      setScreen('FINISHED');
      await saveRealOrAiProgress(nextSave, { forceCloud: true });
    },
    [deck.length, muted, save, stopSample]
  );

  const handleVerdict = useCallback(
    (choice: RealOrAiVerdict | 'timeout') => {
      if (screen !== 'PLAYING' || !currentCase || paused) return;
      stopSample();

      const isCorrect = choice !== 'timeout' && choice === currentCase.verdict;
      const maxTime = mode === 'blitz' ? REAL_OR_AI_BLITZ_SECONDS : currentCase.timeLimitSec;
      const ratio = mode === 'blitz' ? 0.65 : Math.max(0, Math.min(1, timeLeft / maxTime));

      const nextAnswered = answeredCount + 1;
      const nextCorrect = correctCount + (isCorrect ? 1 : 0);
      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextBestStreak = Math.max(runBestStreak, nextStreak);
      const nextTimeSum = timeRatioSum + (isCorrect ? ratio : 0);

      let delta = 0;
      if (isCorrect) {
        const basePts = 150 + currentCase.tier * 75 + Math.round(ratio * 100);
        const streakBonus = Math.min(nextStreak, 8) * 35;
        delta = (basePts + streakBonus) * (wagerHigh ? 2 : 1);
        if (!muted) soundRef.current?.correct(nextStreak >= 3);
        // Earn +1 bonus forensic credit at streak 4 or 8
        if (nextStreak === 4 || nextStreak === 8) {
          setCredits((c) => Math.min(6, c + 1));
        }
      } else {
        if (!muted) soundRef.current?.wrong();
      }

      const lifePenalty = isCorrect ? 0 : wagerHigh ? 2 : 1;
      const nextLives = Math.max(0, lives - lifePenalty);
      const nextScore = localScore + delta;
      const nextWagerWins = wagerWins + (isCorrect && wagerHigh ? 1 : 0);
      const nextSolved = Array.from(new Set([...runSolvedIds, currentCase.id]));
      const nextCatCorrect = { ...runCategoryCorrect };
      if (isCorrect) {
        nextCatCorrect[currentCase.category] = (nextCatCorrect[currentCase.category] || 0) + 1;
      }
      const nextBoldTier3 = boldTier3Win || (isCorrect && wagerHigh && currentCase.tier === 3);

      setLastPick(choice);
      setLastPointsDelta(delta);
      setAnsweredCount(nextAnswered);
      setCorrectCount(nextCorrect);
      setStreak(nextStreak);
      setRunBestStreak(nextBestStreak);
      setLocalScore(nextScore);
      setTimeRatioSum(nextTimeSum);
      setWagerWins(nextWagerWins);
      setLives(nextLives);
      setRunSolvedIds(nextSolved);
      setRunCategoryCorrect(nextCatCorrect);
      setBoldTier3Win(nextBoldTier3);
      setZoomed(false);

      // In Blitz mode, skip full debrief on correct/wrong? Better: show concise debrief only in Casefile & Lab; in Blitz advance super fast or show compact flash debrief
      if (mode === 'blitz') {
        if (nextLives <= 0 || caseIndex + 1 >= deck.length) {
          void finalizeRun({
            finalCorrect: nextCorrect,
            finalAnswered: nextAnswered,
            finalBestStreak: nextBestStreak,
            finalLocalScore: nextScore,
            finalTimeRatioSum: nextTimeSum,
            finalWagerWins: nextWagerWins,
            finalToolsUsed: toolsUsedRun,
            finalSolvedIds: nextSolved,
            finalCatCorrect: nextCatCorrect,
            finalBoldTier3: nextBoldTier3,
            activeMode: mode,
          });
        } else {
          setCaseIndex((i) => i + 1);
          setRevealedTools({ c2pa: false, synthid: false, hint: false });
          setWagerHigh(false);
          setShowGrid(false);
          setLoupePos(null);
        }
      } else {
        setScreen('DEBRIEF');
      }
    },
    [
      answeredCount,
      boldTier3Win,
      caseIndex,
      correctCount,
      currentCase,
      deck.length,
      finalizeRun,
      lives,
      localScore,
      mode,
      muted,
      paused,
      runBestStreak,
      runCategoryCorrect,
      runSolvedIds,
      screen,
      stopSample,
      streak,
      timeLeft,
      timeRatioSum,
      toolsUsedRun,
      wagerHigh,
      wagerWins,
    ]
  );

  const goNextCase = useCallback(() => {
    if (screen !== 'DEBRIEF') return;
    stopSample();
    if (lives <= 0 || caseIndex + 1 >= deck.length) {
      void finalizeRun({
        finalCorrect: correctCount,
        finalAnswered: answeredCount,
        finalBestStreak: runBestStreak,
        finalLocalScore: localScore,
        finalTimeRatioSum: timeRatioSum,
        finalWagerWins: wagerWins,
        finalToolsUsed: toolsUsedRun,
        finalSolvedIds: runSolvedIds,
        finalCatCorrect: runCategoryCorrect,
        finalBoldTier3: boldTier3Win,
        activeMode: mode,
      });
      return;
    }
    const nextIdx = caseIndex + 1;
    setCaseIndex(nextIdx);
    setTimeLeft(deck[nextIdx]?.timeLimitSec ?? 32);
    setRevealedTools({ c2pa: false, synthid: false, hint: false });
    setWagerHigh(false);
    setZoomed(false);
    setShowGrid(false);
    setLoupePos(null);
    setLastPick(null);
    setScreen('PLAYING');
    if (!muted) soundRef.current?.click();
  }, [
    answeredCount,
    boldTier3Win,
    caseIndex,
    correctCount,
    deck,
    finalizeRun,
    lives,
    localScore,
    mode,
    muted,
    runBestStreak,
    runCategoryCorrect,
    runSolvedIds,
    screen,
    stopSample,
    timeRatioSum,
    toolsUsedRun,
    wagerWins,
  ]);

  // Countdown timer
  useEffect(() => {
    if (screen !== 'PLAYING' || paused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          return 0;
        }
        return Math.max(0, Number((prev - 0.1).toFixed(1)));
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [screen, paused]);

  useEffect(() => {
    if (screen !== 'PLAYING' || paused || timeLeft > 0) return;
    if (mode === 'blitz') {
      void finalizeRun({
        finalCorrect: correctCount,
        finalAnswered: answeredCount,
        finalBestStreak: runBestStreak,
        finalLocalScore: localScore,
        finalTimeRatioSum: timeRatioSum,
        finalWagerWins: wagerWins,
        finalToolsUsed: toolsUsedRun,
        finalSolvedIds: runSolvedIds,
        finalCatCorrect: runCategoryCorrect,
        finalBoldTier3: boldTier3Win,
        activeMode: mode,
      });
    } else {
      handleVerdict('timeout');
    }
  }, [
    timeLeft,
    screen,
    paused,
    mode,
    handleVerdict,
    finalizeRun,
    correctCount,
    answeredCount,
    runBestStreak,
    localScore,
    timeRatioSum,
    wagerWins,
    toolsUsedRun,
    runSolvedIds,
    runCategoryCorrect,
    boldTier3Win,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === 'm') {
        setMuted((m) => !m);
      } else if (screen === 'PLAYING' && !paused) {
        if (k === 'r') handleVerdict('real');
        if (k === 'a' || k === 'i') handleVerdict('ai');
        if (k === 'p') setPaused(true);
      } else if (screen === 'PLAYING' && paused && k === 'p') {
        setPaused(false);
      } else if (screen === 'DEBRIEF' && (k === 'enter' || k === ' ')) {
        e.preventDefault();
        goNextCase();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, paused, handleVerdict, goNextCase]);

  const useTool = (tool: ToolKey) => {
    if (screen !== 'PLAYING' || revealedTools[tool] || credits <= 0) return;
    if (!muted) soundRef.current?.scan();
    setCredits((c) => Math.max(0, c - 1));
    setToolsUsedRun((t) => t + 1);
    setRevealedTools((prev) => ({ ...prev, [tool]: true }));
  };

  const toggleAudioPlay = () => {
    if (!currentCase?.audioProfile) return;
    if (isAudioPlaying) {
      stopSample();
      return;
    }
    setIsAudioPlaying(true);
    if (!muted && soundRef.current) {
      stopAudioRef.current = soundRef.current.playAudioSample(currentCase.audioProfile, () => {
        setIsAudioPlaying(false);
        stopAudioRef.current = null;
      });
    } else {
      const t = window.setTimeout(() => setIsAudioPlaying(false), 2600);
      stopAudioRef.current = () => window.clearTimeout(t);
    }
  };

  const runAccuracy = answeredCount > 0 ? correctCount / answeredCount : 0;
  const runRankScore = useMemo(
    () =>
      computeRealOrAiRankScore({
        correctCount,
        totalCases: mode === 'blitz' ? Math.max(answeredCount, 8) : deck.length || REAL_OR_AI_CASEFILE_LENGTH,
        bestStreak: runBestStreak,
        avgTimeRatio: Math.min(1, timeRatioSum / Math.max(1, answeredCount)),
        mode,
        wagerWins,
        toolsUsed: toolsUsedRun,
      }),
    [answeredCount, correctCount, deck.length, mode, runBestStreak, timeRatioSum, toolsUsedRun, wagerWins]
  );

  const filteredVault = useMemo(() => {
    const q = vaultQuery.trim().toLowerCase();
    return REAL_OR_AI_CASES.filter((c) => {
      if (vaultCategory !== 'all' && c.category !== vaultCategory) return false;
      if (!q) return true;
      return (
        c.title[lang].toLowerCase().includes(q) ||
        c.rule2026.tag.toLowerCase().includes(q) ||
        c.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [lang, vaultCategory, vaultQuery]);

  const handleCopySummary = () => {
    const rank = getDetectiveRank(runAccuracy, lang);
    const fairXp = Math.min(3000, Math.round(runRankScore * 0.5));
    const text =
      lang === 'en'
        ? `Real or AI? Forensic Lab — ${rank} | ${correctCount}/${answeredCount} (${Math.round(runAccuracy * 100)}%) | Streak ${runBestStreak} | Fair Rank: ${runRankScore}/6000 (${fairXp}/3000 XP) | ArkyEdu.com/arcade/real-sau-ai/en/`
        : `Real sau AI? Laborator Forensic — ${rank} | ${correctCount}/${answeredCount} (${Math.round(runAccuracy * 100)}%) | Serie ${runBestStreak} | Scor echitabil: ${runRankScore}/6000 (${fairXp}/3000 XP) | ArkyEdu.com/arcade/real-sau-ai/`;
    void navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedSummary(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedSummary(false);
      copyTimerRef.current = null;
    }, 2200);
  };

  const timerMax = mode === 'blitz' ? REAL_OR_AI_BLITZ_SECONDS : currentCase?.timeLimitSec ?? 32;
  const timerPct = Math.max(0, Math.min(100, (timeLeft / timerMax) * 100));

  // ==================== HEADER BAR ====================
  const renderTopBar = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/90">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => {
            stopSample();
            if (screen === 'TITLE_MENU') onBack();
            else setScreen('TITLE_MENU');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{screen === 'TITLE_MENU' ? (lang === 'en' ? 'Arcade' : 'Arcade') : (lang === 'en' ? 'Lobby' : 'Meniu')}</span>
        </button>
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
            {lang === 'en' ? 'Real or AI? Forensic Media Lab' : 'Real sau AI? Laborator Forensic'}
          </div>
          <div className="text-[11px] font-mono text-slate-400 truncate">
            {lang === 'en'
              ? 'C2PA · SynthID · EU AI Act Art. 50 · 30 Cases'
              : 'C2PA · SynthID · EU AI Act Art. 50 · 30 Cazuri'}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {screen === 'PLAYING' && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 hover:bg-slate-800 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? (lang === 'en' ? 'Resume' : 'Continuă') : (lang === 'en' ? 'Pause' : 'Pauză')}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer shrink-0"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  // ==================== EVIDENCE STAGE RENDERER ====================
  const renderEvidenceStage = (c: RealOrAiCase, revealHotspots: boolean) => {
    if (c.category === 'visual' && c.imageUrl) {
      return (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-400">
              {lang === 'en'
                ? 'Educational forensic simulation — inspect lighting, text & background'
                : 'Simulare forensic educațională — verifică textura, textul și fundalul'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  zoomed
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                <span>{zoomed ? '1×' : '2×'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowGrid((g) => !g)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  showGrid
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Grid3x3 className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Grid' : 'Grilă'}</span>
              </button>
            </div>
          </div>

          <div
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 select-none cursor-crosshair"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setLoupePos({ x, y });
            }}
            onMouseLeave={() => setLoupePos(null)}
            onClick={() => setZoomed((z) => !z)}
          >
            <img
              src={c.imageUrl}
              alt={c.imageAlt?.[lang] ?? c.title[lang]}
              className="w-full h-full object-cover transition-transform duration-300"
              style={
                zoomed && loupePos
                  ? { transform: 'scale(2)', transformOrigin: `${loupePos.x}% ${loupePos.y}%` }
                  : zoomed
                  ? { transform: 'scale(1.85)', transformOrigin: '50% 45%' }
                  : undefined
              }
              draggable={false}
            />

            {showGrid && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
                  backgroundSize: '12.5% 12.5%',
                }}
              />
            )}

            {/* Interactive Hover Loupe when not globally zoomed */}
            {!zoomed && !revealHotspots && loupePos && (
              <div
                className="hidden sm:block absolute w-32 h-32 rounded-full border-2 border-amber-300/90 shadow-2xl pointer-events-none"
                style={{
                  left: `calc(${loupePos.x}% - 64px)`,
                  top: `calc(${loupePos.y}% - 64px)`,
                  backgroundImage: `url(${c.imageUrl})`,
                  backgroundSize: '260%',
                  backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                }}
              />
            )}

            {/* Post-verdict Artifact Hotspots */}
            {revealHotspots &&
              c.hotspots?.map((hs, idx) => (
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
                      c.verdict === 'ai' ? 'border-rose-400 bg-rose-500/15' : 'border-emerald-400 bg-emerald-500/15'
                    }`}
                  />
                  <span className="absolute -bottom-6 max-w-[130px] sm:max-w-none leading-tight text-center sm:whitespace-nowrap px-2 py-0.5 rounded bg-slate-950/95 border border-slate-700 text-[10px] font-semibold text-white">
                    {hs.label[lang]}
                  </span>
                </div>
              ))}
          </div>
        </div>
      );
    }

    if (c.category === 'audio' && c.audioProfile) {
      return (
        <AudioSpectrogram
          profile={c.audioProfile}
          isPlaying={isAudioPlaying}
          lang={lang}
          onTogglePlay={toggleAudioPlay}
        />
      );
    }

    if (c.category === 'text' && c.textPassage) {
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950/90 p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
            <span className="min-w-0 break-words">{c.textSourceMeta?.[lang]}</span>
            <span className="tabular-nums shrink-0">
              {c.textPassage[lang].split(/\s+/).length} {lang === 'en' ? 'words' : 'cuvinte'}
            </span>
          </div>
          <blockquote className="text-sm sm:text-lg leading-relaxed text-slate-100 font-serif tracking-[0.005em] break-words">
            {c.textPassage[lang]}
          </blockquote>
        </div>
      );
    }

    if (c.category === 'code' && c.codeEvidence) {
      const lines = c.codeEvidence.snippet.split('\n');
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-[#070b12] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono">
            <span className="text-emerald-300 font-semibold truncate min-w-0">{c.codeEvidence.filename}</span>
            <span className="text-slate-400 uppercase shrink-0">{c.codeEvidence.language}</span>
          </div>
          <div className="p-3 sm:p-5 overflow-x-auto max-w-full">
            <pre className="text-xs sm:text-sm leading-7 font-mono text-slate-100">
              {lines.map((line, i) => (
                <div key={i} className="flex gap-3 sm:gap-4">
                  <span className="w-5 text-right select-none text-slate-600 tabular-nums shrink-0">{i + 1}</span>
                  <code className="whitespace-pre">{line || ' '}</code>
                </div>
              ))}
            </pre>
          </div>
          <div className="px-3.5 sm:px-4 py-2.5 bg-slate-900/70 border-t border-slate-800 text-xs text-slate-300 break-words">
            {c.codeEvidence.contextNote[lang]}
          </div>
        </div>
      );
    }

    if (c.category === 'scam' && c.scamEvidence) {
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950/90 p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 text-xs">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
              <span className="font-mono font-bold text-rose-300 shrink-0">{c.scamEvidence.channel}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-200 font-semibold break-all">{c.scamEvidence.sender}</span>
            </div>
            <span className="text-slate-400 font-mono shrink-0">{c.scamEvidence.timestamp}</span>
          </div>
          {c.scamEvidence.subject && (
            <div className="text-sm font-bold text-white break-words">
              {lang === 'en' ? 'Subject: ' : 'Subiect: '}
              {c.scamEvidence.subject[lang]}
            </div>
          )}
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 sm:p-4 text-sm sm:text-base text-slate-100 leading-relaxed break-words">
            {c.scamEvidence.body[lang]}
          </div>
          {c.scamEvidence.linkPreview && (
            <div className="rounded-xl bg-slate-900/80 border border-amber-500/30 px-3.5 py-2.5 font-mono text-xs text-amber-200 break-all">
              {lang === 'en' ? 'Destination URL: ' : 'Link destinație: '}
              {c.scamEvidence.linkPreview}
            </div>
          )}
        </div>
      );
    }

    if (c.category === 'provenance' && c.provenanceEvidence) {
      return (
        <div className="min-w-0 max-w-full rounded-2xl border border-slate-800 bg-slate-950/90 p-4 sm:p-6 space-y-4">
          <div className="text-xs font-mono text-teal-300 font-semibold break-words">
            {c.provenanceEvidence.sourceLabel[lang]}
          </div>
          <p className="text-sm sm:text-base text-slate-100 leading-relaxed break-words">
            {c.provenanceEvidence.scenario[lang]}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
            <div className="min-w-0 rounded-xl bg-slate-900 border border-slate-800 p-3">
              <div className="font-mono text-slate-400 mb-1">
                {lang === 'en' ? 'Observed badge / state' : 'Stare observată'}
              </div>
              <div className="text-slate-100 font-semibold break-words">{c.provenanceEvidence.observedBadge[lang]}</div>
            </div>
            <div className="min-w-0 rounded-xl bg-slate-900 border border-slate-800 p-3">
              <div className="font-mono text-slate-400 mb-1">
                {lang === 'en' ? 'Distribution path' : 'Traseu de distribuire'}
              </div>
              <div className="text-slate-100 font-semibold break-words">{c.provenanceEvidence.distributionPath[lang]}</div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  // ==================== TITLE MENU (LOBBY) ====================
  if (screen === 'TITLE_MENU') {
    const unlockedCount = save.solvedCaseIds.length;
    const totalCases = REAL_OR_AI_CASES.length;
    const overallAcc = save.totalCasesResolved > 0 ? Math.round((save.totalCorrect / save.totalCasesResolved) * 100) : 0;

    return (
      <div className="w-full min-w-0 max-w-6xl mx-auto px-0.5 sm:px-5 py-2 sm:py-6 space-y-4 sm:space-y-6 overflow-x-hidden">
        {renderTopBar()}

        {/* Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="min-w-0 lg:col-span-7 relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 min-h-[250px] sm:min-h-[300px] flex flex-col justify-end">
            <img
              src="/assets/og-real-or-ai.jpg"
              alt={lang === 'en' ? 'Real or AI forensic inspection split scene' : 'Scenă forensic Real sau AI'}
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/20" />
            <div className="relative p-4 sm:p-7 space-y-3">
              <div className="text-xs font-mono text-amber-300 font-semibold">
                {lang === 'en'
                  ? 'Solo Investigation · December 2026 Standards'
                  : 'Investigație Solo · Standarde Decembrie 2026'}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                {lang === 'en' ? 'Real or AI? Spot the Synthetic Clue.' : 'Real sau AI? Prinde Indiciul Sintetic.'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
                {lang === 'en'
                  ? 'Audit images, LLM essays, hallucinated code, cloned voice spectrograms, phishing links, and real C2PA / SynthID / EU AI Act Article 50 cases.'
                  : 'Inspectează imagini, texte LLM, cod cu halucinații, spectrograme vocale, fraude SMS și scenarii reale C2PA, SynthID și EU AI Act Art. 50.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => startRun('casefile')}
                  className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer transition-colors"
                >
                  <ScanSearch className="w-4 h-4 shrink-0" />
                  <span>{lang === 'en' ? 'Start 12-Case File' : 'Începe Dosarul (12 Cazuri)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => startRun('blitz')}
                  className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-600/80 text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
                >
                  <Zap className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{lang === 'en' ? 'Blitz 60s' : 'Blitz 60s'}</span>
                </button>
                <a
                  href={lang === 'en' ? '/duel/real-sau-ai-1v1/en/' : '/duel/real-sau-ai-1v1/'}
                  className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-400/50 text-teal-200 font-semibold text-xs sm:text-sm transition-colors"
                >
                  <Swords className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>{lang === 'en' ? '1v1 Duel' : 'Duel 1v1'}</span>
                </a>
                <a
                  href={
                    lang === 'en'
                      ? '/blog/en/real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide/'
                      : '/blog/real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026/'
                  }
                  className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{lang === 'en' ? '2026 Guide' : 'Ghid 2026'}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 rounded-3xl border border-slate-800 bg-slate-900/75 p-4 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-1">
              <div className="text-xs font-mono text-slate-400">
                {studentName
                  ? lang === 'en'
                    ? `Detective Dossier · ${studentName}`
                    : `Dosar Detectiv · ${studentName}`
                  : lang === 'en'
                  ? 'Local & Cloud Forensic Record'
                  : 'Profil Forensic (Cloud + Local)'}
              </div>
              <div className="text-lg font-bold text-white">
                {lang === 'en' ? 'Fair Leaderboard Progress' : 'Progres & Scor Echitabil'}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
                <div className="text-xs text-slate-400">{lang === 'en' ? 'Best Rank Score' : 'Scor Maxim'}</div>
                <div className="text-2xl font-black text-amber-300 mt-1">
                  {save.bestRankScore}
                  <span className="text-xs font-mono text-slate-500"> / 6000</span>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
                <div className="text-xs text-slate-400">{lang === 'en' ? 'Cases Unlocked' : 'Cazuri Studiate'}</div>
                <div className="text-2xl font-black text-white mt-1">
                  {unlockedCount}
                  <span className="text-xs font-mono text-slate-500"> / {totalCases}</span>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
                <div className="text-xs text-slate-400">{lang === 'en' ? 'Best Streak' : 'Serie Record'}</div>
                <div className="text-2xl font-black text-emerald-300 mt-1">{save.bestStreak}</div>
              </div>
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
                <div className="text-xs text-slate-400">{lang === 'en' ? 'Accuracy' : 'Acuratețe'}</div>
                <div className="text-2xl font-black text-sky-300 mt-1">{overallAcc}%</div>
              </div>
            </div>

            <div className="text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-3.5">
              {lang === 'en'
                ? 'Zero-repeat deck prioritizes unseen cases first. Max 3,000 leaderboard XP keeps competition fair.'
                : 'Selecția inteligentă prioritizează cazurile nevăzute. Punctaj plafonat la max 3.000 XP pentru clasament echitabil.'}
            </div>
          </div>
        </div>

        {/* Lobby Tabs */}
        <div className="flex items-center gap-1 sm:gap-2 border-b border-slate-800 overflow-x-auto max-w-full scrollbar-none">
          {([
            { id: 'arena', label: lang === 'en' ? 'Game Modes' : 'Moduri de Joc', icon: ScanSearch },
            { id: 'vault', label: lang === 'en' ? `Case Vault (${unlockedCount}/${totalCases})` : `Arhivă Cazuri (${unlockedCount}/${totalCases})`, icon: BookOpen },
            { id: 'badges', label: lang === 'en' ? `Badges (${save.unlockedAchievements.length}/${REAL_OR_AI_ACHIEVEMENTS.length})` : `Realizări (${save.unlockedAchievements.length}/${REAL_OR_AI_ACHIEVEMENTS.length})`, icon: Award },
          ] as const).map((tab) => {
            const Icon = tab.icon;
            const active = lobbyTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLobbyTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-amber-400 text-amber-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {lobbyTab === 'arena' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-amber-500/35 bg-slate-900/80 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-amber-300 font-semibold">
                    {lang === 'en' ? 'Recommended' : 'Recomandat'}
                  </div>
                  <h2 className="text-lg font-bold text-white">
                    {lang === 'en' ? 'Forensic Case File' : 'Dosar Forensic'}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === 'en'
                      ? '12 progressive cases across all 6 disciplines (Tier 1 to 3), 3 Integrity Shields, 3 toolkit credits, optional 2× wager & full debrief.'
                      : '12 cazuri progresive din toate cele 6 categorii (Nivel 1→3), 3 vieți, 3 unelte forensic, pariu opțional 2× și explicații complete.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startRun('casefile')}
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer transition-colors"
                >
                  {lang === 'en' ? 'Start Case File' : 'Pornește Dosarul'}
                </button>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-sky-300 font-semibold">
                    {lang === 'en' ? 'High Speed' : 'Ritm Rapid'}
                  </div>
                  <h2 className="text-lg font-bold text-white">
                    {lang === 'en' ? 'Blitz Audit 60s' : 'Blitz Rapid 60s'}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === 'en'
                      ? 'One 60-second clock, instant Real vs AI calls with streak multipliers. Test pure verification instincts under pressure!'
                      : 'Un singur cronometru de 60 de secunde: verdicte rapide cu multiplicator de serie. Antrenează instinctul sub presiune!'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startRun('blitz')}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-xs cursor-pointer transition-colors"
                >
                  {lang === 'en' ? 'Launch Blitz 60s' : 'Începe Blitz 60s'}
                </button>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-emerald-300 font-semibold">
                    {lang === 'en' ? 'Focused Track' : 'Antrenament'}
                  </div>
                  <h2 className="text-lg font-bold text-white">
                    {lang === 'en' ? 'Category Lab (5 Cases)' : 'Laborator pe Categorie'}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === 'en'
                      ? 'Deep dive into one specific skill: Visual Deepfakes, LLM Text, Code Hallucinations, Audio Spectrograms, Scams, or C2PA.'
                      : 'Alege un singur domeniu: Imagini, Text LLM, Cod, Audio/Voce Clonată, Phishing sau Proveniență 2026.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startRun('lab', selectedLabCat)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-xs cursor-pointer transition-colors"
                >
                  {lang === 'en'
                    ? `Train: ${getRealOrAiCategory(selectedLabCat).shortLabel.en}`
                    : `Antrenează: ${getRealOrAiCategory(selectedLabCat).shortLabel.ro}`}
                </button>
              </div>
            </div>

            {/* 6 Category Picker Cards */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-slate-400">
                {lang === 'en' ? 'Select a category for focused practice' : 'Alege categoria pentru antrenament dedicat'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {REAL_OR_AI_CATEGORIES.map((cat) => {
                  const selected = selectedLabCat === cat.id;
                  const solvedInCat = REAL_OR_AI_CASES.filter((c) => c.category === cat.id && save.solvedCaseIds.includes(c.id)).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedLabCat(cat.id)}
                      className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer space-y-2 ${
                        selected
                          ? `${cat.accentClass} ${cat.borderClass}`
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`inline-flex items-center gap-2 text-sm font-bold ${selected ? 'text-white' : 'text-slate-100'}`}>
                          <CategoryIcon category={cat.id} className={`w-4 h-4 ${cat.textClass}`} />
                          <span>{cat.label[lang]}</span>
                        </span>
                        <span className="text-xs font-mono text-slate-400 tabular-nums">{solvedInCat}/5</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{cat.description[lang]}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {lobbyTab === 'vault' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full min-w-0 sm:flex-1 sm:min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={vaultQuery}
                  onChange={(e) => setVaultQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Search C2PA, SynthID, phishing, Python…' : 'Caută C2PA, SynthID, phishing, Python…'}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setVaultCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    vaultCategory === 'all' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 border border-slate-700 text-slate-300'
                  }`}
                >
                  {lang === 'en' ? 'All' : 'Toate'}
                </button>
                {REAL_OR_AI_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setVaultCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      vaultCategory === cat.id ? 'bg-slate-100 text-slate-950' : 'bg-slate-900 border border-slate-700 text-slate-300'
                    }`}
                  >
                    {cat.shortLabel[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredVault.map((c) => {
                const unlocked = save.solvedCaseIds.includes(c.id);
                const cat = getRealOrAiCategory(c.category);
                const isOpen = expandedVaultId === c.id;
                return (
                  <div key={c.id} className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                          <span className={cat.textClass}>{cat.shortLabel[lang]}</span>
                          <span>·</span>
                          <span>{lang === 'en' ? `Tier ${c.tier}` : `Nivel ${c.tier}`}</span>
                          <span>·</span>
                          <span>{c.rule2026.tag}</span>
                        </div>
                        <div className="text-sm font-bold text-white mt-0.5">{c.title[lang]}</div>
                      </div>
                      {unlocked ? (
                        <span
                          className={`text-xs font-mono font-bold whitespace-nowrap shrink-0 ${
                            c.verdict === 'real' ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {c.verdict === 'real' ? 'REAL' : 'AI'}
                        </span>
                      ) : (
                        <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                      )}
                    </div>

                    {unlocked ? (
                      <>
                        <p className="text-xs text-slate-300 leading-relaxed">{c.rule2026.text[lang]}</p>
                        <button
                          type="button"
                          onClick={() => setExpandedVaultId(isOpen ? null : c.id)}
                          className="text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                        >
                          {isOpen
                            ? lang === 'en'
                              ? 'Hide forensic clues'
                              : 'Ascunde indiciile'
                            : lang === 'en'
                            ? 'Show 3 forensic clues'
                            : 'Vezi cele 3 indicii forensic'}
                        </button>
                        {isOpen && (
                          <ul className="space-y-1.5 pt-2 border-t border-slate-800 text-xs text-slate-300">
                            {c.clues.map((clue, idx) => (
                              <li key={idx} className="leading-relaxed">
                                {idx + 1}. {renderInlineText(clue[lang])}
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <p className="text-xs text-slate-500">
                        {lang === 'en'
                          ? 'Solve this case in Arena or Lab mode to unlock its full forensic debrief.'
                          : 'Rezolvă acest caz în joc pentru a debloca explicația completă și regula 2026.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {lobbyTab === 'badges' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REAL_OR_AI_ACHIEVEMENTS.map((ach) => {
              const unlocked = save.unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-2xl border p-4 space-y-2 ${
                    unlocked ? 'border-amber-400/45 bg-amber-500/10' : 'border-slate-800 bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-bold ${unlocked ? 'text-amber-200' : 'text-slate-300'}`}>
                      {ach.title[lang]}
                    </span>
                    <Award className={`w-4 h-4 shrink-0 ${unlocked ? 'text-amber-300' : 'text-slate-600'}`} />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{ach.description[lang]}</p>
                  <div className="text-[11px] font-mono text-slate-500">
                    {unlocked
                      ? lang === 'en'
                        ? 'Unlocked'
                        : 'Deblocat'
                      : lang === 'en'
                      ? 'Locked'
                      : 'Blocat'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ==================== FINISHED / VICTORY SUMMARY ====================
  if (screen === 'FINISHED') {
    const rankTitle = getDetectiveRank(runAccuracy, lang);
    const pct = Math.round(runAccuracy * 100);
    return (
      <div className="w-full min-w-0 max-w-3xl mx-auto px-0.5 sm:px-5 py-3 sm:py-6 space-y-5 sm:space-y-6 overflow-x-hidden">
        {renderTopBar()}

        <div className="rounded-3xl border border-slate-700/80 bg-slate-900/90 p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-mono text-amber-300 font-semibold">
              {lang === 'en' ? 'Investigation Complete' : 'Investigație Finalizată'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{rankTitle}</h2>
            <p className="text-sm text-slate-300">
              {lang === 'en'
                ? `You accurately audited ${correctCount} out of ${answeredCount} cases (${pct}%).`
                : `Ai auditat corect ${correctCount} din ${answeredCount} cazuri (${pct}%).`}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 text-center">
              <div className="text-xs text-slate-400">{lang === 'en' ? 'Rank Score' : 'Scor Clasament'}</div>
              <div className="text-xl font-black text-amber-300 mt-1">{runRankScore}</div>
              <div className="text-[10px] font-mono text-slate-500">max {REAL_OR_AI_RANK_SCORE_CAP}</div>
            </div>
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 text-center">
              <div className="text-xs text-slate-400">{lang === 'en' ? 'Local Score' : 'Scor Rundă'}</div>
              <div className="text-xl font-black text-white mt-1">{localScore}</div>
            </div>
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 text-center">
              <div className="text-xs text-slate-400">{lang === 'en' ? 'Best Streak' : 'Serie Maximă'}</div>
              <div className="text-xl font-black text-emerald-300 mt-1">{runBestStreak}</div>
            </div>
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 text-center">
              <div className="text-xs text-slate-400">{lang === 'en' ? 'Wager Wins' : 'Pariuri 2×'}</div>
              <div className="text-xl font-black text-sky-300 mt-1">{wagerWins}</div>
            </div>
          </div>

          {newlyUnlockedIds.length > 0 && (
            <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 space-y-2">
              <div className="text-xs font-mono font-bold text-amber-300">
                {lang === 'en' ? 'New Badges Unlocked' : 'Realizări Noi Deblocate'}
              </div>
              <div className="flex flex-wrap gap-3">
                {newlyUnlockedIds.map((id) => {
                  const badge = REAL_OR_AI_ACHIEVEMENTS.find((a) => a.id === id);
                  if (!badge) return null;
                  return (
                    <span key={id} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                      <Award className="w-4 h-4 text-amber-300" />
                      {badge.title[lang]}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startRun(mode, selectedLabCat)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{lang === 'en' ? 'Play Again (New Cases)' : 'Joacă Din Nou (Cazuri Noi)'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold text-sm cursor-pointer transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span>
                {copiedSummary
                  ? lang === 'en'
                    ? 'Copied!'
                    : 'Copiat!'
                  : lang === 'en'
                  ? 'Copy Result Card'
                  : 'Copiază Rezultatul'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE GAMEPLAY & DEBRIEF ====================
  if (!currentCase || !currentCat) return null;

  return (
    <div className="w-full min-w-0 max-w-6xl mx-auto px-0.5 sm:px-5 py-2 sm:py-4 space-y-3 sm:space-y-4 overflow-x-hidden">
      {renderTopBar()}

      {/* Compact Run HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-3.5 sm:px-4 py-2.5 text-xs tabular-nums">
        <div className="flex items-center gap-x-2.5 gap-y-1 flex-wrap min-w-0">
          <span className="font-mono font-bold text-white">
            {mode === 'blitz'
              ? `${lang === 'en' ? 'Blitz Case' : 'Caz Blitz'} #${caseIndex + 1}`
              : `${lang === 'en' ? 'Case' : 'Caz'} ${caseIndex + 1} / ${deck.length}`}
          </span>
          <span className="text-slate-600">·</span>
          <span className={`inline-flex items-center gap-1.5 font-semibold ${currentCat.textClass}`}>
            <CategoryIcon category={currentCase.category} className="w-3.5 h-3.5" />
            {currentCat.shortLabel[lang]}
          </span>
          <span className="text-slate-600">·</span>
          <span className="text-slate-300">
            {lang === 'en' ? `Tier ${currentCase.tier}` : `Nivel ${currentCase.tier}`}
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="text-emerald-300 font-bold">
            {lang === 'en' ? 'Streak' : 'Serie'} {streak}
          </span>
          <span className="text-amber-300 font-bold">
            {localScore} pts
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-slate-200" aria-label="Lives">
            {Array.from({ length: 3 }).map((_, i) => (
              <ShieldCheck
                key={i}
                className={`w-4 h-4 ${i < lives ? 'text-sky-400' : 'text-slate-700'}`}
              />
            ))}
          </span>
        </div>
      </div>

      {/* Main Two-Column Investigative Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Evidence Stage */}
        <div className="min-w-0 lg:col-span-8 space-y-4">
          <div className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900/70 p-3.5 sm:p-5 space-y-3.5">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {currentCase.title[lang]}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">{currentCase.subtitle[lang]}</p>
            </div>

            {paused ? (
              <div className="h-64 rounded-2xl border border-slate-800 bg-slate-950 flex flex-col items-center justify-center gap-3 text-center">
                <Pause className="w-8 h-8 text-amber-300" />
                <div className="text-base font-bold text-white">
                  {lang === 'en' ? 'Investigation Paused' : 'Investigație în Pauză'}
                </div>
                <button
                  type="button"
                  onClick={() => setPaused(false)}
                  className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  {lang === 'en' ? 'Resume Case' : 'Continuă Cazul'}
                </button>
              </div>
            ) : (
              renderEvidenceStage(currentCase, screen === 'DEBRIEF')
            )}

            {/* Verdict Controls OR Post-Case Debrief */}
            {screen === 'PLAYING' ? (
              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-400">
                    {lang === 'en'
                      ? 'Confidence wager (optional):'
                      : 'Miză de încredere (opțional):'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setWagerHigh(false)}
                      className={`px-3 py-1 rounded-lg font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                        !wagerHigh
                          ? 'bg-slate-200 text-slate-950'
                          : 'bg-slate-900 border border-slate-700 text-slate-300'
                      }`}
                    >
                      Standard 1×
                    </button>
                    <button
                      type="button"
                      onClick={() => setWagerHigh(true)}
                      className={`px-3 py-1 rounded-lg font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                        wagerHigh
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-900 border border-amber-500/40 text-amber-200'
                      }`}
                    >
                      {lang === 'en' ? '100% Sure 2×' : 'Sigur 100% · 2×'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={paused}
                    onClick={() => handleVerdict('real')}
                    className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm sm:text-base cursor-pointer transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>{lang === 'en' ? 'Authentic (Real)' : 'Autentic (Real)'}</span>
                    <kbd className="hidden sm:inline text-[10px] font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded">R</kbd>
                  </button>
                  <button
                    type="button"
                    disabled={paused}
                    onClick={() => handleVerdict('ai')}
                    className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl bg-rose-600/90 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-sm sm:text-base cursor-pointer transition-colors"
                  >
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <span>{lang === 'en' ? 'AI / Synthetic' : 'Generat cu AI'}</span>
                    <kbd className="hidden sm:inline text-[10px] font-mono bg-rose-950/60 px-1.5 py-0.5 rounded">A</kbd>
                  </button>
                </div>
              </div>
            ) : (
              /* DEBRIEF PANEL */
              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
                  lastPick === currentCase.verdict
                    ? 'border-emerald-500/50 bg-emerald-950/35'
                    : 'border-rose-500/50 bg-rose-950/35'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {lastPick === currentCase.verdict ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-400 shrink-0" />
                    )}
                    <div>
                      <div className="text-sm sm:text-base font-black text-white">
                        {lastPick === 'timeout'
                          ? lang === 'en'
                            ? 'Time Expired — '
                            : 'Timp Expirat — '
                          : lastPick === currentCase.verdict
                          ? lang === 'en'
                            ? 'Correct Verdict — '
                            : 'Verdict Corect — '
                          : lang === 'en'
                          ? 'Wrong Verdict — '
                          : 'Verdict Greșit — '}
                        {currentCase.verdictHeadline[lang]}
                      </div>
                      {lastPointsDelta > 0 && (
                        <div className="text-xs font-mono text-amber-300 font-bold tabular-nums">
                          +{lastPointsDelta} pts {wagerHigh ? (lang === 'en' ? '(2× wager won!)' : '(Pariu 2× câștigat!)') : ''}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-100">
                  {currentCase.clues.map((clue, i) => (
                    <li key={i} className="leading-relaxed">
                      <span className="font-mono font-bold text-amber-300 mr-1.5">{i + 1}.</span>
                      {renderInlineText(clue[lang])}
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl bg-slate-950/80 border border-slate-700/80 p-3.5 text-xs text-slate-200 leading-relaxed">
                  <span className="font-mono font-bold text-sky-300 mr-2">{currentCase.rule2026.tag}</span>
                  {currentCase.rule2026.text[lang]}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={goNextCase}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer transition-colors"
                  >
                    <span>
                      {lives <= 0 || caseIndex + 1 >= deck.length
                        ? lang === 'en'
                          ? 'View Final Report'
                          : 'Vezi Raportul Final'
                        : lang === 'en'
                        ? 'Next Case'
                        : 'Cazul Următor'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Live Bottom Countdown Timer Bar */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="text-slate-400">
                {mode === 'blitz'
                  ? lang === 'en'
                    ? 'Blitz clock'
                    : 'Timp Blitz'
                  : lang === 'en'
                  ? 'Case timer'
                  : 'Cronometru caz'}
              </span>
              <span className={timeLeft <= 6 ? 'text-rose-400 font-bold' : 'text-slate-200 font-bold'}>
                {timeLeft.toFixed(1)}s
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-900 overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  timeLeft <= 6 ? 'bg-rose-500' : timeLeft <= 12 ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Forensic Toolkit Sidebar */}
        <div className="min-w-0 lg:col-span-4 space-y-3.5">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <ScanSearch className="w-4 h-4 text-amber-300" />
                <span>{lang === 'en' ? 'Forensic Toolkit' : 'Trusa Forensic'}</span>
              </div>
              <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                {credits} {lang === 'en' ? 'credits' : 'credite'}
              </span>
            </div>

            <div className="space-y-2.5">
              {/* C2PA / EXIF */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2">
                <button
                  type="button"
                  disabled={screen !== 'PLAYING' || revealedTools.c2pa || credits <= 0}
                  onClick={() => useTool('c2pa')}
                  className="w-full flex items-center justify-between gap-2 text-left text-xs font-bold text-slate-100 disabled:opacity-60 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Eye className="w-4 h-4 text-sky-300" />
                    <span>{lang === 'en' ? 'Verify C2PA / EXIF' : 'Verifică C2PA / EXIF'}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {revealedTools.c2pa ? '✓' : '1 cr'}
                  </span>
                </button>
                {(revealedTools.c2pa || screen === 'DEBRIEF') && (
                  <div className="pt-2 border-t border-slate-800 space-y-1.5 text-xs text-slate-300 leading-relaxed">
                    <div>{currentCase.metadata.c2paSummary[lang]}</div>
                    <div className="text-slate-400 font-mono text-[11px]">{currentCase.metadata.exifSummary[lang]}</div>
                  </div>
                )}
              </div>

              {/* SynthID Scan */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2">
                <button
                  type="button"
                  disabled={screen !== 'PLAYING' || revealedTools.synthid || credits <= 0}
                  onClick={() => useTool('synthid')}
                  className="w-full flex items-center justify-between gap-2 text-left text-xs font-bold text-slate-100 disabled:opacity-60 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-300" />
                    <span>{lang === 'en' ? 'SynthID / Signal Scan' : 'Scanner SynthID / Semnal'}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {revealedTools.synthid ? '✓' : '1 cr'}
                  </span>
                </button>
                {(revealedTools.synthid || screen === 'DEBRIEF') && (
                  <div className="pt-2 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
                    {currentCase.metadata.synthIdSummary[lang]}
                  </div>
                )}
              </div>

              {/* Expert Hint */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2">
                <button
                  type="button"
                  disabled={screen !== 'PLAYING' || revealedTools.hint || credits <= 0}
                  onClick={() => useTool('hint')}
                  className="w-full flex items-center justify-between gap-2 text-left text-xs font-bold text-slate-100 disabled:opacity-60 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-300" />
                    <span>{lang === 'en' ? 'Expert Arky Hint' : 'Indiciu Expert Arky'}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {revealedTools.hint ? '✓' : '1 cr'}
                  </span>
                </button>
                {(revealedTools.hint || screen === 'DEBRIEF') && (
                  <div className="pt-2 border-t border-slate-800 text-xs text-amber-200/90 leading-relaxed">
                    {renderInlineText(currentCase.metadata.expertHint[lang])}
                  </div>
                )}
              </div>
            </div>

            <div className="text-[11px] text-slate-400 leading-relaxed pt-1 border-t border-slate-800">
              {lang === 'en'
                ? 'Remember: missing C2PA metadata never proves a file is fake. Streak 4 & 8 grant +1 bonus credit!'
                : 'Atenție: lipsa C2PA nu dovedește singură un fals. Seria de 4 și 8 oferă +1 credit bonus!'}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4 text-xs text-slate-400 space-y-1.5">
            <div className="font-semibold text-slate-200">
              {lang === 'en' ? 'Quick Keys' : 'Taste Rapide'}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
              <span>R · {lang === 'en' ? 'Real' : 'Real'}</span>
              <span>A · {lang === 'en' ? 'AI' : 'AI'}</span>
              <span>Enter · {lang === 'en' ? 'Next' : 'Următorul'}</span>
              <span>M · {lang === 'en' ? 'Mute' : 'Sunet'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RealOrAiGame;
