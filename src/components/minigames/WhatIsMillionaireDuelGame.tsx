import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  Swords,
  Zap,
  Shield,
  Volume2,
  VolumeX,
  Trophy,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Clock,
  Flame,
  CheckCircle2,
  XCircle,
  Sparkles,
  BookOpen,
  Shuffle,
  EyeOff,
  Crown,
  Pause,
  Play,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { renderInlineText } from '../../utils/renderInlineText';
import {
  WHAT_IS_QUESTIONS,
  WhatIsQuestion,
  PreparedMillionaireQuestion,
  prepareQuestionOptions,
} from '../../data/whatIsMillionaireData';
import {
  DuelRoomData,
  MillionaireDuelAttackType,
  MillionaireDuelSyncEvent,
  sendMillionaireDuelEvent,
  updateDuelProgress,
} from '../../lib/duelService';
import { recordStudentDuelResult } from '../../lib/studentAuthService';
import { forceScrollToTop } from '../../utils/scrollHelper';
import duelMillionaireBanner from '../../assets/images/duel_millionaire_banner_1797542008464.jpg';

interface WhatIsMillionaireDuelGameProps {
  roomData?: DuelRoomData | null;
  isHost?: boolean;
  studentName?: string;
  studentAvatar?: string;
  onFinish?: (score: number, won: boolean) => void;
  onBack?: () => void;
}

type DuelRoundPhase = 'PLAYING' | 'LOCKED_REVEAL' | 'ROUND_EXPLANATION' | 'GAME_OVER';

interface RoundRecapItem {
  question: WhatIsQuestion;
  myCorrect: boolean;
  myPoints: number;
  myTimeSec: number;
  firstStrike: boolean;
  timedOut: boolean;
}

const TOTAL_ROUNDS = 12;
const BASE_ROUND_SECONDS = 15;
const TIME_SQUEEZE_PENALTY = 4;

const SABOTAGE_CARDS: Array<{
  type: MillionaireDuelAttackType;
  cost: number;
  nameRo: string;
  nameEn: string;
  descRo: string;
  descEn: string;
  btnClass: string;
  icon: React.ReactNode;
}> = [
  {
    type: 'time_squeeze',
    cost: 1,
    nameRo: 'Blitz Clock (-4s)',
    nameEn: 'Blitz Clock (-4s)',
    descRo: 'Taie 4 secunde din cronometrul rivalului la următoarea rundă',
    descEn: 'Cuts 4 seconds from rival countdown on next question',
    btnClass: 'from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 border-amber-400/50',
    icon: <Clock className="w-4 h-4 shrink-0" />,
  },
  {
    type: 'blur_shield',
    cost: 1,
    nameRo: 'Static Blur',
    nameEn: 'Static Blur',
    descRo: 'Bruiază variantele A–D ale rivalului până apasă Decriptare',
    descEn: 'Scrambles rival A–D screen with static until cleared',
    btnClass: 'from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 border-fuchsia-400/50',
    icon: <EyeOff className="w-4 h-4 shrink-0" />,
  },
  {
    type: 'scramble_opts',
    cost: 1,
    nameRo: 'Mix A–D',
    nameEn: 'Scramble A–D',
    descRo: 'Amestecă din nou ordinea literelor A/B/C/D la rival',
    descEn: 'Re-shuffles rival option positions dynamically',
    btnClass: 'from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border-cyan-400/50',
    icon: <Shuffle className="w-4 h-4 shrink-0" />,
  },
];

function buildSharedDeck(questionIds?: string[]): PreparedMillionaireQuestion[] {
  if (questionIds && questionIds.length > 0) {
    const byId = new Map(WHAT_IS_QUESTIONS.map((q) => [q.id, q]));
    const matched = questionIds
      .map((id) => byId.get(id))
      .filter((q): q is WhatIsQuestion => Boolean(q));
    if (matched.length >= TOTAL_ROUNDS) {
      return matched.slice(0, TOTAL_ROUNDS).map(prepareQuestionOptions);
    }
  }
  const pickTier = (tier: 1 | 2 | 3, count: number) =>
    [...WHAT_IS_QUESTIONS.filter((q) => q.tier === tier)]
      .sort(() => Math.random() - 0.5)
      .slice(0, count);
  return [...pickTier(1, 4), ...pickTier(2, 4), ...pickTier(3, 4)].map(prepareQuestionOptions);
}

