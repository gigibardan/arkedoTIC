import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Coins,
  Database,
  Download,
  Eye,
  GitBranch,
  HelpCircle,
  KeyRound,
  Link2,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Table2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useArky } from '../../context/ArkyContext';
import {
  SQL_CHALLENGES,
  SQL_KEYWORD_GUIDES,
  SQL_LAB_FAQS,
  SQL_PRESETS,
  SQL_SCHEMAS,
} from '../../data/sqlLabData';
import { addByteCoins, saveSandboxChallengeSolved } from '../../lib/studentAuthService';
import { sounds } from '../../utils/audio';
import { executeSqlQuery, SqlExecutionResult, SqlRow } from '../../utils/sqlEngine';
import { RichTooltip } from '../common/RichTooltip';

interface SqlPlaygroundLabProps {
  solvedIds: string[];
  onSolvedIdsChange: (nextIds: string[]) => void;
}

export const SqlPlaygroundLab: React.FC<SqlPlaygroundLabProps> = ({
  solvedIds,
  onSolvedIdsChange,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const arky = useArky();

  const [datasetId, setDatasetId] = useState<'school' | 'shop'>('school');
  const [selectedTableName, setSelectedTableName] = useState<string>('elevi');
  const [activeChallengeId, setActiveChallengeId] = useState<string>('sql_c1_clasa_8');
  const [sqlText, setSqlText] = useState<string>(SQL_PRESETS[0].sql);
  const [result, setResult] = useState<SqlExecutionResult>(() =>
    executeSqlQuery(SQL_PRESETS[0].sql, SQL_SCHEMAS.school)
  );
  const [activePipelineIdx, setActivePipelineIdx] = useState<number>(0);
  const [showHint, setShowHint] = useState(false);
  const [showJoinsDiagram, setShowJoinsDiagram] = useState(false);
  const [showFaqs, setShowFaqs] = useState(false);
  const [challengeFeedback, setChallengeFeedback] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);
  const [rewardBanner, setRewardBanner] = useState<string | null>(null);

  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const activeSchema = SQL_SCHEMAS[datasetId];
  const inspectedTable = useMemo(
    () => activeSchema.tables.find((t) => t.name === selectedTableName) || activeSchema.tables[0],
    [activeSchema, selectedTableName]
  );

  const activeChallenge = useMemo(
    () => SQL_CHALLENGES.find((c) => c.id === activeChallengeId) || null,
    [activeChallengeId]
  );

  const sqlSolvedCount = solvedIds.filter((id) => SQL_CHALLENGES.some((c) => c.id === id)).length;

  const switchDataset = (nextId: 'school' | 'shop') => {
    sounds.playClick();
    setDatasetId(nextId);
    const firstTable = SQL_SCHEMAS[nextId].tables[0].name;
    setSelectedTableName(firstTable);
    const matchingPreset = SQL_PRESETS.find((p) => p.datasetId === nextId);
    if (matchingPreset) {
      setSqlText(matchingPreset.sql);
      const res = executeSqlQuery(matchingPreset.sql, SQL_SCHEMAS[nextId]);
      setResult(res);
      setActivePipelineIdx(Math.max(0, res.pipelineStages.length - 1));
    }
    setChallengeFeedback(null);
    setRewardBanner(null);
  };

  const handleRunQuery = (overrideSql?: string, overrideSchemaId?: 'school' | 'shop') => {
    sounds.playClick();
    const targetSchema = SQL_SCHEMAS[overrideSchemaId || datasetId];
    const queryToRun = overrideSql !== undefined ? overrideSql : sqlText;
    const res = executeSqlQuery(queryToRun, targetSchema);
    setResult(res);
    setActivePipelineIdx(Math.max(0, res.pipelineStages.length - 1));
    setChallengeFeedback(null);
    if (!res.success || res.sqliWarningRo) {
      arky.triggerError();
    }
  };

  const handleVerifyChallenge = async () => {
    if (!activeChallenge) return;
    sounds.playClick();
    setRewardBanner(null);
    const schemaToUse = SQL_SCHEMAS[activeChallenge.datasetId];
    if (datasetId !== activeChallenge.datasetId) {
      setDatasetId(activeChallenge.datasetId);
      setSelectedTableName(schemaToUse.tables[0].name);
    }
    const res = executeSqlQuery(sqlText, schemaToUse);
    setResult(res);
    setActivePipelineIdx(Math.max(0, res.pipelineStages.length - 1));

    const check = activeChallenge.validate(res, sqlText);
    setChallengeFeedback({
      passed: check.passed,
      message: isEn ? check.feedbackEn : check.feedbackRo,
    });

    if (check.passed) {
      sounds.playSuccess();
      arky.triggerSuccess();
      if (!solvedIds.includes(activeChallenge.id)) {
        const nextSolved = await saveSandboxChallengeSolved(activeChallenge.id);
        onSolvedIdsChange(nextSolved);
        await addByteCoins(activeChallenge.rewardCoins, `SQL Lab: ${activeChallenge.id}`);
        setRewardBanner(
          isEn
            ? `Challenge verified! +${activeChallenge.rewardCoins} ByteCoins awarded.`
            : `Provocare SQL rezolvată! +${activeChallenge.rewardCoins} ByteCoins câștigați.`
        );
      }
    } else {
      sounds.playError();
      arky.triggerError();
    }
  };

  const insertSnippetAtCursor = (snippet: string) => {
    sounds.playClick();
    const el = editorRef.current;
    if (!el) {
      setSqlText((prev) => `${prev.trim()}\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = sqlText.slice(0, start) + snippet + sqlText.slice(end);
    setSqlText(next);
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = el.selectionEnd = start + snippet.length;
    });
  };

  const exportCsv = () => {
    if (!result.success || result.rows.length === 0) return;
    sounds.playClick();
    const header = result.columns.join(',');
    const lines = result.rows.map((row) =>
      result.columns
        .map((c) => {
          const val = row[c];
          if (val === null || val === undefined) return 'NULL';
          const str = String(val);
          return str.includes(',') || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
        })
        .join(',')
    );
    const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `arkyedu-sql-${datasetId}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportMarkdown = () => {
    if (!result.success || result.rows.length === 0) return;
    sounds.playClick();
    const header = `| ${result.columns.join(' | ')} |`;
    const sep = `| ${result.columns.map(() => '---').join(' | ')} |`;
    const body = result.rows
      .map((r) => `| ${result.columns.map((c) => (r[c] === null ? 'NULL' : String(r[c]))).join(' | ')} |`)
      .join('\n');
    const md = `${header}\n${sep}\n${body}`;
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(md);
    }
    setRewardBanner(
      isEn ? 'Markdown table copied to clipboard!' : 'Tabelul Markdown a fost copiat în clipboard!'
    );
    setTimeout(() => setRewardBanner(null), 2400);
  };

  const activeStage = result.pipelineStages[activePipelineIdx] || null;
  const lineCount = sqlText.split('\n').length;

  const renderCell = (val: SqlRow[string]) => {
    if (val === null || val === undefined) {
      return (
        <RichTooltip
          title="NULL (Valoare Lipsă / Necunoscută)"
          syntax="WHERE col IS NULL"
          description={
            isEn
              ? 'NULL means no value exists in that cell (often created by LEFT JOIN when no matching child row exists). It is NOT 0 and NOT empty text.'
              : 'NULL înseamnă valoare lipsă sau necunoscută (apare des la LEFT JOIN când nu există rând pereche). Nu este 0 și nu este șir gol.'
          }
          example="WHERE note.id IS NULL"
          pitfall={isEn ? 'Never write col = NULL; always use IS NULL.' : 'Nu scrie niciodată col = NULL; folosește mereu IS NULL!'}
          exampleLabel={isEn ? 'Example' : 'Exemplu'}
        >
          <span className="font-mono text-[11px] font-semibold text-amber-300">NULL</span>
        </RichTooltip>
      );
    }
    return <span>{String(val)}</span>;
  };

  return (
    <div className="space-y-5">
      {/* Top Dataset, Challenges & Presets Bar */}
      <section className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
              <span className="font-semibold text-cyan-300">
                {isEn ? 'Interactive SQL Engine' : 'Motor SQL Relațional Interactiv'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {sqlSolvedCount}/{SQL_CHALLENGES.length} {isEn ? 'Challenges Solved' : 'Provocări Rezolvate'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeSchema.tables.length} {isEn ? 'Relational Tables' : 'Tabele Relaționale'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />
              <span>
                {isEn
                  ? 'SQL Database Playground & Execution Pipeline'
                  : 'Laborator Baze de Date SQL & Pipeline de Execuție'}
              </span>
              <RichTooltip
                title={isEn ? 'Why Visual SQL Pipeline?' : 'De ce Inspector Pipeline SQL?'}
                syntax="FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY"
                description={
                  isEn
                    ? 'Students often struggle because SQL evaluates FROM and WHERE before SELECT. Click each pipeline step below to inspect the exact rows transformed at runtime.'
                    : 'În SQL scrii SELECT primul, dar baza de date execută FROM, JOIN și WHERE înaintea lui! Inspectorul de Pipeline îți arată pas cu pas cum se transformă tabelul.'
                }
                example="SELECT clasa, COUNT(*) FROM elevi WHERE puncte_arky > 700 GROUP BY clasa;"
                exampleLabel={isEn ? 'Example' : 'Exemplu'}
              />
            </h2>
          </div>

          {/* Schema Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label={isEn ? 'SQL Dataset' : 'Bază de date SQL'}
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800"
            >
              {(['school', 'shop'] as const).map((id) => {
                const active = datasetId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchDataset(id)}
                    className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {id === 'school'
                      ? isEn
                        ? 'School DB (4 Tables)'
                        : 'Catalog Școlar (4 Tabele)'
                      : isEn
                      ? 'Tech Store DB (4 Tables)'
                      : 'Magazin Tech (4 Tabele)'}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setShowJoinsDiagram((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-200 cursor-pointer whitespace-nowrap"
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEn ? 'JOIN Diagram' : 'Diagramă JOIN'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setShowFaqs((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{isEn ? 'SQL FAQ' : 'Ghid & Întrebări'}</span>
            </button>
          </div>
        </div>

        {/* Optional Visual Diagram Fold */}
        {showJoinsDiagram && (
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 flex flex-col md:flex-row items-center gap-4">
            <img
              src="/assets/diagram-sql-joins.jpg"
              alt={isEn ? 'INNER JOIN vs LEFT JOIN visual diagram' : 'Diagramă vizuală SQL INNER JOIN vs LEFT JOIN'}
              referrerPolicy="no-referrer"
              className="w-full md:w-80 rounded-lg border border-slate-800 object-cover"
            />
            <div className="space-y-2 text-xs text-slate-300">
              <div className="font-bold text-white text-sm">
                {isEn ? 'Visualizing INNER JOIN vs. LEFT JOIN' : 'Cum funcționează INNER JOIN vs. LEFT JOIN'}
              </div>
              <p className="leading-relaxed">
                {isEn
                  ? 'INNER JOIN matches rows present in both tables. LEFT JOIN keeps every row from the left table (like Alex Stoica id=6 in elevi) and puts NULL in note columns if no grade exists.'
                  : 'INNER JOIN afișează doar intersecția (rândurile cu potrivire în ambele tabele). LEFT JOIN păstrează toți elevii din stânga — inclusiv pe Alex Stoica (id=6) care primește NULL la note!'}
              </p>
              <button
                type="button"
                onClick={() => {
                  const leftPreset = SQL_PRESETS.find((p) => p.id === 'preset_left_join_null');
                  if (leftPreset) {
                    setDatasetId('school');
                    setSqlText(leftPreset.sql);
                    handleRunQuery(leftPreset.sql, 'school');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Load LEFT JOIN Demo' : 'Încarcă Demo LEFT JOIN'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Challenge Ribbon */}
        <div className="space-y-2 pt-1 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-300">
              {isEn ? 'ByteCoins Missions (Select & Verify):' : 'Misiuni SQL cu ByteCoins (Alege și Verifică):'}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {SQL_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setDatasetId(preset.datasetId);
                    setSelectedTableName(SQL_SCHEMAS[preset.datasetId].tables[0].name);
                    setSqlText(preset.sql);
                    setActiveChallengeId('');
                    handleRunQuery(preset.sql, preset.datasetId);
                  }}
                  className={`px-2.5 py-1.5 min-h-[32px] rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    preset.isSecurityDemo
                      ? 'bg-amber-950/40 border-amber-500/40 text-amber-200 hover:bg-amber-900/50'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {isEn ? preset.titleEn : preset.titleRo}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {SQL_CHALLENGES.map((ch) => {
              const active = activeChallengeId === ch.id;
              const solved = solvedIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setActiveChallengeId(ch.id);
                    setDatasetId(ch.datasetId);
                    setSelectedTableName(SQL_SCHEMAS[ch.datasetId].tables[0].name);
                    setSqlText(ch.starterSql);
                    setShowHint(false);
                    setChallengeFeedback(null);
                    setRewardBanner(null);
                    const res = executeSqlQuery(ch.starterSql, SQL_SCHEMAS[ch.datasetId]);
                    setResult(res);
                    setActivePipelineIdx(Math.max(0, res.pipelineStages.length - 1));
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-800 border-cyan-400/70 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />}
                  <span>
                    0{ch.order}. {isEn ? ch.titleEn.split('(')[0].trim() : ch.titleRo.split('(')[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Challenge Brief */}
        {activeChallenge && (
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
                <span className="font-semibold text-cyan-300">
                  {activeChallenge.datasetId === 'school'
                    ? isEn
                      ? 'School DB'
                      : 'Baza Catalog Școlar'
                    : isEn
                    ? 'Tech Store DB'
                    : 'Baza Magazin Tech'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                  <Coins className="w-3.5 h-3.5" aria-hidden="true" />
                  +{activeChallenge.rewardCoins} ByteCoins
                </span>
                {solvedIds.includes(activeChallenge.id) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">
                      {isEn ? 'Completed' : 'Rezolvată'}
                    </span>
                  </>
                )}
              </div>
              <div className="text-sm font-bold text-white">
                {isEn ? activeChallenge.titleEn : activeChallenge.titleRo}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isEn ? activeChallenge.briefEn : activeChallenge.briefRo}
              </p>
              {showHint && (
                <p className="text-xs font-mono text-amber-200 pt-1">
                  {isEn ? activeChallenge.hintEn : activeChallenge.hintRo}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowHint((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-amber-200 cursor-pointer whitespace-nowrap"
              >
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showHint ? (isEn ? 'Hide Hint' : 'Ascunde Indiciu') : isEn ? 'Hint' : 'Indiciu'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  void handleVerifyChallenge();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[36px] rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Verify Query' : 'Verifică Soluția'}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Main Split Workspace: Left ER Schema Explorer + Right Editor, Pipeline & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Zone (4 cols): Interactive Relational Schema & Live Table Data Preview */}
        <aside className="lg:col-span-4 rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Table2 className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>{isEn ? 'ER Schema Explorer' : 'Explorer Schemă & Chei'}</span>
            </div>
            <RichTooltip
              title={isEn ? 'Primary Key (PK) & Foreign Key (FK)' : 'Cheie Primară (PK) și Străină (FK)'}
              syntax="elevi.id (PK) <--- note.elev_id (FK)"
              description={
                isEn
                  ? 'Click any table below to inspect its columns and live rows. Hover the key badges to see how tables relate in JOIN queries.'
                  : 'Apasă pe orice tabel ca să îi vezi structura și rândurile reale. Cheile PK și FK arată exact ce coloane unești în JOIN.'
              }
              example="INNER JOIN note ON elevi.id = note.elev_id"
              exampleLabel={isEn ? 'Example' : 'Exemplu'}
            />
          </div>

          {/* Tables List */}
          <div className="space-y-2.5">
            {activeSchema.tables.map((tbl) => {
              const selected = inspectedTable.name === tbl.name;
              return (
                <div
                  key={tbl.name}
                  className={`rounded-xl border transition-colors ${
                    selected ? 'bg-slate-950 border-cyan-500/60' : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedTableName(tbl.name);
                    }}
                    className="w-full px-3 py-2.5 flex items-center justify-between text-left cursor-pointer"
                  >
                    <div>
                      <div className="font-mono text-xs font-bold text-white">{tbl.name}</div>
                      <div className="text-[11px] text-slate-400">
                        {isEn ? tbl.labelEn : tbl.labelRo}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-cyan-300 tabular-nums">
                      {tbl.rows.length} {isEn ? 'rows' : 'rânduri'}
                    </span>
                  </button>

                  {selected && (
                    <div className="px-3 pb-3 pt-1 border-t border-slate-800/80 space-y-1.5">
                      {tbl.columns.map((col) => (
                        <div
                          key={col.name}
                          className="flex items-center justify-between gap-2 text-[11px] py-0.5"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            {col.isPrimaryKey && (
                              <KeyRound className="w-3 h-3 text-amber-400 shrink-0" aria-label="PK" />
                            )}
                            {col.foreignKey && (
                              <Link2 className="w-3 h-3 text-cyan-400 shrink-0" aria-label="FK" />
                            )}
                            <button
                              type="button"
                              onClick={() => insertSnippetAtCursor(`${tbl.name}.${col.name}`)}
                              className="font-mono font-semibold text-slate-200 hover:text-emerald-300 truncate cursor-pointer"
                              title={isEn ? 'Click to insert column' : 'Click pentru inserare în editor'}
                            >
                              {col.name}
                            </button>
                            <RichTooltip
                              title={`${tbl.name}.${col.name} (${col.type})`}
                              badge={col.isPrimaryKey ? 'PRIMARY KEY' : col.foreignKey ? 'FOREIGN KEY' : col.type}
                              syntax={
                                col.foreignKey
                                  ? `${tbl.name}.${col.name} -> ${col.foreignKey.table}.${col.foreignKey.column}`
                                  : undefined
                              }
                              description={isEn ? col.tooltipEn : col.tooltipRo}
                              example={`SELECT ${col.name} FROM ${tbl.name};`}
                              exampleLabel={isEn ? 'Example' : 'Exemplu'}
                              inlineIconOnly
                            />
                          </div>
                          <span className="font-mono text-[10px] text-slate-500 shrink-0">{col.type}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Live Raw Table Sample Preview */}
          <div className="mt-auto rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>
                  {isEn ? 'Live Data:' : 'Date brute:'} <code className="text-emerald-300">{inspectedTable.name}</code>
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  const quick = `SELECT * FROM ${inspectedTable.name};`;
                  setSqlText(quick);
                  handleRunQuery(quick);
                }}
                className="text-[11px] font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
              >
                SELECT *
              </button>
            </div>
            <div className="overflow-x-auto max-h-48">
              <table className="w-full text-left font-mono text-[11px] tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    {inspectedTable.columns.map((c) => (
                      <th key={c.name} className="py-1 pr-3 font-semibold whitespace-nowrap">
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {inspectedTable.rows.map((r, idx) => (
                    <tr key={idx}>
                      {inspectedTable.columns.map((c) => (
                        <td key={c.name} className="py-1 pr-3 whitespace-nowrap">
                          {r[c.name] === null ? <span className="text-amber-300">NULL</span> : String(r[c.name])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </aside>

        {/* Right Zone (8 cols): SQL Editor + Keyword Ribbon + Pipeline Inspector + Result Table */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          {/* SQL Editor Card */}
          <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col">
            {/* Keyword Helper Ribbon with RichTooltips */}
            <div className="px-3.5 py-2.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-slate-400 mr-1">
                {isEn ? 'Clauses:' : 'Clauze SQL:'}
              </span>
              {SQL_KEYWORD_GUIDES.map((guide) => (
                <div
                  key={guide.keyword}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-950 border border-slate-800 px-2 py-1"
                >
                  <button
                    type="button"
                    onClick={() => insertSnippetAtCursor(guide.snippet)}
                    className="font-mono text-[11px] font-bold text-emerald-300 hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    {guide.keyword}
                  </button>
                  <RichTooltip
                    title={`SQL ${guide.keyword}`}
                    badge={isEn ? guide.badgeEn : guide.badgeRo}
                    syntax={guide.syntax}
                    description={isEn ? guide.descEn : guide.descRo}
                    example={guide.example}
                    pitfall={isEn ? guide.pitfallEn : guide.pitfallRo}
                    exampleLabel={isEn ? 'Example' : 'Exemplu'}
                    inlineIconOnly
                  />
                </div>
              ))}
            </div>

            {/* Editor Toolbar */}
            <div className="px-4 py-2.5 bg-slate-900/50 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300 tabular-nums">
                <span className="font-bold text-white">query.sql</span>
                <span className="text-slate-500">·</span>
                <span>{lineCount} {isEn ? 'lines' : 'linii'}</span>
                <span className="text-slate-500">·</span>
                <span className="text-slate-400">Ctrl + Enter</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    const baseSql = activeChallenge ? activeChallenge.starterSql : SQL_PRESETS[0].sql;
                    setSqlText(baseSql);
                    handleRunQuery(baseSql);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Reset' : 'Resetează'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRunQuery()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[36px] rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Run SQL' : 'Rulează SQL'}</span>
                </button>
              </div>
            </div>

            {/* Textarea with Line Numbers */}
            <div className="flex min-h-[170px] font-mono text-xs sm:text-sm bg-slate-950">
              <div
                aria-hidden="true"
                className="select-none py-3 px-3 text-right text-slate-500 bg-slate-900/50 border-r border-slate-800/80 tabular-nums leading-6 min-w-[2.5rem]"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx}>{idx + 1}</div>
                ))}
              </div>
              <textarea
                ref={editorRef}
                aria-label={isEn ? 'SQL Query Editor' : 'Editor Interogare SQL'}
                value={sqlText}
                onChange={(e) => setSqlText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    handleRunQuery();
                  }
                }}
                spellCheck={false}
                className="flex-1 w-full bg-transparent text-slate-100 p-3 leading-6 resize-y focus:outline-none"
              />
            </div>
          </div>

          {/* Alerts / Rewards / SQLi Demo Diagnostic */}
          {rewardBanner && (
            <div
              role="status"
              className="rounded-xl bg-emerald-950/60 border border-emerald-500/50 p-3 flex items-center gap-2 text-xs font-semibold text-emerald-200"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{rewardBanner}</span>
            </div>
          )}

          {challengeFeedback && (
            <div
              role="status"
              className={`rounded-xl border p-3 flex items-center gap-2 text-xs font-semibold ${
                challengeFeedback.passed
                  ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-200'
                  : 'bg-rose-950/50 border-rose-500/50 text-rose-200'
              }`}
            >
              {challengeFeedback.passed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
              )}
              <span>{challengeFeedback.message}</span>
            </div>
          )}

          {(result.sqliWarningRo || result.sqliWarningEn) && (
            <div
              role="alert"
              className="rounded-xl bg-amber-950/60 border border-amber-500/50 p-3.5 flex items-start gap-2.5 text-xs text-amber-100"
            >
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <div className="font-bold text-amber-300">
                  {isEn ? 'Security Diagnostic: SQL Injection Pattern' : 'Alertă Securitate: Simulare SQL Injection'}
                </div>
                <p className="leading-relaxed">{isEn ? result.sqliWarningEn : result.sqliWarningRo}</p>
              </div>
            </div>
          )}

          {!result.success && (
            <div
              role="alert"
              className="rounded-xl bg-rose-950/60 border border-rose-500/50 p-3.5 flex items-start gap-2.5 text-xs text-rose-100"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <div className="font-bold text-rose-300">{isEn ? result.errorEn : result.errorRo}</div>
                {(result.diagnosticRo || result.diagnosticEn) && (
                  <div className="text-rose-200/90">{isEn ? result.diagnosticEn : result.diagnosticRo}</div>
                )}
              </div>
            </div>
          )}

          {/* Visual Execution Pipeline Inspector */}
          {result.pipelineStages.length > 0 && (
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <span>
                    {isEn ? 'SQL Execution Pipeline (Step-by-Step)' : 'Pipeline de Execuție SQL (Ordinea Reală)'}
                  </span>
                  <RichTooltip
                    title={isEn ? 'Logical Query Processing' : 'Ordinea Logică de Procesare SQL'}
                    syntax="1. FROM -> 2. JOIN -> 3. WHERE -> 4. GROUP BY -> 5. HAVING -> 6. SELECT -> 7. ORDER BY"
                    description={
                      isEn
                        ? 'Click any stage pill below to inspect how many rows survived and see a live snapshot before the next stage ran.'
                        : 'Apasă pe orice etapă de mai jos ca să vezi exact câte rânduri au rămas în memorie după filtrare, grupare sau unire.'
                    }
                    exampleLabel={isEn ? 'Tip' : 'Sfat'}
                  />
                </div>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {result.durationMs} ms
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {result.pipelineStages.map((st, idx) => {
                  const active = idx === activePipelineIdx;
                  return (
                    <button
                      key={`${st.clause}-${st.step}`}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setActivePipelineIdx(idx);
                      }}
                      className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-emerald-600/90 border-emerald-400 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {st.step}. {st.clause} ({st.rowCount})
                    </button>
                  );
                })}
              </div>

              {activeStage && (
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2 text-xs">
                  <div className="text-slate-200 font-medium">
                    {isEn ? activeStage.summaryEn : activeStage.summaryRo}
                  </div>
                  {activeStage.sampleRows.length > 0 && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-[11px] tabular-nums border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-cyan-300">
                            {activeStage.sampleColumns.map((col) => (
                              <th key={col} className="py-1 pr-3 whitespace-nowrap">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-slate-300">
                          {activeStage.sampleRows.map((row, idx) => (
                            <tr key={idx}>
                              {activeStage.sampleColumns.map((col) => (
                                <td key={col} className="py-1 pr-3 whitespace-nowrap">
                                  {row[col] === null || row[col] === undefined ? (
                                    <span className="text-amber-300">NULL</span>
                                  ) : (
                                    String(row[col])
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Final Result Table & Exports */}
          {result.success && (
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div className="text-xs font-bold text-white tabular-nums">
                  {isEn ? 'Query Output' : 'Tabel Rezultat'} · {result.rows.length}{' '}
                  {isEn ? 'rows' : 'rânduri'} · {result.columns.length}{' '}
                  {isEn ? 'columns' : 'coloane'}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={exportMarkdown}
                    className="px-2.5 py-1.5 min-h-[32px] rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
                  >
                    {isEn ? 'Copy Markdown' : 'Copiază Markdown'}
                  </button>
                  <button
                    type="button"
                    onClick={exportCsv}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-emerald-300 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>CSV</span>
                  </button>
                </div>
              </div>

              {result.rows.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  {isEn
                    ? '0 rows matched your query filter. Try adjusting WHERE or switching to LEFT JOIN.'
                    : '0 rânduri au îndeplinit condițiile. Încearcă să relaxezi filtrul WHERE sau folosește LEFT JOIN.'}
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                  <table className="w-full text-left font-mono text-xs tabular-nums border-collapse">
                    <thead>
                      <tr className="bg-slate-900/90 border-b border-slate-800 text-emerald-300">
                        {result.columns.map((col) => (
                          <th key={col} className="px-3.5 py-2.5 font-bold whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 text-slate-100">
                      {result.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-900/60 transition-colors">
                          {result.columns.map((col) => (
                            <td key={col} className="px-3.5 py-2 whitespace-nowrap">
                              {renderCell(row[col])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Collapsible SQL Curriculum FAQ */}
          {showFaqs && (
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
              <h3 className="text-sm font-bold text-white">
                {isEn ? 'SQL Study Reference & Frequently Asked Questions' : 'Întrebări Frecvente SQL & Pregătire Evaluare'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SQL_LAB_FAQS.map((faq, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1.5">
                    <div className="text-xs font-bold text-cyan-300">
                      {isEn ? faq.qEn : faq.qRo}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {isEn ? faq.aEn : faq.aRo}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
