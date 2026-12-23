import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc
} from 'firebase/firestore';
import { db, isCloudConnected } from './firebase';
import {
  ArcadeScores,
  DailyQuestState,
  DailyStreakInfo,
  EquippedItems,
  LessonMissionState,
  LessonsProgress,
  QuickEvalAttempt,
  SandboxSnippet,
  ShopCategory,
  ShopItem,
  StudentDiploma,
  StudentInventory,
  StudentProfile,
  ViceClickerCloudSave,
  DoomsdayCloudSave,
  NexusDefenseCloudSave,
  CyberPulseDashCloudSave,
  CyberDashBeatWaveCloudSave,
  BattleworldIncursionCloudSave,
  WhatIsMillionaireCloudSave
} from '../types';
import type { RealOrAiCloudSave } from '../data/realOrAiData';
import { DEFAULT_EQUIPPED, DEFAULT_INVENTORY } from './shopCatalog';
import { ARCADE_REGISTRY } from '../data/arcadeRegistry';
import { CARNET_MISSIONS } from '../data/missionsRegistry';
import {
  ARCADE_GAME_KEYS,
  computeLessonXP,
  computeTotalArcade,
  computeTotalLessons,
  computeTotalXP,
  DEFAULT_ARCADE_SCORES,
  DEFAULT_LESSONS_PROGRESS,
  GameRecord,
  getActiveStudent,
  getInMemoryRecordsCache,
  getLocalClassGrade,
  getTodayDateString,
  GLOBAL_RECORDS_DOC,
  isQuotaExhausted,
  LOCAL_CLASS_GRADE_KEY,
  LOCAL_QUICK_EVAL_HISTORY_KEY,
  LOCAL_RECORDS_CACHE_KEY,
  LOCAL_SANDBOX_SNIPPETS_KEY,
  LOCAL_SANDBOX_SOLVED_KEY,
  logoutStudent,
  markQuotaExhausted,
  RECORDS_COLLECTION,
  saveActiveStudentLocally,
  STUDENTS_COLLECTION,
  syncProfileToLocalStorage
} from './studentCore';
import { markDailyQuestFlag } from './studentGamificationService';

export type {
  StudentProfile,
  StudentDiploma,
  ArcadeScores,
  LessonsProgress,
  ShopCategory,
  ShopItem,
  StudentInventory,
  EquippedItems,
  DailyStreakInfo,
  DailyQuestState,
  QuickEvalAttempt,
  GameRecord
};

export type { SandboxProgress, SandboxSnippet, ViceClickerCloudSave } from '../types';

export {
  ARCADE_GAME_KEYS,
  DEFAULT_ARCADE_SCORES,
  DEFAULT_LESSONS_PROGRESS,
  computeTotalArcade,
  computeLessonXP,
  computeTotalLessons,
  computeTotalXP,
  getActiveStudent,
  saveActiveStudentLocally,
  syncProfileToLocalStorage,
  logoutStudent,
  getLocalClassGrade
};

export {
  getByteCoins,
  addByteCoins,
  getStudentInventory,
  getEquippedItems,
  buyShopItem,
  equipShopItem,
  openMysteryChest,
  awardTeacherCoins
} from './studentEconomyService';

export {
  updateStudentClassGrade,
  getStoredDailyStreak,
  getStoredDailyQuests,
  markDailyQuestFlag,
  recordDailyActivityAndStreak,
  claimDailyQuestReward,
  syncStudentBadges,
  getStoredSandboxProgress,
  saveSandboxChallengeSolved,
  saveSandboxSnippet,
  getStoredQuickEvalHistory,
  saveQuickEvalAttempt
} from './studentGamificationService';

export {
  getAllStudents,
  getGameAllTimeRecords,
  deleteStudentAccount,
  updateStudentFullProfileByTeacher,
  updateStudentScoresByTeacher,
  resetStudentArcadeScores,
  resetStudentLessonProgress,
  applyCheatingPenalty,
  awardTeacherBonusXP,
  recalculateStudentXP
} from './studentTeacherAdminService';

