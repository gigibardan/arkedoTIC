export type GameLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; // 6 is hardware victory, 8 is files victory

export type Language = 'ro' | 'en';

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface VirtualItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parentId: string | null;
  extension?: string;
  size?: string;
  modifiedDate?: string;
  isDeleted?: boolean;
}

export interface GameState {
  currentLevel: GameLevel;
  score: number;
  maxScore: number;
  soundEnabled: boolean;
  studentName: string;
  badges: Badge[];
  level1Completed: boolean;
  level2Completed: boolean;
  level3Completed: boolean;
  level4Completed: boolean;
  level5Completed: boolean;
}

export interface ArcadeScores {
  typing: number;
  mouse: number;
  game2048: number;
  pcbuilder: number;
  detective: number;
  files: number;
  binary_factory: number;
  maze: number;
  firewall: number;
  rgb_pixel: number;
  byte_slider?: number;
  file_drop?: number;
  virus_sweeper?: number;
  cyber_dino?: number;
  redstone_lab?: number;
  voxel_architect?: number;
  roblox_clicker?: number;
  mouse_v2?: number;
  page_craft?: number;
  hacker_defense?: number;
  cyber_snake?: number;
  circuit_master?: number;
  cyber_invaders?: number;
  cyber_pacman?: number;
  cyber_arkanoid?: number;
  cyber_frogger?: number;
  cyber_sokoban?: number;
  cyber_asteroids?: number;
  vice_leonida?: number;
  vice_leonida_world?: number;
  vice_leonida_clicker?: number;
  ai_swarm_survivors?: number;
  doomsday_protocol?: number;
  nexus_defense_td?: number;
  cyber_pulse_dash?: number;
  cyber_dash_beat_wave?: number;
  battleworld_incursion?: number;
  what_is_millionaire?: number;
  real_or_ai?: number;
  bac_oji_predictor?: number;
  phish_shield_2027?: number;
  totalArcade: number;
}

export type AllMissionId =
  | 'hardware'
  | 'files'
  | 'internet1'
  | 'internet2'
  | 'text1'
  | 'text2'
  | 'algo1'
  | 'algo2'
  | 'scratch1'
  | 'scratch2'
  | 'g6_presentation1'
  | 'g6_presentation2'
  | 'g6_paint3d'
  | 'g6_anim3d'
  | 'g6_malware'
  | 'g6_email'
  | 'g6_scratch1'
  | 'g6_scratch2'
  | 'g7_word_a'
  | 'g7_word_b'
  | 'g7_audio_a'
  | 'g7_video_b'
  | 'g7_cloud_a'
  | 'g7_gis_b'
  | 'g7_cpp_a'
  | 'g7_cpp_b'
  | 'g7_decision_a'
  | 'g7_loop_b'
  | 'g7_stem_a'
  | 'g7_robot_b'
  | 'g8_calc_a'
  | 'g8_calc_b'
  | 'g8_calc_c'
  | 'g8_calc_d'
  | 'g8_web_a'
  | 'g8_web_b'
  | 'g8_web_c'
  | 'g8_algo_a'
  | 'g8_algo_b'
  | 'g8_algo_c'
  | 'g8_algo_d'
  | 'g8_algo_e'
  | 'g8_robot_a'
  | 'g8_robot_b';

export interface LessonMissionState {
  completed: boolean;
  level: number;
  score: number;
  elapsedSeconds: number;
}

export interface LessonsProgress {
  hardware: LessonMissionState;
  files: LessonMissionState;
  internet1: LessonMissionState;
  internet2: LessonMissionState;
  text1?: LessonMissionState;
  text2?: LessonMissionState;
  graphics1?: LessonMissionState;
  graphics2?: LessonMissionState;
  algo1?: LessonMissionState;
  algo2?: LessonMissionState;
  scratch1?: LessonMissionState;
  scratch2?: LessonMissionState;
  presentation1?: LessonMissionState;
  presentation2?: LessonMissionState;
  model3d1?: LessonMissionState;
  model3d2?: LessonMissionState;
  cyber6a?: LessonMissionState;
  cyber6b?: LessonMissionState;
  scratch6a?: LessonMissionState;
  scratch6b?: LessonMissionState;
  g7_word_a?: LessonMissionState;
  g7_word_b?: LessonMissionState;
  g7_audio_a?: LessonMissionState;
  g7_video_b?: LessonMissionState;
  g7_cloud_a?: LessonMissionState;
  g7_gis_b?: LessonMissionState;
  g7_cpp_a?: LessonMissionState;
  g7_cpp_b?: LessonMissionState;
  g7_decision_a?: LessonMissionState;
  g7_loop_b?: LessonMissionState;
  g7_stem_a?: LessonMissionState;
  g7_robot_b?: LessonMissionState;
  g8_calc_a?: LessonMissionState;
  g8_calc_b?: LessonMissionState;
  g8_calc_c?: LessonMissionState;
  g8_calc_d?: LessonMissionState;
  g8_web_a?: LessonMissionState;
  g8_web_b?: LessonMissionState;
  g8_web_c?: LessonMissionState;
  g8_algo_a?: LessonMissionState;
  g8_algo_b?: LessonMissionState;
  g8_algo_c?: LessonMissionState;
  g8_algo_d?: LessonMissionState;
  g8_algo_e?: LessonMissionState;
  g8_robot_a?: LessonMissionState;
  g8_robot_b?: LessonMissionState;
  totalLessonScore: number;
}