export const WhatIsMillionaireDuelGame: React.FC<WhatIsMillionaireDuelGameProps> = ({
  roomData,
  isHost = true,
  studentName = 'Campion TIC',
  studentAvatar = '⚡',
  onFinish,
  onBack,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const isLivePvP = Boolean(
    roomData &&
      roomData.guest &&
      roomData.guest.id !== 'practice_bot'
  );

  const opponentName = isLivePvP
    ? (isHost ? roomData?.guest?.name : roomData?.host?.name) || (isEn ? 'Rival Challenger' : 'Adversar TIC')
    : 'Cyber-Bot Milionar';
  const opponentAvatar = isLivePvP
    ? (isHost ? roomData?.guest?.avatar : roomData?.host?.avatar) || '🧠'
    : '🤖';

  const [deckSeed, setDeckSeed] = useState(0);
  const deck = useMemo(
    () => buildSharedDeck(roomData?.millionaireDuelQuestionIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roomData?.roomCode, roomData?.millionaireDuelQuestionIds?.join(','), deckSeed]
  );

  const [phase, setPhase] = useState<DuelRoundPhase>('PLAYING');
  const [roundIdx, setRoundIdx] = useState(0);
  const [shuffledActive, setShuffledActive] = useState<PreparedMillionaireQuestion | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(BASE_ROUND_SECONDS);
  const [maxRoundSeconds, setMaxRoundSeconds] = useState<number>(BASE_ROUND_SECONDS);

  // Scores & Streaks
  const [myScore, setMyScore] = useState(0);
  const [oppScore, setOppScore] = useState(0);
  const [oppRoundIdx, setOppRoundIdx] = useState(0);
  const [myStreak, setMyStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [myCorrectCount, setMyCorrectCount] = useState(0);
  const [firstStrikeCount, setFirstStrikeCount] = useState(0);

  // Lifelines & Tactical Charges
  const [charges, setCharges] = useState(1);
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState(false);
  const [shieldAvailable, setShieldAvailable] = useState(true);
  const [shieldActiveUntilRoundEnd, setShieldActiveUntilRoundEnd] = useState(false);
  const [eliminatedOpts, setEliminatedOpts] = useState<number[]>([]);

  // Active Incoming Sabotages
  const [pendingTimeSqueeze, setPendingTimeSqueeze] = useState(false);
  const [blurActive, setBlurActive] = useState(false);
  const [blurDecryptClicks, setBlurDecryptClicks] = useState(0);
  const [bannerAlert, setBannerAlert] = useState<string | null>(null);

  // Round Selection & Outcome State
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [lastRoundFeedback, setLastRoundFeedback] = useState<{
    isCorrect: boolean;
    points: number;
    firstStrike: boolean;
    elapsedSec: number;
  } | null>(null);
  const [autoAdvancePaused, setAutoAdvancePaused] = useState(false);
  const [autoAdvanceLeft, setAutoAdvanceLeft] = useState(4.0);
  const [recap, setRecap] = useState<RoundRecapItem[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bannerFailed, setBannerFailed] = useState(false);

  const activeQuestion = shuffledActive || deck[roundIdx];

  // Refs for real-time sync & bot timing
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sentEventsRef = useRef<MillionaireDuelSyncEvent[]>([]);
  const processedRemoteIdsRef = useRef<Set<string>>(new Set());
  const remoteRoundSolvesRef = useRef<Map<number, { correct: boolean; elapsedMs: number; at: number }>>(new Map());
  const questionStartRef = useRef<number>(Date.now());
  const lastWholeSecRef = useRef<number>(BASE_ROUND_SECONDS);
  const finishedRef = useRef<boolean>(false);
  const myScoreRef = useRef(0);
  const oppScoreRef = useRef(0);
  const revealTimerRef = useRef<number | null>(null);
  const alertTimerRef = useRef<number | null>(null);
  const chimeTimerRef = useRef<number | null>(null);
  const fanfareTimersRef = useRef<number[]>([]);

  useEffect(() => {
    forceScrollToTop();
  }, []);

  useEffect(() => {
    myScoreRef.current = myScore;
  }, [myScore]);

  useEffect(() => {
    oppScoreRef.current = oppScore;
  }, [oppScore]);

  // Web Audio Sound Synthesizer
  const playTone = useCallback(
    (freq: number, dur = 0.09, type: OscillatorType = 'triangle', vol = 0.08, endFreq?: number) => {
      if (!soundEnabled) return;
      try {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(55, endFreq), ctx.currentTime + dur);
        gain.gain.setValueAtTime(vol, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur);
      } catch {}
    },
    [soundEnabled]
  );

  useEffect(() => {
    return () => {
      if (revealTimerRef.current !== null) window.clearTimeout(revealTimerRef.current);
      if (alertTimerRef.current !== null) window.clearTimeout(alertTimerRef.current);
      if (chimeTimerRef.current !== null) window.clearTimeout(chimeTimerRef.current);
      fanfareTimersRef.current.forEach((id) => window.clearTimeout(id));
      fanfareTimersRef.current = [];
    };
  }, []);

  const playVictoryFanfare = useCallback(() => {
    fanfareTimersRef.current.forEach((id) => window.clearTimeout(id));
    fanfareTimersRef.current = [523.25, 659.25, 783.99, 1046.5].map((f, idx) =>
      window.setTimeout(() => playTone(f, 0.16, 'triangle', 0.09), idx * 95)
    );
  }, [playTone]);

  const showAlert = useCallback((msg: string) => {
    setBannerAlert(msg);
    if (alertTimerRef.current !== null) window.clearTimeout(alertTimerRef.current);
    alertTimerRef.current = window.setTimeout(() => {
      setBannerAlert((prev) => (prev === msg ? null : prev));
      alertTimerRef.current = null;
    }, 2600);
  }, []);

  // Initialize each round
  const setupRound = useCallback(
    (idx: number, applySqueeze: boolean) => {
      const q = deck[idx];
      if (!q) return;
      const roundSec = applySqueeze ? Math.max(8, BASE_ROUND_SECONDS - TIME_SQUEEZE_PENALTY) : BASE_ROUND_SECONDS;
      setShuffledActive(q);
      setEliminatedOpts([]);
      setSelectedOpt(null);
      setTimedOut(false);
      setBlurActive(false);
      setBlurDecryptClicks(0);
      setShieldActiveUntilRoundEnd(false);
      setLastRoundFeedback(null);
      setAutoAdvancePaused(false);
      setAutoAdvanceLeft(4.0);
      setMaxRoundSeconds(roundSec);
      setTimeLeft(roundSec);
      lastWholeSecRef.current = roundSec;
      questionStartRef.current = Date.now();
      setPhase('PLAYING');
      if (applySqueeze) {
        setPendingTimeSqueeze(false);
        showAlert(isEn ? '⚡ Rival Blitz Clock active! -4s this round!' : '⚡ Sabotaj Blitz Clock activ! -4s runda asta!');
      }
    },
    [deck, isEn, showAlert]
  );

  // Sync live Firestore opponent score & incoming events
  useEffect(() => {
    if (!isLivePvP || !roomData) return;

    const remotePlayer = isHost ? roomData.guest : roomData.host;
    if (remotePlayer) {
      setOppScore((prev) => Math.max(prev, remotePlayer.score || 0));
      setOppRoundIdx((prev) => Math.max(prev, remotePlayer.currentQuestionIndex || 0));
    }

    const incomingEvents = (isHost ? roomData.guestMillionaireEvents : roomData.hostMillionaireEvents) || [];
    for (const ev of incomingEvents) {
      if (processedRemoteIdsRef.current.has(ev.id)) continue;
      processedRemoteIdsRef.current.add(ev.id);

      if (ev.kind === 'round_solved' && typeof ev.questionIndex === 'number') {
        remoteRoundSolvesRef.current.set(ev.questionIndex, {
          correct: Boolean(ev.correct),
          elapsedMs: ev.elapsedMs ?? 99999,
          at: ev.createdAt,
        });
        setOppRoundIdx((prev) => Math.max(prev, (ev.questionIndex ?? 0) + 1));
      } else if (ev.kind === 'time_squeeze') {
        if (shieldActiveUntilRoundEnd) {
          showAlert(isEn ? '🛡️ Shield blocked Blitz Clock!' : '🛡️ Scutul a blocat Blitz Clock!');
        } else {
          setPendingTimeSqueeze(true);
          playTone(260, 0.14, 'sawtooth', 0.08, 170);
          showAlert(isEn ? '⚠️ Rival queued Blitz Clock (-4s next round)!' : '⚠️ Rivalul a trimis Blitz Clock (-4s runda următoare)!');
        }
      } else if (ev.kind === 'blur_shield') {
        if (shieldActiveUntilRoundEnd) {
          showAlert(isEn ? '🛡️ Shield blocked Static Blur!' : '🛡️ Scutul a blocat Static Blur!');
        } else {
          setBlurActive(true);
          setBlurDecryptClicks(2);
          playTone(220, 0.16, 'square', 0.07, 150);
          showAlert(isEn ? '🌫️ Static Blur! Tap Decrypt 2x to clear options!' : '🌫️ Static Blur! Apasă Decriptare 2x pentru a curăța!');
        }
      } else if (ev.kind === 'scramble_opts') {
        if (shieldActiveUntilRoundEnd) {
          showAlert(isEn ? '🛡️ Shield blocked Mix A–D!' : '🛡️ Scutul a blocat Mix A–D!');
        } else if (phase === 'PLAYING' && activeQuestion) {
          setShuffledActive(prepareQuestionOptions(activeQuestion.base));
          setEliminatedOpts([]);
          playTone(340, 0.12, 'triangle', 0.08, 520);
          showAlert(isEn ? '🔄 Rival scrambled A–D positions!' : '🔄 Rivalul a amestecat literele A–D!');
        }
      }
    }
  }, [activeQuestion, isHost, isLivePvP, isEn, phase, playTone, roomData, shieldActiveUntilRoundEnd, showAlert]);

  // Adaptive Cyber-Bot Simulation (when practicing solo vs Cyber-Bot)
  useEffect(() => {
    if (isLivePvP || phase === 'GAME_OVER') return;

    const botQuestionIdx = oppRoundIdx;
    if (botQuestionIdx >= TOTAL_ROUNDS) return;

    const q = deck[botQuestionIdx]?.base;
    const tier = q?.tier || 1;
    const botDelayMs = tier === 1 ? 3800 + Math.random() * 2800 : tier === 2 ? 4600 + Math.random() * 3400 : 5400 + Math.random() * 4000;
    const botAccuracy = tier === 1 ? 0.85 : tier === 2 ? 0.74 : 0.62;

    const timer = window.setTimeout(() => {
      const botRight = Math.random() < botAccuracy;
      remoteRoundSolvesRef.current.set(botQuestionIdx, {
        correct: botRight,
        elapsedMs: botDelayMs,
        at: Date.now(),
      });

      if (botRight) {
        const base = tier === 1 ? 100 : tier === 2 ? 180 : 280;
        const speedPts = Math.max(20, Math.round((1 - botDelayMs / 15000) * 110));
        setOppScore((prev) => prev + base + speedPts);

        // Bot occasionally fires a realistic sabotage if trailing or mid-match
        if (botQuestionIdx >= 2 && Math.random() < 0.28) {
          if (shieldActiveUntilRoundEnd) {
            showAlert(isEn ? '🛡️ Shield deflected Cyber-Bot sabotage!' : '🛡️ Scutul a blocat sabotajul Cyber-Bot!');
          } else {
            const pick = Math.random();
            if (pick < 0.45) {
              setBlurActive(true);
              setBlurDecryptClicks(2);
              playTone(230, 0.14, 'square', 0.07, 160);
              showAlert(isEn ? '🤖 Cyber-Bot fired Static Blur! Tap Decrypt 2x!' : '🤖 Cyber-Bot a lansat Static Blur! Apasă Decriptare 2x!');
            } else {
              setPendingTimeSqueeze(true);
              showAlert(isEn ? '🤖 Cyber-Bot queued Blitz Clock (-4s next round)!' : '🤖 Cyber-Bot a pregătit Blitz Clock (-4s runda viitoare)!');
            }
          }
        }
      }
      setOppRoundIdx((prev) => Math.min(TOTAL_ROUNDS, prev + 1));
    }, botDelayMs);

    return () => window.clearTimeout(timer);
  }, [deck, isEn, isLivePvP, oppRoundIdx, phase, playTone, shieldActiveUntilRoundEnd, showAlert]);

  const finishMatch = useCallback(
    (finalMyScore: number, finalMyCorrect: number, finalBestStreak: number) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setPhase('GAME_OVER');

      const finalOpp = oppScoreRef.current;
      const won = finalMyScore >= finalOpp;

      if (won) {
        playVictoryFanfare();
        try {
          confetti({ particleCount: 95, spread: 72, origin: { y: 0.62 } });
        } catch {}
      } else {
        playTone(220, 0.22, 'sawtooth', 0.08, 130);
      }

      const awardXP = Math.min(
        1000,
        (won ? 480 : 180) + Math.round(finalMyScore / 10) + finalMyCorrect * 15 + finalBestStreak * 15
      );
      recordStudentDuelResult(won, 'what_is_millionaire_duel', awardXP);

      if (roomData?.roomCode) {
        const oppPlayer = isHost ? roomData.guest : roomData.host;
        const oppFinished = !isLivePvP || Boolean(oppPlayer?.finishedAt || (oppPlayer?.progress ?? 0) >= 100);
        const myId = isHost ? roomData.host.id : roomData.guest?.id;
        const oppId = isHost ? roomData.guest?.id : roomData.host.id;

        if (oppFinished) {
          const finalRemoteScore = isLivePvP ? Math.max(finalOpp, oppPlayer?.score || 0) : finalOpp;
          const pvpWon = finalMyScore >= finalRemoteScore;
          const winnerId = pvpWon ? myId : oppId;
          const winnerName = pvpWon ? studentName : opponentName;

          updateDuelProgress(
            roomData.roomCode,
            isHost,
            {
              progress: 100,
              score: finalMyScore,
              currentQuestionIndex: TOTAL_ROUNDS,
              finishedAt: Date.now(),
            },
            winnerId || (pvpWon ? 'host' : 'guest'),
            winnerName
          );
        } else {
          updateDuelProgress(roomData.roomCode, isHost, {
            progress: 100,
            score: finalMyScore,
            currentQuestionIndex: TOTAL_ROUNDS,
            finishedAt: Date.now(),
          });
        }
      }

      onFinish?.(finalMyScore, won);
    },
    [isHost, isLivePvP, onFinish, opponentName, playTone, playVictoryFanfare, roomData, studentName]
  );

  // Resolve player answer or timeout
  const resolveRound = useCallback(
    (chosenIdx: number | null, didTimeout: boolean) => {
      if (!activeQuestion || phase === 'ROUND_EXPLANATION' || phase === 'GAME_OVER') return;
      const elapsedMs = Math.max(400, Date.now() - questionStartRef.current);
      const elapsedSec = +(elapsedMs / 1000).toFixed(1);
      const isCorrect = !didTimeout && chosenIdx === activeQuestion.correctIndex;

      setTimedOut(didTimeout);

      const rivalSolve = remoteRoundSolvesRef.current.get(roundIdx);
      const isFirstStrike =
        isCorrect && (!rivalSolve || !rivalSolve.correct || elapsedMs <= rivalSolve.elapsedMs);

      let pointsEarned = 0;
      let nextStreak = 0;

      if (isCorrect) {
        nextStreak = myStreak + 1;
        const tierBase = activeQuestion.base.tier === 1 ? 100 : activeQuestion.base.tier === 2 ? 180 : 280;
        const speedRatio = Math.max(0, 1 - elapsedMs / (maxRoundSeconds * 1000));
        const speedBonus = Math.round(speedRatio * 120);
        const streakMult = nextStreak >= 4 ? 1.5 : nextStreak === 3 ? 1.35 : nextStreak === 2 ? 1.2 : 1.0;
        const firstBonus = isFirstStrike ? 50 : 0;
        pointsEarned = Math.round((tierBase + speedBonus) * streakMult) + firstBonus;

        setMyStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        setMyCorrectCount((c) => c + 1);

        if (isFirstStrike) {
          setFirstStrikeCount((f) => f + 1);
        }
        if (nextStreak % 2 === 0 || elapsedSec <= 4.0) {
          setCharges((c) => Math.min(3, c + 1));
        }

        playTone(580, 0.08, 'triangle', 0.09);
        if (chimeTimerRef.current !== null) window.clearTimeout(chimeTimerRef.current);
        chimeTimerRef.current = window.setTimeout(() => {
          playTone(880, 0.14, 'triangle', 0.09);
          chimeTimerRef.current = null;
        }, 70);
      } else {
        setMyStreak(0);
        playTone(170, 0.24, 'sawtooth', 0.09, 105);
      }

      const nextTotalScore = myScore + pointsEarned;
      setMyScore(nextTotalScore);
      setLastRoundFeedback({
        isCorrect,
        points: pointsEarned,
        firstStrike: isFirstStrike,
        elapsedSec,
      });

      setRecap((prev) => [
        ...prev,
        {
          question: activeQuestion.base,
          myCorrect: isCorrect,
          myPoints: pointsEarned,
          myTimeSec: elapsedSec,
          firstStrike: isFirstStrike,
          timedOut: didTimeout,
        },
      ]);

      // Sync progress + round solve event in Firestore
      if (roomData?.roomCode) {
        const nextProg = Math.min(99, Math.round(((roundIdx + 1) / TOTAL_ROUNDS) * 100));
        updateDuelProgress(roomData.roomCode, isHost, {
          progress: nextProg,
          score: nextTotalScore,
          currentQuestionIndex: roundIdx + 1,
        });

        const ev: MillionaireDuelSyncEvent = {
          id: `rs_${roundIdx}_${Date.now()}`,
          kind: 'round_solved',
          questionIndex: roundIdx,
          correct: isCorrect,
          elapsedMs,
          pointsEarned,
          createdAt: Date.now(),
        };
        sentEventsRef.current = [...sentEventsRef.current.slice(-24), ev];
        void sendMillionaireDuelEvent(roomData.roomCode, isHost, sentEventsRef.current);
      }

      setPhase('ROUND_EXPLANATION');
      setAutoAdvanceLeft(4.2);
      setAutoAdvancePaused(false);
    },
    [activeQuestion, isHost, maxRoundSeconds, myScore, myStreak, phase, playTone, roomData, roundIdx]
  );

  // Trigger Option Lock-In
  const handleSelectOption = useCallback(
    (idx: number) => {
      if (phase !== 'PLAYING' || eliminatedOpts.includes(idx) || blurActive) return;
      setSelectedOpt(idx);
      setPhase('LOCKED_REVEAL');
      playTone(320, 0.08, 'sine', 0.08, 460);

      if (revealTimerRef.current !== null) window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = window.setTimeout(() => {
        revealTimerRef.current = null;
        resolveRound(idx, false);
      }, 360);
    },
    [blurActive, eliminatedOpts, phase, playTone, resolveRound]
  );

  // Countdown tick during PLAYING
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, +(prev - 0.1).toFixed(1));
        const whole = Math.ceil(next);
        if (whole !== lastWholeSecRef.current && whole > 0 && whole <= 4) {
          lastWholeSecRef.current = whole;
          playTone(760, 0.04, 'sine', 0.05);
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, playTone]);

  // Separate effect to trigger timeout cleanly outside state updater
  useEffect(() => {
    if (phase !== 'PLAYING' || timeLeft > 0) return;
    resolveRound(null, true);
  }, [phase, timeLeft, resolveRound]);

  const handleAdvanceRound = useCallback(() => {
    if (phase !== 'ROUND_EXPLANATION') return;
    const nextIdx = roundIdx + 1;
    if (nextIdx >= TOTAL_ROUNDS) {
      finishMatch(myScore, myCorrectCount, bestStreak);
    } else {
      setRoundIdx(nextIdx);
      setupRound(nextIdx, pendingTimeSqueeze);
    }
  }, [bestStreak, finishMatch, myCorrectCount, myScore, pendingTimeSqueeze, phase, roundIdx, setupRound]);

  // Smooth auto-advance timer on explanation card (can pause anytime to read!)
  useEffect(() => {
    if (phase !== 'ROUND_EXPLANATION' || autoAdvancePaused) return;
    const timer = window.setInterval(() => {
      setAutoAdvanceLeft((prev) => Math.max(0, +(prev - 0.1).toFixed(1)));
    }, 100);
    return () => window.clearInterval(timer);
  }, [autoAdvancePaused, phase]);

  // Separate effect to advance cleanly outside state updater
  useEffect(() => {
    if (phase !== 'ROUND_EXPLANATION' || autoAdvancePaused || autoAdvanceLeft > 0) return;
    handleAdvanceRound();
  }, [autoAdvanceLeft, autoAdvancePaused, handleAdvanceRound, phase]);

  // Keyboard shortcuts (A/B/C/D, 1/2/3/4, Space/Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (phase === 'PLAYING' && !blurActive) {
        if (k === 'a' || k === '1') handleSelectOption(0);
        else if (k === 'b' || k === '2') handleSelectOption(1);
        else if (k === 'c' || k === '3') handleSelectOption(2);
        else if (k === 'd' || k === '4') handleSelectOption(3);
      } else if (phase === 'ROUND_EXPLANATION') {
        if (k === ' ' || k === 'enter') {
          e.preventDefault();
          handleAdvanceRound();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [blurActive, handleAdvanceRound, handleSelectOption, phase]);

  // Lifelines & Sabotage Dispatch
  const handleFiftyFifty = () => {
    if (phase !== 'PLAYING' || fiftyFiftyUsed || !activeQuestion) return;
    const wrongs = [0, 1, 2, 3].filter((i) => i !== activeQuestion.correctIndex);
    const picked = wrongs.sort(() => Math.random() - 0.5).slice(0, 2);
    setEliminatedOpts(picked);
    setFiftyFiftyUsed(true);
    playTone(620, 0.1, 'triangle', 0.08, 920);
  };

  const handleActivateShield = () => {
    if (phase !== 'PLAYING' || !shieldAvailable) return;
    setShieldAvailable(false);
    setShieldActiveUntilRoundEnd(true);
    setBlurActive(false);
    setBlurDecryptClicks(0);
    setPendingTimeSqueeze(false);
    playTone(540, 0.14, 'triangle', 0.09, 860);
    showAlert(isEn ? '🛡️ Anti-Sabotage Shield active this round!' : '🛡️ Scut Anti-Sabotaj activat în această rundă!');
  };

  const handleFireSabotage = (type: MillionaireDuelAttackType) => {
    const card = SABOTAGE_CARDS.find((c) => c.type === type);
    if (!card || charges < card.cost || phase === 'GAME_OVER') return;
    setCharges((c) => c - card.cost);
    playTone(460, 0.08, 'square', 0.08, 880);

    if (roomData?.roomCode && isLivePvP) {
      const ev: MillionaireDuelSyncEvent = {
        id: `sab_${type}_${Date.now()}`,
        kind: type,
        questionIndex: roundIdx,
        createdAt: Date.now(),
      };
      sentEventsRef.current = [...sentEventsRef.current.slice(-24), ev];
      void sendMillionaireDuelEvent(roomData.roomCode, isHost, sentEventsRef.current);
    } else {
      // Bot counter-impact: slows or penalizes Cyber-Bot score slightly realistically
      setOppScore((s) => Math.max(0, s - 65));
    }

    showAlert(
      isEn
        ? `⚡ Sent ${card.nameEn} to ${opponentName}!`
        : `⚡ Ai trimis ${card.nameRo} către ${opponentName}!`
    );
  };

  const handleDecryptTap = () => {
    if (!blurActive) return;
    playTone(500, 0.05, 'triangle', 0.07);
    if (blurDecryptClicks <= 1) {
      setBlurActive(false);
      setBlurDecryptClicks(0);
    } else {
      setBlurDecryptClicks((c) => c - 1);
    }
  };

  const handleRestartSolo = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    finishedRef.current = false;
    myScoreRef.current = 0;
    oppScoreRef.current = 0;
    remoteRoundSolvesRef.current.clear();
    processedRemoteIdsRef.current.clear();
    sentEventsRef.current = [];
    setDeckSeed((s) => s + 1);
    setRoundIdx(0);
    setShuffledActive(null);
    setEliminatedOpts([]);
    setSelectedOpt(null);
    setTimedOut(false);
    setBlurActive(false);
    setBlurDecryptClicks(0);
    setShieldActiveUntilRoundEnd(false);
    setLastRoundFeedback(null);
    setAutoAdvancePaused(false);
    setAutoAdvanceLeft(4.0);
    setMyScore(0);
    setOppScore(0);
    setOppRoundIdx(0);
    setMyStreak(0);
    setBestStreak(0);
    setMyCorrectCount(0);
    setFirstStrikeCount(0);
    setCharges(1);
    setFiftyFiftyUsed(false);
    setShieldAvailable(true);
    setPendingTimeSqueeze(false);
    setRecap([]);
    setPhase('PLAYING');
    setTimeLeft(BASE_ROUND_SECONDS);
    setMaxRoundSeconds(BASE_ROUND_SECONDS);
    lastWholeSecRef.current = BASE_ROUND_SECONDS;
    questionStartRef.current = Date.now();
  };

  // Tug-of-War meter percentage (50% neutral)
  const scoreDiff = myScore - oppScore;
  const tugPct = Math.max(12, Math.min(88, 50 + Math.round(scoreDiff / 22)));
  const timerRatio = Math.max(0, Math.min(1, timeLeft / Math.max(1, maxRoundSeconds)));
  const timerBarClass =
    timerRatio > 0.5
      ? 'from-cyan-400 via-sky-400 to-emerald-400'
      : timerRatio > 0.25
        ? 'from-amber-400 to-orange-500'
        : 'from-rose-500 to-red-600';

  const wonMatch = myScore >= oppScore;

  // =========================================================================
  // GAME OVER PODIUM
  // =========================================================================
  if (phase === 'GAME_OVER') {
    return (
      <div className="w-full min-w-0 overflow-x-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#071026] via-[#050a18] to-[#040712] border-2 border-amber-400/45 shadow-2xl p-2.5 sm:p-8 text-slate-100 space-y-5 sm:space-y-6">
        <div className="text-center space-y-3">
          <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center border-2 ${
            wonMatch
              ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_28px_rgba(245,158,11,0.35)]'
              : 'bg-slate-800 border-slate-600 text-slate-300'
          }`}>
            <Trophy className="w-8 h-8" />
          </div>
          <div className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
            {isEn ? '1v1 TV Showdown Finished · 12 Questions' : 'Duel 1v1 Finalizat · 12 Întrebări'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white font-heading text-balance">
            {wonMatch
              ? (isEn ? `Victory! You Outsmarted ${opponentName}` : `Victorie! L-ai învins pe ${opponentName}`)
              : (isEn ? `Close Battle! ${opponentName} Took the Lead` : `Luptă Strânsă! ${opponentName} a câștigat runda`)}
          </h2>
        </div>

        {/* VS Final Score Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className={`p-4 rounded-2xl border-2 ${wonMatch ? 'bg-emerald-950/35 border-emerald-400/60' : 'bg-slate-900/90 border-slate-800'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{studentAvatar}</span>
                <div>
                  <div className="text-sm font-black text-white">{studentName}</div>
                  <div className="text-[11px] font-mono text-slate-400">{isEn ? 'You' : 'Tu'}</div>
                </div>
              </div>
              {wonMatch && <Crown className="w-5 h-5 text-amber-400" />}
            </div>
            <div className="mt-3 flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-2xl font-black text-amber-300">{myScore.toLocaleString()} pts</span>
              <span className="text-xs text-emerald-300">{myCorrectCount}/{TOTAL_ROUNDS} · {firstStrikeCount}x ⚡</span>
            </div>
          </div>

          <div className={`p-4 rounded-2xl border-2 ${!wonMatch ? 'bg-rose-950/35 border-rose-400/60' : 'bg-slate-900/90 border-slate-800'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{opponentAvatar}</span>
                <div>
                  <div className="text-sm font-black text-white">{opponentName}</div>
                  <div className="text-[11px] font-mono text-slate-400">{isLivePvP ? (isEn ? 'Live Opponent' : 'Oponent Live') : 'Adaptive AI'}</div>
                </div>
              </div>
              {!wonMatch && <Crown className="w-5 h-5 text-amber-400" />}
            </div>
            <div className="mt-3 flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-2xl font-black text-sky-300">{oppScore.toLocaleString()} pts</span>
              <span className="text-xs text-slate-400">{isEn ? 'Max Streak:' : 'Serie max:'} {bestStreak}</span>
            </div>
          </div>
        </div>

        {/* Review All 12 Concepts Covered in This Match */}
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>{isEn ? 'Match Concept Review ("What Is X?")' : 'Recapitulare Concepte din Meci („Ce este X?”)'}</span>
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {myCorrectCount} / {TOTAL_ROUNDS} {isEn ? 'Correct' : 'Corecte'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
            {recap.map((item, idx) => (
              <div
                key={`${item.question.id}_${idx}`}
                className={`p-3 rounded-xl border text-left ${
                  item.myCorrect
                    ? 'bg-emerald-950/20 border-emerald-500/35'
                    : 'bg-rose-950/20 border-rose-500/35'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1">
                  <span className="text-white truncate">
                    {idx + 1}. {isEn ? item.question.termEn : item.question.termRo}
                  </span>
                  <span className={`font-mono tabular-nums shrink-0 ${item.myCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {item.myCorrect ? `+${item.myPoints}` : item.timedOut ? '0 (Timp)' : '0'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isEn ? item.question.simpleAnswerEn : item.question.simpleAnswerRo}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {!isLivePvP && (
            <button
              type="button"
              onClick={handleRestartSolo}
              className="min-h-[44px] px-5 sm:px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg text-center"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Play New 12-Question Rematch' : 'Revanșă cu 12 Întrebări Noi'}</span>
            </button>
          )}
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] px-5 sm:px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Back to Duel Arena' : 'Înapoi la Arena Dueluri'}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE 1V1 STAGE (PLAYING / LOCKED_REVEAL / ROUND_EXPLANATION)
  // =========================================================================
  const labels = ['A', 'B', 'C', 'D'] as const;

  return (
    <div className="w-full min-w-0 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#071026] via-[#050a18] to-[#040712] border-2 border-amber-400/40 shadow-2xl overflow-hidden text-slate-100 flex flex-col">
      {/* Studio Duel Arena Visual Header with Tug-of-War Meter */}
      <div className="relative overflow-hidden border-b border-slate-800">
        {!bannerFailed ? (
          <img
            src={duelMillionaireBanner}
            alt={isEn ? 'Milionarul TIC 1v1 Live TV Arena Stage' : 'Scena TV Duel 1v1 Milionarul TIC'}
            referrerPolicy="no-referrer"
            onError={() => setBannerFailed(true)}
            className="w-full h-36 sm:h-44 object-cover opacity-35"
          />
        ) : (
          <div className="w-full h-36 sm:h-44 bg-gradient-to-r from-indigo-950 via-slate-900 to-amber-950/60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071026] via-[#071026]/75 to-transparent" />

        <div className="absolute inset-0 p-3.5 sm:p-5 flex flex-col justify-between">
          {/* Top Utility Controls */}
          <div className="flex items-center justify-between gap-2">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
                <span>{isEn ? 'Exit Duel' : 'Ieși'}</span>
              </button>
            ) : (
              <div />
            )}

            <div className="text-xs font-mono font-bold text-amber-300 tabular-nums">
              {isEn ? `Round ${roundIdx + 1} / ${TOTAL_ROUNDS}` : `Întrebarea ${roundIdx + 1} / ${TOTAL_ROUNDS}`} · Tier {activeQuestion?.base.tier || 1}
            </div>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              className="w-9 h-9 rounded-xl bg-slate-950/80 border border-slate-700 hover:border-amber-400 flex items-center justify-center cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
            </button>
          </div>

          {/* 1v1 Head-to-Head Scoreboard + Tug-of-War Bar */}
          <div className="space-y-2">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
              {/* Me */}
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <span className="text-lg sm:text-2xl shrink-0">{studentAvatar}</span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-black text-white truncate">{studentName}</div>
                  <div className="text-[11px] sm:text-xs font-mono font-black text-cyan-300 tabular-nums truncate">
                    {myScore.toLocaleString()} pts{myStreak >= 2 ? ` · 🔥x${myStreak}` : ''}
                  </div>
                </div>
              </div>

              {/* Center VS */}
              <div className="text-center shrink-0">
                <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-lg bg-slate-950/90 border border-amber-400/50 text-[10px] sm:text-[11px] font-black text-amber-300 whitespace-nowrap">
                  <Swords className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>1v1</span>
                </span>
              </div>

              {/* Opponent */}
              <div className="flex items-center justify-end gap-1.5 sm:gap-2 min-w-0 text-right">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-black text-white truncate">{opponentName}</div>
                  <div className="text-[11px] sm:text-xs font-mono font-black text-rose-300 tabular-nums truncate">
                    {oppScore.toLocaleString()} · Q{Math.min(TOTAL_ROUNDS, oppRoundIdx)}/{TOTAL_ROUNDS}
                  </div>
                </div>
                <span className="text-lg sm:text-2xl shrink-0">{opponentAvatar}</span>
              </div>
            </div>

            {/* Tug-of-War Dominance Meter */}
            <div className="h-2.5 w-full rounded-full bg-rose-950/90 border border-slate-700 overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-amber-400 transition-all duration-300"
                style={{ width: `${tugPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Arena Main Stage */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Live Alert Banner */}
        {bannerAlert && (
          <div className="px-4 py-2.5 rounded-xl bg-amber-950/80 border border-amber-400/60 text-amber-100 text-xs font-bold flex items-center justify-between gap-2">
            <span>{bannerAlert}</span>
          </div>
        )}

        {/* Active Blur Sabotage Overlay Prompt */}
        {blurActive && phase === 'PLAYING' && (
          <div className="p-4 rounded-2xl bg-fuchsia-950/80 border-2 border-fuchsia-400 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-bold text-fuchsia-100">
              {isEn
                ? `🌫️ Static Blur Interference! Tap Decrypt (${blurDecryptClicks} left) to reveal options!`
                : `🌫️ Interferență Static Blur! Apasă Decriptare (încă ${blurDecryptClicks}x) pentru a debloca variantele!`}
            </div>
            <button
              type="button"
              onClick={handleDecryptTap}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-fuchsia-500 hover:bg-fuchsia-400 text-slate-950 font-black text-xs sm:text-sm cursor-pointer shrink-0 whitespace-nowrap"
            >
              {isEn ? `DECRYPT (${blurDecryptClicks})` : `DECRIPTEAZĂ (${blurDecryptClicks})`}
            </button>
          </div>
        )}

        {/* Question Headline Panel */}
        {activeQuestion && (
          <div className="rounded-2xl bg-[#0c193a]/90 border-2 border-amber-400/45 p-5 sm:p-6 text-center shadow-lg">
            <div className="text-xs font-mono text-sky-300 font-bold mb-1.5">
              {isEn ? activeQuestion.base.termEn : activeQuestion.base.termRo}
              <span aria-hidden="true"> · </span>
              <span>
                +{activeQuestion.base.tier === 1 ? 100 : activeQuestion.base.tier === 2 ? 180 : 280} base + speed bonus +50 ⚡ First-Strike
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-heading text-balance leading-snug">
              {renderInlineText(isEn ? activeQuestion.base.questionEn : activeQuestion.base.questionRo)}
            </h2>
          </div>
        )}

        {/* 4 Choices A/B/C/D */}
        {activeQuestion && (
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 transition-all ${blurActive ? 'blur-md pointer-events-none select-none opacity-65' : ''}`}>
            {labels.map((letter, idx) => {
              const optionText = isEn ? activeQuestion.optionsEn[idx] : activeQuestion.optionsRo[idx];
              const isEliminated = eliminatedOpts.includes(idx);
              const isSelected = selectedOpt === idx;
              const isTrueOption = idx === activeQuestion.correctIndex;
              const showOutcome = phase === 'ROUND_EXPLANATION';

              let cardStyle =
                'bg-[#0a1533] hover:bg-[#11224d] border-sky-500/45 hover:border-amber-400 text-slate-100 cursor-pointer';
              if (isEliminated) {
                cardStyle = 'bg-slate-950/50 border-slate-800/60 text-slate-600 opacity-35 cursor-not-allowed';
              } else if (phase === 'LOCKED_REVEAL' && isSelected) {
                cardStyle = 'bg-amber-500/25 border-amber-400 text-amber-100 ring-2 ring-amber-400/50';
              } else if (showOutcome) {
                if (isTrueOption) {
                  cardStyle = 'bg-emerald-950/80 border-emerald-400 text-emerald-100 ring-2 ring-emerald-400/40';
                } else if (isSelected) {
                  cardStyle = 'bg-rose-950/80 border-rose-400 text-rose-100';
                } else {
                  cardStyle = 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-55';
                }
              }

              return (
                <button
                  key={`${roundIdx}_${letter}`}
                  type="button"
                  disabled={phase !== 'PLAYING' || isEliminated || blurActive}
                  onClick={() => handleSelectOption(idx)}
                  className={`min-h-[58px] p-4 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all active:scale-[0.99] ${cardStyle}`}
                >
                  <span className="w-8 h-8 rounded-xl bg-slate-950/80 border border-amber-400/50 flex items-center justify-center font-mono font-black text-amber-300 text-sm shrink-0">
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-bold leading-snug flex-1">
                    {isEliminated ? '—' : optionText}
                  </span>
                  {showOutcome && isTrueOption && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  {showOutcome && isSelected && !isTrueOption && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Post-Answer Simple Explanation + Live Round Duel Result */}
        {phase === 'ROUND_EXPLANATION' && activeQuestion && lastRoundFeedback && (
          <div
            className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 ${
              lastRoundFeedback.isCorrect
                ? 'bg-emerald-950/45 border-emerald-400/70'
                : 'bg-rose-950/45 border-rose-400/70'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {lastRoundFeedback.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
                <span className="text-sm sm:text-base font-black text-white">
                  {lastRoundFeedback.isCorrect
                    ? (isEn
                        ? `Correct in ${lastRoundFeedback.elapsedSec}s! +${lastRoundFeedback.points} pts`
                        : `Corect în ${lastRoundFeedback.elapsedSec}s! +${lastRoundFeedback.points} pts`)
                    : timedOut
                      ? (isEn ? 'Time Expired! Check the correct explanation:' : 'Timp Expirat! Vezi explicația corectă:')
                      : (isEn ? 'Not Quite — Learn & Strike Next Round:' : 'Aproape! Reține explicația pentru următoarea rundă:')}
                </span>
                {lastRoundFeedback.firstStrike && (
                  <span className="text-xs font-mono font-black text-amber-300">
                    ⚡ +50 First-Strike!
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoAdvancePaused((p) => !p)}
                  className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-sky-400 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {autoAdvancePaused ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5 text-amber-300" />}
                  <span>
                    {autoAdvancePaused
                      ? (isEn ? 'Resume' : 'Reia')
                      : `${isEn ? 'Reading' : 'Citește'} (${Math.ceil(autoAdvanceLeft)}s)`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleAdvanceRound}
                  className="min-h-[36px] px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {roundIdx + 1 >= TOTAL_ROUNDS
                      ? (isEn ? 'Finish Duel' : 'Rezultat Final')
                      : (isEn ? 'Next Question' : 'Întrebarea Următoare')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300 font-bold mb-1">
                  {isEn ? 'Explained Simply' : 'Explicat Simplu'}
                </div>
                <p className="text-slate-100 leading-relaxed">
                  {renderInlineText(isEn ? activeQuestion.base.simpleAnswerEn : activeQuestion.base.simpleAnswerRo)}
                </p>
              </div>
              <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                  {isEn ? 'Concrete Example' : 'Exemplu Concret'}
                </div>
                <p className="text-slate-200 leading-relaxed">
                  {renderInlineText(isEn ? activeQuestion.base.realExampleEn : activeQuestion.base.realExampleRo)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tactical Lifelines + Live Sabotage Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1">
          {/* Self Lifelines */}
          <div className="min-w-0 lg:col-span-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={phase !== 'PLAYING' || fiftyFiftyUsed}
              onClick={handleFiftyFifty}
              className="flex-1 min-w-[120px] min-h-[42px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-xs font-bold text-sky-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
              <span>50:50 {fiftyFiftyUsed ? (isEn ? '(Used)' : '(Folosit)') : ''}</span>
            </button>
            <button
              type="button"
              disabled={phase !== 'PLAYING' || !shieldAvailable}
              onClick={handleActivateShield}
              className="flex-1 min-w-[140px] min-h-[42px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-xs font-bold text-emerald-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {shieldActiveUntilRoundEnd
                  ? (isEn ? 'Shield ON' : 'Scut ACTIV')
                  : !shieldAvailable
                    ? (isEn ? 'Shield (Used)' : 'Scut (Folosit)')
                    : (isEn ? 'Anti-Sabotage Shield' : 'Scut Anti-Sabotaj')}
              </span>
            </button>
          </div>

          {/* Sabotage Arsenal */}
          <div className="min-w-0 lg:col-span-7 flex flex-wrap items-center justify-start lg:justify-end gap-2">
            <span className="text-xs font-mono font-bold text-amber-300 tabular-nums mr-1">
              ⚡ {charges} {isEn ? 'Charge' : 'Energie'}
            </span>
            {SABOTAGE_CARDS.map((card) => (
              <button
                key={card.type}
                type="button"
                disabled={charges < card.cost || phase === 'GAME_OVER'}
                title={isEn ? card.descEn : card.descRo}
                onClick={() => handleFireSabotage(card.type)}
                className={`min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r ${card.btnClass} border text-xs font-black text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition whitespace-nowrap`}
              >
                {card.icon}
                <span>{isEn ? card.nameEn : card.nameRo}</span>
              </button>
            ))}
          </div>
        </div>

        {/* BOTTOM LIVE COUNTDOWN PROGRESS BAR */}
        <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono tabular-nums">
            <span className="text-slate-300 font-bold flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>
                {phase === 'ROUND_EXPLANATION'
                  ? (isEn ? 'Review Explanation Window' : 'Fereastră Explicație & Revizie')
                  : (isEn ? 'Round Countdown Timer' : 'Timp Rămas Întrebare')}
              </span>
            </span>
            <span className={`font-black text-sm ${timeLeft <= 4 && phase === 'PLAYING' ? 'text-rose-400' : 'text-cyan-300'}`}>
              {phase === 'ROUND_EXPLANATION'
                ? `${Math.ceil(autoAdvanceLeft)}s`
                : `${timeLeft.toFixed(1)}s / ${maxRoundSeconds}s`}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${
                phase === 'ROUND_EXPLANATION' ? 'from-emerald-400 to-sky-400' : timerBarClass
              } transition-all duration-100`}
              style={{
                width: `${
                  phase === 'ROUND_EXPLANATION'
                    ? Math.max(0, Math.min(100, (autoAdvanceLeft / 4.2) * 100))
                    : Math.max(0, Math.min(100, timerRatio * 100))
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