// Simple yet reliable SHA-256 hash in browser
export async function hashPassword(plainText: string): Promise<string> {
  const trimmed = plainText.trim();
  if (!window.crypto?.subtle) {
    let hash = 0;
    for (let i = 0; i < trimmed.length; i++) {
      const char = trimmed.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return `simple_${Math.abs(hash)}`;
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(trimmed);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// REGISTER NEW STUDENT (collects all 28 Arcade games + all 44 Curriculum missions from localStorage)
export async function registerStudent(
  username: string,
  passwordPlain: string,
  avatar: string = '🎓',
  schoolId: string = 'scoala_pilot_01'
): Promise<{ success: boolean; profile?: StudentProfile; error?: string }> {
  const cleanUsername = username.trim();
  if (cleanUsername.length < 2) {
    return { success: false, error: 'Numele trebuie să aibă cel puțin 2 caractere!' };
  }
  if (passwordPlain.trim().length < 3) {
    return { success: false, error: 'Parola trebuie să aibă cel puțin 3 caractere!' };
  }

  const usernameLower = cleanUsername.toLowerCase();
  const passwordHash = await hashPassword(passwordPlain);

  if (isCloudConnected && db) {
    try {
      const q = query(collection(db, STUDENTS_COLLECTION));
      const snap = await getDocs(q);
      const exists = snap.docs.some((d) => d.data().usernameLower === usernameLower);
      if (exists) {
        return {
          success: false,
          error: `Numele "${cleanUsername}" este deja folosit. Alege alt nume sau conectează-te!`
        };
      }
    } catch (err) {
      console.warn('Eroare verificare username Firestore:', err);
    }
  }

  const currentArcadeScores: ArcadeScores = { ...DEFAULT_ARCADE_SCORES };
  const arcadeRecord = currentArcadeScores as unknown as Record<string, number>;
  for (const game of ARCADE_REGISTRY) {
    try {
      arcadeRecord[game.scoreKey] = Number(localStorage.getItem(game.localStorageKey) || '0') || 0;
    } catch {
      arcadeRecord[game.scoreKey] = 0;
    }
  }
  currentArcadeScores.totalArcade = computeTotalArcade(currentArcadeScores);

  const currentLessons: LessonsProgress = { ...DEFAULT_LESSONS_PROGRESS };
  const lpRecord = currentLessons as unknown as Record<string, LessonMissionState>;
  for (const meta of CARNET_MISSIONS) {
    try {
      const rawLevel =
        localStorage.getItem(`arkyedu_${meta.localPrefix}_level`) ??
        (meta.legacyLocalPrefix ? localStorage.getItem(`arkyedu_${meta.legacyLocalPrefix}_level`) : null);
      const rawScore =
        localStorage.getItem(`arkyedu_${meta.localPrefix}_score`) ??
        (meta.legacyLocalPrefix ? localStorage.getItem(`arkyedu_${meta.legacyLocalPrefix}_score`) : null);
      const rawElapsed =
        localStorage.getItem(`arkyedu_${meta.localPrefix}_elapsed`) ??
        (meta.legacyLocalPrefix ? localStorage.getItem(`arkyedu_${meta.legacyLocalPrefix}_elapsed`) : null);
      const level = Number(rawLevel || '1') || 1;
      const score = Number(rawScore || '0') || 0;
      const elapsedSeconds = Number(rawElapsed || '0') || 0;
      const completedFlag = localStorage.getItem(`arkyedu_completed_${meta.id}`) === 'true';
      lpRecord[meta.lessonsKey] = {
        completed: completedFlag || level > meta.maxLevels,
        level,
        score,
        elapsedSeconds
      };
    } catch {}
  }

  for (const legacyKey of ['graphics1', 'graphics2'] as const) {
    try {
      const level = Number(localStorage.getItem(`arkyedu_${legacyKey}_level`) || '1') || 1;
      const score = Number(localStorage.getItem(`arkyedu_${legacyKey}_score`) || '0') || 0;
      const elapsedSeconds = Number(localStorage.getItem(`arkyedu_${legacyKey}_elapsed`) || '0') || 0;
      lpRecord[legacyKey] = {
        completed: level >= 7,
        level,
        score,
        elapsedSeconds
      };
    } catch {}
  }
  currentLessons.totalLessonScore = computeTotalLessons(currentLessons);

  const totalXP = computeTotalXP(currentArcadeScores.totalArcade, currentLessons.totalLessonScore, 0, 0);
  const docId = `elev_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const newProfile: StudentProfile = {
    id: docId,
    username: cleanUsername,
    usernameLower,
    passwordHash,
    avatar,
    schoolId: schoolId || 'scoala_pilot_01',
    arcadeScores: currentArcadeScores,
    lessonsProgress: currentLessons,
    byteCoins: 100,
    inventory: DEFAULT_INVENTORY,
    equipped: DEFAULT_EQUIPPED,
    totalXP,
    createdAt: new Date().toISOString(),
    lastActiveAt: new Date().toISOString()
  };

  if (isCloudConnected && db) {
    try {
      await setDoc(doc(db, STUDENTS_COLLECTION, docId), {
        ...newProfile,
        serverTimestamp: serverTimestamp()
      });
    } catch (err) {
      console.warn('Salvare Firestore la înregistrare:', err);
    }
  }

  saveActiveStudentLocally(newProfile);
  return { success: true, profile: newProfile };
}

// LOGIN STUDENT
export async function loginStudent(
  username: string,
  passwordPlain: string
): Promise<{ success: boolean; profile?: StudentProfile; error?: string }> {
  const cleanUsername = username.trim();
  const usernameLower = cleanUsername.toLowerCase();
  const passwordHash = await hashPassword(passwordPlain);

  if (isCloudConnected && db) {
    try {
      const q = query(collection(db, STUDENTS_COLLECTION));
      const snap = await getDocs(q);
      const studentDoc = snap.docs.find((d) => {
        const data = d.data();
        return data.usernameLower === usernameLower || data.username?.toLowerCase() === usernameLower;
      });

      if (!studentDoc) {
        return {
          success: false,
          error: `Nu am găsit niciun cont cu numele "${cleanUsername}". Verifică scrierea sau înregistrează-te!`
        };
      }

      const data = studentDoc.data() as StudentProfile;
      if (data.passwordHash !== passwordHash) {
        return {
          success: false,
          error: 'Parolă incorectă! Dacă ai uitat-o, roagă profesorul să o reseteze din panoul admin.'
        };
      }

      try {
        await updateDoc(doc(db, STUDENTS_COLLECTION, studentDoc.id), {
          lastActiveAt: new Date().toISOString()
        });
      } catch {}

      const fullProfile: StudentProfile = {
        ...data,
        id: studentDoc.id,
        schoolId: data.schoolId || 'scoala_pilot_01'
      };

      syncProfileToLocalStorage(fullProfile);
      saveActiveStudentLocally(fullProfile);

      return { success: true, profile: fullProfile };
    } catch (err) {
      console.warn('Eroare login Firestore:', err);
    }
  }

  const currentLocal = getActiveStudent();
  if (currentLocal && currentLocal.usernameLower === usernameLower) {
    if (currentLocal.passwordHash === passwordHash) {
      return { success: true, profile: currentLocal };
    }
    return { success: false, error: 'Parolă incorectă!' };
  }

  return { success: false, error: 'Nu s-a putut realiza autentificarea. Verifică conexiunea la internet!' };
}

// Debounced Arcade score writes to protect Spark free tier quota
const pendingScoreWrites = new Map<string, ReturnType<typeof setTimeout>>();

export async function updateStudentArcadeScore(
  gameKey: keyof Omit<ArcadeScores, 'totalArcade'>,
  newScore: number
): Promise<void> {
  const current = getActiveStudent();
  if (!current) return;

  if (!Number.isFinite(newScore) || newScore <= 0) return;
  const cleanScore = Math.round(newScore);

  const currentBest = Number.isFinite(current.arcadeScores?.[gameKey]) ? (current.arcadeScores?.[gameKey] || 0) : 0;
  if (cleanScore <= currentBest) return;

  const updatedArcade: ArcadeScores = {
    ...DEFAULT_ARCADE_SCORES,
    ...current.arcadeScores,
    [gameKey]: cleanScore
  };
  updatedArcade.totalArcade = computeTotalArcade(updatedArcade);

  const lessonsTotal = current.lessonsProgress?.totalLessonScore || 0;
  const duelPoints = current.duelStats?.duelPoints || 0;
  const quickEvalXP = current.quickEvalXP || 0;
  const totalXP = computeTotalXP(updatedArcade.totalArcade, lessonsTotal, duelPoints, quickEvalXP);

  const updatedProfile: StudentProfile = {
    ...current,
    arcadeScores: updatedArcade,
    totalXP,
    lastActiveAt: new Date().toISOString()
  };

  saveActiveStudentLocally(updatedProfile);
  markDailyQuestFlag('playedArcadeToday');

  if (isCloudConnected && db && current.id && !isQuotaExhausted()) {
    const studentId = current.id;
    const writeKey = `${studentId}_${gameKey}`;

    if (pendingScoreWrites.has(writeKey)) {
      clearTimeout(pendingScoreWrites.get(writeKey));
    }

    const timer = setTimeout(async () => {
      pendingScoreWrites.delete(writeKey);
      if (isQuotaExhausted() || !db) return;

      try {
        await updateDoc(doc(db, STUDENTS_COLLECTION, studentId), {
          [`arcadeScores.${gameKey}`]: cleanScore,
          'arcadeScores.totalArcade': updatedArcade.totalArcade,
          totalXP,
          lastActiveAt: new Date().toISOString()
        });

        const recordsCache = getInMemoryRecordsCache();
        const currentGlobalRecord = recordsCache?.[gameKey]?.bestScore || 0;
        if (cleanScore > currentGlobalRecord) {
          const newRecord: GameRecord = {
            gameKey,
            bestScore: cleanScore,
            holderName: current.username,
            holderAvatar: current.avatar || '🎓'
          };

          if (recordsCache) {
            recordsCache[gameKey] = newRecord;
            if (gameKey === 'game2048') recordsCache['2048'] = newRecord;
            if (gameKey === 'detective') recordsCache['cyber'] = newRecord;
            if (gameKey === 'rgb_pixel') recordsCache['rgb_pixels'] = newRecord;
          }

          try {
            localStorage.setItem(
              LOCAL_RECORDS_CACHE_KEY,
              JSON.stringify(recordsCache || { [gameKey]: newRecord })
            );
          } catch {}

          await setDoc(
            doc(db, RECORDS_COLLECTION, GLOBAL_RECORDS_DOC),
            {
              records: {
                [gameKey]: newRecord
              },
              lastUpdated: new Date().toISOString()
            },
            { merge: true }
          );
        }
      } catch (err: any) {
        const errMsg = err?.message || String(err);
        if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
          markQuotaExhausted();
          console.warn(
            '⚠️ [StudentAuth Quota Guard] Cota zilnică Firebase Spark a fost atinsă. Scorurile rămân salvate local în siguranță.'
          );
        } else {
          console.warn('Eroare update score Firestore:', err);
        }
      }
    }, 2500);

    pendingScoreWrites.set(writeKey, timer);
  }
}

export const updateActiveArcadeScore = updateStudentArcadeScore;

export const LOCAL_VICE_CLICKER_SAVE_KEY = 'arkyedu_vice_clicker_save_v1';

function pickMoreProgressedViceSave(
  a?: ViceClickerCloudSave | null,
  b?: ViceClickerCloudSave | null
): ViceClickerCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.prestigeCount !== b.prestigeCount) return a.prestigeCount > b.prestigeCount ? a : b;
  if (a.highestLevelIdx !== b.highestLevelIdx) return a.highestLevelIdx > b.highestLevelIdx ? a : b;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if (a.lifetimeCash !== b.lifetimeCash) return a.lifetimeCash > b.lifetimeCash ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestViceClickerSave(): ViceClickerCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: ViceClickerCloudSave | null = null;
  try {
    const storageKey = active?.id ? `${LOCAL_VICE_CLICKER_SAVE_KEY}_${active.id}` : LOCAL_VICE_CLICKER_SAVE_KEY;
    const raw = localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_VICE_CLICKER_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as ViceClickerCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedViceSave(active?.viceClickerSave, localRawSave);
  return best || null;
}

let pendingViceSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveViceClickerProgress(
  saveState: ViceClickerCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const stamped: ViceClickerCloudSave = {
    ...saveState,
    lastSavedAt: Date.now()
  };

  try {
    const storageKey = active?.id ? `${LOCAL_VICE_CLICKER_SAVE_KEY}_${active.id}` : LOCAL_VICE_CLICKER_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_VICE_CLICKER_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_vice_leonida_clicker') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_vice_leonida_clicker', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    viceClickerSave: stamped,
    lastActiveAt: new Date().toISOString()
  };
  saveActiveStudentLocally(updatedProfile);

  // Sync balanced rankScore to Arcade leaderboard
  const currentBestArcade = active.arcadeScores?.vice_leonida_clicker || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('vice_leonida_clicker', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        viceClickerSave: stamped,
        lastActiveAt: new Date().toISOString()
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Vice Clicker:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingViceSaveTimer) {
      clearTimeout(pendingViceSaveTimer);
      pendingViceSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingViceSaveTimer) {
    pendingViceSaveTimer = setTimeout(() => {
      pendingViceSaveTimer = null;
      void flushCloud();
    }, 12000);
  }
  return true;
}

export const LOCAL_DOOMSDAY_SAVE_KEY = 'arkyedu_doomsday_protocol_save_v1';

function pickMoreProgressedDoomsdaySave(
  a?: DoomsdayCloudSave | null,
  b?: DoomsdayCloudSave | null
): DoomsdayCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.prestigeCount !== b.prestigeCount) return a.prestigeCount > b.prestigeCount ? a : b;
  if (a.highestSectorIdx !== b.highestSectorIdx) return a.highestSectorIdx > b.highestSectorIdx ? a : b;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if (a.lifetimeFlops !== b.lifetimeFlops) return a.lifetimeFlops > b.lifetimeFlops ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestDoomsdaySave(): DoomsdayCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: DoomsdayCloudSave | null = null;
  try {
    const storageKey = active?.id ? `${LOCAL_DOOMSDAY_SAVE_KEY}_${active.id}` : LOCAL_DOOMSDAY_SAVE_KEY;
    const raw = localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_DOOMSDAY_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as DoomsdayCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedDoomsdaySave(active?.doomsdaySave, localRawSave);
  return best || null;
}

let pendingDoomsdaySaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveDoomsdayProgress(
  saveState: DoomsdayCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const stamped: DoomsdayCloudSave = {
    ...saveState,
    lastSavedAt: Date.now()
  };

  try {
    const storageKey = active?.id ? `${LOCAL_DOOMSDAY_SAVE_KEY}_${active.id}` : LOCAL_DOOMSDAY_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_DOOMSDAY_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_doomsday_protocol') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_doomsday_protocol', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    doomsdaySave: stamped,
    lastActiveAt: new Date().toISOString()
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.doomsday_protocol || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('doomsday_protocol', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        doomsdaySave: stamped,
        lastActiveAt: new Date().toISOString()
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Doomsday Protocol:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingDoomsdaySaveTimer) {
      clearTimeout(pendingDoomsdaySaveTimer);
      pendingDoomsdaySaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingDoomsdaySaveTimer) {
    pendingDoomsdaySaveTimer = setTimeout(() => {
      pendingDoomsdaySaveTimer = null;
      void flushCloud();
    }, 12000);
  }
  return true;
}

export const LOCAL_NEXUS_TD_SAVE_KEY = 'arkyedu_nexus_defense_save_v1';

function pickMoreProgressedNexusSave(
  a?: NexusDefenseCloudSave | null,
  b?: NexusDefenseCloudSave | null
): NexusDefenseCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if (a.clearedMapIds.length !== b.clearedMapIds.length) {
    return a.clearedMapIds.length > b.clearedMapIds.length ? a : b;
  }
  if (a.bestEndlessWave !== b.bestEndlessWave) return a.bestEndlessWave > b.bestEndlessWave ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestNexusDefenseSave(): NexusDefenseCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: NexusDefenseCloudSave | null = null;
  try {
    const storageKey = active?.id ? `${LOCAL_NEXUS_TD_SAVE_KEY}_${active.id}` : LOCAL_NEXUS_TD_SAVE_KEY;
    const raw = localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_NEXUS_TD_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as NexusDefenseCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedNexusSave(active?.nexusDefenseSave, localRawSave);
  return best || null;
}

let pendingNexusSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveNexusDefenseProgress(
  saveState: NexusDefenseCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const existingBestSave = loadBestNexusDefenseSave();
  const mergedHighestWaves: Record<string, number> = { ...(existingBestSave?.highestWaveByMap || {}) };
  for (const [k, v] of Object.entries(saveState.highestWaveByMap || {})) {
    mergedHighestWaves[k] = Math.max(mergedHighestWaves[k] || 0, v);
  }
  const mergedCleared = Array.from(
    new Set([...(existingBestSave?.clearedMapIds || []), ...(saveState.clearedMapIds || [])])
  );
  const stamped: NexusDefenseCloudSave = {
    version: 1,
    highestWaveByMap: mergedHighestWaves,
    clearedMapIds: mergedCleared,
    totalEnemiesPurged: Math.max(existingBestSave?.totalEnemiesPurged || 0, saveState.totalEnemiesPurged),
    bossesDefeated: Math.max(existingBestSave?.bossesDefeated || 0, saveState.bossesDefeated),
    tacticalQuizzesSolved: Math.max(existingBestSave?.tacticalQuizzesSolved || 0, saveState.tacticalQuizzesSolved),
    bestEndlessWave: Math.max(existingBestSave?.bestEndlessWave || 0, saveState.bestEndlessWave),
    rankScore: Math.max(existingBestSave?.rankScore || 0, saveState.rankScore),
    lastSavedAt: Date.now(),
  };

  try {
    const storageKey = active?.id ? `${LOCAL_NEXUS_TD_SAVE_KEY}_${active.id}` : LOCAL_NEXUS_TD_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_NEXUS_TD_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_nexus_defense_td') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_nexus_defense_td', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    nexusDefenseSave: stamped,
    lastActiveAt: new Date().toISOString(),
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.nexus_defense_td || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('nexus_defense_td', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        nexusDefenseSave: stamped,
        lastActiveAt: new Date().toISOString(),
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Nexus Defense TD:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingNexusSaveTimer) {
      clearTimeout(pendingNexusSaveTimer);
      pendingNexusSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingNexusSaveTimer) {
    pendingNexusSaveTimer = setTimeout(() => {
      pendingNexusSaveTimer = null;
      void flushCloud();
    }, 10000);
  }
  return true;
}

export const LOCAL_CYBER_PULSE_DASH_SAVE_KEY = 'arkyedu_cyber_pulse_dash_save_v1';

function pickMoreProgressedCyberPulseDashSave(
  a?: CyberPulseDashCloudSave | null,
  b?: CyberPulseDashCloudSave | null
): CyberPulseDashCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if (a.clearedLevelIds.length !== b.clearedLevelIds.length) {
    return a.clearedLevelIds.length > b.clearedLevelIds.length ? a : b;
  }
  if (a.bestEndlessMeters !== b.bestEndlessMeters) return a.bestEndlessMeters > b.bestEndlessMeters ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestCyberPulseDashSave(): CyberPulseDashCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: CyberPulseDashCloudSave | null = null;
  try {
    const storageKey = active?.id ? `${LOCAL_CYBER_PULSE_DASH_SAVE_KEY}_${active.id}` : LOCAL_CYBER_PULSE_DASH_SAVE_KEY;
    const raw = localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_CYBER_PULSE_DASH_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as CyberPulseDashCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedCyberPulseDashSave(active?.cyberPulseDashSave, localRawSave);
  return best || null;
}

let pendingDashSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveCyberPulseDashProgress(
  saveState: CyberPulseDashCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const existingBestSave = loadBestCyberPulseDashSave();
  const mergedBestPercent: Record<string, number> = { ...(existingBestSave?.bestPercentByLevel || {}) };
  for (const [k, v] of Object.entries(saveState.bestPercentByLevel || {})) {
    mergedBestPercent[k] = Math.max(mergedBestPercent[k] || 0, v);
  }
  const mergedCoins: Record<string, number[]> = { ...(existingBestSave?.coinsByLevel || {}) };
  for (const [k, arr] of Object.entries(saveState.coinsByLevel || {})) {
    mergedCoins[k] = Array.from(new Set([...(mergedCoins[k] || []), ...(arr || [])]));
  }
  const mergedCleared = Array.from(
    new Set([...(existingBestSave?.clearedLevelIds || []), ...(saveState.clearedLevelIds || [])])
  );
  const mergedSkins = Array.from(
    new Set([...(existingBestSave?.unlockedSkins || ['circuit_cyan']), ...(saveState.unlockedSkins || ['circuit_cyan'])])
  );
  const mergedTrails = Array.from(
    new Set([...(existingBestSave?.unlockedTrails || ['cyan_pulse']), ...(saveState.unlockedTrails || ['cyan_pulse'])])
  );

  const stamped: CyberPulseDashCloudSave = {
    version: 1,
    bestPercentByLevel: mergedBestPercent,
    clearedLevelIds: mergedCleared,
    coinsByLevel: mergedCoins,
    totalAttempts: Math.max(existingBestSave?.totalAttempts || 0, saveState.totalAttempts),
    totalJumps: Math.max(existingBestSave?.totalJumps || 0, saveState.totalJumps),
    boolGatesSolved: Math.max(existingBestSave?.boolGatesSolved || 0, saveState.boolGatesSolved),
    bestEndlessMeters: Math.max(existingBestSave?.bestEndlessMeters || 0, saveState.bestEndlessMeters),
    bits: Math.max(existingBestSave?.bits || 0, saveState.bits),
    unlockedSkins: mergedSkins,
    unlockedTrails: mergedTrails,
    equippedSkin: saveState.equippedSkin || existingBestSave?.equippedSkin || 'circuit_cyan',
    equippedTrail: saveState.equippedTrail || existingBestSave?.equippedTrail || 'cyan_pulse',
    rankScore: Math.max(existingBestSave?.rankScore || 0, saveState.rankScore),
    lastSavedAt: Date.now(),
  };

  try {
    const storageKey = active?.id ? `${LOCAL_CYBER_PULSE_DASH_SAVE_KEY}_${active.id}` : LOCAL_CYBER_PULSE_DASH_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_CYBER_PULSE_DASH_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_cyber_pulse_dash') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_cyber_pulse_dash', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    cyberPulseDashSave: stamped,
    lastActiveAt: new Date().toISOString(),
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.cyber_pulse_dash || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('cyber_pulse_dash', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        cyberPulseDashSave: stamped,
        lastActiveAt: new Date().toISOString(),
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Cyber Pulse Dash:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingDashSaveTimer) {
      clearTimeout(pendingDashSaveTimer);
      pendingDashSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingDashSaveTimer) {
    pendingDashSaveTimer = setTimeout(() => {
      pendingDashSaveTimer = null;
      void flushCloud();
    }, 10000);
  }
  return true;
}

export const LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY = 'arkyedu_cyber_dash_beat_wave_save_v1';

function pickMoreProgressedBeatWaveSave(
  a?: CyberDashBeatWaveCloudSave | null,
  b?: CyberDashBeatWaveCloudSave | null
): CyberDashBeatWaveCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if (a.clearedStageIds.length !== b.clearedStageIds.length) {
    return a.clearedStageIds.length > b.clearedStageIds.length ? a : b;
  }
  if (a.bestEndlessMeters !== b.bestEndlessMeters) return a.bestEndlessMeters > b.bestEndlessMeters ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestCyberDashBeatWaveSave(): CyberDashBeatWaveCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: CyberDashBeatWaveCloudSave | null = null;
  try {
    const storageKey = active?.id
      ? `${LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY}_${active.id}`
      : LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY;
    const raw = localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as CyberDashBeatWaveCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedBeatWaveSave(active?.cyberDashBeatWaveSave, localRawSave);
  return best || null;
}

let pendingBeatWaveSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveCyberDashBeatWaveProgress(
  saveState: CyberDashBeatWaveCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const existingBestSave = loadBestCyberDashBeatWaveSave();
  const mergedBestPct: Record<string, number> = { ...(existingBestSave?.bestPercentByStage || {}) };
  for (const [k, v] of Object.entries(saveState.bestPercentByStage || {})) {
    mergedBestPct[k] = Math.max(mergedBestPct[k] || 0, v);
  }
  const mergedStars: Record<string, number[]> = { ...(existingBestSave?.starsByStage || {}) };
  for (const [k, arr] of Object.entries(saveState.starsByStage || {})) {
    mergedStars[k] = Array.from(new Set([...(mergedStars[k] || []), ...(arr || [])]));
  }
  const mergedCleared = Array.from(
    new Set([...(existingBestSave?.clearedStageIds || []), ...(saveState.clearedStageIds || [])])
  );
  const mergedObbyCleared = Array.from(
    new Set([...(existingBestSave?.obbyClearedStageIds || []), ...(saveState.obbyClearedStageIds || [])])
  );
  const mergedChassis = Array.from(
    new Set([...(existingBestSave?.unlockedChassis || ['beat_cyan']), ...(saveState.unlockedChassis || ['beat_cyan'])])
  );
  const mergedTrails = Array.from(
    new Set([...(existingBestSave?.unlockedTrails || ['wave_cyan']), ...(saveState.unlockedTrails || ['wave_cyan'])])
  );
  const mergedSynths = Array.from(
    new Set([...(existingBestSave?.unlockedSynths || ['chiptune_8bit']), ...(saveState.unlockedSynths || ['chiptune_8bit'])])
  );

  const stamped: CyberDashBeatWaveCloudSave = {
    version: 1,
    bestPercentByStage: mergedBestPct,
    clearedStageIds: mergedCleared,
    obbyClearedStageIds: mergedObbyCleared,
    starsByStage: mergedStars,
    totalAttempts: Math.max(existingBestSave?.totalAttempts || 0, saveState.totalAttempts),
    totalTaps: Math.max(existingBestSave?.totalTaps || 0, saveState.totalTaps),
    onBeatHits: Math.max(existingBestSave?.onBeatHits || 0, saveState.onBeatHits),
    bestCombo: Math.max(existingBestSave?.bestCombo || 0, saveState.bestCombo),
    vaultQuizzesSolved: Math.max(existingBestSave?.vaultQuizzesSolved || 0, saveState.vaultQuizzesSolved),
    bestEndlessMeters: Math.max(existingBestSave?.bestEndlessMeters || 0, saveState.bestEndlessMeters),
    shards: Math.max(existingBestSave?.shards || 0, saveState.shards),
    unlockedChassis: mergedChassis,
    unlockedTrails: mergedTrails,
    unlockedSynths: mergedSynths,
    equippedChassis: saveState.equippedChassis || existingBestSave?.equippedChassis || 'beat_cyan',
    equippedTrail: saveState.equippedTrail || existingBestSave?.equippedTrail || 'wave_cyan',
    equippedSynth: saveState.equippedSynth || existingBestSave?.equippedSynth || 'chiptune_8bit',
    rankScore: Math.max(existingBestSave?.rankScore || 0, saveState.rankScore),
    lastSavedAt: Date.now(),
  };

  try {
    const storageKey = active?.id
      ? `${LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY}_${active.id}`
      : LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_cyber_dash_beat_wave') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_cyber_dash_beat_wave', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    cyberDashBeatWaveSave: stamped,
    lastActiveAt: new Date().toISOString(),
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.cyber_dash_beat_wave || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('cyber_dash_beat_wave', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        cyberDashBeatWaveSave: stamped,
        lastActiveAt: new Date().toISOString(),
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Cyber Dash Beat Wave:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingBeatWaveSaveTimer) {
      clearTimeout(pendingBeatWaveSaveTimer);
      pendingBeatWaveSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingBeatWaveSaveTimer) {
    pendingBeatWaveSaveTimer = setTimeout(() => {
      pendingBeatWaveSaveTimer = null;
      void flushCloud();
    }, 10000);
  }
  return true;
}

export const LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY = 'arkyedu_battleworld_incursion_save_v1';

function pickMoreProgressedBattleworldSave(
  a?: BattleworldIncursionCloudSave | null,
  b?: BattleworldIncursionCloudSave | null
): BattleworldIncursionCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if (a.clearedSectorIds.length !== b.clearedSectorIds.length) {
    return a.clearedSectorIds.length > b.clearedSectorIds.length ? a : b;
  }
  if (a.bestEndlessWave !== b.bestEndlessWave) return a.bestEndlessWave > b.bestEndlessWave ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestBattleworldIncursionSave(): BattleworldIncursionCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: BattleworldIncursionCloudSave | null = null;
  try {
    const storageKey = active?.id
      ? `${LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY}_${active.id}`
      : LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY;
    const raw =
      localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as BattleworldIncursionCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedBattleworldSave(active?.battleworldIncursionSave, localRawSave);
  return best || null;
}

let pendingBattleworldSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveBattleworldIncursionProgress(
  saveState: BattleworldIncursionCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const existingBestSave = loadBestBattleworldIncursionSave();

  const mergedBestWave: Record<string, number> = { ...(existingBestSave?.bestWaveBySector || {}) };
  for (const [k, v] of Object.entries(saveState.bestWaveBySector || {})) {
    mergedBestWave[k] = Math.max(mergedBestWave[k] || 0, v);
  }
  const mergedHeroLevels: Record<string, number> = { ...(existingBestSave?.heroLevels || {}) };
  for (const [k, v] of Object.entries(saveState.heroLevels || {})) {
    mergedHeroLevels[k] = Math.max(mergedHeroLevels[k] || 1, v);
  }

  const mergedCleared = Array.from(
    new Set([...(existingBestSave?.clearedSectorIds || []), ...(saveState.clearedSectorIds || [])])
  );
  const mergedUnlockedHeroes = Array.from(
    new Set([
      ...(existingBestSave?.unlockedHeroIds || ['reed_828', 'gambit_x', 'cap_sam']),
      ...(saveState.unlockedHeroIds || ['reed_828', 'gambit_x', 'cap_sam']),
    ])
  );
  const mergedAchievements = Array.from(
    new Set([...(existingBestSave?.unlockedAchievements || []), ...(saveState.unlockedAchievements || [])])
  );

  const stamped: BattleworldIncursionCloudSave = {
    version: 1,
    clearedSectorIds: mergedCleared,
    bestWaveBySector: mergedBestWave,
    bestEndlessWave: Math.max(existingBestSave?.bestEndlessWave || 0, saveState.bestEndlessWave),
    totalBossesDefeated: Math.max(existingBestSave?.totalBossesDefeated || 0, saveState.totalBossesDefeated),
    totalRiftsSealed: Math.max(existingBestSave?.totalRiftsSealed || 0, saveState.totalRiftsSealed),
    techOverridesSolved: Math.max(existingBestSave?.techOverridesSolved || 0, saveState.techOverridesSolved),
    shards: Math.max(existingBestSave?.shards || 0, saveState.shards),
    unlockedHeroIds: mergedUnlockedHeroes,
    squadHeroIds:
      saveState.squadHeroIds?.length === 3
        ? saveState.squadHeroIds
        : existingBestSave?.squadHeroIds?.length === 3
          ? existingBestSave.squadHeroIds
          : ['reed_828', 'gambit_x', 'cap_sam'],
    heroLevels: mergedHeroLevels,
    unlockedAchievements: mergedAchievements,
    herbieLevel: Math.max(existingBestSave?.herbieLevel || 1, saveState.herbieLevel || 1),
    totalDamageDealt: Math.max(existingBestSave?.totalDamageDealt || 0, saveState.totalDamageDealt || 0),
    rankScore: Math.max(existingBestSave?.rankScore || 0, saveState.rankScore),
    lastSavedAt: Date.now(),
  };

  try {
    const storageKey = active?.id
      ? `${LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY}_${active.id}`
      : LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_battleworld_incursion') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_battleworld_incursion', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    battleworldIncursionSave: stamped,
    lastActiveAt: new Date().toISOString(),
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.battleworld_incursion || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('battleworld_incursion', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        battleworldIncursionSave: stamped,
        lastActiveAt: new Date().toISOString(),
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Battleworld Incursion:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingBattleworldSaveTimer) {
      clearTimeout(pendingBattleworldSaveTimer);
      pendingBattleworldSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingBattleworldSaveTimer) {
    pendingBattleworldSaveTimer = setTimeout(() => {
      pendingBattleworldSaveTimer = null;
      void flushCloud();
    }, 10000);
  }
  return true;
}

export const LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY = 'arkyedu_what_is_millionaire_save_v1';

function pickMoreProgressedMillionaireSave(
  a?: WhatIsMillionaireCloudSave | null,
  b?: WhatIsMillionaireCloudSave | null
): WhatIsMillionaireCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.rankScore !== b.rankScore) return a.rankScore > b.rankScore ? a : b;
  if ((a.unlockedQuestionIds?.length || 0) !== (b.unlockedQuestionIds?.length || 0)) {
    return (a.unlockedQuestionIds?.length || 0) > (b.unlockedQuestionIds?.length || 0) ? a : b;
  }
  if (a.bestTierReached !== b.bestTierReached) return a.bestTierReached > b.bestTierReached ? a : b;
  return (a.lastSavedAt || 0) >= (b.lastSavedAt || 0) ? a : b;
}

export function loadBestWhatIsMillionaireSave(): WhatIsMillionaireCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: WhatIsMillionaireCloudSave | null = null;
  try {
    const storageKey = active?.id
      ? `${LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY}_${active.id}`
      : LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY;
    const raw =
      localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as WhatIsMillionaireCloudSave;
  } catch {
    localRawSave = null;
  }
  const best = pickMoreProgressedMillionaireSave(active?.whatIsMillionaireSave, localRawSave);
  return best || null;
}

let pendingMillionaireSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveWhatIsMillionaireProgress(
  saveState: WhatIsMillionaireCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const existingBestSave = loadBestWhatIsMillionaireSave();

  const mergedSeen = Array.from(
    new Set([...(existingBestSave?.seenQuestionIds || []), ...(saveState.seenQuestionIds || [])])
  );
  const mergedUnlocked = Array.from(
    new Set([...(existingBestSave?.unlockedQuestionIds || []), ...(saveState.unlockedQuestionIds || [])])
  );
  const mergedAchievements = Array.from(
    new Set([...(existingBestSave?.unlockedAchievements || []), ...(saveState.unlockedAchievements || [])])
  );

  const stamped: WhatIsMillionaireCloudSave = {
    version: 1,
    bestTierReached: Math.max(existingBestSave?.bestTierReached || 0, saveState.bestTierReached),
    bestPrizeMoney: Math.max(existingBestSave?.bestPrizeMoney || 0, saveState.bestPrizeMoney),
    millionaireWins: Math.max(existingBestSave?.millionaireWins || 0, saveState.millionaireWins),
    cleanNoLifelineRuns: Math.max(existingBestSave?.cleanNoLifelineRuns || 0, saveState.cleanNoLifelineRuns),
    totalCorrect: Math.max(existingBestSave?.totalCorrect || 0, saveState.totalCorrect),
    totalAnswered: Math.max(existingBestSave?.totalAnswered || 0, saveState.totalAnswered),
    bestStreak: Math.max(existingBestSave?.bestStreak || 0, saveState.bestStreak),
    fastAnswersCount: Math.max(existingBestSave?.fastAnswersCount || 0, saveState.fastAnswersCount),
    seenQuestionIds: mergedSeen,
    unlockedQuestionIds: mergedUnlocked,
    unlockedAchievements: mergedAchievements,
    rankScore: Math.min(6000, Math.max(existingBestSave?.rankScore || 0, saveState.rankScore)),
    lastSavedAt: Date.now(),
  };

  try {
    const storageKey = active?.id
      ? `${LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY}_${active.id}`
      : LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_what_is_millionaire') || '0') || 0;
    if (stamped.rankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_what_is_millionaire', String(stamped.rankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    whatIsMillionaireSave: stamped,
    lastActiveAt: new Date().toISOString(),
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.what_is_millionaire || 0;
  if (stamped.rankScore > currentBestArcade) {
    void updateStudentArcadeScore('what_is_millionaire', stamped.rankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        whatIsMillionaireSave: stamped,
        lastActiveAt: new Date().toISOString(),
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud What Is Millionaire:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingMillionaireSaveTimer) {
      clearTimeout(pendingMillionaireSaveTimer);
      pendingMillionaireSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingMillionaireSaveTimer) {
    pendingMillionaireSaveTimer = setTimeout(() => {
      pendingMillionaireSaveTimer = null;
      void flushCloud();
    }, 10000);
  }
  return true;
}

export const LOCAL_REAL_OR_AI_SAVE_KEY = 'arkyedu_real_or_ai_save_v1';

function pickMoreProgressedRealOrAiSave(
  a?: RealOrAiCloudSave | null,
  b?: RealOrAiCloudSave | null
): RealOrAiCloudSave | undefined {
  if (!a && !b) return undefined;
  if (!a) return b || undefined;
  if (!b) return a || undefined;
  if (a.bestRankScore !== b.bestRankScore) return a.bestRankScore > b.bestRankScore ? a : b;
  if ((a.solvedCaseIds?.length || 0) !== (b.solvedCaseIds?.length || 0)) {
    return (a.solvedCaseIds?.length || 0) > (b.solvedCaseIds?.length || 0) ? a : b;
  }
  return (a.lastPlayedAt || '') >= (b.lastPlayedAt || '') ? a : b;
}

export function loadBestRealOrAiSave(): RealOrAiCloudSave | null {
  const active = getActiveStudent();
  let localRawSave: RealOrAiCloudSave | null = null;
  try {
    const storageKey = active?.id
      ? `${LOCAL_REAL_OR_AI_SAVE_KEY}_${active.id}`
      : LOCAL_REAL_OR_AI_SAVE_KEY;
    const raw =
      localStorage.getItem(storageKey) || localStorage.getItem(LOCAL_REAL_OR_AI_SAVE_KEY);
    if (raw) localRawSave = JSON.parse(raw) as RealOrAiCloudSave;
  } catch {
    localRawSave = null;
  }
  return pickMoreProgressedRealOrAiSave(active?.realOrAiSave, localRawSave) || null;
}

let pendingRealOrAiSaveTimer: ReturnType<typeof setTimeout> | null = null;

export async function saveRealOrAiProgress(
  saveState: RealOrAiCloudSave,
  options?: { forceCloud?: boolean }
): Promise<boolean> {
  const active = getActiveStudent();
  const existing = loadBestRealOrAiSave();

  const mergedSolved = Array.from(new Set([...(existing?.solvedCaseIds || []), ...(saveState.solvedCaseIds || [])]));
  const mergedAchievements = Array.from(
    new Set([...(existing?.unlockedAchievements || []), ...(saveState.unlockedAchievements || [])])
  );
  const mergedCatCorrect: Record<string, number> = { ...(existing?.categoryCorrect || {}) };
  for (const [k, v] of Object.entries(saveState.categoryCorrect || {})) {
    mergedCatCorrect[k] = Math.max(mergedCatCorrect[k] || 0, Number(v) || 0);
  }

  const stamped: RealOrAiCloudSave = {
    version: 1,
    bestRankScore: Math.min(6000, Math.max(existing?.bestRankScore || 0, saveState.bestRankScore)),
    bestLocalScore: Math.max(existing?.bestLocalScore || 0, saveState.bestLocalScore),
    bestStreak: Math.max(existing?.bestStreak || 0, saveState.bestStreak),
    totalRuns: Math.max(existing?.totalRuns || 0, saveState.totalRuns),
    totalCasesResolved: Math.max(existing?.totalCasesResolved || 0, saveState.totalCasesResolved),
    totalCorrect: Math.max(existing?.totalCorrect || 0, saveState.totalCorrect),
    solvedCaseIds: mergedSolved,
    unlockedAchievements: mergedAchievements,
    categoryCorrect: mergedCatCorrect as RealOrAiCloudSave['categoryCorrect'],
    lastPlayedAt: new Date().toISOString(),
  };

  try {
    const storageKey = active?.id
      ? `${LOCAL_REAL_OR_AI_SAVE_KEY}_${active.id}`
      : LOCAL_REAL_OR_AI_SAVE_KEY;
    localStorage.setItem(storageKey, JSON.stringify(stamped));
    if (!active?.id) {
      localStorage.setItem(LOCAL_REAL_OR_AI_SAVE_KEY, JSON.stringify(stamped));
    }
    const existingBest = Number(localStorage.getItem('arkyedu_highscore_real_or_ai') || '0') || 0;
    if (stamped.bestRankScore > existingBest) {
      localStorage.setItem('arkyedu_highscore_real_or_ai', String(stamped.bestRankScore));
    }
  } catch {}

  if (!active) return false;

  const updatedProfile: StudentProfile = {
    ...active,
    realOrAiSave: stamped,
    lastActiveAt: new Date().toISOString(),
  };
  saveActiveStudentLocally(updatedProfile);

  const currentBestArcade = active.arcadeScores?.real_or_ai || 0;
  if (stamped.bestRankScore > currentBestArcade) {
    void updateStudentArcadeScore('real_or_ai', stamped.bestRankScore);
  }

  if (!isCloudConnected || !db || !active.id || isQuotaExhausted()) {
    return false;
  }

  const flushCloud = async (): Promise<boolean> => {
    if (!db || isQuotaExhausted()) return false;
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, active.id), {
        realOrAiSave: stamped,
        lastActiveAt: new Date().toISOString(),
      });
      return true;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (err?.code === 'resource-exhausted' || errMsg.includes('quota') || errMsg.includes('Quota exceeded')) {
        markQuotaExhausted();
      } else {
        console.warn('Eroare salvare cloud Real sau AI:', err);
      }
      return false;
    }
  };

  if (options?.forceCloud) {
    if (pendingRealOrAiSaveTimer) {
      clearTimeout(pendingRealOrAiSaveTimer);
      pendingRealOrAiSaveTimer = null;
    }
    return await flushCloud();
  }

  if (!pendingRealOrAiSaveTimer) {
    pendingRealOrAiSaveTimer = setTimeout(() => {
      pendingRealOrAiSaveTimer = null;
      void flushCloud();
    }, 10000);
  }
  return true;
}

export async function updateStudentLessonProgress(
  missionKey: keyof Omit<LessonsProgress, 'totalLessonScore'>,
  progressData: {
    level: number;
    score: number;
    elapsedSeconds: number;
    completed?: boolean;
  }
): Promise<void> {
  const current = getActiveStudent();
  if (!current) return;

  const currentLessons: LessonsProgress = {
    ...DEFAULT_LESSONS_PROGRESS,
    ...current.lessonsProgress
  };

  const existingMission = currentLessons[missionKey] || {
    completed: false,
    level: 1,
    score: 0,
    elapsedSeconds: 0
  };

  const cleanScore = Number.isFinite(progressData.score)
    ? Math.min(100, Math.max(0, Math.round(progressData.score)))
    : 0;
  const cleanElapsed = Number.isFinite(progressData.elapsedSeconds)
    ? Math.max(0, Math.round(progressData.elapsedSeconds))
    : 0;

  const updatedMission: LessonMissionState = {
    level: Math.max(existingMission.level, progressData.level),
    score: Math.max(existingMission.score, cleanScore),
    // Keep recorded completion study time stable on replays; before completion, keep max elapsed
    elapsedSeconds: existingMission.completed
      ? existingMission.elapsedSeconds
      : Math.max(existingMission.elapsedSeconds, cleanElapsed),
    completed: existingMission.completed || Boolean(progressData.completed)
  };

  currentLessons[missionKey] = updatedMission;
  currentLessons.totalLessonScore = computeTotalLessons(currentLessons);

  const arcadeTotal = current.arcadeScores?.totalArcade || 0;
  const duelPoints = current.duelStats?.duelPoints || 0;
  const quickEvalXP = current.quickEvalXP || 0;
  const totalXP = computeTotalXP(arcadeTotal, currentLessons.totalLessonScore, duelPoints, quickEvalXP);

  const updatedProfile: StudentProfile = {
    ...current,
    lessonsProgress: currentLessons,
    totalXP,
    lastActiveAt: new Date().toISOString()
  };

  saveActiveStudentLocally(updatedProfile);
  if (progressData.completed) {
    markDailyQuestFlag('completedLessonToday');
  }

  if (isCloudConnected && db && current.id) {
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, current.id), {
        [`lessonsProgress.${missionKey}`]: updatedMission,
        'lessonsProgress.totalLessonScore': currentLessons.totalLessonScore,
        totalXP,
        lastActiveAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Eroare update lesson Firestore:', err);
    }
  }
}

export function updateActiveLessonProgress(
  missionKey: keyof Omit<LessonsProgress, 'totalLessonScore'>,
  completed: boolean,
  level: number,
  score: number,
  elapsedSeconds: number
) {
  return updateStudentLessonProgress(missionKey, {
    completed,
    level,
    score,
    elapsedSeconds
  });
}

export async function saveStudentDiploma(diploma: StudentDiploma): Promise<boolean> {
  const current = getActiveStudent();
  const studentId = current?.id;

  if (current) {
    const updatedDiplomas = {
      ...(current.diplomas || {}),
      [diploma.courseId]: diploma
    };
    saveActiveStudentLocally({
      ...current,
      diplomas: updatedDiplomas,
      lastActiveAt: new Date().toISOString()
    });
  }

  try {
    const raw = localStorage.getItem('arkyedu_student_diplomas');
    const existing = raw ? JSON.parse(raw) : {};
    existing[diploma.courseId] = diploma;
    localStorage.setItem('arkyedu_student_diplomas', JSON.stringify(existing));
  } catch (err) {
    console.warn('Eroare salvare diploma in cache local:', err);
  }

  if (isCloudConnected && db && studentId) {
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, studentId), {
        [`diplomas.${diploma.courseId}`]: diploma,
        lastActiveAt: new Date().toISOString()
      });
      return true;
    } catch (err) {
      console.warn('Eroare sincronizare diploma in Firestore:', err);
    }
  }

  return true;
}

export function getStudentDiplomas(): Record<string, StudentDiploma> {
  const current = getActiveStudent();
  if (current?.diplomas && Object.keys(current.diplomas).length > 0) {
    return current.diplomas;
  }
  try {
    const raw = localStorage.getItem('arkyedu_student_diplomas');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function updateStudentUsername(
  studentId: string,
  newUsername: string
): Promise<{ success: boolean; error?: string }> {
  const clean = newUsername.trim();
  if (clean.length < 2) {
    return { success: false, error: 'Numele trebuie să aibă minim 2 caractere!' };
  }
  const cleanLower = clean.toLowerCase();

  if (isCloudConnected && db) {
    try {
      const q = query(collection(db, STUDENTS_COLLECTION));
      const snap = await getDocs(q);
      const exists = snap.docs.some((d) => d.id !== studentId && d.data().usernameLower === cleanLower);
      if (exists) {
        return { success: false, error: `Numele "${clean}" este deja folosit!` };
      }

      await updateDoc(doc(db, STUDENTS_COLLECTION, studentId), {
        username: clean,
        usernameLower: cleanLower,
        lastActiveAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Eroare update username Firestore:', err);
      return { success: false, error: 'Eroare la salvarea în baza de date.' };
    }
  }

  const current = getActiveStudent();
  if (current && current.id === studentId) {
    current.username = clean;
    current.usernameLower = cleanLower;
    saveActiveStudentLocally(current);
  }

  return { success: true };
}

export async function updateStudentAvatar(
  studentId: string | undefined,
  avatar: string
): Promise<{ success: boolean; error?: string }> {
  if (isCloudConnected && db && studentId) {
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, studentId), {
        avatar,
        lastActiveAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Eroare update avatar Firestore:', err);
    }
  }

  const current = getActiveStudent();
  if (current && (!studentId || current.id === studentId)) {
    current.avatar = avatar;
    saveActiveStudentLocally(current);
  } else {
    try {
      localStorage.setItem('arkyedu_student_avatar', avatar);
    } catch {}
  }

  return { success: true };
}

export const updateStudentUsernameByTeacher = updateStudentUsername;

export async function resetStudentPassword(
  studentId: string,
  newPasswordPlain: string
): Promise<{ success: boolean; error?: string }> {
  if (newPasswordPlain.trim().length < 3) {
    return { success: false, error: 'Parola nouă trebuie să aibă minim 3 caractere!' };
  }
  const passwordHash = await hashPassword(newPasswordPlain);

  if (isCloudConnected && db) {
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, studentId), {
        passwordHash,
        lastActiveAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Eroare resetare parolă Firestore:', err);
      return { success: false, error: 'Eroare la actualizarea parolei în baza de date.' };
    }
  }

  const current = getActiveStudent();
  if (current && current.id === studentId) {
    current.passwordHash = passwordHash;
    saveActiveStudentLocally(current);
  }

  return { success: true };
}

export async function recordStudentDuelResult(
  isWinnerOrObj: boolean | { mode: string; won: boolean; score: number },
  modeParam?: string,
  pointsEarnedParam?: number
): Promise<void> {
  const current = getActiveStudent();
  if (!current) return;

  let isWinner = false;
  let mode = 'cyber_sprint';
  let pointsEarned = 0;

  if (typeof isWinnerOrObj === 'object') {
    isWinner = isWinnerOrObj.won;
    mode = isWinnerOrObj.mode;
    pointsEarned = isWinnerOrObj.score || 0;
  } else {
    isWinner = isWinnerOrObj;
    mode = modeParam || 'cyber_sprint';
    pointsEarned = pointsEarnedParam || 0;
  }

  const safePoints = Number.isFinite(pointsEarned) ? Math.round(pointsEarned) : 0;
  const cappedPoints = Math.min(1000, Math.max(0, safePoints));
  const awardAmount = isWinner ? cappedPoints : Math.round(cappedPoints / 4);

  const prevStats = current.duelStats || {
    wins: 0,
    losses: 0,
    matchesPlayed: 0,
    duelPoints: 0,
    cyberSprintWins: 0,
    blockCodingWins: 0,
    speedCraftingWins: 0,
    quizBlitzWins: 0,
    cyberShieldWins: 0,
    pcRushWins: 0,
    mouseDuelWins: 0
  };

  const updatedStats = {
    wins: prevStats.wins + (isWinner ? 1 : 0),
    losses: prevStats.losses + (isWinner ? 0 : 1),
    matchesPlayed: prevStats.matchesPlayed + 1,
    duelPoints: Math.max(0, (prevStats.duelPoints || 0) + awardAmount),
    cyberSprintWins: (prevStats.cyberSprintWins || 0) + (isWinner && mode === 'cyber_sprint' ? 1 : 0),
    blockCodingWins: (prevStats.blockCodingWins || 0) + (isWinner && mode === 'block_coding' ? 1 : 0),
    speedCraftingWins: (prevStats.speedCraftingWins || 0) + (isWinner && mode === 'speed_crafting' ? 1 : 0),
    quizBlitzWins: (prevStats.quizBlitzWins || 0) + (isWinner && mode === 'quiz_blitz' ? 1 : 0),
    cyberShieldWins: (prevStats.cyberShieldWins || 0) + (isWinner && mode === 'cyber_shield' ? 1 : 0),
    pcRushWins: (prevStats.pcRushWins || 0) + (isWinner && mode === 'pc_rush' ? 1 : 0),
    mouseDuelWins: (prevStats.mouseDuelWins || 0) + (isWinner && mode === 'mouse_duel' ? 1 : 0),
    hackerDefenseWins: (prevStats.hackerDefenseWins || 0) + (isWinner && mode === 'hacker_defense' ? 1 : 0),
    cyberClashWins: (prevStats.cyberClashWins || 0) + (isWinner && mode === 'cyber_clash' ? 1 : 0),
    systemSabotageWins: (prevStats.systemSabotageWins || 0) + (isWinner && mode === 'system_sabotage' ? 1 : 0),
    fileDropAttackWins: (prevStats.fileDropAttackWins || 0) + (isWinner && mode === 'file_drop_attack' ? 1 : 0),
    cyberBattleshipWins: (prevStats.cyberBattleshipWins || 0) + (isWinner && mode === 'cyber_battleship' ? 1 : 0),
    viceLeonidaWins: (prevStats.viceLeonidaWins || 0) + (isWinner && mode === 'vice_leonida_duel' ? 1 : 0),
    whatIsMillionaireWins: (prevStats.whatIsMillionaireWins || 0) + (isWinner && mode === 'what_is_millionaire_duel' ? 1 : 0),
    realOrAiDuelWins: (prevStats.realOrAiDuelWins || 0) + (isWinner && mode === 'real_or_ai_duel' ? 1 : 0)
  };

  const totalXP = computeTotalXP(
    current.arcadeScores?.totalArcade || 0,
    current.lessonsProgress?.totalLessonScore || 0,
    updatedStats.duelPoints,
    current.quickEvalXP || 0
  );

  const updatedProfile: StudentProfile = {
    ...current,
    duelStats: updatedStats,
    totalXP,
    lastActiveAt: new Date().toISOString()
  };

  saveActiveStudentLocally(updatedProfile);

  if (isCloudConnected && db && current.id) {
    try {
      await updateDoc(doc(db, STUDENTS_COLLECTION, current.id), {
        duelStats: updatedStats,
        totalXP,
        lastActiveAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Eroare update duel stats Firestore:', err);
    }
  }
}

export async function refreshActiveStudentFromCloud(): Promise<{
  profile: StudentProfile | null;
  source: 'cloud' | 'local';
  error?: string;
}> {
  const localProfile = getActiveStudent();
  if (!localProfile || !localProfile.id) {
    return { profile: localProfile, source: 'local' };
  }

  if (!isCloudConnected || !db || isQuotaExhausted()) {
    return { profile: localProfile, source: 'local' };
  }

  try {
    const snap = await getDoc(doc(db, STUDENTS_COLLECTION, localProfile.id));
    if (!snap.exists()) {
      return { profile: localProfile, source: 'local' };
    }

    const cloudData = snap.data() as Partial<StudentProfile>;

    const mergedLessons: LessonsProgress = {
      ...DEFAULT_LESSONS_PROGRESS,
      ...(localProfile.lessonsProgress || {})
    };
    const cloudLessons = cloudData.lessonsProgress || {};
    const allLessonKeys = new Set([
      ...Object.keys(DEFAULT_LESSONS_PROGRESS),
      ...Object.keys(localProfile.lessonsProgress || {}),
      ...Object.keys(cloudLessons)
    ]);
    for (const k of allLessonKeys) {
      if (k === 'totalLessonScore') continue;
      const locVal = (mergedLessons as unknown as Record<string, LessonMissionState | undefined>)[k];
      const cldVal = (cloudLessons as unknown as Record<string, LessonMissionState | undefined>)[k];
      if (locVal || cldVal) {
        (mergedLessons as unknown as Record<string, LessonMissionState>)[k] = {
          completed: Boolean(locVal?.completed || cldVal?.completed),
          level: Math.max(locVal?.level || 1, cldVal?.level || 1),
          score: Math.max(locVal?.score || 0, cldVal?.score || 0),
          elapsedSeconds: Math.max(locVal?.elapsedSeconds || 0, cldVal?.elapsedSeconds || 0)
        };
      }
    }
    mergedLessons.totalLessonScore = computeTotalLessons(mergedLessons);

    const mergedArcade: ArcadeScores = {
      ...DEFAULT_ARCADE_SCORES,
      ...(localProfile.arcadeScores || {})
    };
    const cloudArcade = cloudData.arcadeScores || {};
    const mergedArcadeRec = mergedArcade as unknown as Record<string, number>;
    const localArcadeRec = (localProfile.arcadeScores || {}) as unknown as Record<string, number>;
    const cloudArcadeRec = cloudArcade as unknown as Record<string, number>;
    for (const k of Object.keys(DEFAULT_ARCADE_SCORES)) {
      if (k === 'totalArcade') continue;
      mergedArcadeRec[k] = Math.max(Number(localArcadeRec[k] || 0), Number(cloudArcadeRec[k] || 0));
    }
    mergedArcade.totalArcade = computeTotalArcade(mergedArcade);

    let localCacheDiplomas: Record<string, StudentDiploma> = {};
    try {
      const raw = localStorage.getItem('arkyedu_student_diplomas');
      if (raw) localCacheDiplomas = JSON.parse(raw);
    } catch {}
    const mergedDiplomas: Record<string, StudentDiploma> = {
      ...localCacheDiplomas,
      ...(localProfile.diplomas || {}),
      ...(cloudData.diplomas || {})
    };
    try {
      localStorage.setItem('arkyedu_student_diplomas', JSON.stringify(mergedDiplomas));
    } catch {}

    const mergedOwned = Array.from(
      new Set([
        ...(localProfile.inventory?.ownedItemIds || DEFAULT_INVENTORY.ownedItemIds),
        ...(cloudData.inventory?.ownedItemIds || [])
      ])
    );

    const cloudDuel = cloudData.duelStats;
    const localDuel = localProfile.duelStats;
    const mergedDuel =
      cloudDuel || localDuel
        ? {
            ...(localDuel || {}),
            ...(cloudDuel || {}),
            wins: Math.max(localDuel?.wins || 0, cloudDuel?.wins || 0),
            losses: Math.max(localDuel?.losses || 0, cloudDuel?.losses || 0),
            matchesPlayed: Math.max(localDuel?.matchesPlayed || 0, cloudDuel?.matchesPlayed || 0),
            duelPoints: Math.max(localDuel?.duelPoints || 0, cloudDuel?.duelPoints || 0)
          }
        : undefined;

    const mergedBadges = Array.from(
      new Set([...(localProfile.unlockedBadgeIds || []), ...(cloudData.unlockedBadgeIds || [])])
    );

    const cloudStreak = cloudData.dailyStreak;
    const localStreak = localProfile.dailyStreak;
    const mergedStreak: DailyStreakInfo | undefined =
      cloudStreak || localStreak
        ? {
            current:
              (cloudStreak?.lastActiveDate || '') >= (localStreak?.lastActiveDate || '')
                ? cloudStreak?.current || localStreak?.current || 0
                : localStreak?.current || 0,
            best: Math.max(cloudStreak?.best || 0, localStreak?.best || 0),
            lastActiveDate:
              (cloudStreak?.lastActiveDate || '') >= (localStreak?.lastActiveDate || '')
                ? cloudStreak?.lastActiveDate || ''
                : localStreak?.lastActiveDate || '',
            activeDays: Array.from(
              new Set([...(localStreak?.activeDays || []), ...(cloudStreak?.activeDays || [])])
            )
              .sort()
              .slice(-30)
          }
        : undefined;

    const today = getTodayDateString();
    const cQuests = cloudData.dailyQuests?.date === today ? cloudData.dailyQuests : undefined;
    const lQuests = localProfile.dailyQuests?.date === today ? localProfile.dailyQuests : undefined;
    const mergedQuests: DailyQuestState | undefined =
      cQuests || lQuests
        ? {
            date: today,
            claimedIds: Array.from(new Set([...(lQuests?.claimedIds || []), ...(cQuests?.claimedIds || [])])),
            completedLessonToday: Boolean(lQuests?.completedLessonToday || cQuests?.completedLessonToday),
            playedArcadeToday: Boolean(lQuests?.playedArcadeToday || cQuests?.playedArcadeToday),
            visitedCarnetToday: Boolean(lQuests?.visitedCarnetToday || cQuests?.visitedCarnetToday)
          }
        : undefined;

    let localSolvedIds: string[] = [];
    let localSnippets: Record<string, SandboxSnippet> = {};
    try {
      const rawIds = localStorage.getItem(LOCAL_SANDBOX_SOLVED_KEY);
      if (rawIds) localSolvedIds = JSON.parse(rawIds);
      const rawSnip = localStorage.getItem(LOCAL_SANDBOX_SNIPPETS_KEY);
      if (rawSnip) localSnippets = JSON.parse(rawSnip);
    } catch {}

    const mergedSolvedIds = Array.from(
      new Set([
        ...(Array.isArray(localSolvedIds) ? localSolvedIds : []),
        ...(localProfile.sandboxProgress?.solvedIds || []),
        ...(cloudData.sandboxProgress?.solvedIds || [])
      ])
    );

    const mergedSnippets: Record<string, SandboxSnippet> = {
      ...(localSnippets || {}),
      ...(localProfile.sandboxProgress?.snippets || {})
    };
    for (const [key, cldSnip] of Object.entries(cloudData.sandboxProgress?.snippets || {})) {
      const existingSnip = mergedSnippets[key];
      if (!existingSnip || (cldSnip.updatedAt || '') > (existingSnip.updatedAt || '')) {
        mergedSnippets[key] = cldSnip;
      }
    }

    try {
      localStorage.setItem(LOCAL_SANDBOX_SOLVED_KEY, JSON.stringify(mergedSolvedIds));
      localStorage.setItem(LOCAL_SANDBOX_SNIPPETS_KEY, JSON.stringify(mergedSnippets));
    } catch {}

    let localEvalHistory: QuickEvalAttempt[] = [];
    try {
      const rawEval = localStorage.getItem(LOCAL_QUICK_EVAL_HISTORY_KEY);
      if (rawEval) localEvalHistory = JSON.parse(rawEval);
    } catch {}
    const evalMap = new Map<string, QuickEvalAttempt>();
    for (const item of [
      ...(Array.isArray(localEvalHistory) ? localEvalHistory : []),
      ...(localProfile.quickEvalHistory || []),
      ...(cloudData.quickEvalHistory || [])
    ]) {
      if (item && item.id) evalMap.set(item.id, item);
    }
    const mergedEvalHistory = Array.from(evalMap.values())
      .sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''))
      .slice(0, 40);
    try {
      localStorage.setItem(LOCAL_QUICK_EVAL_HISTORY_KEY, JSON.stringify(mergedEvalHistory));
    } catch {}

    const mergedQuickEvalXP = Math.max(
      0,
      Math.round(Number(cloudData.quickEvalXP || 0)),
      Math.round(Number(localProfile.quickEvalXP || 0))
    );
    const computedXP = computeTotalXP(
      mergedArcade.totalArcade,
      mergedLessons.totalLessonScore,
      mergedDuel?.duelPoints || 0,
      mergedQuickEvalXP
    );
    const mergedTotalXP = computedXP;

    let localViceSave: ViceClickerCloudSave | null = null;
    try {
      const rawVice =
        localStorage.getItem(`${LOCAL_VICE_CLICKER_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_VICE_CLICKER_SAVE_KEY);
      if (rawVice) localViceSave = JSON.parse(rawVice) as ViceClickerCloudSave;
    } catch {}
    const mergedViceSave = pickMoreProgressedViceSave(
      pickMoreProgressedViceSave(cloudData.viceClickerSave, localProfile.viceClickerSave),
      localViceSave
    );
    if (mergedViceSave) {
      try {
        localStorage.setItem(`${LOCAL_VICE_CLICKER_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedViceSave));
      } catch {}
    }

    let localDoomsdaySave: DoomsdayCloudSave | null = null;
    try {
      const rawDoom =
        localStorage.getItem(`${LOCAL_DOOMSDAY_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_DOOMSDAY_SAVE_KEY);
      if (rawDoom) localDoomsdaySave = JSON.parse(rawDoom) as DoomsdayCloudSave;
    } catch {}
    const mergedDoomsdaySave = pickMoreProgressedDoomsdaySave(
      pickMoreProgressedDoomsdaySave(cloudData.doomsdaySave, localProfile.doomsdaySave),
      localDoomsdaySave
    );
    if (mergedDoomsdaySave) {
      try {
        localStorage.setItem(`${LOCAL_DOOMSDAY_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedDoomsdaySave));
      } catch {}
    }

    let localNexusSave: NexusDefenseCloudSave | null = null;
    try {
      const rawNexus =
        localStorage.getItem(`${LOCAL_NEXUS_TD_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_NEXUS_TD_SAVE_KEY);
      if (rawNexus) localNexusSave = JSON.parse(rawNexus) as NexusDefenseCloudSave;
    } catch {}
    const mergedNexusSave = pickMoreProgressedNexusSave(
      pickMoreProgressedNexusSave(cloudData.nexusDefenseSave, localProfile.nexusDefenseSave),
      localNexusSave
    );
    if (mergedNexusSave) {
      try {
        localStorage.setItem(`${LOCAL_NEXUS_TD_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedNexusSave));
      } catch {}
    }

    let localDashSave: CyberPulseDashCloudSave | null = null;
    try {
      const rawDash =
        localStorage.getItem(`${LOCAL_CYBER_PULSE_DASH_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_CYBER_PULSE_DASH_SAVE_KEY);
      if (rawDash) localDashSave = JSON.parse(rawDash) as CyberPulseDashCloudSave;
    } catch {}
    const mergedDashSave = pickMoreProgressedCyberPulseDashSave(
      pickMoreProgressedCyberPulseDashSave(cloudData.cyberPulseDashSave, localProfile.cyberPulseDashSave),
      localDashSave
    );
    if (mergedDashSave) {
      try {
        localStorage.setItem(`${LOCAL_CYBER_PULSE_DASH_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedDashSave));
      } catch {}
    }

    let localBeatWaveSave: CyberDashBeatWaveCloudSave | null = null;
    try {
      const rawBw =
        localStorage.getItem(`${LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY);
      if (rawBw) localBeatWaveSave = JSON.parse(rawBw) as CyberDashBeatWaveCloudSave;
    } catch {}
    const mergedBeatWaveSave = pickMoreProgressedBeatWaveSave(
      pickMoreProgressedBeatWaveSave(cloudData.cyberDashBeatWaveSave, localProfile.cyberDashBeatWaveSave),
      localBeatWaveSave
    );
    if (mergedBeatWaveSave) {
      try {
        localStorage.setItem(`${LOCAL_CYBER_DASH_BEAT_WAVE_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedBeatWaveSave));
      } catch {}
    }

    let localBattleworldSave: BattleworldIncursionCloudSave | null = null;
    try {
      const rawBwInc =
        localStorage.getItem(`${LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY);
      if (rawBwInc) localBattleworldSave = JSON.parse(rawBwInc) as BattleworldIncursionCloudSave;
    } catch {}
    const mergedBattleworldSave = pickMoreProgressedBattleworldSave(
      pickMoreProgressedBattleworldSave(cloudData.battleworldIncursionSave, localProfile.battleworldIncursionSave),
      localBattleworldSave
    );
    if (mergedBattleworldSave) {
      try {
        localStorage.setItem(`${LOCAL_BATTLEWORLD_INCURSION_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedBattleworldSave));
      } catch {}
    }

    let localMillionaireSave: WhatIsMillionaireCloudSave | null = null;
    try {
      const rawMil =
        localStorage.getItem(`${LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY);
      if (rawMil) localMillionaireSave = JSON.parse(rawMil) as WhatIsMillionaireCloudSave;
    } catch {}
    const mergedMillionaireSave = pickMoreProgressedMillionaireSave(
      pickMoreProgressedMillionaireSave(cloudData.whatIsMillionaireSave, localProfile.whatIsMillionaireSave),
      localMillionaireSave
    );
    if (mergedMillionaireSave) {
      try {
        localStorage.setItem(`${LOCAL_WHAT_IS_MILLIONAIRE_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedMillionaireSave));
      } catch {}
    }

    let localRealOrAiSave: RealOrAiCloudSave | null = null;
    try {
      const rawRoa =
        localStorage.getItem(`${LOCAL_REAL_OR_AI_SAVE_KEY}_${snap.id}`) ||
        localStorage.getItem(LOCAL_REAL_OR_AI_SAVE_KEY);
      if (rawRoa) localRealOrAiSave = JSON.parse(rawRoa) as RealOrAiCloudSave;
    } catch {}
    const mergedRealOrAiSave = pickMoreProgressedRealOrAiSave(
      pickMoreProgressedRealOrAiSave(cloudData.realOrAiSave, localProfile.realOrAiSave),
      localRealOrAiSave
    );
    if (mergedRealOrAiSave) {
      try {
        localStorage.setItem(`${LOCAL_REAL_OR_AI_SAVE_KEY}_${snap.id}`, JSON.stringify(mergedRealOrAiSave));
      } catch {}
    }

    const mergedProfile: StudentProfile = {
      ...localProfile,
      ...cloudData,
      id: snap.id,
      arcadeScores: mergedArcade,
      lessonsProgress: mergedLessons,
      diplomas: mergedDiplomas,
      duelStats: mergedDuel,
      inventory: {
        ...(localProfile.inventory || DEFAULT_INVENTORY),
        ...(cloudData.inventory || {}),
        ownedItemIds: mergedOwned
      },
      equipped: cloudData.equipped || localProfile.equipped || DEFAULT_EQUIPPED,
      viceClickerSave: mergedViceSave,
      doomsdaySave: mergedDoomsdaySave,
      nexusDefenseSave: mergedNexusSave,
      cyberPulseDashSave: mergedDashSave,
      cyberDashBeatWaveSave: mergedBeatWaveSave,
      battleworldIncursionSave: mergedBattleworldSave,
      whatIsMillionaireSave: mergedMillionaireSave,
      realOrAiSave: mergedRealOrAiSave,
      classGrade: cloudData.classGrade || localProfile.classGrade || getLocalClassGrade() || '',
      dailyStreak: mergedStreak,
      dailyQuests: mergedQuests,
      unlockedBadgeIds: mergedBadges,
      sandboxProgress: {
        solvedIds: mergedSolvedIds,
        snippets: mergedSnippets,
        updatedAt: new Date().toISOString()
      },
      quickEvalHistory: mergedEvalHistory,
      quickEvalXP: mergedQuickEvalXP,
      totalXP: mergedTotalXP
    };

    if (mergedProfile.classGrade) {
      try {
        localStorage.setItem(LOCAL_CLASS_GRADE_KEY, mergedProfile.classGrade);
      } catch {}
    }
    if (typeof mergedProfile.byteCoins === 'number') {
      try {
        localStorage.setItem('arkyedu_byte_coins', String(mergedProfile.byteCoins));
        localStorage.setItem('arkyedu_student_coins', String(mergedProfile.byteCoins));
      } catch {}
    }

    saveActiveStudentLocally(mergedProfile);
    return { profile: mergedProfile, source: 'cloud' };
  } catch (err: any) {
    console.warn('Eroare refreshActiveStudentFromCloud:', err);
    return {
      profile: localProfile,
      source: 'local',
      error: err?.message || 'Eroare la sincronizarea cu Cloud'
    };
  }
}
