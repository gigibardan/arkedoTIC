import React, { useMemo, useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Flame,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trophy,
  XCircle,
  Calendar,
  AlertTriangle,
  Award,
  Layers,
  Target,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { renderInlineText } from '../../utils/renderInlineText';
import { sounds } from '../../utils/audio';
import {
  EXAM_2027_CALENDAR,
  PREDICTOR_PROBLEMS,
  PREDICTOR_TOPIC_META,
  PredictorProblem,
  PredictorTopic,
} from '../../data/bacOjiPredictorData';
import { updateStudentArcadeScore } from '../../lib/studentAuthService';

interface BacOjiPredictorGameProps {
  studentName?: string;
  onBack: () => void;
}

type PredictorMode = 'bac_sim' | 'pseudocod' | 'oji' | 'marathon';
type CodeViewMode = 'both' | 'pseudo' | 'cpp';
type Phase = 'menu' | 'playing' | 'summary';

interface ShuffledOption {
  label: string;
  originalIndex: number;
}

interface AnswerRecord {
  problemId: string;
  topic: PredictorTopic;
  correct: boolean;
  usedHint: boolean;
  pointsEarned: number;
  userAnswerLabel: string;
  correctAnswerLabel: string;
}

interface LocalSave {
  bestScore: number;
  solvedIds: string[];
  totalRuns: number;
  bestBacGrade: number;
}

const SAVE_KEY = 'arkyedu_bac_oji_save_v1';
const HIGHSCORE_KEY = 'arkyedu_highscore_bac_oji_predictor';
const MAX_RAW_SCORE = 6000; // maps to 3,000 XP fair cap via * 0.5

function loadSave(): LocalSave {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return { bestScore: 0, solvedIds: [], totalRuns: 0, bestBacGrade: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<LocalSave>;
    return {
      bestScore: Number(parsed.bestScore || 0),
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      totalRuns: Number(parsed.totalRuns || 0),
      bestBacGrade: Number(parsed.bestBacGrade || 0),
    };
  } catch {
    return { bestScore: 0, solvedIds: [], totalRuns: 0, bestBacGrade: 0 };
  }
}

function persistSave(save: LocalSave) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    const existing = Number(localStorage.getItem(HIGHSCORE_KEY) || '0') || 0;
    if (save.bestScore > existing) {
      localStorage.setItem(HIGHSCORE_KEY, String(save.bestScore));
    }
  } catch {}
}

function normalizeOutput(val: string): string {
  return val.trim().replace(/\s+/g, ' ').toLowerCase();
}

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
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

function buildSessionDeck(mode: PredictorMode, runNonce: number): PredictorProblem[] {
  if (mode === 'pseudocod') {
    return deterministicShuffle(
      PREDICTOR_PROBLEMS.filter((p) => p.track === 'pseudocod_s2'),
      `pseudo-${runNonce}`
    );
  }
  if (mode === 'oji') {
    return deterministicShuffle(
      PREDICTOR_PROBLEMS.filter((p) => p.track === 'oji_2027'),
      `oji-${runNonce}`
    );
  }
  if (mode === 'bac_sim') {
    const bacPart = deterministicShuffle(
      PREDICTOR_PROBLEMS.filter((p) => p.track === 'bac_2027'),
      `bac-${runNonce}`
    ).slice(0, 6);
    const pseudoPart = deterministicShuffle(
      PREDICTOR_PROBLEMS.filter((p) => p.track === 'pseudocod_s2'),
      `bp-${runNonce}`
    ).slice(0, 4);
    return deterministicShuffle([...pseudoPart, ...bacPart], `mix-${runNonce}`);
  }
  // marathon: 12 mixed problems across all 3 tracks
  return deterministicShuffle(PREDICTOR_PROBLEMS, `mar-${runNonce}`).slice(0, 12);
}

function daysUntil(isoDate: string): number {
  const target = new Date(`${isoDate}T09:00:00+02:00`).getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
}

