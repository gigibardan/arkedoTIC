import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  LogOut, 
  RefreshCw, 
  Trash2, 
  Award, 
  Clock, 
  Users, 
  Trophy, 
  ShieldCheck, 
  ArrowLeft, 
  Cloud, 
  HardDrive,
  FileText,
  UserCheck,
  HelpCircle,
  KeyRound,
  Edit3,
  Download,
  Search,
  AlertTriangle,
  Filter,
  Gamepad2,
  Trash,
  Building2,
  Activity,
  GraduationCap,
  ClipboardList,
  Radio,
  FileSpreadsheet,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  getStudentResults, 
  deleteStudentResult, 
  deleteAllResultsByStudentName, 
  clearLocalResultsCache,
  purgeZeroSecondGhostResults,
  StudentResult 
} from '../lib/resultsService';
import { getActiveSchools } from '../lib/schoolService';
import { School } from '../types';
import { isCloudConnected } from '../lib/firebase';
import { sounds } from '../utils/audio';
import { TeacherStudentManagement } from './TeacherStudentManagement';
import { TeacherHelpGuide } from './TeacherHelpGuide';
import { TeacherSubmissionModal } from './TeacherSubmissionModal';
import { TeacherGameControls } from './TeacherGameControls';
import { TeacherCyberCityManagement } from './cybercity/TeacherCyberCityManagement';
import { TeacherDiagnosticsPanel } from './TeacherDiagnosticsPanel';
import { TeacherClassroomsTab } from './teacher/TeacherClassroomsTab';
import { TeacherAssignmentsTab } from './teacher/TeacherAssignmentsTab';
import { TeacherLiveQuizHost } from './teacher/TeacherLiveQuizHost';
import { TeacherExportCenter } from './teacher/TeacherExportCenter';
import { verifyTeacherCredential } from '../lib/credentialHash';

interface TeacherPortalProps {
  onBackToHome: () => void;
  onOpenSuperAdmin?: () => void;
}

