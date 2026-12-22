import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Binary,
  Zap,
  Flame,
  Swords,
  Trophy,
  RotateCcw,
  Sparkles,
  Bot,
  Crown,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { sounds } from '../../utils/audio';
import { DuelRoomData, DuelPlayer, updateDuelProgress } from '../../lib/duelService';
import { recordStudentDuelResult } from '../../lib/studentAuthService';

interface BinaryChallenge {
  targetDec: number;
  hintRo: string;
  hintEn: string;
}

const TARGET_CHALLENGES: BinaryChallenge[] = [
  { targetDec: 5, hintRo: '4 + 1', hintEn: '4 + 1' },
  { targetDec: 13, hintRo: '8 + 4 + 1', hintEn: '8 + 4 + 1' },
  { targetDec: 42, hintRo: '32 + 8 + 2', hintEn: '32 + 8 + 2' },
  { targetDec: 77, hintRo: '64 + 8 + 4 + 1', hintEn: '64 + 8 + 4 + 1' },
  { targetDec: 105, hintRo: '64 + 32 + 8 + 1', hintEn: '64 + 32 + 8 + 1' },
  { targetDec: 170, hintRo: '128 + 32 + 8 + 2 (Model alternativ 10101010)', hintEn: '128 + 32 + 8 + 2 (Alternating 10101010)' },
  { targetDec: 219, hintRo: '128 + 64 + 16 + 8 + 2 + 1', hintEn: '128 + 64 + 16 + 8 + 2 + 1' },
  { targetDec: 255, hintRo: 'Toți cei 8 biți activi (11111111)', hintEn: 'All 8 bits active (11111111)' },
];

const BIT_VALUES = [128, 64, 32, 16, 8, 4, 2, 1] as const;

interface BinaryClashDuelGameProps {
  roomData?: DuelRoomData | null;
  isHost?: boolean;
  studentName?: string;
  studentAvatar?: string;
  onFinish?: (score: number, isWinner: boolean) => void;
  onBack?: () => void;
}

