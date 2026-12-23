import {
  ArcadeScores,
  LessonMissionState,
  LessonsProgress,
  StudentProfile
} from '../types';
import {
  ALL_ARCADE_SCORE_KEYS,
  ARCADE_REGISTRY,
  computeNormalizedArcadeXP,
  createDefaultArcadeScores
} from '../data/arcadeRegistry';
import { ALL_LESSON_PROGRESS_KEYS, CARNET_MISSIONS } from '../data/missionsRegistry';

export const STUDENTS_COLLECTION = 'elevi';
export const RECORDS_COLLECTION = 'recorduri_jocuri';
export const GLOBAL_RECORDS_DOC = 'arcade_records';
export const LOCAL_PROFILE_KEY = 'arkyedu_active_student_profile';
export const LOCAL_RECORDS_CACHE_KEY = 'arkyedu_cached_game_records';
export const LOCAL_CLASS_GRADE_KEY = 'arkyedu_student_class_grade';
export const LOCAL_DAILY_STREAK_KEY = 'arkyedu_daily_streak';
export const LOCAL_DAILY_QUESTS_KEY = 'arkyedu_daily_quests';
export const LOCAL_BADGES_KEY = 'arkyedu_unlocked_badges';
export const LOCAL_SANDBOX_SOLVED_KEY = 'arkyedu_sandbox_solved_ids';
export const LOCAL_SANDBOX_SNIPPETS_KEY = 'arkyedu_sandbox_snippets';
export const LOCAL_QUICK_EVAL_HISTORY_KEY = 'arkyedu_quick_eval_history';
export const RECORDS_CACHE_TTL_MS = 60000; // 60 seconds TTL

export interface GameRecord {
  gameKey: string;
  bestScore: number;
  holderName: string;
  holderAvatar: string;
}

// Shared quota guard & in-memory records cache accessors
let studentAuthQuotaExhausted = false;
let inMemoryRecordsCache: Record<string, GameRecord> | null = null;
let lastRecordsFetchTimestamp = 0;

export function isQuotaExhausted(): boolean {
  return studentAuthQuotaExhausted;
}

export function markQuotaExhausted(): void {
  studentAuthQuotaExhausted = true;
}

export function getInMemoryRecordsCache(): Record<string, GameRecord> | null {
  return inMemoryRecordsCache;
}

export function setInMemoryRecordsCache(cache: Record<string, GameRecord> | null, timestamp?: number): void {
  inMemoryRecordsCache = cache;
  if (typeof timestamp === 'number') {
    lastRecordsFetchTimestamp = timestamp;
  }
}

export function getLastRecordsFetchTimestamp(): number {
  return lastRecordsFetchTimestamp;
}

export const ARCADE_GAME_KEYS = ALL_ARCADE_SCORE_KEYS;

export const DEFAULT_ARCADE_SCORES: ArcadeScores = createDefaultArcadeScores();

export function createDefaultLessonsProgress(): LessonsProgress {
  const map: Record<string, LessonMissionState | number> = { totalLessonScore: 0 };
  for (const key of ALL_LESSON_PROGRESS_KEYS) {
    map[key] = { completed: false, level: 1, score: 0, elapsedSeconds: 0 };
  }
  return map as unknown as LessonsProgress;
}

export const DEFAULT_LESSONS_PROGRESS: LessonsProgress = createDefaultLessonsProgress();

export function computeTotalArcade(scores: Partial<ArcadeScores>): number {
  return computeNormalizedArcadeXP(scores);
}

// Fair curriculum standard (1,500 XP max per active mission; 44 x 1,500 = 66,000 XP):
// - Incomplete mission: clamped mastery progress (0..100 XP)
// - Completed mission: 1,000 XP base + up to 300 XP merit (clamped score 0..100 x 3)
//   + sustained study bonus (200 XP for >=90s with NO punitive upper cap, 100 XP for 41s-89s, 0 XP for <=40s)
export const LESSON_MAX_XP = 1500;
export const LESSON_BASE_COMPLETION_XP = 1000;
export const LESSON_SCORE_BONUS_MAX_XP = 300;
export const LESSON_STUDY_BONUS_FULL_XP = 200;
export const LESSON_STUDY_BONUS_PARTIAL_XP = 100;