export const TeacherPortal: React.FC<TeacherPortalProps> = ({ onBackToHome, onOpenSuperAdmin }) => {
  const { t, lang } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('arkyedu_teacher_auth') === 'true';
  });
  const [activeTab, setActiveTab] = useState<
    | 'gradebook'
    | 'classrooms'
    | 'assignments'
    | 'livequiz'
    | 'export'
    | 'students'
    | 'cybercity'
    | 'games'
    | 'diagnostics'
    | 'guide'
  >('gradebook');
  const [selectedClassForSubtab, setSelectedClassForSubtab] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<boolean>(false);
  const [results, setResults] = useState<StudentResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Search & Filter state for gradebook
  const [schools, setSchools] = useState<School[]>([]);
  const [selectedSchoolFilter, setSelectedSchoolFilter] = useState<string>('all');
  const [searchGradeQuery, setSearchGradeQuery] = useState<string>('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');

  // Edit Submission Modal
  const [selectedSubmission, setSelectedSubmission] = useState<StudentResult | null>(null);

  // In-DOM Confirmation Modal (no window.confirm)
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => Promise<void> | void;
  } | null>(null);

  const fetchResults = async () => {
    setLoading(true);
    const [data, schoolsData] = await Promise.all([
      getStudentResults(),
      getActiveSchools()
    ]);
    setResults(data);
    setSchools(schoolsData);
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchResults();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await verifyTeacherCredential(passwordInput);
    if (isValid) {
      setIsAuthenticated(true);
      setAuthError(false);
      sessionStorage.setItem('arkyedu_teacher_auth', 'true');
      sounds.playCorrect();
    } else {
      setAuthError(true);
      sounds.playWrong();
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('arkyedu_teacher_auth');
    setPasswordInput('');
    sounds.playClick();
  };

  const handleDelete = (id?: string) => {
    if (!id) return;
    setConfirmDialog({
      title: lang === 'en' ? 'Delete Submission' : 'Ștergere Notă',
      message: t.teacherDeleteConfirm,
      confirmLabel: lang === 'en' ? 'Delete' : 'Șterge',
      onConfirm: async () => {
        setConfirmDialog(null);
        setDeletingId(id);
        const success = await deleteStudentResult(id);
        if (success) {
          setResults((prev) => prev.filter((r) => r.id !== id));
          sounds.playClick();
        }
        setDeletingId(null);
      }
    });
  };

  const handleDeleteAllForStudent = (studentName: string) => {
    if (!studentName) return;
    const count = results.filter((r) => r.studentName.toLowerCase() === studentName.toLowerCase()).length;
    const confirmMsg = lang === 'en'
      ? `Permanently delete ALL (${count}) mission records for student "${studentName}"?`
      : `Sigur doriți să ștergeți TOATE (${count}) înregistrările și notele pentru elevul "${studentName}" din baza de date și cache?`;

    setConfirmDialog({
      title: lang === 'en' ? 'Delete All Student Records' : 'Ștergere Toate Notele Elevului',
      message: confirmMsg,
      confirmLabel: lang === 'en' ? 'Delete All' : 'Șterge Toate',
      onConfirm: async () => {
        setConfirmDialog(null);
        setLoading(true);
        const res = await deleteAllResultsByStudentName(studentName);
        if (res.success) {
          setResults((prev) => prev.filter((r) => (r.studentName || '').trim().toLowerCase() !== studentName.trim().toLowerCase()));
          sounds.playCorrect();
        }
        setLoading(false);
      }
    });
  };

  const handlePurgeLocalCache = () => {
    sounds.playClick();
    const confirmMsg = lang === 'en'
      ? 'Clean local cache and delete ALL 0-second ghost submissions (including student PRO) from Firestore and browser? This permanently cleans the registry.'
      : 'Goliți memoria cache și ștergeți definitiv TOATE înregistrările fantomă de 0s (inclusiv elevul PRO) din baza de date Firestore și din browser?';

    setConfirmDialog({
      title: lang === 'en' ? 'Purge Cache & Ghost Entries' : 'Curățare Cache & Date Fantomă',
      message: confirmMsg,
      confirmLabel: lang === 'en' ? 'Purge Now' : 'Curăță Acum',
      onConfirm: async () => {
        setConfirmDialog(null);
        setLoading(true);
        clearLocalResultsCache();
        await purgeZeroSecondGhostResults();
        try {
          const savedName = localStorage.getItem('arkyedu_student_name');
          if (savedName && savedName.toUpperCase() === 'PRO') {
            localStorage.removeItem('arkyedu_student_name');
          }
          const activeProfileRaw = localStorage.getItem('arkyedu_active_student_profile');
          if (activeProfileRaw && activeProfileRaw.toLowerCase().includes('"pro"')) {
            localStorage.removeItem('arkyedu_active_student_profile');
          }
        } catch {}
        await fetchResults();
        setLoading(false);
        sounds.playCorrect();
      }
    });
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remaining = sec % 60;
    if (mins === 0) return `${remaining}s`;
    return `${mins}m ${remaining}s`;
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (results.length === 0) return;
    const headers = ['Nr', 'Nume Elev', 'Misiune / Curs', 'Punctaj', 'Punctaj Maxim', 'Timp (sec)', 'Data'];
    const rows = results.map((r, i) => [
      i + 1,
      `"${r.studentName.replace(/"/g, '""')}"`,
      `"${r.courseTitle.replace(/"/g, '""')}"`,
      r.score,
      r.maxScore || 100,
      r.elapsedSeconds,
      `"${r.dateFormatted || ''}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ArkyEdu_Catalog_Note_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    sounds.playClick();
  };

  // Unique list of courses for filtering
  const uniqueCourses = Array.from(new Set(results.map((r) => r.courseTitle).filter(Boolean)));

  const filteredResults = results.filter((r) => {
    const matchesSearch = r.studentName.toLowerCase().includes(searchGradeQuery.toLowerCase().trim()) ||
                          r.courseTitle.toLowerCase().includes(searchGradeQuery.toLowerCase().trim());
    const matchesCourse = selectedCourseFilter === 'all' || r.courseTitle === selectedCourseFilter;
    const matchesSchool = selectedSchoolFilter === 'all' || (r.schoolId || 'scoala_pilot_01') === selectedSchoolFilter;
    return matchesSearch && matchesCourse && matchesSchool;
  });

  // Calculations for dashboard metrics
  const totalCount = results.length;
  const avgScore = totalCount > 0 ? Math.round(results.reduce((acc, r) => acc + (r.score || 0), 0) / totalCount) : 0;
  const avgSeconds = totalCount > 0 ? Math.round(results.reduce((acc, r) => acc + (r.elapsedSeconds || 0), 0) / totalCount) : 0;
  const suspiciousGradeCount = results.filter((r) => r.elapsedSeconds < 15 && r.score >= 90).length;

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-tr from-amber-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg text-3xl">
            🔐
          </div>
          <h2 className="text-2xl font-black text-white font-heading">
            {t.teacherLoginPrompt}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t.teacherPortalSub}
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2 font-bold">
              {lang === 'en' ? 'Teacher Access Password' : 'Parolă Acces Profesor'}
            </label>
            <div className="relative">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (authError) setAuthError(false);
                }}
                placeholder={t.teacherPasswordPlaceholder}
                className={`w-full bg-slate-950 border px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${
                  authError
                    ? 'border-rose-500 focus:ring-rose-500/50'
                    : 'border-slate-700 focus:ring-emerald-500/50'
                }`}
                autoFocus
              />
              <Lock className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            </div>
            {authError && (
              <p className="text-xs text-rose-400 mt-2 font-medium">
                {t.teacherPasswordError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-heading text-sm transition shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t.teacherLoginBtn}</span>
          </button>

          {onOpenSuperAdmin && (
            <button
              type="button"
              onClick={onOpenSuperAdmin}
              className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Consolă Superadmin (Control Global)</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToHome}
            className="min-h-[38px] text-xs text-slate-400 hover:text-slate-200 transition py-2 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToCourses}</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-12 print:pb-0">
      {/* Top Banner with Navigation */}
      <div className="print:hidden bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold font-mono">
              <ShieldCheck className="w-3.5 h-3.5" /> {lang === 'en' ? 'Secure Faculty Portal' : 'Panou Securizat Cadru Didactic'}
            </div>
            {isCloudConnected ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold font-mono">
                <Cloud className="w-3.5 h-3.5" /> {lang === 'en' ? 'Firestore Cloud Synced' : 'Sincronizat Firestore'}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[11px] font-mono">
                <HardDrive className="w-3.5 h-3.5 text-cyan-400" /> {lang === 'en' ? 'Local Secure Gradebook' : 'Catalog Local Securizat'}
              </div>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading text-balance">
            {t.teacherPortalTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t.teacherPortalSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={fetchResults}
            disabled={loading}
            className="px-3.5 py-2 min-h-[38px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            title={t.teacherRefresh}
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${loading ? 'animate-spin' : ''}`} />
            <span>{t.teacherRefresh}</span>
          </button>

          <button
            type="button"
            onClick={handlePurgeLocalCache}
            className="px-3.5 py-2 min-h-[38px] rounded-xl bg-amber-950/50 hover:bg-amber-900/70 text-amber-300 border border-amber-500/40 text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            title={lang === 'en' ? 'Purge local browser cache and force clean refresh' : 'Golește cache-ul local și reîncarcă direct din cloud (elimină duplicatele/datele fantomă)'}
          >
            <Trash2 className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'en' ? 'Purge Cache' : 'Curăță Cache'}</span>
          </button>

          {onOpenSuperAdmin && (
            <button
              type="button"
              onClick={onOpenSuperAdmin}
              className="px-3.5 py-2 min-h-[38px] rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              title="Comută la Consola de Superadmin"
            >
              <KeyRound className="w-3.5 h-3.5 text-amber-400" />
              <span>SuperAdmin</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="px-3.5 py-2 min-h-[38px] rounded-xl bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800 text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.teacherLogout}</span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="px-3.5 py-2 min-h-[38px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-emerald-600/20 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToCourses}</span>
          </button>
        </div>
      </div>

      {/* Teacher Navigation Tabs */}
      <div className="print:hidden flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 self-start overflow-x-auto scrollbar-none max-w-full">
        <button
          type="button"
          onClick={() => {
            setActiveTab('gradebook');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'gradebook'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>{lang === 'en' ? 'Catalog / Gradebook' : 'Catalog Note & Misiuni'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('classrooms');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'classrooms'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>{lang === 'en' ? 'Classrooms & Codes' : 'Clase & Coduri Alăturare'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('assignments');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'assignments'
              ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>{lang === 'en' ? 'Assignments' : 'Teme & Evaluări'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('livequiz');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'livequiz'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>{lang === 'en' ? 'Live Quiz (PIN)' : 'Quiz Live în Clasă'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('export');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'export'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>{lang === 'en' ? 'Export & Reports' : 'Export & Rapoarte A4'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('students');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'students'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>{lang === 'en' ? 'Student Profiles & Score Control' : 'Gestiune Elevi & Control Scoruri'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('cybercity');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'cybercity'
              ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4 text-cyan-300" />
          <span>{lang === 'en' ? 'Cyber Cities (Urban Sim)' : 'Orașe Cibernetice (Simulator)'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('games');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'games'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          <span>{lang === 'en' ? 'Game Access Switches' : 'Comutator Jocuri (Arcade & Duel)'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('diagnostics');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'diagnostics'
              ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>{lang === 'en' ? 'Lab Diagnostics' : 'Diagnostic Laborator'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('guide');
            sounds.playClick();
          }}
          className={`px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'guide'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>{lang === 'en' ? 'Teacher Guide & Docs' : 'Ghid Profesor & Manual Notare'}</span>
        </button>
      </div>

      {/* Tab 1: Gradebook View */}
      {activeTab === 'gradebook' && (
        <>
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider truncate">
                  {t.teacherTotalStudents}
                </div>
                <div className="text-2xl font-black text-white font-heading mt-0.5 tabular-nums">
                  {totalCount}
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider truncate">
                  {t.teacherAvgScore}
                </div>
                <div className="text-2xl font-black text-amber-300 font-heading mt-0.5 tabular-nums">
                  {avgScore} / 100
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider truncate">
                  {t.teacherAvgTime}
                </div>
                <div className="text-2xl font-black text-cyan-300 font-heading mt-0.5 font-mono tabular-nums">
                  {formatSeconds(avgSeconds)}
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-4 sm:p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider truncate">
                  {lang === 'en' ? 'Cheating Flags' : 'Suspiciuni Trișare'}
                </div>
                <div className="text-2xl font-black text-rose-300 font-heading mt-0.5 font-mono tabular-nums">
                  {suspiciousGradeCount}
                </div>
              </div>
            </div>
          </div>

          {/* Search, Filter & CSV Export Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-md">
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto flex-wrap">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="text"
                  value={searchGradeQuery}
                  onChange={(e) => setSearchGradeQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Search student or course...' : 'Caută elev sau misiune...'}
                  className="w-full min-h-[38px] bg-slate-950 border border-slate-700 pl-9 pr-3 py-2 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>

              {/* School Filter */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Building2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <select
                  value={selectedSchoolFilter}
                  onChange={(e) => setSelectedSchoolFilter(e.target.value)}
                  className="min-h-[38px] bg-slate-950 border border-slate-700 px-3 py-2 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500 w-full sm:w-auto"
                >
                  <option value="all">🏫 {lang === 'en' ? 'All Schools' : 'Toate Școlile'}</option>
                  {schools.map((sc) => (
                    <option key={sc.id} value={sc.id}>
                      {sc.name} ({sc.city})
                    </option>
                  ))}
                </select>
              </div>

              {uniqueCourses.length > 0 && (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <select
                    value={selectedCourseFilter}
                    onChange={(e) => setSelectedCourseFilter(e.target.value)}
                    className="min-h-[38px] bg-slate-950 border border-slate-700 px-3 py-2 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500 w-full sm:w-auto"
                  >
                    <option value="all">{lang === 'en' ? 'All Lessons / Courses' : 'Toate Misiunile'}</option>
                    {uniqueCourses.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <button
              onClick={handleExportCSV}
              disabled={results.length === 0}
              className="w-full md:w-auto justify-center min-h-[38px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0 shadow-sm whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'en' ? 'Export CSV Report' : 'Exportă Catalog Excel/CSV'}</span>
            </button>
          </div>

          {/* Results Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2 tabular-nums">
                <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{lang === 'en' ? `Grades & Submissions Registry (${filteredResults.length})` : `Evidență Note & Realizări (${filteredResults.length})`}</span>
              </h3>
              <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                Firestore: rezultate_tic
              </span>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
                <RefreshCw className="w-6 h-6 text-emerald-400 animate-spin" />
                <p className="text-xs font-mono">{lang === 'en' ? 'Loading records from database...' : 'Se încarcă datele din baza de date...'}</p>
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <div className="text-4xl mb-3">📋</div>
                <p className="text-sm font-semibold max-w-md mx-auto leading-relaxed">
                  {t.teacherNoResults}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[11px]">
                    <tr>
                      <th className="py-3 px-4 font-bold">{t.teacherTableStudent}</th>
                      <th className="py-3 px-4 font-bold">{t.teacherTableCourse}</th>
                      <th className="py-3 px-4 font-bold">{t.teacherTableScore}</th>
                      <th className="py-3 px-4 font-bold">{t.teacherTableDuration}</th>
                      <th className="py-3 px-4 font-bold">{t.teacherTableDate}</th>
                      <th className="py-3 px-4 font-bold text-right">{lang === 'en' ? 'Actions & Edit' : 'Modificare & Ștergere'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-200">
                    {filteredResults.map((r, idx) => {
                      const isSuspicious = (r.elapsedSeconds < 15 && r.score >= 90) || r.score > (r.maxScore || 100);

                      return (
                        <tr key={r.id || idx} className={`hover:bg-slate-800/50 transition ${isSuspicious ? 'bg-rose-950/20' : ''}`}>
                          <td className="py-3.5 px-4 font-bold text-white align-middle">
                            <div className="flex items-center gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-mono shrink-0 tabular-nums">
                                {idx + 1}
                              </span>
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-bold text-white">{r.studentName}</span>
                                  {r.elapsedSeconds === 0 ? (
                                    <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono border border-amber-500/30" title="Trimitere cu 0s (Reîncărcare de pagină sau cache local)">
                                      ⚠️ 0s (Cache)
                                    </span>
                                  ) : isSuspicious ? (
                                    <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-mono border border-rose-500/30" title="Timp de rezolvare neverosimil">
                                      ⚠️ Suspiciune Viteză
                                    </span>
                                  ) : null}
                                </div>
                                <span className="text-[10px] text-teal-400 font-mono block">
                                  🏫 {schools.find(s => s.id === (r.schoolId || 'scoala_pilot_01'))?.name || 'Liceul „Spiru Haret”'}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-300 font-medium align-middle">
                            {r.courseTitle}
                          </td>
                          <td className="py-3.5 px-4 align-middle">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 text-xs font-mono tabular-nums whitespace-nowrap">
                              ⭐ {r.score} / {r.maxScore || 100}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-cyan-300 text-xs tabular-nums align-middle whitespace-nowrap">
                            ⏱️ {formatSeconds(r.elapsedSeconds)}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-slate-400 text-xs tabular-nums align-middle whitespace-nowrap">
                            {r.dateFormatted || (lang === 'en' ? 'Recent' : 'Recent')}
                          </td>
                          <td className="py-3.5 px-4 text-right align-middle">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setSelectedSubmission(r);
                                  sounds.playClick();
                                }}
                                className="px-2.5 py-1.5 min-h-[34px] rounded-lg bg-emerald-950/50 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                                title={lang === 'en' ? 'Edit score / time' : 'Modifică notă sau timp'}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>{lang === 'en' ? 'Edit' : 'Modifică'}</span>
                              </button>

                              <button
                                onClick={() => handleDeleteAllForStudent(r.studentName)}
                                className="min-w-[34px] min-h-[34px] p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-700/50 transition flex items-center justify-center cursor-pointer shrink-0"
                                title={lang === 'en' ? `Delete ALL submissions for ${r.studentName}` : `Șterge TOATE notele elevului "${r.studentName}"`}
                              >
                                <Trash className="w-3.5 h-3.5 text-amber-400 hover:text-rose-400" />
                              </button>

                              <button
                                onClick={() => handleDelete(r.id)}
                                disabled={deletingId === r.id}
                                className="min-w-[34px] min-h-[34px] p-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 hover:text-rose-200 transition flex items-center justify-center cursor-pointer disabled:opacity-50 shrink-0"
                                title={lang === 'en' ? 'Delete this entry' : 'Șterge această notă'}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* Tab Classrooms & Join Codes */}
      {activeTab === 'classrooms' && (
        <TeacherClassroomsTab
          schools={schools}
          results={results}
          onOpenAssignmentsForClass={(classId) => {
            setSelectedClassForSubtab(classId);
            setActiveTab('assignments');
          }}
          onOpenExportForClass={(classId) => {
            setSelectedClassForSubtab(classId);
            setActiveTab('export');
          }}
        />
      )}

      {/* Tab Assignments Engine */}
      {activeTab === 'assignments' && (
        <TeacherAssignmentsTab
          schools={schools}
          initialClassId={selectedClassForSubtab}
        />
      )}

      {/* Tab Live Quiz Host */}
      {activeTab === 'livequiz' && (
        <TeacherLiveQuizHost
          schools={schools}
          initialClassId={selectedClassForSubtab}
          onGradesLogged={fetchResults}
        />
      )}

      {/* Tab Export Center & Printable Reports */}
      {activeTab === 'export' && (
        <TeacherExportCenter
          schools={schools}
          results={results}
          initialClassId={selectedClassForSubtab}
        />
      )}

      {/* Tab 2: Students Accounts Management */}
      {activeTab === 'students' && (
        <TeacherStudentManagement />
      )}

      {/* Tab Cyber Cities Management */}
      {activeTab === 'cybercity' && (
        <TeacherCyberCityManagement />
      )}

      {/* Tab 3: Games Access Controls */}
      {activeTab === 'games' && (
        <TeacherGameControls />
      )}

      {/* Tab 4: Lab Diagnostics & Class Readiness */}
      {activeTab === 'diagnostics' && (
        <TeacherDiagnosticsPanel
          results={results}
          schools={schools}
          onRefreshGradebook={fetchResults}
        />
      )}

      {/* Tab 5: System Help & Colleague Guide */}
      {activeTab === 'guide' && (
        <TeacherHelpGuide />
      )}

      {/* Edit Submission Modal */}
      {selectedSubmission && (
        <TeacherSubmissionModal
          result={selectedSubmission}
          isOpen={!!selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
          onSuccess={() => {
            setSelectedSubmission(null);
            fetchResults();
          }}
          lang={lang}
        />
      )}

      {/* Confirmation Modal */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-rose-500/40 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h4 className="text-base font-black text-white font-heading">
                {confirmDialog.title}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {confirmDialog.message}
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
              >
                {lang === 'en' ? 'Cancel' : 'Anulează'}
              </button>
              <button
                type="button"
                onClick={() => confirmDialog.onConfirm()}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