export const BinaryClashDuelGame: React.FC<BinaryClashDuelGameProps> = ({
  roomData,
  isHost = true,
  studentName = 'Campion TIC',
  studentAvatar = '⚡',
  onFinish,
  onBack,
}) => {
  const { lang } = useLanguage();

  // 8-bit switch state: boolean array representing bits 128 -> 1
  const [bits, setBits] = useState<boolean[]>([false, false, false, false, false, false, false, false]);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hasFinishedLocal, setHasFinishedLocal] = useState(false);
  const [didWin, setDidWin] = useState<boolean | null>(null);
  const [matchedAnimation, setMatchedAnimation] = useState(false);
  const [powerUpCooldown, setPowerUpCooldown] = useState<Record<string, number>>({});

  // Practice Bot opponent state (used when not in live PvP)
  const [botProgress, setBotProgress] = useState(0);
  const [botScore, setBotScore] = useState(0);

  const finishedRef = useRef(false);
  const scoreRef = useRef(0);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const currentChallenge = TARGET_CHALLENGES[challengeIndex % TARGET_CHALLENGES.length];
  const currentSum = bits.reduce((acc, bit, idx) => acc + (bit ? BIT_VALUES[idx] : 0), 0);
  const progressPercent = Math.min(100, Math.round((challengeIndex / TARGET_CHALLENGES.length) * 100));

  // Determine me and opponent
  const me: DuelPlayer | null = isHost ? roomData?.host || null : (roomData?.guest || null);
  const opponent: DuelPlayer | null = isHost ? roomData?.guest || null : (roomData?.host || null);
  const isLivePvP = Boolean(roomData?.roomCode && roomData?.guest && roomData.guest.id !== 'practice_bot');

  const opponentProgress = isLivePvP ? (opponent?.progress || 0) : botProgress;
  const opponentScore = isLivePvP ? Math.min(1000, opponent?.score || 0) : Math.min(1000, botScore);
  const opponentName = isLivePvP
    ? (opponent?.name || (lang === 'en' ? 'Opponent' : 'Oponent'))
    : (opponent?.name || (lang === 'en' ? 'Cadet Bot 🤖' : 'Robot Antrenament 🤖'));

  const finishBinaryMatch = useCallback((won: boolean, rawScore: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const cappedScore = Math.min(1000, Math.max(0, Math.round(rawScore)));
    scoreRef.current = cappedScore;
    setScore(cappedScore);
    setDidWin(won);
    setHasFinishedLocal(true);

    if (won) {
      sounds.playFanfare();
    } else {
      sounds.playWrong();
    }

    if (roomData?.roomCode) {
      const myId = isHost ? roomData.host.id : roomData.guest?.id;
      const myName = isHost ? roomData.host.name : (roomData.guest?.name || studentName);
      const oppId = isHost ? roomData.guest?.id : roomData.host.id;
      const oppName = isHost ? (roomData.guest?.name || opponentName) : roomData.host.name;

      updateDuelProgress(
        roomData.roomCode,
        isHost,
        { progress: won ? 100 : progressPercent, score: cappedScore, finishedAt: Date.now() },
        won ? myId : oppId,
        won ? myName : oppName
      );
    }

    recordStudentDuelResult(won, 'binary_clash', cappedScore);
    onFinish?.(cappedScore, won);
  }, [roomData, isHost, studentName, opponentName, progressPercent, onFinish]);

  // Handle Toggle Bit
  const toggleBit = useCallback((idx: number) => {
    if (finishedRef.current || hasFinishedLocal) return;
    sounds.playClick();
    setBits((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  }, [hasFinishedLocal]);

  // Check sum vs target
  useEffect(() => {
    if (finishedRef.current || hasFinishedLocal || matchedAnimation) return;

    if (currentSum === currentChallenge.targetDec) {
      sounds.playCorrect();
      setMatchedAnimation(true);
      const points = 100 + streak * 10;
      const nextScore = Math.min(1000, score + points);
      const nextIndex = challengeIndex + 1;
      const nextStreak = streak + 1;

      scoreRef.current = nextScore;
      setScore(nextScore);
      setStreak(nextStreak);

      // Check win condition
      if (nextIndex >= TARGET_CHALLENGES.length) {
        finishBinaryMatch(true, nextScore);
      } else {
        // Sync progress only on 25%, 50%, 75% milestones
        const isMilestone = nextIndex === 2 || nextIndex === 4 || nextIndex === 6;
        if (isMilestone && roomData?.roomCode) {
          const newProg = Math.round((nextIndex / TARGET_CHALLENGES.length) * 100);
          updateDuelProgress(
            roomData.roomCode,
            isHost,
            { progress: newProg, score: nextScore, currentStageIndex: nextIndex }
          );
        }

        if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = setTimeout(() => {
          if (finishedRef.current) return;
          setBits([false, false, false, false, false, false, false, false]);
          setChallengeIndex(nextIndex);
          setMatchedAnimation(false);
        }, 400);
      }
    }
  }, [currentSum, currentChallenge, challengeIndex, streak, score, hasFinishedLocal, matchedAnimation, roomData, isHost, finishBinaryMatch]);

  // Live PvP opponent win detection
  useEffect(() => {
    if (!isLivePvP || finishedRef.current || hasFinishedLocal) return;
    if ((opponent?.progress || 0) >= 100) {
      finishBinaryMatch(false, scoreRef.current);
    }
  }, [isLivePvP, opponent?.progress, hasFinishedLocal, finishBinaryMatch]);

  // Bot simulation if playing solo or in practice_bot room
  useEffect(() => {
    if (isLivePvP || hasFinishedLocal) return;

    const botInterval = setInterval(() => {
      if (finishedRef.current) {
        clearInterval(botInterval);
        return;
      }
      setBotProgress((prev) => {
        if (prev >= 100) return 100;
        const delta = Math.floor(Math.random() * 8) + 6;
        return Math.min(100, prev + delta);
      });
      setBotScore((s) => Math.min(1000, s + 85));
    }, 3200);

    return () => clearInterval(botInterval);
  }, [isLivePvP, hasFinishedLocal]);

  // Trigger bot victory outside state updater
  useEffect(() => {
    if (isLivePvP || hasFinishedLocal || finishedRef.current || botProgress < 100) return;
    finishBinaryMatch(false, scoreRef.current);
  }, [isLivePvP, hasFinishedLocal, botProgress, finishBinaryMatch]);

  // Power-up: NOT Gate (Invert all bits)
  const handleInvertAll = () => {
    if (finishedRef.current || hasFinishedLocal) return;
    if (powerUpCooldown.invert && Date.now() < powerUpCooldown.invert) return;
    sounds.playPowerup();
    setBits((prev) => prev.map((b) => !b));
    setPowerUpCooldown((prev) => ({ ...prev, invert: Date.now() + 5000 }));
  };

  // Power-up: Clear Byte
  const handleClearAll = () => {
    if (finishedRef.current || hasFinishedLocal) return;
    sounds.playClick();
    setBits([false, false, false, false, false, false, false, false]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 select-none font-sans">
      {/* Top Match HUD Bar */}
      <div className="bg-slate-900/95 border-2 border-cyan-500/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          {/* Player 1 (Me) */}
          <div className="sm:col-span-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-500 flex items-center justify-center text-2xl shadow-lg ring-2 ring-cyan-400/40 shrink-0">
              {studentAvatar}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span className="font-black text-white text-sm truncate">{studentName} (Tu)</span>
                <span className="font-mono text-xs font-bold text-cyan-300 tabular-nums">{score} XP</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mt-1">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 font-mono mt-0.5 block tabular-nums">
                {lang === 'en' ? `Byte ${challengeIndex + 1} of ${TARGET_CHALLENGES.length}` : `Octet ${challengeIndex + 1} din ${TARGET_CHALLENGES.length}`}
              </span>
            </div>
          </div>

          {/* Versus Center Badge */}
          <div className="sm:col-span-2 flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 font-black text-xs shadow-inner">
              VS
            </div>
            {streak > 1 && (
              <span className="text-[11px] font-black text-amber-400 flex items-center gap-1 mt-1 font-mono tabular-nums">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {streak}x Combo!
              </span>
            )}
          </div>

          {/* Player 2 (Opponent) */}
          <div className="sm:col-span-5 flex items-center gap-3">
            <div className="min-w-0 flex-1 text-right">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-xs font-bold text-rose-300 tabular-nums">{opponentScore} XP</span>
                <span className="font-black text-white text-sm truncate">{opponentName}</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mt-1">
                <div
                  className="h-full bg-gradient-to-l from-rose-500 to-amber-400 transition-all duration-300 rounded-full float-right"
                  style={{ width: `${opponentProgress}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 font-mono mt-0.5 block tabular-nums">
                {opponentProgress}% finalizat
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-2xl shadow-lg ring-2 ring-rose-400/40 shrink-0">
              {opponent?.avatar || '🤖'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Binary Control Deck */}
      <div className={`bg-slate-900/90 border-2 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 ${
        matchedAnimation ? 'border-emerald-400 shadow-emerald-500/30 scale-[1.01]' : 'border-slate-800'
      }`}>
        {/* Background glow */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

        {/* Target Decimal Display */}
        <div className="text-center mb-8 relative z-10">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
            {lang === 'en' ? 'Target Decimal Value' : 'Număr Țintă de Format în Binar'}
          </span>
          <div className="flex items-center justify-center gap-3 my-2">
            <span className="text-5xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-200 font-mono tracking-tight tabular-nums">
              {currentChallenge.targetDec}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-mono border border-slate-700">
              (Baza 10)
            </span>
          </div>
          <p className="text-xs text-slate-400">
            💡 {lang === 'en' ? 'Hint:' : 'Indiciu matematic:'} <span className="font-mono text-cyan-300 font-bold">{lang === 'en' ? currentChallenge.hintEn : currentChallenge.hintRo}</span>
          </p>
        </div>

        {/* 8-Bit Interactive Switch Board */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3 mb-6 relative z-10">
          {BIT_VALUES.map((val, idx) => {
            const isActive = bits[idx];
            return (
              <button
                key={val}
                type="button"
                onClick={() => toggleBit(idx)}
                className={`flex flex-col items-center justify-between p-3 sm:p-4 min-h-[84px] rounded-2xl border-2 transition-all duration-200 cursor-pointer active:scale-95 shadow-lg ${
                  isActive
                    ? 'bg-gradient-to-b from-emerald-500/30 to-emerald-950/80 border-emerald-400 text-emerald-200 shadow-emerald-500/20 ring-2 ring-emerald-400/20'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                {/* Weight value (2^n) */}
                <span className="text-[11px] sm:text-xs font-mono font-bold opacity-75 tabular-nums">
                  +{val}
                </span>

                {/* State: 1 or 0 */}
                <span className={`text-2xl sm:text-3xl font-black my-1 font-mono tabular-nums ${
                  isActive ? 'text-emerald-300 scale-105' : 'text-slate-600'
                }`}>
                  {isActive ? '1' : '0'}
                </span>

                {/* Switch indicator bulb */}
                <div className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  isActive
                    ? 'bg-emerald-400 border-white shadow-md shadow-emerald-400'
                    : 'bg-slate-800 border-slate-700'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Current Sum Realtime Calculation */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0">
              <Binary className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'Current Sum:' : 'Suma Biților Activi:'}
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl font-black font-mono tabular-nums ${
                  currentSum === currentChallenge.targetDec
                    ? 'text-emerald-400'
                    : currentSum > currentChallenge.targetDec
                    ? 'text-rose-400'
                    : 'text-amber-300'
                }`}>
                  {currentSum}
                </span>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  / {currentChallenge.targetDec}
                </span>
                {currentSum > currentChallenge.targetDec && (
                  <span className="text-[10px] text-rose-400 font-bold">
                    ({lang === 'en' ? 'Too high!' : 'Prea mare!'})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Special Tactical Quick Boosters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleInvertAll}
              disabled={Boolean(powerUpCooldown.invert && Date.now() < powerUpCooldown.invert)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-indigo-500/40 text-indigo-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              title="Poarta NOT: Inversează toți biții (0 devine 1, 1 devine 0)"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              <span>{lang === 'en' ? 'NOT (Invert)' : 'NOT (Inversează)'}</span>
            </button>

            <button
              type="button"
              onClick={handleClearAll}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              title="Resetează toți biții la 0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span>{lang === 'en' ? 'Clear' : 'Șterge Tot'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Win / Loss Banner */}
      {hasFinishedLocal && (
        <div className={`bg-gradient-to-r rounded-3xl p-6 text-center shadow-2xl border-2 ${
          didWin
            ? 'from-emerald-950/90 via-slate-900 to-teal-950/90 border-emerald-500/60'
            : 'from-rose-950/90 via-slate-900 to-slate-950/90 border-rose-500/60'
        }`}>
          <Trophy className={`w-12 h-12 mx-auto mb-2 ${didWin ? 'text-amber-400' : 'text-rose-400'}`} />
          <h3 className="text-xl font-black text-white font-heading text-balance">
            {didWin
              ? (lang === 'en' ? 'Binary Duel Won! 🚀' : 'Cursa Biților a Fost Câștigată! 🚀')
              : (lang === 'en' ? 'Binary Duel Lost!' : 'Ai Pierdut Cursa Biților!')}
          </h3>
          <p className="text-xs text-slate-300 mt-1 tabular-nums">
            {(() => {
              const capped = Math.min(1000, Math.max(0, Math.round(score)));
              const awardedXp = didWin ? capped : Math.round(capped / 4);
              return lang === 'en'
                ? (didWin
                    ? `You mastered binary conversions and earned +${awardedXp} Duel XP!`
                    : `${opponentName} finished first. Score: ${capped} · Awarded: +${awardedXp} Duel XP (25%).`)
                : (didWin
                    ? `Ai convertit toți octeții cu succes și ai primit +${awardedXp} XP Duel!`
                    : `${opponentName} a terminat primul. Scor: ${capped} · Primit: +${awardedXp} XP Duel (25%).`);
            })()}
          </p>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className={`mt-4 min-h-[44px] px-6 py-2.5 rounded-xl text-white font-bold text-xs transition cursor-pointer shadow-lg ${
                didWin ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30' : 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30'
              }`}
            >
              {lang === 'en' ? 'Return to Lobby' : 'Înapoi în Arenă'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