export const BacOjiPredictorGame: React.FC<BacOjiPredictorGameProps> = ({
  studentName,
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const [save, setSave] = useState<LocalSave>(() => loadSave());
  const [phase, setPhase] = useState<Phase>('menu');
  const [mode, setMode] = useState<PredictorMode>('bac_sim');
  const [codeView, setCodeView] = useState<CodeViewMode>('pseudo');
  const [runNonce, setRunNonce] = useState(1);

  const [deck, setDeck] = useState<PredictorProblem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [outputInput, setOutputInput] = useState('');
  const [usedHint, setUsedHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastResultCorrect, setLastResultCorrect] = useState(false);
  const [showTrace, setShowTrace] = useState(true);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [questionStartedAt, setQuestionStartedAt] = useState<number>(() => Date.now());

  const currentProblem = deck[currentIndex];

  // Auto-select side-by-side on wider viewports for convenience
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setCodeView('both');
    }
  }, []);

  const shuffledOptions: ShuffledOption[] = useMemo(() => {
    if (!currentProblem || currentProblem.questionType !== 'mcq') return [];
    const list = (isEn ? currentProblem.optionsEn : currentProblem.optionsRo) || [];
    const items: ShuffledOption[] = list.map((label, originalIndex) => ({ label, originalIndex }));
    return deterministicShuffle(items, `${currentProblem.id}-${runNonce}`);
  }, [currentProblem, isEn, runNonce]);

  const startSession = useCallback(
    (nextMode: PredictorMode, customDeck?: PredictorProblem[]) => {
      sounds.playClick();
      const nextNonce = runNonce + 1;
      setRunNonce(nextNonce);
      setMode(nextMode);
      const nextDeck = customDeck && customDeck.length > 0 ? customDeck : buildSessionDeck(nextMode, nextNonce);
      setDeck(nextDeck);
      setCurrentIndex(0);
      setSelectedMcq(null);
      setOutputInput('');
      setUsedHint(false);
      setSubmitted(false);
      setLastResultCorrect(false);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setRecords([]);
      setQuestionStartedAt(Date.now());
      setPhase('playing');
    },
    [runNonce]
  );

  const submitAnswer = useCallback(
    (overrideMcqIndex?: number) => {
      if (!currentProblem || submitted) return;

      const isMcq = currentProblem.questionType === 'mcq';
      const chosenMcq = overrideMcqIndex !== undefined ? overrideMcqIndex : selectedMcq;

      if (isMcq && chosenMcq === null) return;
      if (!isMcq && outputInput.trim().length === 0) return;

      let correct = false;
      let userAnswerLabel = '';
      let correctAnswerLabel = '';

      if (isMcq) {
        const opts = (isEn ? currentProblem.optionsEn : currentProblem.optionsRo) || [];
        correct = chosenMcq === currentProblem.correctIndex;
        userAnswerLabel = opts[chosenMcq!] || '';
        correctAnswerLabel = opts[currentProblem.correctIndex ?? 0] || '';
      } else {
        const normUser = normalizeOutput(outputInput);
        const accepted = (currentProblem.acceptedOutputs || []).map(normalizeOutput);
        correct = accepted.includes(normUser);
        userAnswerLabel = outputInput.trim();
        correctAnswerLabel = currentProblem.acceptedOutputs?.[0] || '';
      }

      const elapsedSec = Math.max(1, (Date.now() - questionStartedAt) / 1000);
      const basePts = currentProblem.difficulty === 1 ? 300 : currentProblem.difficulty === 2 ? 400 : 500;
      const speedBonus = correct ? Math.max(0, Math.round(120 - elapsedSec * 2)) : 0;
      const nextStreak = correct ? streak + 1 : 0;
      const streakBonus = correct ? Math.min(200, (nextStreak - 1) * 40) : 0;
      const hintFactor = usedHint ? 0.7 : 1;
      const pointsEarned = correct ? Math.round((basePts + speedBonus + streakBonus) * hintFactor) : 0;

      setSubmitted(true);
      setLastResultCorrect(correct);
      setShowTrace(true);
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setScore((prev) => Math.min(MAX_RAW_SCORE, prev + pointsEarned));

      setRecords((prev) => [
        ...prev,
        {
          problemId: currentProblem.id,
          topic: currentProblem.topic,
          correct,
          usedHint,
          pointsEarned,
          userAnswerLabel,
          correctAnswerLabel,
        },
      ]);

      if (correct) {
        sounds.playCorrect();
      } else {
        sounds.playWrong();
      }
    },
    [currentProblem, submitted, selectedMcq, outputInput, isEn, questionStartedAt, streak, usedHint]
  );

  const finishSession = useCallback(
    (finalRecords: AnswerRecord[], finalScore: number) => {
      const correctCount = finalRecords.filter((r) => r.correct).length;
      const total = Math.max(1, finalRecords.length);
      const bacGrade = Number((1 + (correctCount / total) * 9).toFixed(2));
      const newSolvedSet = new Set<string>(save.solvedIds);
      finalRecords.forEach((r) => {
        if (r.correct) newSolvedSet.add(r.problemId);
      });

      const clampedScore = Math.min(MAX_RAW_SCORE, Math.round(finalScore));
      const updatedSave: LocalSave = {
        bestScore: Math.max(save.bestScore, clampedScore),
        solvedIds: Array.from(newSolvedSet),
        totalRuns: save.totalRuns + 1,
        bestBacGrade: Math.max(save.bestBacGrade, bacGrade),
      };
      setSave(updatedSave);
      persistSave(updatedSave);

      if (clampedScore > save.bestScore) {
        void updateStudentArcadeScore('bac_oji_predictor', clampedScore);
      }

      sounds.playVictory();
      setPhase('summary');
    },
    [save]
  );

  const handleNext = useCallback(() => {
    if (phase !== 'playing' || !submitted) return;
    sounds.playClick();
    if (currentIndex + 1 >= deck.length) {
      finishSession(records, score);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedMcq(null);
    setOutputInput('');
    setUsedHint(false);
    setSubmitted(false);
    setLastResultCorrect(false);
    setQuestionStartedAt(Date.now());
  }, [phase, submitted, currentIndex, deck.length, finishSession, records, score]);

  const correctTotal = records.filter((r) => r.correct).length;
  const accuracyPct = records.length > 0 ? Math.round((correctTotal / records.length) * 100) : 0;
  const liveBacGrade = (1 + (correctTotal / Math.max(1, deck.length)) * 9).toFixed(2);
  const fairXp = Math.min(3000, Math.round(score * 0.5));

  const weakTopics = useMemo(() => {
    const stats: Record<string, { total: number; wrong: number }> = {};
    for (const r of records) {
      if (!stats[r.topic]) stats[r.topic] = { total: 0, wrong: 0 };
      stats[r.topic].total += 1;
      if (!r.correct) stats[r.topic].wrong += 1;
    }
    return Object.entries(stats)
      .filter(([, s]) => s.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong)
      .map(([topic, s]) => ({ topic: topic as PredictorTopic, ...s }));
  }, [records]);

  const wrongDeck = useMemo(() => {
    const wrongIds = new Set(records.filter((r) => !r.correct).map((r) => r.problemId));
    return PREDICTOR_PROBLEMS.filter((p) => wrongIds.has(p.id));
  }, [records]);

  const topMilestones = useMemo(() => {
    return [
      EXAM_2027_CALENDAR[0], // OJI Liceu 13 mar
      EXAM_2027_CALENDAR[2], // Simulare BAC 24 mar
      EXAM_2027_CALENDAR[5], // BAC Info 17 iun
    ];
  }, []);

  const renderCodePanel = (label: string, code: string, accent: string, icon: React.ReactNode) => (
    <div className={`min-w-0 rounded-2xl border ${accent} bg-slate-950/90 overflow-hidden flex flex-col`}>
      <div className="px-3.5 py-2 border-b border-slate-800/90 bg-slate-900/80 flex items-center justify-between gap-2 text-xs font-mono font-bold text-slate-200">
        <span className="flex items-center gap-1.5 min-w-0 truncate">
          {icon}
          <span className="truncate">{label}</span>
        </span>
        <span className="text-[10px] text-slate-500 uppercase tracking-wider shrink-0">UTF-8</span>
      </div>
      <pre className="p-3 sm:p-4 text-[12px] sm:text-[13px] leading-relaxed font-mono text-slate-100 overflow-x-auto whitespace-pre select-text m-0">
        <code>{code}</code>
      </pre>
    </div>
  );

  // =========================================================================
  // MENU PHASE
  // =========================================================================
  if (phase === 'menu') {
    const solvedPct = Math.round((save.solvedIds.length / PREDICTOR_PROBLEMS.length) * 100);
    return (
      <div className="w-full max-w-5xl mx-auto px-0.5 sm:px-4 py-2 sm:py-6 space-y-4 sm:space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              onBack();
            }}
            className="min-h-[42px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Back to Arcade' : 'Înapoi la Arcade'}</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono font-bold tabular-nums">
              🏆 Best: {save.bestScore.toLocaleString()} pts
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/35 text-indigo-300 text-xs font-mono font-bold tabular-nums">
              {save.solvedIds.length}/{PREDICTOR_PROBLEMS.length} ({solvedPct}%)
            </span>
          </div>
        </div>

        {/* Hero banner */}
        <div className="rounded-2xl sm:rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-emerald-950/25 to-slate-950 p-4 sm:p-6 shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
            <div className="md:col-span-7 min-w-0 space-y-2.5">
              <div className="text-[11px] font-mono font-black uppercase tracking-wider text-emerald-300">
                {isEn ? 'OJI & BAC 2027 · DUAL C++20 & PSEUDOCODE' : 'OJI & BAC 2027 · PREDICTOR C++ & PSEUDOCOD'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white font-heading leading-tight">
                {isEn
                  ? 'Predict the Output. Master the Exam.'
                  : 'Ce afișează algoritmul? Simulează BAC & OJI 2027'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isEn
                  ? '30 verified problems modeled on 2022–2026 Romanian CS exams & 2027 predictions. Switch live between Pseudocode & C++20, trace every variable step-by-step, and get your simulated 1.00–10.00 grade.'
                  : '30 de subiecte verificate matematic după tiparele BAC & OJI (2022–2026) și predicții 2027. Comută instant între Pseudocod și C++20, vezi tabelul de execuție pas cu pas și află nota ta simulată (1,00 – 10,00).'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono text-slate-300">
                <span className="px-2 py-1 rounded-md bg-slate-800/90 border border-slate-700/80">
                  {studentName || (isEn ? 'Student' : 'Elev TIC')}
                </span>
                <span className="px-2 py-1 rounded-md bg-slate-800/90 border border-slate-700/80 tabular-nums">
                  {isEn ? 'Fair cap: 3,000 XP' : 'Scor echitabil: Max 3.000 XP'}
                </span>
                {save.bestBacGrade > 0 && (
                  <span className="px-2 py-1 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold tabular-nums">
                    {isEn ? `Best Grade: ${save.bestBacGrade.toFixed(2)}` : `Cea mai bună notă: ${save.bestBacGrade.toFixed(2)}`}
                  </span>
                )}
              </div>
            </div>

            <div className="md:col-span-5 min-w-0">
              <img
                src="/assets/og-bac-oji-2027-predictor.jpg"
                alt={isEn ? 'OJI and BAC 2027 C++ & Pseudocode Predictor' : 'Predictor C++ și Pseudocod BAC & OJI 2027'}
                className="w-full rounded-xl sm:rounded-2xl border border-emerald-500/25 object-cover aspect-video shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Official 2027 Countdown Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {topMilestones.map((m) => {
            const d = daysUntil(m.isoDate);
            const tagColor =
              m.tag === 'oji'
                ? 'border-indigo-500/35 bg-indigo-950/30 text-indigo-300'
                : m.tag === 'simulare'
                ? 'border-amber-500/35 bg-amber-950/30 text-amber-300'
                : 'border-emerald-500/35 bg-emerald-950/30 text-emerald-300';
            return (
              <div
                key={m.isoDate}
                className={`min-w-0 rounded-xl border p-3 flex items-center justify-between gap-2 ${tagColor}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider opacity-85">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{isEn ? m.dateEn : m.dateRo}</span>
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5 truncate">
                    {isEn ? m.eventEn : m.eventRo}
                  </div>
                </div>
                <div className="text-right shrink-0 pl-2">
                  <div className="text-lg font-black font-mono tabular-nums text-white leading-none">{d}</div>
                  <div className="text-[10px] font-mono opacity-80">{isEn ? 'days' : 'zile'}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Play Mode Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => startSession('bac_sim')}
            className="text-left min-w-0 rounded-2xl border-2 border-emerald-500/50 hover:border-emerald-400 bg-gradient-to-br from-slate-900 to-emerald-950/30 p-4 sm:p-5 transition-all hover:-translate-y-0.5 cursor-pointer flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                <Target className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-mono font-black text-emerald-300 uppercase">10 {isEn ? 'items' : 'itemi'} · 1,00–10,00</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white font-heading">
              {isEn ? 'Mock BAC 2027 Simulator' : 'Simulare BAC 2027 (Mixt S.I + S.II)'}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isEn
                ? '6 multiple-choice grid questions (recursion, graphs, backtracking, C++) + 4 pseudocode output predictions. Calculates your simulated grade.'
                : '6 grile Subiectul I (expresii, recursivitate, grafuri, backtracking) + 4 execuții Pseudocod Sub. II. Primești nota simulată (1,00–10,00)!'}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-black text-emerald-300">
              <Play className="w-3.5 h-3.5" /> {isEn ? 'Start Simulation' : 'Pornește Simularea'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => startSession('pseudocod')}
            className="text-left min-w-0 rounded-2xl border-2 border-cyan-500/45 hover:border-cyan-400 bg-gradient-to-br from-slate-900 to-cyan-950/30 p-4 sm:p-5 transition-all hover:-translate-y-0.5 cursor-pointer flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Terminal className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-mono font-black text-cyan-300 uppercase">10 {isEn ? 'items' : 'itemi'} · Sub. II</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white font-heading">
              {isEn ? 'Pseudocode Dry-Run Trainer' : 'Antrenament Pseudocod S.II („Ce afișează?”)'}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isEn
                ? 'Type exact printed outputs for Romanian BAC pseudocode loops, prime factorization, base conversion, and loop equivalences.'
                : 'Scrie exact rezultatul afișat pentru algoritmi clasici cu cifre, divizori, conversie binară, echivalență while/do-while și deducție inversă.'}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-black text-cyan-300">
              <Play className="w-3.5 h-3.5" /> {isEn ? 'Train Pseudocode' : 'Exersează Pseudocod'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => startSession('oji')}
            className="text-left min-w-0 rounded-2xl border-2 border-indigo-500/45 hover:border-indigo-400 bg-gradient-to-br from-slate-900 to-indigo-950/30 p-4 sm:p-5 transition-all hover:-translate-y-0.5 cursor-pointer flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
                <Code2 className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-mono font-black text-indigo-300 uppercase">10 {isEn ? 'items' : 'itemi'} · OJI Pro</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white font-heading">
              {isEn ? 'OJI 2027 Olympiad Arena' : 'OJI 2027 — Biți, Complexitate & Teoria Numerelor'}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isEn
                ? 'XOR/shift tricks, Brian Kernighan, fast exponentiation mod m, harmonic series O(n log n), prefix sums, DAGs & Euler totient φ(n).'
                : 'Trucuri pe biți (XOR, n&(n-1)), exponențiere rapidă mod m, seria armonică O(n log n), sume parțiale, sortare topologică și indicatorul φ(n).'}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-black text-indigo-300">
              <Play className="w-3.5 h-3.5" /> {isEn ? 'Enter OJI Arena' : 'Intră în Arena OJI'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => startSession('marathon')}
            className="text-left min-w-0 rounded-2xl border-2 border-amber-500/45 hover:border-amber-400 bg-gradient-to-br from-slate-900 to-amber-950/25 p-4 sm:p-5 transition-all hover:-translate-y-0.5 cursor-pointer flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <Flame className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-mono font-black text-amber-300 uppercase">12 {isEn ? 'items' : 'itemi'} · Max XP</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white font-heading">
              {isEn ? 'Mixed Speed Marathon' : 'Maraton Rapid (Mixt BAC + OJI)'}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isEn
                ? '12 shuffled problems from the full 30-item bank with streak multiplier bonuses and speed XP.'
                : '12 probleme aleatorii din toată banca de 30 de itemi, cu multiplicator de serie (streak) și bonus de viteză!'}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-black text-amber-300">
              <Play className="w-3.5 h-3.5" /> {isEn ? 'Launch Marathon' : 'Start Maraton'}
            </span>
          </button>
        </div>

        {/* Helpful Study Links */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs">
          <a
            href={isEn ? '/blog/en/bac-oji-2027-cpp-pseudocode-guide-solved-grids-calendar/' : '/blog/bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate/'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-300 font-bold"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isEn ? 'Read Complete 2027 Study Guide →' : 'Citește Ghidul Complet BAC & OJI 2027 →'}</span>
          </a>
          <a
            href={isEn ? '/laborator-algoritmi/en/' : '/laborator-algoritmi/'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-bold"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isEn ? 'Visual Algorithms Lab →' : 'Laborator Vizual Algoritmi →'}</span>
          </a>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUMMARY / DEBRIEF PHASE
  // =========================================================================
  if (phase === 'summary') {
    const finalGrade = Number((1 + (correctTotal / Math.max(1, records.length)) * 9).toFixed(2));
    const gradeTone =
      finalGrade >= 9
        ? 'text-emerald-300 border-emerald-500/45 bg-emerald-950/35'
        : finalGrade >= 7
        ? 'text-amber-300 border-amber-500/45 bg-amber-950/35'
        : 'text-rose-300 border-rose-500/45 bg-rose-950/35';

    return (
      <div className="w-full max-w-4xl mx-auto px-0.5 sm:px-4 py-2 sm:py-6 space-y-4">
        <div className="rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/25 p-5 sm:p-7 text-center space-y-4 shadow-2xl">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 mx-auto">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
              {isEn ? 'Session Complete · Fair Exam Rubric' : 'Sesiune Finalizată · Barem Oficial'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
              {isEn ? `Estimated Grade: ${finalGrade.toFixed(2)} / 10` : `Nota Simulată: ${finalGrade.toFixed(2)} / 10`}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left">
            <div className={`rounded-xl border p-3 ${gradeTone}`}>
              <div className="text-[10px] font-mono uppercase opacity-80">{isEn ? 'Accuracy' : 'Acuratețe'}</div>
              <div className="text-xl font-black font-mono tabular-nums">{accuracyPct}%</div>
              <div className="text-[11px] opacity-80 tabular-nums">{correctTotal}/{records.length}</div>
            </div>
            <div className="rounded-xl border border-sky-500/35 bg-sky-950/25 p-3 text-sky-300">
              <div className="text-[10px] font-mono uppercase opacity-80">{isEn ? 'Raw Score' : 'Scor Brut'}</div>
              <div className="text-xl font-black font-mono tabular-nums text-white">{score}</div>
              <div className="text-[11px] opacity-80">pts</div>
            </div>
            <div className="rounded-xl border border-amber-500/35 bg-amber-950/25 p-3 text-amber-300">
              <div className="text-[10px] font-mono uppercase opacity-80">{isEn ? 'Fair XP' : 'XP Echitabil'}</div>
              <div className="text-xl font-black font-mono tabular-nums text-white">+{fairXp}</div>
              <div className="text-[11px] opacity-80">cap 3.000</div>
            </div>
            <div className="rounded-xl border border-indigo-500/35 bg-indigo-950/25 p-3 text-indigo-300">
              <div className="text-[10px] font-mono uppercase opacity-80">{isEn ? 'Best Streak' : 'Serie Max'}</div>
              <div className="text-xl font-black font-mono tabular-nums text-white">{bestStreak}🔥</div>
              <div className="text-[11px] opacity-80">{isEn ? 'in a row' : 'la rând'}</div>
            </div>
          </div>

          {weakTopics.length > 0 && (
            <div className="text-left rounded-2xl border border-amber-500/30 bg-amber-950/15 p-3.5 sm:p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Topics to review before the exam:' : 'Capitole de revizuit înainte de examen:'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {weakTopics.map((wt) => {
                  const meta = PREDICTOR_TOPIC_META[wt.topic];
                  return (
                    <span
                      key={wt.topic}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-amber-500/30 text-xs font-bold text-slate-200"
                    >
                      {meta.icon} {isEn ? meta.labelEn : meta.labelRo} ({wt.wrong}/{wt.total})
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {weakTopics.length === 0 && (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-emerald-300">
              <Award className="w-5 h-5 shrink-0" />
              <span>{isEn ? 'Flawless run! Zero mistakes across every topic.' : 'Fără greșeală! Ai răspuns corect la toate subiectele.'}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {wrongDeck.length > 0 && (
              <button
                type="button"
                onClick={() => startSession(mode, wrongDeck)}
                className="min-h-[44px] px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isEn ? `Retry Mistakes (${wrongDeck.length})` : `Reîncearcă Greșelile (${wrongDeck.length})`}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession(mode)}
              className="min-h-[44px] px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{isEn ? 'New Run' : 'Sesiune Nouă'}</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('menu')}
              className="min-h-[44px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <span>{isEn ? 'Change Track' : 'Schimbă Modul'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PLAYING PHASE
  // =========================================================================
  if (!currentProblem) return null;
  const topicMeta = PREDICTOR_TOPIC_META[currentProblem.topic];
  const progressPct = Math.round(((currentIndex + (submitted ? 1 : 0)) / Math.max(1, deck.length)) * 100);
  const difficultyLabel =
    currentProblem.difficulty === 1
      ? isEn ? 'Easy' : 'Ușor'
      : currentProblem.difficulty === 2
      ? isEn ? 'Medium' : 'Mediu'
      : isEn ? 'Hard' : 'Olimpiadă';

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-2.5 sm:py-5 space-y-3 sm:space-y-4">
      {/* Compact HUD Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setPhase('menu');
            }}
            className="min-h-[36px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isEn ? 'Menu' : 'Meniu'}</span>
          </button>
          <span className="text-xs font-mono font-bold text-slate-200 tabular-nums shrink-0">
            {currentIndex + 1}/{deck.length}
          </span>
          <span className="text-[11px] font-mono text-emerald-300 font-bold truncate">
            {topicMeta.icon} {isEn ? topicMeta.labelEn : topicMeta.labelRo}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-bold tabular-nums shrink-0">
          {streak >= 2 && (
            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300">
              {streak}🔥
            </span>
          )}
          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-sky-300">
            {isEn ? 'Est.' : 'Notă'} {liveBacGrade}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300">
            {score} pts
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Question Card */}
      <div className="rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-900/95 p-3.5 sm:p-6 space-y-4 shadow-2xl min-w-0">
        {/* Header Meta */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="font-bold text-cyan-300">
                {isEn ? currentProblem.examRefEn : currentProblem.examRefRo}
              </span>
              <span className="text-slate-600">·</span>
              <span className="font-bold text-amber-300">{difficultyLabel}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400 uppercase">
                {currentProblem.questionType === 'mcq'
                  ? isEn ? 'Multiple Choice' : 'Grilă'
                  : isEn ? 'Exact Output' : 'Afișare Exactă'}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white font-heading mt-1 leading-snug">
              {isEn ? currentProblem.titleEn : currentProblem.titleRo}
            </h2>
          </div>

          {/* Code View Switcher */}
          <div className="inline-flex rounded-xl bg-slate-950 border border-slate-800 p-0.5 text-[11px] font-mono font-bold shrink-0">
            {(['pseudo', 'cpp', 'both'] as CodeViewMode[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setCodeView(v)}
                className={`px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  codeView === v
                    ? 'bg-emerald-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {v === 'pseudo' ? 'Pseudocod' : v === 'cpp' ? 'C++20' : isEn ? 'Both' : 'Ambele'}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt */}
        <p className="text-sm sm:text-base font-semibold text-slate-100 leading-relaxed">
          {renderInlineText(isEn ? currentProblem.promptEn : currentProblem.promptRo)}
        </p>

        {/* Code Display */}
        <div className={`grid grid-cols-1 gap-3 min-w-0 ${codeView === 'both' ? 'lg:grid-cols-2' : ''}`}>
          {(codeView === 'pseudo' || codeView === 'both') &&
            renderCodePanel(
              isEn ? 'Pseudocode (BAC Standard)' : 'Pseudocod (Standard BAC)',
              isEn ? currentProblem.pseudocodeEn : currentProblem.pseudocodeRo,
              'border-emerald-500/30',
              <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            )}
          {(codeView === 'cpp' || codeView === 'both') &&
            renderCodePanel(
              'C++20 (g++ -O2)',
              currentProblem.cppCode,
              'border-sky-500/30',
              <Code2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            )}
        </div>

        {/* Hint Button / Box */}
        {!submitted && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!usedHint ? (
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setUsedHint(true);
                }}
                className="min-h-[38px] px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/35 text-amber-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{isEn ? 'Show Hint (−30% pts)' : 'Arată Indiciu (−30% pts)'}</span>
              </button>
            ) : (
              <div className="w-full rounded-xl border border-amber-500/35 bg-amber-950/20 p-3 text-xs text-amber-200 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{isEn ? currentProblem.hintEn : currentProblem.hintRo}</span>
              </div>
            )}
          </div>
        )}

        {/* Answer Area */}
        {currentProblem.questionType === 'mcq' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {shuffledOptions.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx] || '?';
              const isSelected = selectedMcq === opt.originalIndex;
              const isRightOption = opt.originalIndex === currentProblem.correctIndex;

              let cls =
                'border-slate-700/90 bg-slate-950/80 hover:border-emerald-400/70 hover:bg-slate-800/80 text-slate-100';
              if (submitted) {
                if (isRightOption) {
                  cls = 'border-emerald-400 bg-emerald-950/50 text-emerald-100';
                } else if (isSelected && !isRightOption) {
                  cls = 'border-rose-400 bg-rose-950/50 text-rose-100';
                } else {
                  cls = 'border-slate-800 bg-slate-950/40 text-slate-500';
                }
              } else if (isSelected) {
                cls = 'border-cyan-400 bg-cyan-950/40 text-white';
              }

              return (
                <button
                  key={`${currentProblem.id}-${opt.originalIndex}`}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    if (submitted) return;
                    setSelectedMcq(opt.originalIndex);
                    submitAnswer(opt.originalIndex);
                  }}
                  className={`min-h-[52px] w-full text-left rounded-xl border-2 px-3.5 py-2.5 flex items-start gap-2.5 transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="w-6 h-6 rounded-md bg-slate-800/90 border border-slate-600/70 flex items-center justify-center text-xs font-mono font-black shrink-0 mt-0.5 text-slate-200">
                    {letter}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold leading-snug break-words min-w-0">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitAnswer();
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              value={outputInput}
              disabled={submitted}
              onChange={(e) => setOutputInput(e.target.value)}
              placeholder={
                isEn
                  ? currentProblem.outputPlaceholderEn || 'Type exact output...'
                  : currentProblem.outputPlaceholderRo || 'Scrie exact ce se afișează...'
              }
              autoComplete="off"
              className="flex-1 min-h-[48px] px-4 rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-emerald-400 focus:outline-none text-white font-mono text-sm sm:text-base placeholder:text-slate-500 disabled:opacity-70"
            />
            {!submitted && (
              <button
                type="submit"
                disabled={outputInput.trim().length === 0}
                className="min-h-[48px] px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black text-sm cursor-pointer shrink-0 transition-colors"
              >
                {isEn ? 'Verify Output' : 'Verifică Răspunsul'}
              </button>
            )}
          </form>
        )}

        {/* Instant Post-Answer Feedback + Dry-Run Trace Table */}
        {submitted && (
          <div className="space-y-3 pt-1">
            <div
              className={`rounded-2xl border-2 p-3.5 sm:p-4 space-y-2 ${
                lastResultCorrect
                  ? 'border-emerald-500/50 bg-emerald-950/30'
                  : 'border-rose-500/50 bg-rose-950/30'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-black text-sm sm:text-base">
                  {lastResultCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span className="text-emerald-300">
                        {isEn ? 'Correct!' : 'Corect! Exact ce afișează algoritmul.'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      <span className="text-rose-300">
                        {isEn
                          ? `Not quite — Expected: ${currentProblem.questionType === 'output' ? currentProblem.acceptedOutputs?.[0] : currentProblem.optionsEn?.[currentProblem.correctIndex ?? 0]}`
                          : `Atenție! Răspuns corect: ${currentProblem.questionType === 'output' ? currentProblem.acceptedOutputs?.[0] : currentProblem.optionsRo?.[currentProblem.correctIndex ?? 0]}`}
                      </span>
                    </>
                  )}
                </div>
                {lastResultCorrect && records[records.length - 1] && (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-mono font-black">
                    +{records[records.length - 1].pointsEarned} pts
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {renderInlineText(isEn ? currentProblem.explanationEn : currentProblem.explanationRo)}
              </p>

              <div className="rounded-xl bg-slate-950/65 border border-amber-500/25 px-3 py-2 text-xs text-amber-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-amber-300">{isEn ? 'Exam Trap: ' : 'Capcana la examen: '}</strong>
                  {renderInlineText(isEn ? currentProblem.trapNoteEn : currentProblem.trapNoteRo)}
                </span>
              </div>
            </div>

            {/* Step-by-step Trace Table */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/85 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowTrace((s) => !s)}
                className="w-full px-3.5 py-2.5 bg-slate-900/90 flex items-center justify-between gap-2 text-xs font-mono font-bold text-cyan-300 cursor-pointer"
              >
                <span>{isEn ? 'Step-by-Step Variable Trace Table' : 'Tabel de Urmărire Pas cu Pas (Ciorna Oficială)'}</span>
                <span>{showTrace ? '▲' : '▼'}</span>
              </button>
              {showTrace && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="px-3 py-2 whitespace-nowrap">{isEn ? 'Step' : 'Pas'}</th>
                        <th className="px-3 py-2 whitespace-nowrap">{isEn ? 'Variables' : 'Variabile'}</th>
                        <th className="px-3 py-2">{isEn ? 'What Happens' : 'Explicație'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentProblem.traceSteps.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-slate-800/60 last:border-b-0">
                          <td className="px-3 py-2 text-emerald-300 font-bold whitespace-nowrap">{row.step}</td>
                          <td className="px-3 py-2 text-slate-100 whitespace-nowrap">{row.vars}</td>
                          <td className="px-3 py-2 text-slate-300 font-sans">{isEn ? row.noteEn : row.noteRo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[46px] px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/20"
              >
                <span>
                  {currentIndex + 1 >= deck.length
                    ? isEn ? 'Finish & See Grade' : 'Vezi Nota Finală'
                    : isEn ? 'Next Problem' : 'Următorul Subiect'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