export interface DuelStats {
  wins: number;
  losses: number;
  matchesPlayed: number;
  duelPoints: number;
  cyberSprintWins?: number;
  blockCodingWins?: number;
  speedCraftingWins?: number;
  quizBlitzWins?: number;
  cyberShieldWins?: number;
  pcRushWins?: number;
  mouseDuelWins?: number;
  hackerDefenseWins?: number;
  cyberClashWins?: number;
  systemSabotageWins?: number;
  fileDropAttackWins?: number;
  cyberBattleshipWins?: number;
  viceLeonidaWins?: number;
  whatIsMillionaireWins?: number;
  realOrAiDuelWins?: number;
}

export type ShopCategory = 'arky_skin' | 'theme' | 'title' | 'avatar_frame';

export type ItemRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface ShopItem {
  id: string;
  category: ShopCategory;
  nameRo: string;
  nameEn: string;
  descRo: string;
  descEn: string;
  icon: string;
  price: number;
  rarity: ItemRarity;
  requiredModule?: 'hardware' | 'files' | 'internet1' | 'internet2' | 'text1' | 'text2' | 'algo1' | 'algo2' | 'scratch1' | 'scratch2' | 'presentation1' | 'presentation2';
  requiredLevel?: number;
  previewCss?: string;
  previewAsset?: string;
  badgeLabel?: string;
}

export interface StudentInventory {
  ownedItemIds: string[];
  openedMysteryBoxes?: number;
  unlockedMilestones?: string[];
}

export interface EquippedItems {
  arkySkin: string; // 'default' | 'cyber' | 'scholar' | 'astronaut' | 'gamer' | 'eco' | 'wizard'
  theme: string;    // 'default' | 'matrix' | 'synthwave' | 'win98' | 'emerald' | 'nebula' | 'sunset'
  title: string;    // title string or ''
  avatarFrame: string; // 'none' | 'fire' | 'neon' | 'gold' | 'diamond' | 'emerald'
}

export type BuildingCategory =
  | 'computing'
  | 'networking'
  | 'energy'
  | 'education'
  | 'security'
  | 'media'
  | 'infrastructure';

export interface CityBuilding {
  tileIndex: number; // 0 to gridSize*gridSize - 1
  typeId: string; // e.g. 'datacenter', 'solar_matrix', '5g_tower', etc.
  level: number; // 1 to 5
  customName?: string;
  builtAt: number;
  lastUpgradedAt: number;
}

export interface CityMetrics {
  computingPowerTFlops: number;
  cloudStoragePB: number;
  bandwidthTbps: number;
  ecoScore: number;
  securityRating: number;
  totalPopulation: number;
  cityScore: number;
  cityRankTitle: string;
  cityRankTitleRo?: string;
  cityRankTitleEn?: string;
}

export interface CityIncident {
  id: string;
  type: 'traffic_spike' | 'phishing_threat' | 'data_recovery' | 'eco_audit' | 'quantum_surge';
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
  tileIndex: number;
  rewardCoins: number;
  rewardXP: number;
  expiresAt: number;
}

export interface CyberCityData {
  id: string;
  studentId: string;
  studentName: string;
  cityName: string;
  gridSize: number; // default 5 (5x5 = 25 tiles)
  buildings: Record<number, CityBuilding>;
  likesCount: number;
  totalUpgradesDone: number;
  activeIncidents?: CityIncident[];
  resolvedIncidentsCount: number;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
  demoLabelRo?: string;
  demoLabelEn?: string;
}

export interface StudentDiploma {
  id: string; // e.g. 'g6_presentation1', 'g6_scratch2'
  courseId: string;
  titleRo: string;
  titleEn: string;
  grade: 'Clasa a V-a' | 'Clasa a VI-a' | 'Clasa a VII-a' | 'Clasa a VIII-a';
  studentName: string;
  userEmail?: string;
  awardedAt: string; // ISO format
  score: number;
  maxScore: number;
  calificativ: string;
  timeSpentSeconds: number;
  officialRef?: string;
}

