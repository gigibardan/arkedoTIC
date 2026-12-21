import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  Flame,
  HelpCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { renderInlineText } from '../../utils/renderInlineText';
import type { WhatIsMillionaireCloudSave } from '../../types';
import {
  computeMillionaireRankScore,
  createInitialMillionaireSave,
  MILLIONAIRE_ACHIEVEMENTS,
  MILLIONAIRE_CATEGORIES,
  MILLIONAIRE_TIERS,
  pickProgressiveMillionaireRun,
  pickSwapQuestion,
  WHAT_IS_QUESTIONS,
  type MillionaireCategoryId,
  type MillionaireGameMode,
  type PreparedMillionaireQuestion,
} from '../../data/whatIsMillionaireData';
import {
  loadBestWhatIsMillionaireSave,
  saveWhatIsMillionaireProgress,
  updateStudentArcadeScore,
} from '../../lib/studentAuthService';

interface WhatIsMillionaireGameProps {
  studentName?: string;
  studentAvatar?: string;
  onBack: () => void;
}

type ScreenState = 'TITLE_MENU' | 'PLAYING' | 'LOCKED_REVEAL' | 'EXPLANATION' | 'FINISHED';
type LobbyTab = 'arena' | 'encyclopedia' | 'achievements';

interface LifelinesState {
  fiftyFiftyUsed: boolean;
  audienceUsed: boolean;
  arkyUsed: boolean;
  swapUsed: boolean;
}

// ============================================================================
// Web Audio Studio Sound Synthesizer (Zero external assets required)
// ============================================================================
function createStudioSfx() {
  let ctx: AudioContext | null = null;
  const getCtx = (): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  };

  const tone = (freq: number, dur: number, type: OscillatorType, vol: number, delay = 0) => {
    const ac = getCtx();
    if (!ac) return;
    const t = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  return {
    playTick: () => tone(880, 0.06, 'sine', 0.06),
    playLockIn: () => {
      tone(330, 0.14, 'triangle', 0.09, 0);
      tone(494, 0.22, 'triangle', 0.09, 0.08);
    },
    playCorrect: () => {
      tone(523.25, 0.16, 'triangle', 0.12, 0);
      tone(659.25, 0.16, 'triangle', 0.12, 0.09);
      tone(783.99, 0.26, 'sine', 0.13, 0.18);
    },
    playWrong: () => {
      tone(220, 0.22, 'sawtooth', 0.09, 0);
      tone(164.81, 0.35, 'sawtooth', 0.1, 0.16);
    },
    playLifeline: () => {
      tone(587.33, 0.12, 'sine', 0.1, 0);
      tone(880, 0.2, 'sine', 0.11, 0.07);
    },
    playMillionaireWin: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        tone(f, 0.34, 'triangle', 0.13, idx * 0.1);
      });
    },
  };
}