export function computeLessonXP(lesson: { completed?: boolean; score?: number; elapsedSeconds?: number }): number {
  const rawScore = Number(lesson?.score ?? 0);
  const clampedScore = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, Math.round(rawScore))) : 0;

  if (!lesson || !lesson.completed) {
    return clampedScore;
  }

  const rawSec = Number(lesson.elapsedSeconds ?? 0);
  const sec = Number.isFinite(rawSec) ? Math.max(0, rawSec) : 0;

  let timeBonus = 0;
  if (sec >= 90) {
    timeBonus = LESSON_STUDY_BONUS_FULL_XP;
  } else if (sec > 40) {
    timeBonus = LESSON_STUDY_BONUS_PARTIAL_XP;
  }

  return LESSON_BASE_COMPLETION_XP + clampedScore * 3 + timeBonus;
}

// Sums only the 44 active curriculum missions (CARNET_MISSIONS).
// Legacy graphics1/graphics2 remain readable in profile archives without creating an unfair +3,000 XP gap.
export function computeTotalLessons(lessons: Partial<LessonsProgress>): number {
  let total = 0;
  for (const meta of CARNET_MISSIONS) {
    const entry = (lessons as Record<string, LessonMissionState | undefined>)[meta.lessonsKey];
    total += computeLessonXP(entry || {});
  }
  return total;
}

export function computeTotalXP(
  arcadeTotal: number,
  lessonsTotal: number,
  duelPoints: number = 0,
  quickEvalXP: number = 0
): number {
  const safe = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0);
  return safe(arcadeTotal) + safe(lessonsTotal) + safe(duelPoints) + safe(quickEvalXP);
}

export function getActiveStudent(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveActiveStudentLocally(profile: StudentProfile | null): void {
  try {
    if (!profile) {
      localStorage.removeItem(LOCAL_PROFILE_KEY);
      localStorage.removeItem('arkyedu_student_name');
      localStorage.removeItem('arkyedu_student_avatar');
    } else {
      localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile));
      localStorage.setItem('arkyedu_student_name', profile.username);
      localStorage.setItem('arkyedu_student_avatar', profile.avatar || '🎓');
    }
  } catch {
    // Ignore storage quota issues
  }
}

export function logoutStudent(): void {
  saveActiveStudentLocally(null);
  try {
    localStorage.removeItem('arkyedu_student_classroom_meta');
  } catch {}
}