export interface DailyStreakInfo {
  current: number;
  best: number;
  lastActiveDate: string; // YYYY-MM-DD
  activeDays: string[];   // recent YYYY-MM-DD dates (last 30 days)
}

export interface DailyQuestState {
  date: string;           // YYYY-MM-DD
  claimedIds: string[];
  completedLessonToday?: boolean;
  playedArcadeToday?: boolean;
  visitedCarnetToday?: boolean;
}

export interface SandboxSnippet {
  code: string;
  css?: string;
  stdin?: string;
  updatedAt: string;
}

export interface SandboxProgress {
  solvedIds: string[];
  snippets: Record<string, SandboxSnippet>;
  updatedAt?: string;
}

export interface QuickEvalAttempt {
  id: string;
  gradeFilter: 'all' | 5 | 6 | 7 | 8;
  difficulty: 'all' | 'easy' | 'medium' | 'hard';
  score: number;
  maxScore: number;
  nota: number;
  correctCount: number;
  totalQuestions: number;
  elapsedSeconds: number;
  xpAwarded?: number;
  completedAt: string;
}

export interface ViceClickerCloudSave {
  version: number;
  cash: number;
  lifetimeCash: number;
  shards: number;
  prestigeCount: number;
  reputationTokens: number;
  currentLevelIdx: number;
  highestLevelIdx: number;
  districtDamage: number;
  bossesDefeated: number;
  hacksSolved: number;
  vcpdCleared: number;
  totalClicks: number;
  rigCounts: Record<string, number>;
  clickTechLevels: Record<string, number>;
  crewLevels: Record<string, number>;
  vehicleOwnedIds: string[];
  prestigePerks: Record<string, number>;
  unlockedAchievements: string[];
  rankScore: number;
  lastSavedAt: number;
}

export interface DoomsdayCloudSave {
  version: number;
  flops: number;
  lifetimeFlops: number;
  shards: number;
  infinityFragments: number;
  prestigeCount: number;
  currentSectorIdx: number;
  highestSectorIdx: number;
  sectorProgress: number;
  bossesDefeated: number;
  puzzlesSolved: number;
  breachesPatched: number;
  terminalStrikes: number;
  totalClicks: number;
  unitCounts: Record<string, number>;
  techTreeLevels: Record<string, number>;
  armorLevels: Record<string, number>;
  prestigePerks: Record<string, number>;
  unlockedAchievements: string[];
  rankScore: number;
  lastSavedAt: number;
}

export interface NexusDefenseCloudSave {
  version: number;
  highestWaveByMap: Record<string, number>;
  clearedMapIds: string[];
  totalEnemiesPurged: number;
  bossesDefeated: number;
  tacticalQuizzesSolved: number;
  bestEndlessWave: number;
  rankScore: number;
  lastSavedAt: number;
}

export interface CyberPulseDashCloudSave {
  version: number;
  bestPercentByLevel: Record<string, number>;
  clearedLevelIds: string[];
  coinsByLevel: Record<string, number[]>;
  totalAttempts: number;
  totalJumps: number;
  boolGatesSolved: number;
  bestEndlessMeters: number;
  bits: number;
  unlockedSkins: string[];
  unlockedTrails: string[];
  equippedSkin: string;
  equippedTrail: string;
  rankScore: number;
  lastSavedAt: number;
}

export interface CyberDashBeatWaveCloudSave {
  version: number;
  bestPercentByStage: Record<string, number>;
  clearedStageIds: string[];
  obbyClearedStageIds: string[];
  starsByStage: Record<string, number[]>;
  totalAttempts: number;
  totalTaps: number;
  onBeatHits: number;
  bestCombo: number;
  vaultQuizzesSolved: number;
  bestEndlessMeters: number;
  shards: number;
  unlockedChassis: string[];
  unlockedTrails: string[];
  unlockedSynths: string[];
  equippedChassis: string;
  equippedTrail: string;
  equippedSynth: string;
  rankScore: number;
  lastSavedAt: number;
}

export interface BattleworldIncursionCloudSave {
  version: number;
  clearedSectorIds: string[];
  bestWaveBySector: Record<string, number>;
  bestEndlessWave: number;
  totalBossesDefeated: number;
  totalRiftsSealed: number;
  techOverridesSolved: number;
  shards: number;
  unlockedHeroIds: string[];
  squadHeroIds: string[];
  heroLevels: Record<string, number>;
  unlockedAchievements: string[];
  herbieLevel: number;
  totalDamageDealt: number;
  rankScore: number;
  lastSavedAt: number;
}

export interface WhatIsMillionaireCloudSave {
  version: number;
  bestTierReached: number;
  bestPrizeMoney: number;
  millionaireWins: number;
  cleanNoLifelineRuns: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
  fastAnswersCount: number;
  seenQuestionIds: string[];
  unlockedQuestionIds: string[];
  unlockedAchievements: string[];
  rankScore: number;
  lastSavedAt: number;
}

