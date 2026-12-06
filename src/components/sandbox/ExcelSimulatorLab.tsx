import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Coins,
  Download,
  Eye,
  GitFork,
  HelpCircle,
  Lock,
  PaintBucket,
  RotateCcw,
  Sparkles,
  Table2,
  Undo2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useArky } from '../../context/ArkyContext';
import {
  EXCEL_CHALLENGES,
  EXCEL_ERROR_GUIDES,
  EXCEL_FUNCTION_GUIDES,
  EXCEL_LAB_FAQS,
  EXCEL_SCENARIOS,
} from '../../data/excelLabData';
import { addByteCoins, saveSandboxChallengeSolved } from '../../lib/studentAuthService';
import { sounds } from '../../utils/audio';
import {
  colIndexToLetter,
  evaluateWorkbook,
  parseCellRef,
  shiftFormulaReferences,
  toggleF4ReferenceInText,
} from '../../utils/excelEngine';
import { RichTooltip } from '../common/RichTooltip';

interface ExcelSimulatorLabProps {
  solvedIds: string[];
  onSolvedIdsChange: (nextIds: string[]) => void;
}

export const ExcelSimulatorLab: React.FC<ExcelSimulatorLabProps> = ({
  solvedIds,
  onSolvedIdsChange,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const arky = useArky();

  const [scenarioId, setScenarioId] = useState<string>(EXCEL_SCENARIOS[0].id);
  const activeScenario = useMemo(
    () => EXCEL_SCENARIOS.find((s) => s.id === scenarioId) || EXCEL_SCENARIOS[0],
    [scenarioId]
  );

  const [rawCells, setRawCells] = useState<Record<string, string>>(() => ({
    ...EXCEL_SCENARIOS[0].cells,
  }));
  const [undoStack, setUndoStack] = useState<Record<string, string>[]>([]);
  const [selectedCellId, setSelectedCellId] = useState<string>('E2');
  const [editingCellId, setEditingCellId] = useState<string | null>(null);
  const [showFormulas, setShowFormulas] = useState(false);
  const [conditionalFormatting, setConditionalFormatting] = useState(true);
  const [showRefsDiagram, setShowRefsDiagram] = useState(false);
  const [showErrorClinic, setShowErrorClinic] = useState(false);
  const [showFaqs, setShowFaqs] = useState(false);
  const [activeChallengeId, setActiveChallengeId] = useState<string>(EXCEL_CHALLENGES[0].id);
  const [showHint, setShowHint] = useState(false);
  const [challengeFeedback, setChallengeFeedback] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);
  const [rewardBanner, setRewardBanner] = useState<string | null>(null);

  const formulaInputRef = useRef<HTMLInputElement | null>(null);

  const workbook = useMemo(() => evaluateWorkbook(rawCells), [rawCells]);
  const selectedEval = workbook.cells[selectedCellId];
  const selectedRaw = rawCells[selectedCellId] ?? '';
  const selectedPrecedents = selectedEval?.precedents || [];
  const selectedDependents = workbook.dependentsMap[selectedCellId] || [];

  const activeChallenge = useMemo(
    () => EXCEL_CHALLENGES.find((c) => c.id === activeChallengeId) || null,
    [activeChallengeId]
  );
  const excelSolvedCount = solvedIds.filter((id) => EXCEL_CHALLENGES.some((c) => c.id === id)).length;

  const commitCells = (updater: (prev: Record<string, string>) => Record<string, string>) => {
    setRawCells((prev) => {
      setUndoStack((u) => [...u.slice(-19), prev]);
      return updater(prev);
    });
  };

  const loadScenario = (nextId: string) => {
    sounds.playClick();
    const found = EXCEL_SCENARIOS.find((s) => s.id === nextId);
    if (!found) return;
    setScenarioId(found.id);
    setRawCells({ ...found.cells });
    setUndoStack([]);
    setSelectedCellId('E2');
    setEditingCellId(null);
    setChallengeFeedback(null);
    setRewardBanner(null);
  };

  const handleCellChange = (cellId: string, val: string) => {
    commitCells((prev) => {
      const next = { ...prev };
      if (val === '') delete next[cellId];
      else next[cellId] = val;
      return next;
    });
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    sounds.playClick();
    const prevSnapshot = undoStack[undoStack.length - 1];
    setUndoStack((u) => u.slice(0, -1));
    setRawCells(prevSnapshot);
  };

  const handleToggleF4 = () => {
    sounds.playClick();
    const input = formulaInputRef.current;
    const cursorPos = input?.selectionStart ?? selectedRaw.length;
    const { nextText, nextCursor } = toggleF4ReferenceInText(selectedRaw, cursorPos);
    if (nextText !== selectedRaw) {
      handleCellChange(selectedCellId, nextText);
      requestAnimationFrame(() => {
        if (formulaInputRef.current) {
          formulaInputRef.current.focus();
          formulaInputRef.current.selectionStart = nextCursor;
          formulaInputRef.current.selectionEnd = nextCursor;
        }
      });
    }
  };

  const handleFillDown = (rowsToFill = 1) => {
    if (!selectedRaw) return;
    const parsed = parseCellRef(selectedCellId);
    if (!parsed) return;
    sounds.playClick();
    commitCells((prev) => {
      const next = { ...prev };
      for (let step = 1; step <= rowsToFill; step++) {
        const targetRow = parsed.row + step;
        if (targetRow > activeScenario.rowsCount) break;
        const targetId = `${colIndexToLetter(parsed.col)}${targetRow}`;
        next[targetId] = selectedRaw.startsWith('=')
          ? shiftFormulaReferences(selectedRaw, step, 0)
          : selectedRaw;
      }
      return next;
    });
  };

  const insertTemplateIntoFormulaBar = (template: string) => {
    sounds.playClick();
    if (template === '$') {
      handleToggleF4();
      return;
    }
    const current = rawCells[selectedCellId] ?? '';
    const next = current.startsWith('=') ? `${current}${template.replace(/^=/, '')}` : template;
    handleCellChange(selectedCellId, next);
    requestAnimationFrame(() => {
      formulaInputRef.current?.focus();
    });
  };

  const handleVerifyChallenge = async () => {
    if (!activeChallenge) return;
    sounds.playClick();
    setRewardBanner(null);
    const check = activeChallenge.validate(workbook, rawCells);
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
        await addByteCoins(activeChallenge.rewardCoins, `Excel Lab: ${activeChallenge.id}`);
        setRewardBanner(
          isEn
            ? `Excel challenge passed! +${activeChallenge.rewardCoins} ByteCoins earned.`
            : `Provocare Excel rezolvată! +${activeChallenge.rewardCoins} ByteCoins câștigați.`
        );
      }
    } else {
      sounds.playError();
      arky.triggerError();
    }
  };

  const exportCsv = () => {
    sounds.playClick();
    const lines: string[] = [];
    for (let r = 1; r <= activeScenario.rowsCount; r++) {
      const rowVals: string[] = [];
      for (let c = 0; c < activeScenario.colsCount; c++) {
        const id = `${colIndexToLetter(c)}${r}`;
        const disp = workbook.cells[id]?.display ?? '';
        rowVals.push(disp.includes(',') ? `"${disp}"` : disp);
      }
      lines.push(rowVals.join(','));
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arkyedu-excel-${activeScenario.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const chartData = useMemo(() => {
    const items = activeScenario.chartConfig.labelsRange.map((lblId, idx) => {
      const valId = activeScenario.chartConfig.valuesRange[idx];
      const lbl = workbook.cells[lblId]?.display || lblId;
      const rawNum = Number(workbook.cells[valId]?.value ?? 0);
      return {
        label: lbl,
        cellId: valId,
        value: Number.isNaN(rawNum) ? 0 : Math.max(0, rawNum),
      };
    });
    const maxVal = Math.max(10, ...items.map((i) => i.value));
    return { items, maxVal };
  }, [activeScenario, workbook]);

  return (
    <div className="space-y-5">
      {/* Header Controls, Scenarios & ByteCoins Missions */}
      <section className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
              <span className="font-semibold text-emerald-300">
                {isEn ? 'Live Spreadsheet Engine' : 'Motor Calcul Tabelar Live (Grade 8)'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {excelSolvedCount}/{EXCEL_CHALLENGES.length}{' '}
                {isEn ? 'Challenges Solved' : 'Provocări Rezolvate'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isEn ? 'Supports ";" & ","' : 'Acceptă ";" și ","'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Table2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>
                {isEn
                  ? 'Excel Formula Sandbox, Dependency Tracer & Live Charts'
                  : 'Simulator Excel cu Formule Live, Trasor Dependențe & Grafice'}
              </span>
              <RichTooltip
                title={isEn ? 'Relative A1 vs. Absolute $A$1' : 'Referință Relativă A1 vs Absolută $A$1'}
                syntax="=B2*$G$1 (F4 Lock)"
                description={
                  isEn
                    ? 'Edit any cell directly, inspect which precedent cells feed a formula (cyan highlight), lock constants with F4, and drag formulas with Fill Down.'
                    : 'Editează orice celulă, vezi dependențele evidențiate în cyan, blochează constantele cu tasta/butonul F4 ($G$1) și copiază cu Fill Down.'
                }
                example="=AVERAGE(B2:D2) · =IF(E2>=5; &quot;Admis&quot;; &quot;Respins&quot;)"
                exampleLabel={isEn ? 'Example' : 'Exemplu'}
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setShowRefsDiagram((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-amber-200 cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEn ? '$A$1 Diagram' : 'Diagramă $A$1 vs A1'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setShowErrorClinic((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-rose-200 cursor-pointer whitespace-nowrap"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
              <span>{isEn ? 'Error Codes' : 'Ghid Erori (#DIV/0!)'}</span>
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
              <span>{isEn ? 'Excel FAQ' : 'Întrebări Excel'}</span>
            </button>
          </div>
        </div>

        {/* Diagram Fold */}
        {showRefsDiagram && (
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 flex flex-col md:flex-row items-center gap-4">
            <img
              src="/assets/diagram-excel-refs.jpg"
              alt={isEn ? 'Relative vs Absolute Excel cell references diagram' : 'Diagramă referințe relative A1 vs absolute $A$1 în Excel'}
              referrerPolicy="no-referrer"
              className="w-full md:w-80 rounded-lg border border-slate-800 object-cover"
            />
            <div className="space-y-2 text-xs text-slate-300">
              <div className="font-bold text-white text-sm">
                {isEn ? 'Why F4 ($A$1) Matters During Fill Down' : 'De ce folosim tasta F4 ($A$1) înainte de Fill Down'}
              </div>
              <p className="leading-relaxed">
                {isEn
                  ? 'Without dollar signs, dragging =D2*(1-G1) down shifts G1 to G2, G3 (blank cells!). Locking $G$1 keeps every row multiplied by the exact single discount rate.'
                  : 'Fără simbolul $, când tragi =D2*(1-G1) în jos devine G2, G3 (celule goale!). Blocând $G$1 cu F4, toate rândurile folosesc constant procentul din G1.'}
              </p>
            </div>
          </div>
        )}

        {/* Error Reference Clinic Fold */}
        {showErrorClinic && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {EXCEL_ERROR_GUIDES.map((err) => (
              <div key={err.code} className="rounded-xl bg-slate-950 border border-rose-500/30 p-3 space-y-1">
                <div className="font-mono text-xs font-bold text-rose-300">{err.code}</div>
                <p className="text-[11px] text-slate-300 leading-snug">{isEn ? err.descEn : err.descRo}</p>
                <p className="text-[11px] text-emerald-300 leading-snug">{isEn ? err.fixEn : err.fixRo}</p>
              </div>
            ))}
          </div>
        )}

        {/* Workbook Scenarios Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400">
            {isEn ? 'Workbooks:' : 'Foi de lucru:'}
          </span>
          {EXCEL_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => loadScenario(sc.id)}
                className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {isEn ? sc.titleEn : sc.titleRo}
              </button>
            );
          })}
        </div>

        {/* ByteCoins Challenges Selector */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {EXCEL_CHALLENGES.map((ch) => {
              const active = activeChallengeId === ch.id;
              const solved = solvedIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setActiveChallengeId(ch.id);
                    if (scenarioId !== ch.scenarioId) {
                      loadScenario(ch.scenarioId);
                    }
                    setSelectedCellId(ch.targetCell);
                    setShowHint(false);
                    setChallengeFeedback(null);
                    setRewardBanner(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-800 border-emerald-400/70 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />}
                  <span>
                    0{ch.order}. {isEn ? ch.titleEn : ch.titleRo}
                  </span>
                </button>
              );
            })}
          </div>

          {activeChallenge && (
            <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
                  <span className="font-mono font-semibold text-emerald-300">
                    {isEn ? 'Target Cell:' : 'Celulă țintă:'} {activeChallenge.targetCell}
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
                  <span>{isEn ? 'Verify Cell' : 'Verifică Formula'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Banners */}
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

      {/* Main Split: Spreadsheet Stage (8 cols) + Tracer & Live Chart Deck (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Zone (8 cols): Function Ribbon, Formula Bar, Toolbar & Editable Grid */}
        <section className="lg:col-span-8 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col">
          {/* Function Ribbon with RichTooltips */}
          <div className="px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">
              {isEn ? 'Functions:' : 'Funcții Excel:'}
            </span>
            {EXCEL_FUNCTION_GUIDES.map((guide) => (
              <div
                key={guide.fn}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-950 border border-slate-800 px-2 py-1"
              >
                <button
                  type="button"
                  onClick={() => insertTemplateIntoFormulaBar(guide.template)}
                  className="font-mono text-[11px] font-bold text-emerald-300 hover:text-white cursor-pointer whitespace-nowrap"
                >
                  {guide.fn}
                </button>
                <RichTooltip
                  title={guide.fn}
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

          {/* Action Toolbar */}
          <div className="px-3.5 py-2.5 bg-slate-900/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleF4}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-500/40 text-xs font-mono font-bold text-amber-200 cursor-pointer whitespace-nowrap"
                title={isEn ? 'Toggle $ lock on reference under cursor' : 'Comută blocarea $ pe referința selectată'}
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>F4 ($A$1)</span>
              </button>

              <button
                type="button"
                onClick={() => handleFillDown(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-200 cursor-pointer whitespace-nowrap"
              >
                <ArrowDown className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>{isEn ? 'Fill Down +1' : 'Fill Down +1'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleFillDown(3)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-200 cursor-pointer whitespace-nowrap"
              >
                <ArrowDown className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>{isEn ? 'Fill 3 Rows' : 'Fill 3 Rânduri'}</span>
              </button>

              <button
                type="button"
                onClick={handleUndo}
                disabled={undoStack.length === 0}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
              >
                <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Undo</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setShowFormulas((p) => !p);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  showFormulas
                    ? 'bg-cyan-600 border-cyan-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Show Formulas' : 'Arată Formule'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setConditionalFormatting((p) => !p);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  conditionalFormatting
                    ? 'bg-emerald-700/80 border-emerald-400/60 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                <PaintBucket className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Cond. Format' : 'Formatare Cond.'}</span>
              </button>

              <button
                type="button"
                onClick={() => loadScenario(activeScenario.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Reset' : 'Reset'}</span>
              </button>

              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CSV</span>
              </button>
            </div>
          </div>

          {/* Name Box + Formula Bar */}
          <div className="px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs font-bold text-emerald-300 min-w-[54px] text-center">
              {selectedCellId}
            </div>
            <span className="font-mono italic text-sm font-bold text-amber-300 select-none px-1">fx</span>
            <input
              ref={formulaInputRef}
              type="text"
              aria-label={isEn ? 'Formula Bar' : 'Bara de formule Excel'}
              value={selectedRaw}
              onChange={(e) => handleCellChange(selectedCellId, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'F4') {
                  e.preventDefault();
                  handleToggleF4();
                } else if (e.key === 'Enter') {
                  e.preventDefault();
                  const parsed = parseCellRef(selectedCellId);
                  if (parsed && parsed.row < activeScenario.rowsCount) {
                    setSelectedCellId(`${colIndexToLetter(parsed.col)}${parsed.row + 1}`);
                  }
                }
              }}
              placeholder={isEn ? 'Enter value or =FORMULA(...)' : 'Scrie valoare sau =FORMULA(...)'}
              className="flex-1 rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 font-mono text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Interactive Spreadsheet Grid */}
          <div className="overflow-x-auto flex-1 bg-slate-950">
            <table className="w-full border-collapse font-mono text-xs tabular-nums">
              <thead>
                <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                  <th className="w-10 py-2 border-r border-slate-800 text-center font-semibold">#</th>
                  {Array.from({ length: activeScenario.colsCount }, (_, cIdx) => {
                    const colLet = colIndexToLetter(cIdx);
                    const isSelectedCol = parseCellRef(selectedCellId)?.col === cIdx;
                    return (
                      <th
                        key={colLet}
                        className={`min-w-[104px] py-2 px-2 border-r border-slate-800 text-center font-bold ${
                          isSelectedCol ? 'text-emerald-300 bg-slate-800/70' : ''
                        }`}
                      >
                        {colLet}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: activeScenario.rowsCount }, (_, rZero) => {
                  const rowNum = rZero + 1;
                  const isSelectedRow = parseCellRef(selectedCellId)?.row === rowNum;
                  return (
                    <tr key={rowNum} className="border-b border-slate-800/70">
                      <td
                        className={`py-2 px-2 border-r border-slate-800 text-center font-bold select-none ${
                          isSelectedRow ? 'text-emerald-300 bg-slate-800/70' : 'text-slate-500 bg-slate-900/50'
                        }`}
                      >
                        {rowNum}
                      </td>
                      {Array.from({ length: activeScenario.colsCount }, (_, cIdx) => {
                        const cellId = `${colIndexToLetter(cIdx)}${rowNum}`;
                        const ev = workbook.cells[cellId];
                        const rawVal = rawCells[cellId] ?? '';
                        const isSelected = selectedCellId === cellId;
                        const isEditing = editingCellId === cellId;
                        const isPrecedent = selectedPrecedents.includes(cellId);
                        const isDependent = selectedDependents.includes(cellId);
                        const isHeaderRow = rowNum === 1;

                        let cellBg = isHeaderRow ? 'bg-slate-900/80 font-sans font-bold text-slate-200' : 'text-slate-100';
                        if (ev?.error) {
                          cellBg = 'bg-rose-950/60 text-rose-200 font-bold';
                        } else if (conditionalFormatting && !isHeaderRow && typeof ev?.value === 'number' && ev.isFormula) {
                          if (ev.value >= 8.5 || (ev.value >= 100 && scenarioId !== 'catalog_note')) {
                            cellBg = 'bg-emerald-950/35 text-emerald-200';
                          } else if (ev.value < 5 && scenarioId === 'catalog_note') {
                            cellBg = 'bg-rose-950/35 text-rose-200';
                          }
                        } else if (conditionalFormatting && !isHeaderRow && typeof ev?.value === 'string') {
                          if (/admis|excel/i.test(ev.value)) cellBg = 'bg-emerald-950/35 text-emerald-200';
                          else if (/respins/i.test(ev.value)) cellBg = 'bg-rose-950/35 text-rose-200';
                        }

                        const ringClass = isSelected
                          ? 'ring-2 ring-inset ring-emerald-400 bg-slate-800/80'
                          : isPrecedent
                          ? 'ring-2 ring-inset ring-cyan-400/80 bg-cyan-950/35'
                          : isDependent
                          ? 'ring-1 ring-inset ring-amber-400/70 bg-amber-950/20'
                          : '';

                        return (
                          <td
                            key={cellId}
                            onClick={() => {
                              setSelectedCellId(cellId);
                              setEditingCellId(null);
                            }}
                            onDoubleClick={() => {
                              setSelectedCellId(cellId);
                              setEditingCellId(cellId);
                            }}
                            className={`border-r border-slate-800/80 px-2.5 py-2 cursor-cell transition-colors ${cellBg} ${ringClass}`}
                          >
                            {isEditing ? (
                              <input
                                autoFocus
                                type="text"
                                value={rawVal}
                                onChange={(e) => handleCellChange(cellId, e.target.value)}
                                onBlur={() => setEditingCellId(null)}
                                onKeyDown={(e) => {
                                  if (e.key === 'F4') {
                                    e.preventDefault();
                                    const pos = e.currentTarget.selectionStart ?? rawVal.length;
                                    const toggled = toggleF4ReferenceInText(rawVal, pos);
                                    handleCellChange(cellId, toggled.nextText);
                                  } else if (e.key === 'Enter' || e.key === 'Escape') {
                                    setEditingCellId(null);
                                  }
                                }}
                                className="w-full bg-slate-950 text-white px-1 py-0.5 rounded border border-emerald-500 focus:outline-none text-xs font-mono"
                              />
                            ) : (
                              <div className="flex items-center justify-between gap-1 min-h-[20px]">
                                <span className={`truncate ${typeof ev?.value === 'number' && !showFormulas ? 'ml-auto' : ''}`}>
                                  {showFormulas ? rawVal : ev?.display ?? ''}
                                </span>
                                {ev?.error && (
                                  <RichTooltip
                                    title={isEn ? ev.error.titleEn : ev.error.titleRo}
                                    syntax={rawVal}
                                    description={isEn ? ev.error.fixEn : ev.error.fixRo}
                                    badge={ev.error.code}
                                    exampleLabel={isEn ? 'Fix' : 'Soluție'}
                                    inlineIconOnly
                                  />
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right Zone (4 cols): Dependency Tracer + Live SVG Chart */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          {/* Formula Dependency Tracer */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                <GitFork className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                <span>{isEn ? 'Formula Dependency Tracer' : 'Trasor Dependențe Formulă'}</span>
              </h3>
              <span className="font-mono text-xs font-bold text-emerald-300">{selectedCellId}</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 space-y-1">
                <div className="text-[11px] text-slate-400">{isEn ? 'Formula / Raw Input:' : 'Formulă / Conținut:'}</div>
                <div className="font-mono text-emerald-300 break-all">
                  {selectedRaw || (isEn ? '(empty cell)' : '(celulă goală)')}
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[11px]">
                  <span className="text-slate-400">{isEn ? 'Evaluated:' : 'Rezultat:'}</span>
                  <span className="font-mono font-bold text-white">{selectedEval?.display || '—'}</span>
                </div>
              </div>

              {selectedEval?.error && (
                <div className="rounded-xl bg-rose-950/60 border border-rose-500/40 p-2.5 text-rose-100 space-y-1">
                  <div className="font-bold text-rose-300">
                    {isEn ? selectedEval.error.titleEn : selectedEval.error.titleRo}
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    {isEn ? selectedEval.error.fixEn : selectedEval.error.fixRo}
                  </p>
                </div>
              )}

              <div>
                <div className="text-[11px] font-semibold text-cyan-300 mb-1">
                  {isEn ? 'Reads from (Precedents):' : 'Citește din celulele (Precedents):'}
                </div>
                {selectedPrecedents.length === 0 ? (
                  <p className="text-[11px] text-slate-500">
                    {isEn ? 'No cell dependencies.' : 'Nicio dependență de altă celulă.'}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPrecedents.map((pid) => (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => setSelectedCellId(pid)}
                        className="px-2 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/40 font-mono text-[11px] text-cyan-200 hover:text-white cursor-pointer"
                      >
                        {pid} ({workbook.cells[pid]?.display || '0'})
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="text-[11px] font-semibold text-amber-300 mb-1">
                  {isEn ? 'Feeds into (Dependents):' : 'Influențează celulele (Dependents):'}
                </div>
                {selectedDependents.length === 0 ? (
                  <p className="text-[11px] text-slate-500">
                    {isEn ? 'No formulas read this cell yet.' : 'Nicio formulă nu depinde încă de această celulă.'}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDependents.map((did) => (
                      <button
                        key={did}
                        type="button"
                        onClick={() => setSelectedCellId(did)}
                        className="px-2 py-1 rounded-md bg-amber-950/50 border border-amber-500/40 font-mono text-[11px] text-amber-200 hover:text-white cursor-pointer"
                      >
                        {did}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live Reactive SVG Bar Chart */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3 flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>{isEn ? activeScenario.chartConfig.titleEn : activeScenario.chartConfig.titleRo}</span>
              </h3>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <svg
                viewBox="0 0 320 185"
                role="img"
                aria-label={isEn ? activeScenario.chartConfig.titleEn : activeScenario.chartConfig.titleRo}
                className="w-full h-auto"
              >
                <line x1="28" y1="145" x2="306" y2="145" stroke="#334155" strokeWidth="1" />
                <line x1="28" y1="20" x2="28" y2="145" stroke="#334155" strokeWidth="1" />
                {chartData.items.map((item, idx) => {
                  const count = chartData.items.length;
                  const slotWidth = 268 / Math.max(1, count);
                  const barWidth = Math.min(36, slotWidth * 0.62);
                  const x = 36 + idx * slotWidth + (slotWidth - barWidth) / 2;
                  const barHeight = Math.max(4, (item.value / chartData.maxVal) * 112);
                  const y = 145 - barHeight;
                  const isHighlighted = selectedCellId === item.cellId;
                  return (
                    <g
                      key={item.cellId}
                      onClick={() => setSelectedCellId(item.cellId)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barHeight}
                        rx="4"
                        fill={isHighlighted ? '#38bdf8' : '#10b981'}
                      />
                      <text
                        x={x + barWidth / 2}
                        y={y - 5}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {item.value}
                      </text>
                      <text
                        x={x + barWidth / 2}
                        y="162"
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="9"
                      >
                        {item.label.length > 9 ? `${item.label.slice(0, 8)}…` : item.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="text-[11px] text-slate-400 text-center">
                {isEn
                  ? 'Updates instantaneously as you edit grades or formulas.'
                  : 'Se actualizează instantaneu când modifici notele sau formulele.'}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Collapsible Excel Curriculum FAQ */}
      {showFaqs && (
        <section className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
          <h3 className="text-sm font-bold text-white">
            {isEn ? 'Excel Study Guide & Frequently Asked Questions' : 'Întrebări Frecvente Excel & Pregătire Clasa a VIII-a'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EXCEL_LAB_FAQS.map((faq, idx) => (
              <div key={idx} className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1.5">
                <div className="text-xs font-bold text-emerald-300">
                  {isEn ? faq.qEn : faq.qRo}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isEn ? faq.aEn : faq.aRo}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