export function syncProfileToLocalStorage(profile: StudentProfile): void {
  try {
    localStorage.setItem('arkyedu_student_name', profile.username);
    localStorage.setItem('arkyedu_student_avatar', profile.avatar || '🎓');

    // Sync all 41 Arcade scores generically from ARCADE_REGISTRY
    if (profile.arcadeScores) {
      const scoresRecord = profile.arcadeScores as unknown as Record<string, number | undefined>;
      for (const game of ARCADE_REGISTRY) {
        const val = scoresRecord[game.scoreKey];
        if (val) {
          localStorage.setItem(game.localStorageKey, String(val));
        }
      }
    }

    // Sync all 44 curriculum missions + legacy graphics1/graphics2 from CARNET_MISSIONS
    if (profile.lessonsProgress) {
      const lpRecord = profile.lessonsProgress as unknown as Record<string, LessonMissionState | undefined>;
      for (const meta of CARNET_MISSIONS) {
        const entry = lpRecord[meta.lessonsKey];
        if (!entry) continue;
        localStorage.setItem(`arkyedu_${meta.localPrefix}_level`, String(entry.level || 1));
        localStorage.setItem(`arkyedu_${meta.localPrefix}_score`, String(entry.score || 0));
        localStorage.setItem(`arkyedu_${meta.localPrefix}_elapsed`, String(entry.elapsedSeconds || 0));
        if (meta.legacyLocalPrefix) {
          localStorage.setItem(`arkyedu_${meta.legacyLocalPrefix}_level`, String(entry.level || 1));
          localStorage.setItem(`arkyedu_${meta.legacyLocalPrefix}_score`, String(entry.score || 0));
          localStorage.setItem(`arkyedu_${meta.legacyLocalPrefix}_elapsed`, String(entry.elapsedSeconds || 0));
        }
        if (entry.completed) {
          localStorage.setItem(`arkyedu_completed_${meta.id}`, 'true');
        }
      }

      for (const legacyKey of ['graphics1', 'graphics2'] as const) {
        const entry = lpRecord[legacyKey];
        if (entry) {
          localStorage.setItem(`arkyedu_${legacyKey}_level`, String(entry.level || 1));
          localStorage.setItem(`arkyedu_${legacyKey}_score`, String(entry.score || 0));
          localStorage.setItem(`arkyedu_${legacyKey}_elapsed`, String(entry.elapsedSeconds || 0));
        }
      }
    }

    // Byte-Coins, Inventory, Equipped Items, Diplomas & Carnet sync
    const coins = profile.byteCoins ?? 100;
    localStorage.setItem('arkyedu_student_coins', String(coins));
    localStorage.setItem('arkyedu_byte_coins', String(coins));
    if (profile.inventory) {
      localStorage.setItem('arkyedu_student_inventory', JSON.stringify(profile.inventory));
    }
    if (profile.equipped) {
      localStorage.setItem('arkyedu_equipped_items', JSON.stringify(profile.equipped));
    }
    if (profile.diplomas) {
      localStorage.setItem('arkyedu_student_diplomas', JSON.stringify(profile.diplomas));
    }
    if (profile.classGrade) {
      localStorage.setItem(LOCAL_CLASS_GRADE_KEY, profile.classGrade);
    }
    if (profile.classId && profile.classCode && profile.className) {
      localStorage.setItem(
        'arkyedu_student_classroom_meta',
        JSON.stringify({
          classId: profile.classId,
          classCode: profile.classCode,
          className: profile.className,
          schoolId: profile.schoolId || 'scoala_pilot_01',
          gradeNum: Number((profile.classGrade || '').match(/[5-8]/)?.[0]) || 5,
        })
      );
    }
    if (profile.dailyStreak) {
      localStorage.setItem(LOCAL_DAILY_STREAK_KEY, JSON.stringify(profile.dailyStreak));
    }
    if (profile.dailyQuests) {
      localStorage.setItem(LOCAL_DAILY_QUESTS_KEY, JSON.stringify(profile.dailyQuests));
    }
    if (profile.unlockedBadgeIds) {
      localStorage.setItem(LOCAL_BADGES_KEY, JSON.stringify(profile.unlockedBadgeIds));
    }
    if (profile.sandboxProgress) {
      localStorage.setItem(LOCAL_SANDBOX_SOLVED_KEY, JSON.stringify(profile.sandboxProgress.solvedIds || []));
      localStorage.setItem(LOCAL_SANDBOX_SNIPPETS_KEY, JSON.stringify(profile.sandboxProgress.snippets || {}));
    }
    if (profile.quickEvalHistory) {
      localStorage.setItem(LOCAL_QUICK_EVAL_HISTORY_KEY, JSON.stringify(profile.quickEvalHistory));
    }
  } catch (err) {
    console.warn('Sync localstorage:', err);
  }
}

export function getTodayDateString(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Bucharest',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {}
  return new Date().toISOString().slice(0, 10);
}

export function getPreviousDateString(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

export function getLocalClassGrade(): string {
  const active = getActiveStudent();
  if (active?.classGrade) return active.classGrade;
  try {
    return localStorage.getItem(LOCAL_CLASS_GRADE_KEY) || '';
  } catch {
    return '';
  }
}