export const WhatIsMillionaireGame: React.FC<WhatIsMillionaireGameProps> = ({
  studentName = 'Elev TIC',
  studentAvatar = '🎓',
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const sfxRef = useRef<ReturnType<typeof createStudioSfx> | null>(null);
  if (!sfxRef.current) sfxRef.current = createStudioSfx();

  // Persistent Cloud + Local Save
  const [save, setSave] = useState<WhatIsMillionaireCloudSave>(() => {
    const loaded = loadBestWhatIsMillionaireSave();
    return loaded || createInitialMillionaireSave();
  });
  const saveRef = useRef<WhatIsMillionaireCloudSave>(save);
  const lockInTimerRef = useRef<number | null>(null);
  useEffect(() => {
    saveRef.current = save;
  }, [save]);
  useEffect(() => {
    return () => {
      if (lockInTimerRef.current !== null) {
        window.clearTimeout(lockInTimerRef.current);
        lockInTimerRef.current = null;
      }
    };
  }, []);

  // UI Navigation
  const [screen, setScreen] = useState<ScreenState>('TITLE_MENU');
  const [lobbyTab, setLobbyTab] = useState<LobbyTab>('arena');
  const [muted, setMuted] = useState(false);
  const [selectedMode, setSelectedMode] = useState<MillionaireGameMode>('classic');
  const [selectedCategory, setSelectedCategory] = useState<MillionaireCategoryId>('algoritmi');
  const [showMobileLadder, setShowMobileLadder] = useState(false);

  // Encyclopedia Search & Filter
  const [encSearch, setEncSearch] = useState('');
  const [encCategory, setEncCategory] = useState<'all' | MillionaireCategoryId>('all');

  // Active Match State
  const [deck, setDeck] = useState<PreparedMillionaireQuestion[]>([]);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [audiencePoll, setAudiencePoll] = useState<number[] | null>(null);
  const [showArkyHint, setShowArkyHint] = useState(false);
  const [lifelines, setLifelines] = useState<LifelinesState>({
    fiftyFiftyUsed: false,
    audienceUsed: false,
    arkyUsed: false,
    swapUsed: false,
  });
  const [lifelinesUsedCount, setLifelinesUsedCount] = useState(0);
  const [confirmWalkAway, setConfirmWalkAway] = useState(false);

  // Countdown Timer State
  const [maxSeconds, setMaxSeconds] = useState(22);
  const [timeLeft, setTimeLeft] = useState(22);
  const lastWholeSecRef = useRef<number>(22);
  const questionStartedAtRef = useRef<number>(Date.now());

  // Run Summary Telemetry
  const [runCorrectCount, setRunCorrectCount] = useState(0);
  const [runFastCount, setRunFastCount] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [runStreakBest, setRunStreakBest] = useState(0);
  const [finalPrizeWon, setFinalPrizeWon] = useState(0);
  const [walkedAway, setWalkedAway] = useState(false);
  const [wonGrandPrize, setWonGrandPrize] = useState(false);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);
  const [copiedCert, setCopiedCert] = useState(false);

  const activeQuestion = deck[questionIdx] || null;
  const activeTierDef = MILLIONAIRE_TIERS[questionIdx] || MILLIONAIRE_TIERS[0];

  const earnedSoFar = useMemo(() => {
    if (questionIdx <= 0) return 0;
    return MILLIONAIRE_TIERS[questionIdx - 1]?.prize || 0;
  }, [questionIdx]);

  const safeGuaranteed = useMemo(() => {
    let safe = 0;
    for (let i = 0; i < questionIdx; i++) {
      if (MILLIONAIRE_TIERS[i]?.isSafe) {
        safe = MILLIONAIRE_TIERS[i].prize;
      }
    }
    return safe;
  }, [questionIdx]);

  const playSfx = useCallback(
    (name: keyof ReturnType<typeof createStudioSfx>) => {
      if (muted || !sfxRef.current) return;
      sfxRef.current[name]();
    },
    [muted]
  );

  // Persist save state cleanly (side effects kept outside React state updater)
  const commitSaveUpdate = useCallback((updater: (prev: WhatIsMillionaireCloudSave) => WhatIsMillionaireCloudSave, forceCloud = false) => {
    const prev = saveRef.current;
    const nextRaw = updater(prev);
    const nextRank = computeMillionaireRankScore(nextRaw);
    const next: WhatIsMillionaireCloudSave = {
      ...nextRaw,
      rankScore: Math.max(prev.rankScore, nextRank),
      lastSavedAt: Date.now(),
    };
    saveRef.current = next;
    setSave(next);
    void saveWhatIsMillionaireProgress(next, { forceCloud });
    if (next.rankScore > prev.rankScore) {
      void updateStudentArcadeScore('what_is_millionaire', next.rankScore);
    }
  }, []);

  // Start a new run with progressive anti-repeat selection
  const startRun = useCallback(
    (mode: MillionaireGameMode, category?: MillionaireCategoryId) => {
      if (lockInTimerRef.current !== null) {
        window.clearTimeout(lockInTimerRef.current);
        lockInTimerRef.current = null;
      }
      const chosenDeck = pickProgressiveMillionaireRun(save.seenQuestionIds, mode, category);
      const firstSecs = mode === 'blitz' ? MILLIONAIRE_TIERS[0].blitzSeconds : MILLIONAIRE_TIERS[0].seconds;
      setSelectedMode(mode);
      if (category) setSelectedCategory(category);
      setDeck(chosenDeck);
      setQuestionIdx(0);
      setSelectedOption(null);
      setTimedOut(false);
      setEliminatedOptions([]);
      setAudiencePoll(null);
      setShowArkyHint(false);
      setLifelines({
        fiftyFiftyUsed: false,
        audienceUsed: false,
        arkyUsed: false,
        swapUsed: false,
      });
      setLifelinesUsedCount(0);
      setConfirmWalkAway(false);
      setRunCorrectCount(0);
      setRunFastCount(0);
      setCurrentStreak(0);
      setRunStreakBest(0);
      setFinalPrizeWon(0);
      setWalkedAway(false);
      setWonGrandPrize(false);
      setNewlyUnlockedBadges([]);
      setCopiedCert(false);
      setMaxSeconds(firstSecs);
      setTimeLeft(firstSecs);
      lastWholeSecRef.current = firstSecs;
      questionStartedAtRef.current = Date.now();
      setScreen('PLAYING');
      playSfx('playLifeline');
    },
    [playSfx, save.seenQuestionIds]
  );

  // Conclude explanation / move to final screen
  const finishMatch = useCallback(
    (prizeWon: number, grandWin: boolean, walked: boolean, completedRungs: number, usedLifelines: number) => {
      setFinalPrizeWon(prizeWon);
      setWonGrandPrize(grandWin);
      setWalkedAway(walked);

      const newBadges: string[] = [];
      commitSaveUpdate((prev) => {
        const nextSeen = Array.from(new Set([...prev.seenQuestionIds, ...deck.slice(0, questionIdx + 1).map((q) => q.base.id)]));
        const nextUnlocked = Array.from(new Set([...prev.unlockedQuestionIds, ...deck.slice(0, questionIdx + 1).map((q) => q.base.id)]));
        const ach = new Set(prev.unlockedAchievements);

        const tryUnlock = (id: string, condition: boolean) => {
          if (condition && !ach.has(id)) {
            ach.add(id);
            newBadges.push(id);
          }
        };

        tryUnlock('first_safe_haven', completedRungs >= 5);
        tryUnlock('expert_tier', completedRungs >= 10);
        tryUnlock('millionaire_crown', grandWin);
        tryUnlock('purist_genius', grandWin && usedLifelines === 0);
        tryUnlock('speed_scholar', prev.fastAnswersCount >= 15);
        tryUnlock('encyclopedia_master', nextUnlocked.length >= WHAT_IS_QUESTIONS.length);

        const totalNewAnswered = prev.totalAnswered;
        return {
          ...prev,
          bestTierReached: Math.max(prev.bestTierReached, completedRungs),
          bestPrizeMoney: Math.max(prev.bestPrizeMoney, prizeWon),
          millionaireWins: prev.millionaireWins + (grandWin ? 1 : 0),
          cleanNoLifelineRuns: prev.cleanNoLifelineRuns + (grandWin && usedLifelines === 0 ? 1 : 0),
          totalAnswered: totalNewAnswered,
          seenQuestionIds: nextSeen.length >= WHAT_IS_QUESTIONS.length ? [] : nextSeen,
          unlockedQuestionIds: nextUnlocked,
          unlockedAchievements: Array.from(ach),
        };
      }, true);

      setNewlyUnlockedBadges(newBadges);
      setScreen('FINISHED');
    },
    [commitSaveUpdate, deck, questionIdx]
  );

  // Evaluate an answer selection or timeout
  const resolveAnswer = useCallback(
    (chosenIdx: number | null, isTimeout = false) => {
      if (!activeQuestion) return;
      const elapsedSec = (Date.now() - questionStartedAtRef.current) / 1000;
      const isCorrect = !isTimeout && chosenIdx === activeQuestion.correctIndex;
      const isFast = isCorrect && elapsedSec <= 8;

      setTimedOut(isTimeout);

      // Update running counters & immediately unlock Encyclopedia entry (even on wrong answer — learning goal!)
      let updatedCorrect = runCorrectCount;
      let updatedStreak = currentStreak;
      if (isCorrect) {
        updatedCorrect += 1;
        updatedStreak += 1;
        setRunCorrectCount(updatedCorrect);
        if (isFast) setRunFastCount((c) => c + 1);
        setCurrentStreak(updatedStreak);
        setRunStreakBest((b) => Math.max(b, updatedStreak));
        if (questionIdx === deck.length - 1) {
          playSfx('playMillionaireWin');
        } else {
          playSfx('playCorrect');
        }
      } else {
        setCurrentStreak(0);
        playSfx('playWrong');
      }

      commitSaveUpdate((prev) => {
        const seenNext = Array.from(new Set([...prev.seenQuestionIds, activeQuestion.base.id]));
        const unlockedNext = Array.from(new Set([...prev.unlockedQuestionIds, activeQuestion.base.id]));
        const ach = new Set(prev.unlockedAchievements);
        const fastTotal = prev.fastAnswersCount + (isFast ? 1 : 0);
        if (fastTotal >= 15) ach.add('speed_scholar');
        if (unlockedNext.length >= WHAT_IS_QUESTIONS.length) ach.add('encyclopedia_master');
        if (isCorrect && questionIdx + 1 >= 5) ach.add('first_safe_haven');
        if (isCorrect && questionIdx + 1 >= 10) ach.add('expert_tier');

        return {
          ...prev,
          bestTierReached: Math.max(prev.bestTierReached, isCorrect ? questionIdx + 1 : questionIdx),
          bestPrizeMoney: Math.max(
            prev.bestPrizeMoney,
            isCorrect ? MILLIONAIRE_TIERS[questionIdx]?.prize || 0 : safeGuaranteed
          ),
          totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
          totalAnswered: prev.totalAnswered + 1,
          bestStreak: Math.max(prev.bestStreak, updatedStreak),
          fastAnswersCount: fastTotal,
          seenQuestionIds: seenNext.length >= WHAT_IS_QUESTIONS.length ? [] : seenNext,
          unlockedQuestionIds: unlockedNext,
          unlockedAchievements: Array.from(ach),
        };
      });

      setScreen('EXPLANATION');
    },
    [activeQuestion, commitSaveUpdate, currentStreak, deck.length, playSfx, questionIdx, runCorrectCount, safeGuaranteed]
  );

  // Trigger option selection with dramatic TV lock-in reveal
  const handleSelectOption = useCallback(
    (idx: number) => {
      if (screen !== 'PLAYING' || eliminatedOptions.includes(idx)) return;
      setConfirmWalkAway(false);
      setSelectedOption(idx);
      setScreen('LOCKED_REVEAL');
      playSfx('playLockIn');

      if (lockInTimerRef.current !== null) {
        window.clearTimeout(lockInTimerRef.current);
      }
      lockInTimerRef.current = window.setTimeout(() => {
        lockInTimerRef.current = null;
        resolveAnswer(idx, false);
      }, 650);
    },
    [eliminatedOptions, playSfx, resolveAnswer, screen]
  );

  // Bottom countdown timer effect during PLAYING
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, +(prev - 0.1).toFixed(1));
        const whole = Math.ceil(next);
        if (whole !== lastWholeSecRef.current && whole > 0 && whole <= 5) {
          lastWholeSecRef.current = whole;
          playSfx('playTick');
        }
        if (next <= 0) {
          window.clearInterval(interval);
          resolveAnswer(null, true);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [playSfx, resolveAnswer, screen]);

  // Advance after reading Explanation
  const handleContinueAfterExplanation = useCallback(() => {
    if (!activeQuestion) return;
    const wasCorrect = !timedOut && selectedOption === activeQuestion.correctIndex;

    if (!wasCorrect) {
      finishMatch(safeGuaranteed, false, false, questionIdx, lifelinesUsedCount);
      return;
    }

    const nextIdx = questionIdx + 1;
    if (nextIdx >= deck.length) {
      const topPrize =
        selectedMode === 'blitz'
          ? MILLIONAIRE_TIERS[Math.min(MILLIONAIRE_TIERS.length - 1, deck.length - 1)].prize
          : 1000000;
      finishMatch(topPrize, selectedMode === 'classic' || nextIdx >= 15, false, deck.length, lifelinesUsedCount);
      return;
    }

    const tierObj = MILLIONAIRE_TIERS[nextIdx] || MILLIONAIRE_TIERS[MILLIONAIRE_TIERS.length - 1];
    const secs = selectedMode === 'blitz' ? tierObj.blitzSeconds : tierObj.seconds;
    setQuestionIdx(nextIdx);
    setSelectedOption(null);
    setTimedOut(false);
    setEliminatedOptions([]);
    setAudiencePoll(null);
    setShowArkyHint(false);
    setConfirmWalkAway(false);
    setMaxSeconds(secs);
    setTimeLeft(secs);
    lastWholeSecRef.current = secs;
    questionStartedAtRef.current = Date.now();
    setScreen('PLAYING');
  }, [activeQuestion, deck.length, finishMatch, lifelinesUsedCount, questionIdx, safeGuaranteed, selectedMode, selectedOption, timedOut]);

  // Keyboard shortcuts: A-D / 1-4 to pick answer, Enter/Space to advance explanation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen === 'PLAYING') {
        const key = e.key.toLowerCase();
        if (key === '1' || key === 'a') handleSelectOption(0);
        else if (key === '2' || key === 'b') handleSelectOption(1);
        else if (key === '3' || key === 'c') handleSelectOption(2);
        else if (key === '4' || key === 'd') handleSelectOption(3);
      } else if (screen === 'EXPLANATION') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleContinueAfterExplanation();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleContinueAfterExplanation, handleSelectOption, screen]);

  // Lifeline Actions
  const handleFiftyFifty = () => {
    if (screen !== 'PLAYING' || lifelines.fiftyFiftyUsed || !activeQuestion) return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== activeQuestion.correctIndex);
    const shuffled = [...wrongIndices].sort(() => Math.random() - 0.5).slice(0, 2);
    setEliminatedOptions(shuffled);
    setLifelines((l) => ({ ...l, fiftyFiftyUsed: true }));
    setLifelinesUsedCount((c) => c + 1);
    playSfx('playLifeline');
  };

  const handleAudiencePoll = () => {
    if (screen !== 'PLAYING' || lifelines.audienceUsed || !activeQuestion) return;
    const activeSet = [0, 1, 2, 3].filter((i) => !eliminatedOptions.includes(i));
    const weights = [0, 0, 0, 0];
    const correctShare = activeQuestion.base.tier === 1 ? 68 : activeQuestion.base.tier === 2 ? 56 : 46;
    weights[activeQuestion.correctIndex] = correctShare + Math.floor(Math.random() * 14);
    let remaining = 100 - weights[activeQuestion.correctIndex];
    const others = activeSet.filter((i) => i !== activeQuestion.correctIndex);
    others.forEach((optIdx, idx) => {
      if (idx === others.length - 1) {
        weights[optIdx] = remaining;
      } else {
        const piece = Math.floor(Math.random() * Math.max(1, remaining - (others.length - idx)));
        weights[optIdx] = piece;
        remaining -= piece;
      }
    });
    setAudiencePoll(weights);
    setLifelines((l) => ({ ...l, audienceUsed: true }));
    setLifelinesUsedCount((c) => c + 1);
    playSfx('playLifeline');
  };

  const handleArkyHint = () => {
    if (screen !== 'PLAYING' || lifelines.arkyUsed || !activeQuestion) return;
    setShowArkyHint(true);
    setLifelines((l) => ({ ...l, arkyUsed: true }));
    setLifelinesUsedCount((c) => c + 1);
    playSfx('playLifeline');
  };

  const handleSwapQuestion = () => {
    if (screen !== 'PLAYING' || lifelines.swapUsed || !activeQuestion) return;
    const usedIds = deck.map((q) => q.base.id);
    const replacement = pickSwapQuestion(usedIds, activeQuestion.base.tier, save.seenQuestionIds);
    if (!replacement) return;
    setDeck((prev) => prev.map((item, idx) => (idx === questionIdx ? replacement : item)));
    setEliminatedOptions([]);
    setAudiencePoll(null);
    setShowArkyHint(false);
    setConfirmWalkAway(false);
    setTimeLeft(maxSeconds);
    lastWholeSecRef.current = maxSeconds;
    questionStartedAtRef.current = Date.now();
    setLifelines((l) => ({ ...l, swapUsed: true }));
    setLifelinesUsedCount((c) => c + 1);
    playSfx('playLifeline');
  };

  const handleCopyCertificate = () => {
    const text = isEn
      ? `ArkyEdu Millionaire TIC Certificate | Player: ${studentName} | Best Prize: ${finalPrizeWon.toLocaleString()} ByteCoins | Rank XP: ${Math.min(3000, Math.round(save.rankScore * 0.5))}/3000 | Unlocked Concepts: ${save.unlockedQuestionIds.length}/${WHAT_IS_QUESTIONS.length}`
      : `Certificat Milionarul TIC ArkyEdu | Elev: ${studentName} | Premiu Runda: ${finalPrizeWon.toLocaleString()} ByteCoins | Rank XP: ${Math.min(3000, Math.round(save.rankScore * 0.5))}/3000 | Concepte Deblocate: ${save.unlockedQuestionIds.length}/${WHAT_IS_QUESTIONS.length}`;
    try {
      void navigator.clipboard.writeText(text);
      setCopiedCert(true);
      window.setTimeout(() => setCopiedCert(false), 2600);
    } catch {}
  };

  const filteredEncyclopedia = useMemo(() => {
    const q = encSearch.trim().toLowerCase();
    return WHAT_IS_QUESTIONS.filter((item) => {
      if (encCategory !== 'all' && item.category !== encCategory) return false;
      if (!q) return true;
      return (
        item.termRo.toLowerCase().includes(q) ||
        item.termEn.toLowerCase().includes(q) ||
        item.questionRo.toLowerCase().includes(q) ||
        item.questionEn.toLowerCase().includes(q) ||
        item.simpleAnswerRo.toLowerCase().includes(q) ||
        item.simpleAnswerEn.toLowerCase().includes(q)
      );
    });
  }, [encCategory, encSearch]);

  const timerRatio = Math.max(0, Math.min(1, timeLeft / Math.max(1, maxSeconds)));
  const timerUrgencyColor =
    timerRatio > 0.5
      ? 'from-cyan-400 via-sky-400 to-emerald-400'
      : timerRatio > 0.25
        ? 'from-amber-400 to-orange-500'
        : 'from-rose-500 to-red-600';

  const unlockedSet = useMemo(() => new Set(save.unlockedQuestionIds), [save.unlockedQuestionIds]);
  const currentLeaderboardXp = Math.min(3000, Math.round(save.rankScore * 0.5));

  // ==========================================================================
  // RENDER: LOBBY / TITLE MENU
  // ==========================================================================
  if (screen === 'TITLE_MENU') {
    return (
      <div className="w-full min-w-0 overflow-x-hidden min-h-[80vh] rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#071026] via-[#050a18] to-[#040712] border-2 border-amber-400/40 shadow-2xl p-2.5 sm:p-7 text-slate-100 flex flex-col gap-4 sm:gap-6">
        {/* Top Studio Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>{isEn ? 'Back to Arcade' : 'Înapoi la Arcade'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-slate-300 tabular-nums min-w-0">
            <span className="text-amber-300 font-bold truncate max-w-[160px] sm:max-w-none">
              {studentAvatar} {studentName}
            </span>
            <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
            <span>
              {isEn ? 'Best:' : 'Record:'} <strong className="text-emerald-300">{save.bestPrizeMoney.toLocaleString()}</strong> BC
            </span>
            <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
            <span>
              XP: <strong className="text-sky-300">{currentLeaderboardXp} / 3.000</strong>
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 flex items-center justify-center text-slate-300 cursor-pointer shrink-0"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* Hero Stage Banner with Custom SVG Studio Crest */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f1f47] via-[#0a132e] to-[#081024] border border-amber-400/35 p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold mb-2">
              {isEn ? `TV Studio Quiz · ${WHAT_IS_QUESTIONS.length} Verified "What Is X?" Tech Terms` : `Show TV Interactiv · ${WHAT_IS_QUESTIONS.length} Întrebări „Ce este X?”`}
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight text-balance">
              {isEn ? 'Tech Millionaire: What Is X?' : 'Milionarul TIC: Ce este X?'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-2.5 leading-relaxed">
              {isEn
                ? 'Climb the 15-step ladder from 100 to 1,000,000 ByteCoins! Beat the live bottom countdown bar, use 4 tactical lifelines, and read clear simple explanations after EVERY answer—right or wrong.'
                : 'Urcă scara de 15 întrebări progresive de la 100 la 1.000.000 ByteCoins! Învinge bara de timp din josul ecranului, folosește 4 ajutoare tactice și descoperă explicația pe înțelesul tuturor după FIECARE răspuns.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-4 text-xs font-mono text-slate-300 tabular-nums">
              <span className="text-emerald-300 font-bold">✓ {WHAT_IS_QUESTIONS.length - save.seenQuestionIds.length} / {WHAT_IS_QUESTIONS.length} {isEn ? 'fresh unseen questions queued' : 'întrebări noi nerepetate'}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{save.unlockedQuestionIds.length} / {WHAT_IS_QUESTIONS.length} {isEn ? 'Encyclopedia unlocked' : 'Enciclopedie deblocată'}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-amber-300">{isEn ? 'Fair XP Cap: 3,000 XP' : 'Scor Echitabil: Max 3.000 XP'}</span>
            </div>
          </div>

          {/* Custom Inline SVG Studio Medallion */}
          <div className="shrink-0 flex flex-col items-center">
            <svg viewBox="0 0 180 180" className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-[0_0_24px_rgba(245,158,11,0.35)]" aria-hidden="true">
              <defs>
                <radialGradient id="milGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#1e3a8a" />
                  <stop offset="70%" stopColor="#0b1736" />
                  <stop offset="100%" stopColor="#040814" />
                </radialGradient>
              </defs>
              <circle cx="90" cy="90" r="82" fill="url(#milGrad)" stroke="#f59e0b" strokeWidth="3" />
              <circle cx="90" cy="90" r="70" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 5" />
              <polygon points="90,22 158,90 90,158 22,90" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="90" y="106" textAnchor="middle" fill="#fbbf24" fontSize="58" fontWeight="900" fontFamily="sans-serif">
                ?
              </text>
              <text x="90" y="142" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily="monospace">
                1.000.000 BC
              </text>
            </svg>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => setLobbyTab('arena')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
              lobbyTab === 'arena'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>{isEn ? 'Play Arena Modes' : 'Arena Milionarului'}</span>
          </button>
          <button
            type="button"
            onClick={() => setLobbyTab('encyclopedia')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition tabular-nums ${
              lobbyTab === 'encyclopedia'
                ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {isEn
                ? `Encyclopedia "What is X?" (${save.unlockedQuestionIds.length}/${WHAT_IS_QUESTIONS.length})`
                : `Enciclopedia „Ce este X?” (${save.unlockedQuestionIds.length}/${WHAT_IS_QUESTIONS.length})`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setLobbyTab('achievements')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition tabular-nums ${
              lobbyTab === 'achievements'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>
              {isEn
                ? `Achievements (${save.unlockedAchievements.length}/${MILLIONAIRE_ACHIEVEMENTS.length})`
                : `Realizări (${save.unlockedAchievements.length}/${MILLIONAIRE_ACHIEVEMENTS.length})`}
            </span>
          </button>
        </div>

        {/* TAB 1: ARENA MODES */}
        {lobbyTab === 'arena' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Mode 1: Classic 15-Step Ladder */}
            <div className="rounded-2xl bg-[#0b1530] border-2 border-amber-400/60 p-5 flex flex-col justify-between gap-4 shadow-xl">
              <div>
                <div className="text-xs font-mono font-bold text-amber-300 mb-1">
                  {isEn ? 'CLASSIC TV SHOW · 15 RUNGS' : 'FORMAT TV CLASIC · 15 PRAGURI'}
                </div>
                <h2 className="text-xl font-black text-white font-heading">
                  {isEn ? 'Road to 1,000,000 ByteCoins' : 'Drumul spre 1.000.000 ByteCoins'}
                </h2>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {isEn
                    ? '5 Easy + 5 Medium + 5 Expert questions with anti-repeat memory. Safe havens at 1,000 & 32,000. Includes all 4 lifelines and Walk Away option.'
                    : '5 Bază → 5 Mediu → 5 Expert, selectate aleatoriu fără repetare până epuizezi baza. Praguri sigure la 1.000 și 32.000 ByteCoins + 4 ajutoare.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startRun('classic')}
                className="w-full min-h-[46px] py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <Crown className="w-4 h-4" />
                <span>{isEn ? 'Start Classic Show' : 'Începe Concursul Clasic'}</span>
              </button>
            </div>

            {/* Mode 2: Blitz 10-Step Speedrun */}
            <div className="rounded-2xl bg-[#0b1530] border border-cyan-500/40 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-cyan-300 mb-1">
                  {isEn ? 'SPEED BLITZ · 10 RUNGS · 14s TIMER' : 'BLITZ RAPID · 10 ÎNTREBĂRI · 14s'}
                </div>
                <h2 className="text-xl font-black text-white font-heading">
                  {isEn ? 'Rapid-Fire Tech Blitz' : 'Maraton Blitz Contra-Cronometru'}
                </h2>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {isEn
                    ? 'Short high-tempo run with 14-second countdown per question—built for unlocking fast-answer streaks and studying tricky definitions quickly.'
                    : 'Rundă rapidă de 10 întrebări mixte cu timp scurt (14–18s) — ideală pentru reflexe rapide și serii fără greșeală în pauza de la școală.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startRun('blitz')}
                className="w-full min-h-[46px] py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
              >
                <Flame className="w-4 h-4" />
                <span>{isEn ? 'Start Blitz Run' : 'Pornește Runda Blitz'}</span>
              </button>
            </div>

            {/* Mode 3: Topic Focus */}
            <div className="rounded-2xl bg-[#0b1530] border border-emerald-500/40 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-emerald-300 mb-1">
                  {isEn ? 'TOPIC TRAINING · 6 TECH DOMAINS' : 'ANTRENAMENT PE DOMENII TIC'}
                </div>
                <h2 className="text-xl font-black text-white font-heading">
                  {isEn ? 'Domain Focus Ladder' : 'Scară Tematică Specializată'}
                </h2>
                <div className="grid grid-cols-2 gap-1.5 mt-3">
                  {MILLIONAIRE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-left flex items-center gap-1.5 cursor-pointer border transition ${
                        selectedCategory === cat.id
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span className="truncate">{isEn ? cat.nameEn : cat.nameRo}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => startRun('topic', selectedCategory)}
                className="w-full min-h-[46px] py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isEn ? 'Play Selected Domain' : 'Joacă Domeniul Ales'}</span>
              </button>
            </div>

            {/* Cross-Promo: Live 1v1 Duel & Cyber-Bot Mode */}
            <div className="lg:col-span-3 rounded-2xl bg-gradient-to-r from-indigo-950/90 via-slate-900 to-amber-950/70 border border-amber-400/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Swords className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                    {isEn ? 'NEW · MULTIPLAYER 1v1 & ADAPTIVE CYBER-BOT' : 'NOU · MULTIPLAYER 1v1 & AI CYBER-BOT'}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white font-heading">
                    {isEn
                      ? 'Tech Millionaire 1v1: Rapid Duel with Sabotages'
                      : 'Milionarul TIC 1v1: Duelul Răspunsurilor'}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {isEn
                      ? 'Play head-to-head on the exact same 12 "What is X?" questions, lock First-Strike bonuses, launch Blitz -4s or Static Blur, and compare answers!'
                      : 'Înfruntă un coleg pe același set de 12 întrebări „Ce este X?”, ia bonusul First-Strike, lansează Blitz -4s sau Static Blur și bate Cyber-Botul!'}
                  </p>
                </div>
              </div>
              <a
                href={isEn ? '/duel/ce-este-milionar-tic-1v1/en/' : '/duel/ce-este-milionar-tic-1v1/'}
                onClick={(e) => {
                  e.preventDefault();
                  const target = isEn ? '/duel/ce-este-milionar-tic-1v1/en/' : '/duel/ce-este-milionar-tic-1v1/';
                  window.history.pushState({}, '', target);
                  window.dispatchEvent(new Event('arky_url_change'));
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 whitespace-nowrap shadow-lg"
              >
                <Swords className="w-4 h-4" />
                <span>{isEn ? 'Enter 1v1 Duel Arena' : 'Intră în Duel 1v1'}</span>
              </a>
            </div>
          </div>
        )}

        {/* TAB 2: ENCYCLOPEDIA VAULT */}
        {lobbyTab === 'encyclopedia' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setEncCategory('all')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    encCategory === 'all' ? 'bg-sky-500 text-slate-950' : 'bg-slate-900 text-slate-300 border border-slate-800'
                  }`}
                >
                  {isEn ? 'All (45)' : 'Toate (45)'}
                </button>
                {MILLIONAIRE_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setEncCategory(c.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      encCategory === c.id ? 'bg-sky-500 text-slate-950' : 'bg-slate-900 text-slate-300 border border-slate-800'
                    }`}
                  >
                    {c.icon} {isEn ? c.nameEn : c.nameRo}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={encSearch}
                  onChange={(e) => setEncSearch(e.target.value)}
                  placeholder={isEn ? 'Search concept (e.g. IP, DNS)...' : 'Caută „Ce este...” (ex. IP, API)...'}
                  className="w-full min-h-[38px] pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[440px] overflow-y-auto pr-1">
              {filteredEncyclopedia.map((q) => {
                const isUnlocked = unlockedSet.has(q.id);
                const cat = MILLIONAIRE_CATEGORIES.find((c) => c.id === q.category);
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl p-4 border transition ${
                      isUnlocked
                        ? 'bg-[#0b1530] border-sky-500/40'
                        : 'bg-slate-950/60 border-slate-800/80 opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1.5">
                      <span className="text-amber-300 font-bold">
                        {cat?.icon} {isEn ? cat?.nameEn : cat?.nameRo} · Tier {q.tier}
                      </span>
                      <span className={isUnlocked ? 'text-emerald-300 font-bold' : 'text-slate-500'}>
                        {isUnlocked ? (isEn ? 'UNLOCKED ✓' : 'DEBLOCAT ✓') : isEn ? 'LOCKED' : 'NEVĂZUT'}
                      </span>
                    </div>
                    <h3 className="text-sm font-black text-white">{renderInlineText(isEn ? q.questionEn : q.questionRo)}</h3>
                    {isUnlocked ? (
                      <div className="mt-2 space-y-1.5 text-xs text-slate-300 leading-relaxed">
                        <p className="text-emerald-200 font-semibold">
                          ✓ {renderInlineText((isEn ? q.optionsEn : q.optionsRo)[q.correctIndex])}
                        </p>
                        <p>{renderInlineText(isEn ? q.simpleAnswerEn : q.simpleAnswerRo)}</p>
                        <p className="text-sky-300/90 italic">{renderInlineText(isEn ? q.realExampleEn : q.realExampleRo)}</p>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-slate-500 italic">
                        {isEn
                          ? 'Encounter this question in any Millionaire run to permanently unlock its simple explanation.'
                          : 'Întâlnește această întrebare într-o rundă pentru a debloca explicația simplă și exemplul concret.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: ACHIEVEMENTS */}
        {lobbyTab === 'achievements' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MILLIONAIRE_ACHIEVEMENTS.map((ach) => {
              const unlocked = save.unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-2xl p-4 border flex items-start gap-3 ${
                    unlocked ? 'bg-[#0b1b35] border-emerald-400/60' : 'bg-slate-950/60 border-slate-800 opacity-75'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl shrink-0">
                    {ach.icon}
                  </div>
                  <div>
                    <div className="text-xs font-black text-white">{isEn ? ach.titleEn : ach.titleRo}</div>
                    <p className="text-xs text-slate-300 mt-1">{isEn ? ach.descEn : ach.descRo}</p>
                    <div className={`text-[11px] font-mono mt-1.5 font-bold ${unlocked ? 'text-emerald-300' : 'text-slate-500'}`}>
                      {unlocked ? (isEn ? '✓ Completed' : '✓ Deblocată') : isEn ? 'Locked' : 'În curs'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ==========================================================================
  // RENDER: FINISHED SUMMARY SCREEN
  // ==========================================================================
  if (screen === 'FINISHED') {
    const answeredTotal = walkedAway
      ? Math.max(1, questionIdx)
      : Math.max(1, questionIdx + (wonGrandPrize ? 0 : 1));
    const accuracy = deck.length > 0 ? Math.min(100, Math.round((runCorrectCount / answeredTotal) * 100)) : 0;
    return (
      <div className="min-h-[75vh] rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#08132d] via-[#050a18] to-[#040712] border-2 border-amber-400/60 shadow-2xl p-3 sm:p-8 text-slate-100 flex flex-col items-center justify-center text-center gap-5 sm:gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/30">
          {wonGrandPrize ? <Crown className="w-10 h-10" /> : <Trophy className="w-10 h-10" />}
        </div>

        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
            {wonGrandPrize
              ? isEn ? 'ULTIMATE TECH MILLIONAIRE VICTORY' : 'VICTORIE ABSOLUTĂ · MILIONARUL TIC'
              : walkedAway
                ? isEn ? 'STRATEGIC WALK AWAY' : 'RETRAGERE STRATEGICĂ CU PREMIU'
                : isEn ? 'RUN COMPLETED' : 'RUNDĂ ÎNCHEIATĂ'}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-heading mt-2 tabular-nums">
            {finalPrizeWon.toLocaleString()} ByteCoins
          </h2>
          <p className="text-sm text-slate-300 mt-2 max-w-xl mx-auto">
            {wonGrandPrize
              ? isEn
                ? 'Phenomenal mastery! You conquered the entire progressive ladder and proved expert command of core tech concepts.'
                : 'Performanță spectaculoasă! Ai cucerit toate cele 15 praguri și ai demonstrat stăpânirea conceptelor esențiale TIC.'
              : walkedAway
                ? isEn
                  ? 'Smart call! You banked your current prize safely before risking it on the next rung.'
                  : 'Decizie inspirată! Ai securizat premiul acumulat înainte de a risca pe treapta următoare.'
                : finalPrizeWon > 0
                  ? isEn
                    ? 'Your safe milestone saved you with a solid reward, and every missed question unlocked its explanation in your Encyclopedia!'
                    : 'Pragul de siguranță ți-a protejat premiul, iar explicația afișată a deblocat definitiv conceptul în Enciclopedia ta!'
                  : isEn
                    ? 'No safe milestone reached yet, but you unlocked fresh concepts! Jump back in—new unseen questions await.'
                    : 'Încearcă din nou să atingi primul prag garantat la întrebarea 5 (1.000 ByteCoins)! Întrebările noi te așteaptă.'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl tabular-nums">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5">
            <div className="text-[11px] font-mono text-slate-400">{isEn ? 'Correct' : 'Corecte'}</div>
            <div className="text-xl font-black text-emerald-300 mt-0.5">{runCorrectCount} / {deck.length}</div>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5">
            <div className="text-[11px] font-mono text-slate-400">{isEn ? 'Accuracy' : 'Acuratețe'}</div>
            <div className="text-xl font-black text-sky-300 mt-0.5">{accuracy}%</div>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5">
            <div className="text-[11px] font-mono text-slate-400">{isEn ? 'Best Streak' : 'Serie Maximă'}</div>
            <div className="text-xl font-black text-amber-300 mt-0.5">{runStreakBest} 🔥</div>
          </div>
          <div className="rounded-2xl bg-slate-900/90 border border-indigo-500/40 p-3.5">
            <div className="text-[11px] font-mono text-indigo-300">{isEn ? 'Fair Rank XP' : 'Scor Clasament'}</div>
            <div className="text-xl font-black text-white mt-0.5">{currentLeaderboardXp} / 3.000</div>
          </div>
        </div>

        {newlyUnlockedBadges.length > 0 && (
          <div className="rounded-2xl bg-emerald-950/50 border border-emerald-500/40 px-4 py-3 text-xs text-emerald-200 font-bold">
            🏆 {isEn ? 'New Achievements Unlocked:' : 'Realizări Noi Deblocate:'}{' '}
            {newlyUnlockedBadges
              .map((id) => {
                const a = MILLIONAIRE_ACHIEVEMENTS.find((x) => x.id === id);
                return a ? `${a.icon} ${isEn ? a.titleEn : a.titleRo}` : id;
              })
              .join(' · ')}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startRun(selectedMode, selectedMode === 'topic' ? selectedCategory : undefined)}
            className="min-h-[46px] px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{isEn ? 'Play Again (Fresh Random Questions)' : 'Joacă Din Nou (Întrebări Noi)'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCertificate}
            className="min-h-[46px] px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-sky-500/50 text-sky-200 font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>{copiedCert ? (isEn ? 'Copied!' : 'Certificat Copiat!') : isEn ? 'Copy Score Certificate' : 'Copiază Certificat'}</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('TITLE_MENU')}
            className="min-h-[46px] px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
          >
            {isEn ? 'Lobby & Encyclopedia' : 'Meniu & Enciclopedie'}
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // RENDER: ACTIVE QUIZ ARENA (PLAYING / LOCKED_REVEAL / EXPLANATION)
  // ==========================================================================
  if (!activeQuestion) return null;
  const currentCat = MILLIONAIRE_CATEGORIES.find((c) => c.id === activeQuestion.base.category);
  const optionsList = isEn ? activeQuestion.optionsEn : activeQuestion.optionsRo;
  const letters = ['A', 'B', 'C', 'D'] as const;
  const isRevealed = screen === 'EXPLANATION';
  const wasCorrect = isRevealed && !timedOut && selectedOption === activeQuestion.correctIndex;

  return (
    <div className="w-full min-w-0 overflow-x-hidden min-h-[82vh] rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#061028] via-[#040817] to-[#03050f] border-2 border-amber-400/40 shadow-2xl p-2 sm:p-6 text-slate-100 flex flex-col gap-3 sm:gap-4">
      {/* Studio Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setScreen('TITLE_MENU')}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
            <span>{isEn ? 'Menu' : 'Meniu'}</span>
          </button>

          <div className="text-xs font-mono tabular-nums text-slate-300">
            <span className="text-amber-300 font-black">
              Q {questionIdx + 1}/{deck.length}
            </span>
            <span aria-hidden="true" className="text-slate-600 mx-1.5">·</span>
            <span className="text-white font-bold">{activeTierDef.prize.toLocaleString()} BC</span>
            <span aria-hidden="true" className="text-slate-600 mx-1.5 hidden sm:inline">·</span>
            <span className="text-emerald-300 hidden sm:inline">
              {isEn ? 'Safe:' : 'Prag Sigur:'} {safeGuaranteed.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {/* Walk Away Button (Safe Exit with Current Bank) */}
          {screen === 'PLAYING' && earnedSoFar > 0 && (
            !confirmWalkAway ? (
              <button
                type="button"
                onClick={() => setConfirmWalkAway(true)}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/50 text-xs font-bold text-emerald-200 cursor-pointer tabular-nums"
              >
                {isEn ? `Walk Away (${earnedSoFar.toLocaleString()})` : `Retrage-te (${earnedSoFar.toLocaleString()})`}
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => finishMatch(earnedSoFar, false, true, questionIdx, lifelinesUsedCount)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs cursor-pointer tabular-nums"
                >
                  {isEn ? `Confirm ${earnedSoFar.toLocaleString()}` : `Confirmă ${earnedSoFar.toLocaleString()}`}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmWalkAway(false)}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )
          )}

          {/* Mobile Prize Ladder Drawer Toggle */}
          <button
            type="button"
            onClick={() => setShowMobileLadder((v) => !v)}
            className="lg:hidden min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-400/40 text-xs font-bold text-amber-300 cursor-pointer"
          >
            {showMobileLadder ? (isEn ? 'Hide Ladder' : 'Ascunde Scara') : (isEn ? 'Prize Ladder' : 'Scară Premii')}
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* Main Split Stage + Prize Ladder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start flex-1">
        {/* LEFT/MAIN ARENA (8 cols) */}
        <div className="min-w-0 lg:col-span-8 flex flex-col gap-4">
          {/* 4 Lifelines Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              disabled={screen !== 'PLAYING' || lifelines.fiftyFiftyUsed}
              onClick={handleFiftyFifty}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition ${
                lifelines.fiftyFiftyUsed
                  ? 'bg-slate-950/60 border-slate-800 text-slate-600 line-through cursor-not-allowed'
                  : 'bg-[#0e1c3f] hover:bg-[#16295a] border-sky-400/60 text-sky-200 cursor-pointer'
              }`}
            >
              <span>50 : 50</span>
            </button>

            <button
              type="button"
              disabled={screen !== 'PLAYING' || lifelines.audienceUsed}
              onClick={handleAudiencePoll}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition ${
                lifelines.audienceUsed
                  ? 'bg-slate-950/60 border-slate-800 text-slate-600 line-through cursor-not-allowed'
                  : 'bg-[#0e1c3f] hover:bg-[#16295a] border-emerald-400/60 text-emerald-200 cursor-pointer'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Class Poll' : 'Sondaj'}</span>
            </button>

            <button
              type="button"
              disabled={screen !== 'PLAYING' || lifelines.arkyUsed}
              onClick={handleArkyHint}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition ${
                lifelines.arkyUsed
                  ? 'bg-slate-950/60 border-slate-800 text-slate-600 line-through cursor-not-allowed'
                  : 'bg-[#0e1c3f] hover:bg-[#16295a] border-amber-400/60 text-amber-200 cursor-pointer'
              }`}
            >
              <Bot className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Ask Arky AI' : 'Indiciu Arky'}</span>
            </button>

            <button
              type="button"
              disabled={screen !== 'PLAYING' || lifelines.swapUsed}
              onClick={handleSwapQuestion}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition ${
                lifelines.swapUsed
                  ? 'bg-slate-950/60 border-slate-800 text-slate-600 line-through cursor-not-allowed'
                  : 'bg-[#0e1c3f] hover:bg-[#16295a] border-purple-400/60 text-purple-200 cursor-pointer'
              }`}
            >
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Swap Q' : 'Schimbă'}</span>
            </button>
          </div>

          {/* Lifeline Helpers Output */}
          {audiencePoll && (
            <div className="rounded-2xl bg-[#091733] border border-emerald-400/40 p-3.5">
              <div className="text-[11px] font-mono text-emerald-300 font-bold mb-2">
                📊 {isEn ? 'Simulated Classroom Audience Poll' : 'Rezultat Sondajul Clasei'}
              </div>
              <div className="grid grid-cols-4 gap-2 tabular-nums">
                {letters.map((ltr, i) => (
                  <div key={ltr} className="flex flex-col items-center gap-1">
                    <span className="text-xs font-black text-white">{audiencePoll[i]}%</span>
                    <div className="w-full h-14 bg-slate-950 rounded-lg flex items-end p-1 border border-slate-800">
                      <div
                        className="w-full bg-gradient-to-t from-emerald-500 to-cyan-400 rounded transition-all duration-500"
                        style={{ height: `${Math.max(8, audiencePoll[i])}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-300">{ltr}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showArkyHint && (
            <div className="rounded-2xl bg-[#131c3d] border border-amber-400/50 p-3.5 text-xs text-amber-100 flex items-start gap-2.5">
              <Bot className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-black text-amber-300">{isEn ? 'Arky Hint:' : 'Indiciu Arky:'} </span>
                <span>{isEn ? activeQuestion.base.arkyHintEn : activeQuestion.base.arkyHintRo}</span>
              </div>
            </div>
          )}

          {/* Hero Question Stage */}
          <div className="relative rounded-2xl bg-gradient-to-b from-[#10214a] to-[#08122b] border-2 border-amber-400/55 p-5 sm:p-7 shadow-[0_0_30px_rgba(245,158,11,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-3">
              <span className="text-sky-300 font-bold">
                {currentCat?.icon} {isEn ? currentCat?.nameEn : currentCat?.nameRo} ·{' '}
                {activeQuestion.base.tier === 1
                  ? isEn ? 'TIER 1 BASIC' : 'NIVEL 1 BAZĂ'
                  : activeQuestion.base.tier === 2
                    ? isEn ? 'TIER 2 INTERMEDIATE' : 'NIVEL 2 MEDIU'
                    : isEn ? 'TIER 3 EXPERT' : 'NIVEL 3 EXPERT'}
              </span>
              <span className="text-amber-300 font-bold tabular-nums">
                {isEn ? `Playing for ${activeTierDef.prize.toLocaleString()} BC` : `Miza: ${activeTierDef.prize.toLocaleString()} ByteCoins`}
              </span>
            </div>

            <h2 className="text-lg sm:text-2xl font-black text-white font-heading leading-snug">
              {renderInlineText(isEn ? activeQuestion.base.questionEn : activeQuestion.base.questionRo)}
            </h2>
          </div>

          {/* 4 Options Grid (A, B, C, D) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {optionsList.map((optText, idx) => {
              const isEliminated = eliminatedOptions.includes(idx);
              const isSelected = selectedOption === idx;
              const isTrueOption = idx === activeQuestion.correctIndex;

              let btnClasses =
                'bg-[#0a1533] hover:bg-[#11224d] border-sky-500/45 hover:border-amber-400 text-slate-100 cursor-pointer';
              if (isEliminated) {
                btnClasses = 'bg-slate-950/50 border-slate-800/60 text-slate-600 opacity-30 pointer-events-none';
              } else if (screen === 'LOCKED_REVEAL' && isSelected) {
                btnClasses = 'bg-amber-500/25 border-amber-400 text-amber-100 shadow-lg shadow-amber-500/25';
              } else if (isRevealed) {
                if (isTrueOption) {
                  btnClasses = 'bg-emerald-500/20 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-500/20';
                } else if (isSelected && !isTrueOption) {
                  btnClasses = 'bg-rose-500/20 border-rose-400 text-rose-100';
                } else {
                  btnClasses = 'bg-slate-950/70 border-slate-800 text-slate-400 opacity-65';
                }
              }

              return (
                <button
                  key={letters[idx]}
                  type="button"
                  disabled={screen !== 'PLAYING' || isEliminated}
                  onClick={() => handleSelectOption(idx)}
                  className={`min-h-[64px] rounded-2xl border-2 px-4 py-3 text-left flex items-center gap-3 transition-all duration-200 ${btnClasses}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-black text-sm shrink-0 border ${
                      isRevealed && isTrueOption
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : isRevealed && isSelected && !isTrueOption
                          ? 'bg-rose-500 text-white border-rose-300'
                          : screen === 'LOCKED_REVEAL' && isSelected
                            ? 'bg-amber-400 text-slate-950 border-amber-200'
                            : 'bg-slate-950 text-amber-300 border-amber-400/50'
                    }`}
                  >
                    {letters[idx]}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold leading-snug flex-1">{optText}</span>
                  {isRevealed && isTrueOption && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  {isRevealed && isSelected && !isTrueOption && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* BOTTOM COUNTDOWN TIMER BAR (explicitly requested!) */}
          <div className="rounded-2xl bg-[#071024] border border-slate-800 p-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                <Clock className={`w-4 h-4 ${timerRatio <= 0.25 ? 'text-rose-400' : 'text-sky-400'}`} />
                <span>
                  {screen === 'EXPLANATION'
                    ? isEn ? 'Timer Paused — Read Explanation' : 'Timp Oprit — Citește Explicația'
                    : screen === 'LOCKED_REVEAL'
                      ? isEn ? 'Locking in your final answer...' : 'Verificăm răspunsul final...'
                      : isEn ? 'Time Remaining' : 'Timp Rămas pentru Răspuns'}
                </span>
              </span>
              <span
                className={`font-black text-sm ${
                  timerRatio <= 0.25 ? 'text-rose-400' : timerRatio <= 0.5 ? 'text-amber-300' : 'text-cyan-300'
                }`}
              >
                {timeLeft.toFixed(1)}s
              </span>
            </div>

            <div className="w-full h-3.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${timerUrgencyColor} transition-all duration-100`}
                style={{ width: `${Math.max(0, timerRatio * 100)}%` }}
              />
            </div>
          </div>

          {/* IMMEDIATE POST-ANSWER EXPLANATION CARD (Shown on BOTH Correct AND Wrong / Timeout!) */}
          {isRevealed && (
            <div
              className={`rounded-2xl border-2 p-5 shadow-2xl flex flex-col gap-3 ${
                wasCorrect
                  ? 'bg-gradient-to-br from-emerald-950/70 to-[#09152b] border-emerald-400/70'
                  : 'bg-gradient-to-br from-rose-950/70 to-[#09152b] border-rose-400/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-base font-black font-heading">
                  {wasCorrect ? (
                    <>
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                      <span className="text-emerald-200">
                        {isEn
                          ? `Correct! Secured ${activeTierDef.prize.toLocaleString()} ByteCoins`
                          : `Răspuns Corect! +${activeTierDef.prize.toLocaleString()} ByteCoins`}
                      </span>
                    </>
                  ) : timedOut ? (
                    <>
                      <Clock className="w-6 h-6 text-rose-400 shrink-0" />
                      <span className="text-rose-200">
                        {isEn
                          ? `Time Expired! Safe Prize: ${safeGuaranteed.toLocaleString()} BC`
                          : `Timpul a expirat! Rămâi cu pragul sigur: ${safeGuaranteed.toLocaleString()} BC`}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-6 h-6 text-rose-400 shrink-0" />
                      <span className="text-rose-200">
                        {isEn
                          ? `Incorrect! Safe Prize: ${safeGuaranteed.toLocaleString()} BC`
                          : `Răspuns Greșit! Rămâi cu pragul sigur: ${safeGuaranteed.toLocaleString()} BC`}
                      </span>
                    </>
                  )}
                </div>
                <span className="text-[11px] font-mono text-sky-300 font-bold">
                  ✓ {isEn ? 'Saved to Encyclopedia' : 'Salvat în Enciclopedie'}
                </span>
              </div>

              {!wasCorrect && (
                <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/40 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-100">
                  <strong className="text-emerald-300">{isEn ? 'Correct Answer:' : 'Răspunsul Corect era:'}</strong>{' '}
                  {letters[activeQuestion.correctIndex]} — {optionsList[activeQuestion.correctIndex]}
                </div>
              )}

              <div className="space-y-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <p>
                  <strong className="text-amber-300">{isEn ? 'Explained Simply:' : 'Explicat simplu:'}</strong>{' '}
                  {renderInlineText(isEn ? activeQuestion.simpleAnswerEn : activeQuestion.simpleAnswerRo)}
                </p>
                <p className="text-sky-200/95">
                  <HelpCircle className="w-3.5 h-3.5 inline mr-1.5 text-sky-400" />
                  {renderInlineText(isEn ? activeQuestion.realExampleEn : activeQuestion.realExampleRo)}
                </p>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleContinueAfterExplanation}
                  className={`min-h-[44px] px-5 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 cursor-pointer shadow-lg ${
                    wasCorrect
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                      : 'bg-rose-500 hover:bg-rose-400 text-white'
                  }`}
                >
                  <span>
                    {!wasCorrect
                      ? isEn ? 'View Final Summary' : 'Vezi Rezultatul Final'
                      : questionIdx + 1 >= deck.length
                        ? isEn ? 'Claim Grand Prize!' : 'Încasează Marele Premiu!'
                        : isEn ? 'Next Question' : 'Întrebarea Următoare'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: 15-STEP ASCENDING PRIZE LADDER */}
        <div
          className={`min-w-0 lg:col-span-4 rounded-2xl bg-[#08122b] border border-amber-400/35 p-3.5 ${
            showMobileLadder ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono text-amber-300 font-bold mb-2.5 px-1">
            <span>{isEn ? 'PRIZE LADDER' : 'SCARA PREMIILOR'}</span>
            <span>{isEn ? 'SAFE HAVENS ★' : 'PRAGURI SIGURE ★'}</span>
          </div>

          <div className="flex flex-col-reverse gap-1 tabular-nums">
            {MILLIONAIRE_TIERS.slice(0, deck.length).map((t, idx) => {
              const isCurrent = idx === questionIdx;
              const isPassed = idx < questionIdx;
              return (
                <div
                  key={t.tier}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between border transition ${
                    isCurrent
                      ? 'bg-amber-500 text-slate-950 border-amber-300 font-black shadow-md'
                      : isPassed
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-bold'
                        : t.isSafe
                          ? 'bg-slate-900/90 text-amber-200 border-amber-400/35 font-bold'
                          : 'bg-slate-950/50 text-slate-400 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-5 text-right opacity-75">{t.tier}</span>
                    {t.isSafe && <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                  </span>
                  <span>{t.prize.toLocaleString()} BC</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
