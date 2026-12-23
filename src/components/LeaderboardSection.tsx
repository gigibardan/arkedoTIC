import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Crown, 
  Medal, 
  Flame, 
  Sparkles, 
  Gamepad2, 
  BookOpen, 
  Star, 
  Search, 
  RefreshCw, 
  ChevronDown, 
  ChevronUp, 
  Info, 
  User, 
  CheckCircle2, 
  Layers,
  Swords,
  ShieldCheck,
  Cpu,
  Keyboard,
  HelpCircle,
  Building2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { StudentProfile, School } from '../types';
import { getAllStudents, getActiveStudent, computeLessonXP } from '../lib/studentAuthService';
import { getActiveSchools } from '../lib/schoolService';
import { sounds } from '../utils/audio';

interface LeaderboardSectionProps {
  currentStudentName: string;
  onOpenArcade?: () => void;
  onOpenLoginModal?: () => void;
  onOpenDuel?: () => void;
}

type TabType = 'total' | 'arcade' | 'lessons' | 'duels';

export const LeaderboardSection: React.FC<LeaderboardSectionProps> = ({
  currentStudentName,
  onOpenArcade,
  onOpenLoginModal,
  onOpenDuel
}) => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>('total');
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [schools, setSchools] = useState<School[]>([]);
  const [selectedSchoolFilter, setSelectedSchoolFilter] = useState<string>('all');
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllRows, setShowAllRows] = useState<boolean>(false);
  const [selectedStudentForDetails, setSelectedStudentForDetails] = useState<StudentProfile | null>(null);

  const fetchLeaderboard = async () => {
    setLoading(true);
    const [data, schoolsData] = await Promise.all([
      getAllStudents(),
      getActiveSchools()
    ]);
    setStudents(data);
    setSchools(schoolsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  useEffect(() => {
    if (!selectedStudentForDetails) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStudentForDetails(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStudentForDetails]);

  // Sort according to tab
  const sortedStudents = [...students].sort((a, b) => {
    if (activeTab === 'total') {
      const aTotal = typeof a.totalXP === 'number'
        ? a.totalXP
        : ((a.arcadeScores?.totalArcade || 0) + (a.lessonsProgress?.totalLessonScore || 0) + (a.duelStats?.duelPoints || 0) + (a.quickEvalXP || 0));
      const bTotal = typeof b.totalXP === 'number'
        ? b.totalXP
        : ((b.arcadeScores?.totalArcade || 0) + (b.lessonsProgress?.totalLessonScore || 0) + (b.duelStats?.duelPoints || 0) + (b.quickEvalXP || 0));
      return bTotal - aTotal;
    }
    if (activeTab === 'arcade') {
      return (b.arcadeScores?.totalArcade || 0) - (a.arcadeScores?.totalArcade || 0);
    }
    if (activeTab === 'lessons') {
      return (b.lessonsProgress?.totalLessonScore || 0) - (a.lessonsProgress?.totalLessonScore || 0);
    }
    // duels: sort by Duel XP with victories as tiebreaker (matches displayed value)
    const diff = (b.duelStats?.duelPoints || 0) - (a.duelStats?.duelPoints || 0);
    if (diff !== 0) return diff;
    return (b.duelStats?.wins || 0) - (a.duelStats?.wins || 0);
  });

  const filteredStudents = sortedStudents.filter((s) => {
    const matchesSearch = s.username.toLowerCase().includes(searchQuery.toLowerCase().trim());
    const matchesSchool = selectedSchoolFilter === 'all' || (s.schoolId || 'scoala_pilot_01') === selectedSchoolFilter;
    
    // Smart Grade Matching
    const lp = s.lessonsProgress as any;
    const hasG8 = lp && Object.keys(lp).some(k => k.startsWith('g8_') && lp[k]?.score > 0);
    const hasG7 = lp && Object.keys(lp).some(k => k.startsWith('g7_') && lp[k]?.score > 0);
    const hasG6 = lp && Object.keys(lp).some(k => (k.startsWith('g6') || k.includes('cyber6') || k.includes('model3d') || k.includes('presentation')) && lp[k]?.score > 0);
    const hasG5 = lp && Object.keys(lp).some(k => ['hardware', 'files', 'internet1', 'internet2', 'text1', 'text2', 'algo1', 'algo2', 'scratch1', 'scratch2'].includes(k) && lp[k]?.score > 0);

    let matchesGrade = true;
    if (selectedGradeFilter === '8') {
      matchesGrade = (s.classGrade?.includes('8')) || hasG8;
    } else if (selectedGradeFilter === '7') {
      matchesGrade = (s.classGrade?.includes('7')) || hasG7 || (!hasG5 && !hasG6 && !hasG8 && !s.classGrade);
    } else if (selectedGradeFilter === '6') {
      matchesGrade = (s.classGrade?.includes('6')) || hasG6;
    } else if (selectedGradeFilter === '5') {
      matchesGrade = (s.classGrade?.includes('5')) || hasG5;
    }

    return matchesSearch && matchesSchool && matchesGrade;
  });

  const topThree = filteredStudents.slice(0, 3);
  const remainingStudents = showAllRows ? filteredStudents.slice(3) : filteredStudents.slice(3, 10);

  const getScoreValue = (student: StudentProfile) => {
    if (activeTab === 'total') {
      return typeof student.totalXP === 'number'
        ? student.totalXP
        : ((student.arcadeScores?.totalArcade || 0) + (student.lessonsProgress?.totalLessonScore || 0) + (student.duelStats?.duelPoints || 0) + (student.quickEvalXP || 0));
    }
    if (activeTab === 'arcade') {
      return student.arcadeScores?.totalArcade || 0;
    }
    if (activeTab === 'lessons') {
      return student.lessonsProgress?.totalLessonScore || 0;
    }
    return student.duelStats?.duelPoints || 0;
  };

  const getTabLabel = () => {
    if (activeTab === 'total') return lang === 'en' ? 'Total XP' : 'Total XP';
    if (activeTab === 'arcade') return lang === 'en' ? 'Arcade Pts' : 'Puncte Arcade';
    if (activeTab === 'lessons') return lang === 'en' ? 'Lesson Pts' : 'Puncte Lecții';
    return lang === 'en' ? 'Duel XP' : 'XP Duel 1v1';
  };

  return (
    <div className="bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-950 border-2 border-indigo-500/30 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 shadow-2xl relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
        {/* Header Section with Title, Tabs and Filters */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-slate-800 pb-4 sm:pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-slate-950 shadow-md shrink-0">
                <Trophy className="w-4 h-4 fill-slate-950" />
              </div>
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-amber-400">
                {lang === 'en' ? 'Classroom Hall of Fame' : 'Clasamentul Campionilor TIC'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading text-balance">
              {lang === 'en' ? 'Live Student Leaderboard' : 'Topul Elevilor & Recorduri'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {lang === 'en' 
                ? 'Scores update dynamically across lab sessions. Compete in 34 Arcade Mini-Games & Mastery Lessons!'
                : 'Salvat în Cloud între ore. Competiție la cele 34 de Jocuri Arcade și Misiunile din Manual!'}
            </p>
          </div>

          {/* Action Tabs & Filters */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap xl:flex-col xl:items-end gap-2.5 w-full xl:w-auto">
            <div className="bg-slate-950 p-1 rounded-2xl border border-slate-800 grid grid-cols-2 sm:flex sm:items-center gap-1 w-full sm:w-auto">
              <button
                onClick={() => {
                  setActiveTab('total');
                  sounds.playClick();
                }}
                className={`px-2.5 sm:px-3 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-95 min-h-[38px] whitespace-nowrap ${
                  activeTab === 'total'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'en' ? 'Total XP' : 'Total General'}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('arcade');
                  sounds.playClick();
                }}
                className={`px-2.5 sm:px-3 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-95 min-h-[38px] whitespace-nowrap ${
                  activeTab === 'arcade'
                    ? 'bg-indigo-600 text-white shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'en' ? 'Arcade' : 'Jocuri Arcade'}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('lessons');
                  sounds.playClick();
                }}
                className={`px-2.5 sm:px-3 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-95 min-h-[38px] whitespace-nowrap ${
                  activeTab === 'lessons'
                    ? 'bg-teal-600 text-white shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'en' ? 'Lessons' : 'Lecții'}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('duels');
                  sounds.playClick();
                }}
                className={`px-2.5 sm:px-3 py-2 rounded-xl text-[11px] xs:text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-95 min-h-[38px] whitespace-nowrap ${
                  activeTab === 'duels'
                    ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Swords className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{lang === 'en' ? 'Duels 1v1' : 'Dueluri 1v1'}</span>
              </button>
            </div>

            <div className="grid grid-cols-[1fr_1.25fr_auto] sm:flex sm:items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
              {/* Grade Filter */}
              <select
                value={selectedGradeFilter}
                onChange={(e) => {
                  setSelectedGradeFilter(e.target.value);
                  sounds.playClick();
                }}
                aria-label={lang === 'en' ? 'Filter by Grade' : 'Filtrează după Clasă'}
                className="w-full sm:w-auto min-w-0 bg-slate-950 border border-slate-800 rounded-xl px-2.5 sm:px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer min-h-[40px] truncate touch-manipulation"
              >
                <option value="all">{lang === 'en' ? 'All Grades' : 'Toate Clasele'}</option>
                <option value="5">{lang === 'en' ? 'Grade 5' : 'Clasa a V-a'}</option>
                <option value="6">{lang === 'en' ? 'Grade 6' : 'Clasa a VI-a'}</option>
                <option value="7">{lang === 'en' ? 'Grade 7' : 'Clasa a VII-a'}</option>
                <option value="8">{lang === 'en' ? 'Grade 8' : 'Clasa a VIII-a'}</option>
              </select>

              {/* School Filter */}
              <div className="relative min-w-0 sm:w-[210px]">
                <Building2 className="w-3.5 h-3.5 absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-indigo-400 pointer-events-none" />
                <select
                  value={selectedSchoolFilter}
                  onChange={(e) => {
                    setSelectedSchoolFilter(e.target.value);
                    sounds.playClick();
                  }}
                  aria-label={lang === 'en' ? 'Filter by School' : 'Filtrează după Școală'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-7 sm:pl-8 pr-2 sm:pr-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer min-h-[40px] truncate touch-manipulation"
                >
                  <option value="all">{lang === 'en' ? 'All Schools' : 'Toate Școlile'}</option>
                  {schools.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.city})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  sounds.playClick();
                  fetchLeaderboard();
                }}
                className="p-2 min-w-[40px] min-h-[40px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition cursor-pointer flex items-center justify-center shrink-0"
                title={lang === 'en' ? 'Refresh Leaderboard' : 'Actualizează Clasamentul'}
                aria-label={lang === 'en' ? 'Refresh Leaderboard' : 'Actualizează Clasamentul'}
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-teal-400' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Top 3 Olympic Podium View */}
        {filteredStudents.length > 0 ? (
          <div className="pt-4 pb-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end max-w-3xl mx-auto">
              {/* Silver - 2nd Place */}
              {topThree[1] ? (
                <button
                  type="button"
                  onClick={() => setSelectedStudentForDetails(topThree[1])}
                  className="order-2 md:order-1 bg-slate-950/75 border-2 border-slate-700 hover:border-slate-500 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 flex flex-col items-center text-center cursor-pointer transition-colors relative group shadow-xl"
                >
                  <div className="absolute -top-3 px-3 py-0.5 rounded-full bg-slate-700 border border-slate-500 text-slate-200 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                    <Medal className="w-3 h-3 text-slate-300" />
                    <span>#2 {lang === 'en' ? 'Silver' : 'Argint'}</span>
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-500 flex items-center justify-center text-3xl shadow-lg mt-2 mb-2">
                    {topThree[1].avatar || '🎓'}
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white font-heading truncate max-w-full">
                    {topThree[1].username}
                  </h3>

                  <div className="mt-1 text-lg font-black text-slate-200 font-mono tabular-nums">
                    {getScoreValue(topThree[1]).toLocaleString()}
                    <span className="text-[10px] text-slate-400 ml-1 font-sans">{getTabLabel()}</span>
                  </div>

                  <span className="text-[11px] text-teal-400 mt-2 font-mono group-hover:underline flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    {lang === 'en' ? 'View breakdown' : 'Vezi detalii'}
                  </span>
                </button>
              ) : (
                <div className="order-2 md:order-1 h-32 sm:h-36 border-2 border-dashed border-slate-800 rounded-2xl sm:rounded-3xl flex items-center justify-center text-slate-400 text-xs font-mono">
                  #2 {lang === 'en' ? 'Awaiting' : 'În așteptare'}
                </div>
              )}

              {/* Gold - 1st Place */}
              {topThree[0] ? (
                <button
                  type="button"
                  onClick={() => setSelectedStudentForDetails(topThree[0])}
                  className="order-1 md:order-2 bg-gradient-to-b from-amber-500/15 via-slate-950/90 to-slate-950 border-2 border-amber-400 hover:border-amber-300 shadow-2xl shadow-amber-500/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col items-center text-center cursor-pointer transition-colors relative group md:-translate-y-2 ring-2 ring-amber-400/30"
                >
                  <div className="absolute -top-3.5 px-3.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <Crown className="w-3.5 h-3.5 fill-current" />
                    <span>#1 {lang === 'en' ? 'Champion' : 'Campion'}</span>
                  </div>

                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-4xl shadow-xl shadow-amber-500/30 mt-2 mb-2">
                    {topThree[0].avatar || '👑'}
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-amber-200 font-heading truncate max-w-full">
                    {topThree[0].username}
                  </h3>

                  <div className="mt-1 text-2xl font-black text-amber-400 font-mono tracking-tight tabular-nums">
                    {getScoreValue(topThree[0]).toLocaleString()}
                    <span className="text-xs text-amber-300/80 ml-1.5 font-sans font-bold">{getTabLabel()}</span>
                  </div>

                  <span className="text-[11px] text-amber-300 mt-2 font-mono group-hover:underline flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    {lang === 'en' ? 'View breakdown' : 'Vezi detalii scoruri'}
                  </span>
                </button>
              ) : (
                <div className="order-1 md:order-2 h-44 border-2 border-dashed border-amber-500/30 rounded-3xl flex items-center justify-center text-amber-300/85 text-xs font-mono">
                  #1 {lang === 'en' ? 'Awaiting Champion' : 'Fii primul campion!'}
                </div>
              )}

              {/* Bronze - 3rd Place */}
              {topThree[2] ? (
                <button
                  type="button"
                  onClick={() => setSelectedStudentForDetails(topThree[2])}
                  className="order-3 md:order-3 bg-slate-950/75 border-2 border-amber-800/80 hover:border-amber-600 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 flex flex-col items-center text-center cursor-pointer transition-colors relative group shadow-xl"
                >
                  <div className="absolute -top-3 px-3 py-0.5 rounded-full bg-amber-900 border border-amber-700 text-amber-200 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                    <Medal className="w-3 h-3 text-amber-500" />
                    <span>#3 {lang === 'en' ? 'Bronze' : 'Bronz'}</span>
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-700 to-amber-900 flex items-center justify-center text-3xl shadow-lg mt-2 mb-2">
                    {topThree[2].avatar || '🥉'}
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white font-heading truncate max-w-full">
                    {topThree[2].username}
                  </h3>

                  <div className="mt-1 text-lg font-black text-amber-400 font-mono tabular-nums">
                    {getScoreValue(topThree[2]).toLocaleString()}
                    <span className="text-[10px] text-slate-400 ml-1 font-sans">{getTabLabel()}</span>
                  </div>

                  <span className="text-[11px] text-teal-400 mt-2 font-mono group-hover:underline flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    {lang === 'en' ? 'View breakdown' : 'Vezi detalii'}
                  </span>
                </button>
              ) : (
                <div className="order-3 md:order-3 h-36 border-2 border-dashed border-slate-800 rounded-3xl flex items-center justify-center text-slate-400 text-xs font-mono">
                  #3 {lang === 'en' ? 'Awaiting' : 'În așteptare'}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-10 bg-slate-950/60 rounded-2xl border border-slate-800">
            <div className="text-3xl mb-2">🏆✨</div>
            <p className="text-sm text-slate-300 font-medium">
              {lang === 'en' 
                ? 'No registered scores yet! Play any Arcade game or Lesson to take the #1 spot!'
                : 'Niciun scor înregistrat încă! Joacă un joc din Arcade sau începe o lecție pentru a ocupa Locul 1!'}
            </p>
          </div>
        )}

        {/* Search and Table of All Students */}
        {filteredStudents.length > 3 && (
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{lang === 'en' ? 'All Cadet Rankings (4+)' : 'Toate Pozițiile Elevilor'}</span>
              </div>

              {/* Quick Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Search student...' : 'Caută elev...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 min-h-[40px]"
                />
              </div>
            </div>

            {/* Cadet rows */}
            <div className="flex flex-col gap-2">
              {remainingStudents.map((student, idx) => {
                const rank = idx + 4;
                const isCurrent = currentStudentName && student.username.toLowerCase() === currentStudentName.toLowerCase();
                const score = getScoreValue(student);

                return (
                  <button
                    type="button"
                    key={student.id}
                    onClick={() => setSelectedStudentForDetails(student)}
                    className={`w-full text-left p-3 rounded-2xl border transition flex items-center justify-between gap-3 cursor-pointer ${
                      isCurrent
                        ? 'bg-indigo-950/40 border-indigo-500/80 ring-2 ring-indigo-500/30'
                        : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-400 flex items-center justify-center shrink-0 tabular-nums">
                        #{rank}
                      </div>
                      <div className="text-xl shrink-0">{student.avatar || '🎓'}</div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-white truncate">
                            {student.username}
                          </span>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-[10px] font-bold text-indigo-300 font-mono shrink-0">
                              {lang === 'en' ? 'YOU' : 'TU'}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono tabular-nums truncate">
                          {activeTab === 'duels'
                            ? `${student.duelStats?.matchesPlayed || 0} meciuri · ${student.duelStats?.wins || 0} victorii · +${student.duelStats?.duelPoints || 0} XP`
                            : `${student.arcadeScores?.totalArcade ? `${student.arcadeScores.totalArcade} pts arcade` : '0 arcade'} · ${student.lessonsProgress?.totalLessonScore ? `${student.lessonsProgress.totalLessonScore} pts lecții` : '0 lecții'}`
                          }
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-black text-amber-400 font-mono tabular-nums">
                        {score.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {getTabLabel()}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {filteredStudents.length > 10 && (
              <button
                type="button"
                onClick={() => setShowAllRows(!showAllRows)}
                className="self-center mt-2 px-4 py-2 min-h-[38px] rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer"
              >
                {showAllRows ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Show Top 10 only' : 'Afișează doar Top 10'}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>{lang === 'en' ? `Show all (${filteredStudents.length})` : `Arată toți elevii (${filteredStudents.length})`}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* POPUP MODAL: STUDENT SCORE BREAKDOWN */}
      {selectedStudentForDetails && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedStudentForDetails(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border-2 border-indigo-500/40 rounded-2xl sm:rounded-3xl max-w-2xl w-full p-3.5 sm:p-6 shadow-2xl flex flex-col gap-4 sm:gap-5 max-h-[90dvh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-2xl shadow shrink-0">
                  {selectedStudentForDetails.avatar || '🎓'}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-black text-white font-heading truncate">
                    {selectedStudentForDetails.username}
                  </h3>
                  <div className="text-xs text-amber-400 font-mono font-bold tabular-nums">
                    Total XP: {selectedStudentForDetails.totalXP?.toLocaleString() || 0} pts
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedStudentForDetails(null)}
                aria-label={lang === 'en' ? 'Close' : 'Închide'}
                className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Breakdown of Arcade Games */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5">
                <Gamepad2 className="w-4 h-4 shrink-0" />
                <span>{lang === 'en' ? 'Top Arcade Games Performance' : 'Defalcare Recorduri - Jocuri Arcade'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs tabular-nums">
                {/* 1. Typing */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">⌨️ Typing Sprint</span>
                  <span className="font-mono font-bold text-cyan-300">
                    {selectedStudentForDetails.arcadeScores?.typing || 0} WPM (
                    {(selectedStudentForDetails.arcadeScores?.typing || 0) <= 250
                      ? (selectedStudentForDetails.arcadeScores?.typing || 0) * 25
                      : selectedStudentForDetails.arcadeScores?.typing || 0}{' '}
                    pts)
                  </span>
                </div>

                {/* 2. Mouse Agility */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🖱️ Mouse Agility</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {selectedStudentForDetails.arcadeScores?.mouse || 0} pts
                  </span>
                </div>

                {/* 3. 2048 Bitwise */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🔢 2048 Bitwise</span>
                  <span className="font-mono font-bold text-amber-400">
                    {selectedStudentForDetails.arcadeScores?.game2048 || 0} pts
                  </span>
                </div>

                {/* 4. PC Builder */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🛠️ PC Builder</span>
                  <span className="font-mono font-bold text-blue-400">
                    {selectedStudentForDetails.arcadeScores?.pcbuilder || 0} pts
                  </span>
                </div>

                {/* 5. Cyber Detective */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🛡️ Cyber Detective</span>
                  <span className="font-mono font-bold text-rose-400">
                    {selectedStudentForDetails.arcadeScores?.detective || 0} pts
                  </span>
                </div>

                {/* 6. Files Organizer */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">📁 File Organizer</span>
                  <span className="font-mono font-bold text-yellow-400">
                    {selectedStudentForDetails.arcadeScores?.files || 0} pts
                  </span>
                </div>

                {/* 7. Binary Factory */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">💡 Binary Factory</span>
                  <span className="font-mono font-bold text-orange-400">
                    {selectedStudentForDetails.arcadeScores?.binary_factory || 0} pts
                  </span>
                </div>

                {/* 8. Algorithm Maze */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🧩 Algo Maze</span>
                  <span className="font-mono font-bold text-purple-400">
                    {selectedStudentForDetails.arcadeScores?.maze || 0} pts
                  </span>
                </div>

                {/* 9. Firewall Defender */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🔥 Firewall Defender</span>
                  <span className="font-mono font-bold text-red-400">
                    {selectedStudentForDetails.arcadeScores?.firewall || 0} pts
                  </span>
                </div>

                {/* 10. RGB Pixel Master */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🎨 RGB Pixel Master</span>
                  <span className="font-mono font-bold text-teal-400">
                    {selectedStudentForDetails.arcadeScores?.rgb_pixel || 0} pts
                  </span>
                </div>

                {/* 11. Byte Slider 3x3 */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🧩 Byte Slider 3×3</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {selectedStudentForDetails.arcadeScores?.byte_slider || 0} pts
                  </span>
                </div>

                {/* 12. File-Drop (Tetris cu Fișiere) */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">⚡ File-Drop (Tetris)</span>
                  <span className="font-mono font-bold text-sky-400">
                    {selectedStudentForDetails.arcadeScores?.file_drop || 0} pts
                  </span>
                </div>

                {/* 13. Cyber-Safe Minesweeper (Căutătorul de Viruși) */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">☣️ Cyber-Safe (Viruși)</span>
                  <span className="font-mono font-bold text-rose-400">
                    {selectedStudentForDetails.arcadeScores?.virus_sweeper || 0} pts
                  </span>
                </div>

                {/* 14. Cyber Dino: Matrix Rush */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🦖 Cyber Dino Runner</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {selectedStudentForDetails.arcadeScores?.cyber_dino || 0} pts
                  </span>
                </div>

                {/* 15. Redstone Logic Lab */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">⛏️ Redstone Logic Lab</span>
                  <span className="font-mono font-bold text-rose-400">
                    {selectedStudentForDetails.arcadeScores?.redstone_lab || 0} pts
                  </span>
                </div>

                {/* 16. Voxel Architect */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🧱 Voxel Architect</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {selectedStudentForDetails.arcadeScores?.voxel_architect || 0} pts
                  </span>
                </div>

                {/* 17. Roblox Blox Clicker */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🟥 Roblox Blox Clicker</span>
                  <span className="font-mono font-bold text-amber-400">
                    {selectedStudentForDetails.arcadeScores?.roblox_clicker || 0} pts
                  </span>
                </div>

                {/* 18. Vice Leonida Clicker */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">💎 Vice Leonida Clicker</span>
                  <span className="font-mono font-bold text-fuchsia-400">
                    {selectedStudentForDetails.arcadeScores?.vice_leonida_clicker || 0} pts
                  </span>
                </div>

                {/* 19. Doomsday Protocol */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">⚛️ Doomsday Protocol</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {selectedStudentForDetails.arcadeScores?.doomsday_protocol || 0} pts
                  </span>
                </div>

                {/* 20. Nexus Defense TD */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🗼 Nexus Defense TD</span>
                  <span className="font-mono font-bold text-cyan-400">
                    {selectedStudentForDetails.arcadeScores?.nexus_defense_td || 0} pts
                  </span>
                </div>

                {/* 21. Cyber Pulse Dash */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">⚡ Cyber Pulse Dash</span>
                  <span className="font-mono font-bold text-indigo-400">
                    {selectedStudentForDetails.arcadeScores?.cyber_pulse_dash || 0} pts
                  </span>
                </div>

                {/* 22. Cyber Dash: Beat Wave */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🌊 Cyber Dash: Beat Wave</span>
                  <span className="font-mono font-bold text-cyan-400">
                    {selectedStudentForDetails.arcadeScores?.cyber_dash_beat_wave || 0} pts
                  </span>
                </div>

                {/* 23. Battleworld: Doomsday Incursion */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">⚔️ Battleworld: Doomsday</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {selectedStudentForDetails.arcadeScores?.battleworld_incursion || 0} pts
                  </span>
                </div>

                {/* 24. Milionarul TIC: Ce este X? */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">💰 Milionarul TIC: Ce este X?</span>
                  <span className="font-mono font-bold text-amber-400">
                    {selectedStudentForDetails.arcadeScores?.what_is_millionaire || 0} pts
                  </span>
                </div>

                {/* 25. Real sau AI? Laborator Forensic */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🔍 Real sau AI? (Forensic)</span>
                  <span className="font-mono font-bold text-teal-300">
                    {selectedStudentForDetails.arcadeScores?.real_or_ai || 0} pts
                  </span>
                </div>

                {/* 26. OJI / BAC 2027: Predictor C++ & Pseudocod */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">📐 OJI / BAC 2027 Predictor</span>
                  <span className="font-mono font-bold text-emerald-300">
                    {selectedStudentForDetails.arcadeScores?.bac_oji_predictor || 0} pts
                  </span>
                </div>

                {/* 27. PhishShield 2027: Atacuri AI & Vishing */}
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">🛡️ PhishShield 2027 (AI/Vishing)</span>
                  <span className="font-mono font-bold text-teal-300">
                    {selectedStudentForDetails.arcadeScores?.phish_shield_2027 || 0} pts
                  </span>
                </div>
              </div>

              <div className="mt-3 p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex justify-between items-center text-xs tabular-nums">
                <span className="font-bold text-indigo-300">
                  {lang === 'en' ? 'Total Arcade Games Score:' : 'Punctaj Total Mini-Jocuri:'}
                </span>
                <span className="font-mono font-black text-sm text-indigo-200">
                  {selectedStudentForDetails.arcadeScores?.totalArcade || 0} pts
                </span>
              </div>
            </div>

            {/* Breakdown of Practical Lessons */}
            <div className="border-t border-slate-800 pt-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-3 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{lang === 'en' ? 'Textbook Interactive Missions' : 'Misiuni Interactive din Manual'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs tabular-nums">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">💻 Hardware</span>
                    {selectedStudentForDetails.lessonsProgress?.hardware?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.hardware.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-teal-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.hardware || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">📁 Arbore Fișiere</span>
                    {selectedStudentForDetails.lessonsProgress?.files?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.files.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-teal-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.files || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">🌐 Internet 1 (WWW)</span>
                    {selectedStudentForDetails.lessonsProgress?.internet1?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.internet1.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-teal-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.internet1 || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">🛡️ Internet 2 (Siguranță)</span>
                    {selectedStudentForDetails.lessonsProgress?.internet2?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.internet2.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-teal-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.internet2 || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">📝 Text 4A (Word & Formatare)</span>
                    {selectedStudentForDetails.lessonsProgress?.text1?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.text1.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-blue-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.text1 || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">📊 Text 4B (Tabele & Paginare)</span>
                    {selectedStudentForDetails.lessonsProgress?.text2?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.text2.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-emerald-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.text2 || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">🖋️ VII: Word 1A (Tipografie)</span>
                    {selectedStudentForDetails.lessonsProgress?.g7_word_a?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.g7_word_a.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-blue-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.g7_word_a || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">📐 VII: Word 1B (Machetare)</span>
                    {selectedStudentForDetails.lessonsProgress?.g7_word_b?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.g7_word_b.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-sky-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.g7_word_b || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">🎙️ VII: Audio 2A (WavePad)</span>
                    {selectedStudentForDetails.lessonsProgress?.g7_audio_a?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.g7_audio_a.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-amber-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.g7_audio_a || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">🎬 VII: Video 2B (VideoPad)</span>
                    {selectedStudentForDetails.lessonsProgress?.g7_video_b?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.g7_video_b.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-rose-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.g7_video_b || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">👥 VII: Cloud 3A (Docs/Slides)</span>
                    {selectedStudentForDetails.lessonsProgress?.g7_cloud_a?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.g7_cloud_a.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-teal-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.g7_cloud_a || {})} pts
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-slate-300 font-medium">🗺️ VII: GIS 3B (Cartografie)</span>
                    {selectedStudentForDetails.lessonsProgress?.g7_gis_b?.elapsedSeconds ? (
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏱️ {selectedStudentForDetails.lessonsProgress.g7_gis_b.elapsedSeconds}s
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono font-bold text-emerald-300">
                    {computeLessonXP(selectedStudentForDetails.lessonsProgress?.g7_gis_b || {})} pts
                  </span>
                </div>
              </div>
            </div>

            {/* Breakdown of Duel Arena Statistics */}
            <div className="border-t border-slate-800 pt-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
                <Swords className="w-4 h-4 text-amber-400" />
                <span>{lang === 'en' ? 'Arena Duels 1v1 Record' : 'Palmares Arena Dueluri 1v1'}</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Total Victorii</span>
                  <span className="font-mono font-black text-amber-400 text-base">
                    🏆 {selectedStudentForDetails.duelStats?.wins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Meciuri Totale</span>
                  <span className="font-mono font-bold text-slate-300 text-base">
                    ⚔️ {selectedStudentForDetails.duelStats?.matchesPlayed || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Cyber Sprint</span>
                  <span className="font-mono font-bold text-indigo-400 text-base">
                    ⚡ {selectedStudentForDetails.duelStats?.cyberSprintWins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Quiz Blitz</span>
                  <span className="font-mono font-bold text-purple-400 text-base">
                    🧠 {selectedStudentForDetails.duelStats?.quizBlitzWins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Cyber Shield</span>
                  <span className="font-mono font-bold text-rose-400 text-base">
                    🛡️ {selectedStudentForDetails.duelStats?.cyberShieldWins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Hardware PC Rush</span>
                  <span className="font-mono font-bold text-cyan-400 text-base">
                    🔧 {selectedStudentForDetails.duelStats?.pcRushWins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Vice Leonida 1v1</span>
                  <span className="font-mono font-bold text-fuchsia-400 text-base">
                    🌴 {selectedStudentForDetails.duelStats?.viceLeonidaWins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
                  <span className="text-slate-400 text-[10px] block font-semibold">Milionarul TIC 1v1</span>
                  <span className="font-mono font-bold text-amber-400 text-base">
                    💰 {selectedStudentForDetails.duelStats?.whatIsMillionaireWins || 0}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center col-span-2">
                  <span className="text-slate-400 text-[10px] block font-semibold">Puncte Duel Câștigate</span>
                  <span className="font-mono font-black text-emerald-400 text-base">
                    +{selectedStudentForDetails.duelStats?.duelPoints || 0} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Close modal button */}
            <div className="pt-2">
              <button
                onClick={() => setSelectedStudentForDetails(null)}
                className="w-full py-2.5 min-h-[40px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition cursor-pointer"
              >
                {lang === 'en' ? 'Close Window' : 'Închide'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