export interface StudentProfile {
  id: string;
  username: string;
  usernameLower: string;
  passwordHash: string;
  avatar: string;
  schoolId?: string;
  classGrade?: string; // e.g. '5', '6', '7', '8' or '7A'
  classId?: string;
  classCode?: string;
  className?: string;
  isSuspended?: boolean;
  arcadeScores: ArcadeScores;
  lessonsProgress: LessonsProgress;
  duelStats?: DuelStats;
  byteCoins?: number;
  inventory?: StudentInventory;
  equipped?: EquippedItems;
  cyberCity?: CyberCityData;
  viceClickerSave?: ViceClickerCloudSave;
  doomsdaySave?: DoomsdayCloudSave;
  nexusDefenseSave?: NexusDefenseCloudSave;
  cyberPulseDashSave?: CyberPulseDashCloudSave;
  cyberDashBeatWaveSave?: CyberDashBeatWaveCloudSave;
  battleworldIncursionSave?: BattleworldIncursionCloudSave;
  whatIsMillionaireSave?: WhatIsMillionaireCloudSave;
  realOrAiSave?: import('./data/realOrAiData').RealOrAiCloudSave;
  diplomas?: Record<string, StudentDiploma>;
  dailyStreak?: DailyStreakInfo;
  dailyQuests?: DailyQuestState;
  unlockedBadgeIds?: string[];
  sandboxProgress?: SandboxProgress;
  quickEvalHistory?: QuickEvalAttempt[];
  quickEvalXP?: number;
  carnetUpdatedAt?: string;
  totalXP: number;
  createdAt: string;
  lastActiveAt: string;
}

export interface School {
  id: string;
  name: string;
  code: string;
  city: string;
  active: boolean;
  createdAt: number;
  notes?: string;
}

export interface ClassroomGroup {
  id: string;
  code: string; // e.g. 'TIC-7B-482'
  name: string; // e.g. 'Clasa a VII-a B'
  gradeNum: 5 | 6 | 7 | 8;
  schoolId: string;
  teacherName: string;
  academicYear: string;
  memberUsernames: string[];
  memberIds: string[];
  archived?: boolean;
  createdAt: number;
  updatedAt: number;
}

export type AssignmentTaskType = 'mission' | 'sandbox' | 'eval' | 'arcade';

export interface AssignmentTaskItem {
  id: string;
  type: AssignmentTaskType;
  labelRo: string;
  labelEn: string;
  missionId?: AllMissionId;
  minScore?: number;
  challengeId?: string;
  sandboxLang?: 'cpp' | 'python' | 'html';
  evalGrade?: 'all' | 5 | 6 | 7 | 8;
  minNota?: number;
  gameKey?: keyof Omit<ArcadeScores, 'totalArcade'>;
  minArcadeScore?: number;
}

export interface ClassAssignment {
  id: string;
  title: string;
  description?: string;
  classId: string; // ClassroomGroup.id or 'ALL'
  className: string;
  schoolId: string;
  teacherName: string;
  dueDate: string; // ISO datetime-local string e.g. '2026-11-28T20:00'
  status: 'active' | 'closed';
  tasks: AssignmentTaskItem[];
  createdAt: number;
  updatedAt: number;
}

export type LiveQuizPhase = 'lobby' | 'question' | 'reveal' | 'leaderboard' | 'finished';

export interface LiveQuizQuestionItem {
  id: string;
  promptRo: string;
  promptEn: string;
  optionsRo: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationRo: string;
  explanationEn: string;
  topicRo: string;
  topicEn: string;
  grade: 5 | 6 | 7 | 8;
}

export interface LiveQuizAnswerRecord {
  optionIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
  answeredAt: number;
}

export interface LiveQuizParticipant {
  id: string;
  studentId?: string;
  name: string;
  avatar: string;
  score: number;
  correctCount: number;
  streak: number;
  answers: Record<string, LiveQuizAnswerRecord>;
  joinedAt: number;
  lastSeenAt: number;
}

export interface LiveQuizSession {
  id: string;
  pin: string; // 6 digits
  title: string;
  classId?: string;
  className?: string;
  schoolId: string;
  teacherName: string;
  phase: LiveQuizPhase;
  currentQuestionIndex: number;
  questionStartedAt: number;
  secondsPerQuestion: number;
  questions: LiveQuizQuestionItem[];
  gradesLogged?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Teacher {
  id: string;
  email: string;
  name: string;
  schoolId: string;
  schoolName?: string;
  role: 'teacher';
  approved: boolean;
  createdAt: number;
  lastLogin?: number;
}

export interface SuperAdminUser {
  uid: string;
  email: string;
  name: string;
  role: 'superadmin';
  createdAt: number;
  lastLogin: number;
}



