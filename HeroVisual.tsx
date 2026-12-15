import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { projects, type ProjectItem } from '../data/portfolioData';

export interface FormulaRowSpec {
  projectIndex: number;
  rawSource: string;
  sourceClient: string;
  initialOutput: string;
  initialStatus: string;
  formula: string;
  evaluatedOutput: string;
  evaluatedStatus: string;
}

export interface FormulaCaseSpec {
  id: string;
  numLabel: string;
  caseTitle: string;
  ticketTitle: string;
  ticketRows: Array<{ label: string; value: string }>;
  summary: string;
  workbookName: string;
  projectIndex: number;
  rows: FormulaRowSpec[];
}

export const FORMULA_CASES: FormulaCaseSpec[] = [
  {
    id: 'normalize',
    numLabel: '01 / 04',
    caseTitle: 'Case 01 · Text & Date Normalization',
    ticketTitle: 'DATA NORMALIZER',
    ticketRows: [
      { label: 'FORMULA', value: '=PROPER(TRIM(A2))' },
      { label: 'CLIENT', value: 'SILVERPATH SOP' },
      { label: 'STATUS', value: 'QA VERIFIED' },
    ],
    summary:
      'Strips extra spacing, repairs uneven capitalization, and parses mixed raw date exports into clean, standardized columns.',
    workbookName: 'Text_Date_Cleanup_QA.xlsx',
    projectIndex: 17,
    rows: [
      {
        projectIndex: 17,
        rawSource: '  SILVERPATH   ops_v2 ',
        sourceClient: 'SilverPath Senior Transitions',
        initialOutput: 'silverpath  ops',
        initialStatus: 'Messy',
        formula: '=PROPER(TRIM(A2))',
        evaluatedOutput: 'Silverpath Ops V2',
        evaluatedStatus: 'Cleaned',
      },
      {
        projectIndex: 0,
        rawSource: '2025/05/20 09:14 EST',
        sourceClient: 'Onboarding SOP Tracker',
        initialOutput: 'may 20 25 (raw)',
        initialStatus: 'Unformatted',
        formula: '=TEXT(DATE(2025,5,20),"mmm d, yyyy")',
        evaluatedOutput: 'May 20, 2025',
        evaluatedStatus: 'Verified',
      },
      {
        projectIndex: 3,
        rawSource: 'velvet_leaf#402 ',
        sourceClient: 'Velvet Leaf Botanical Bar',
        initialOutput: 'extra symbol',
        initialStatus: 'Flagged',
        formula: '=CLEAN(SUBSTITUTE(A4,"#"," #"))',
        evaluatedOutput: 'Velvet Leaf #402',
        evaluatedStatus: 'Verified',
      },
      {
        projectIndex: 17,
        rawSource: '  KATRINA@OPS-QA.CO ',
        sourceClient: 'Master Contact Audit',
        initialOutput: 'trailing space',
        initialStatus: 'Raw',
        formula: '=LOWER(TRIM(A5))',
        evaluatedOutput: 'katrina@ops-qa.co',
        evaluatedStatus: 'Valid',
      },
    ],
  },
  {
    id: 'xlookup',
    numLabel: '02 / 04',
    caseTitle: 'Case 02 · Cross-Sheet XLOOKUP Audit',
    ticketTitle: 'XLOOKUP ENGINE',
    ticketRows: [
      { label: 'FORMULA', value: '=XLOOKUP(A2,Src!A:C)' },
      { label: 'CLIENT', value: 'PATHFINDER LAW' },
      { label: 'TRACKED', value: '$142,400 PIPELINE' },
    ],
    summary:
      'Links disconnected intake exports against master client ledgers, resolving #N/A mismatches and rolling up active pipeline totals.',
    workbookName: 'Pathfinder_XLOOKUP_Audit.xlsx',
    projectIndex: 1,
    rows: [
      {
        projectIndex: 1,
        rawSource: 'INV-2041 · Lead Intake',
        sourceClient: 'Pathfinder Immigration Law',
        initialOutput: '#N/A',
        initialStatus: 'Unlinked',
        formula: '=XLOOKUP(A2,Master!A:C,"Review")',
        evaluatedOutput: '$38,500',
        evaluatedStatus: 'Matched',
      },
      {
        projectIndex: 1,
        rawSource: 'INV-2042 · Retainer',
        sourceClient: 'Pathfinder Immigration Law',
        initialOutput: '#N/A',
        initialStatus: 'Missing',
        formula: '=XLOOKUP(A3,Master!A:C,"Review")',
        evaluatedOutput: '$64,200',
        evaluatedStatus: 'Matched',
      },
      {
        projectIndex: 2,
        rawSource: 'INV-2043 · Lost Lead QA',
        sourceClient: 'ShiftLogic Revenue Audit',
        initialOutput: 'blank cell',
        initialStatus: 'Check',
        formula: '=IFNA(VLOOKUP(A4,Src!A:D,4,0),0)',
        evaluatedOutput: '$39,700',
        evaluatedStatus: 'Verified',
      },
      {
        projectIndex: 1,
        rawSource: 'TOTAL PIPELINE ROLLUP',
        sourceClient: 'Executive Summary Tab',
        initialOutput: 'pending sum',
        initialStatus: 'Raw',
        formula: '=SUM(B2:B4)',
        evaluatedOutput: '$142,400',
        evaluatedStatus: 'Balanced',
      },
    ],
  },
  {
    id: 'reconcile',
    numLabel: '03 / 04',
    caseTitle: 'Case 03 · Bank & Invoice Reconciliation',
    ticketTitle: 'BANK RECONCILER',
    ticketRows: [
      { label: 'FORMULA', value: '=SUMIFS(Bank!D:D,A2)' },
      { label: 'CLIENT', value: 'VELVET LEAF BAR' },
      { label: 'VARIANCE', value: '$0.00 BALANCED' },
    ],
    summary:
      'Cross-checks wholesale invoices against bank settlement feeds using conditional sums and variance checks prior to close.',
    workbookName: 'Invoice_Reconciliation_QA.xlsx',
    projectIndex: 3,
    rows: [
      {
        projectIndex: 3,
        rawSource: 'Batch #108 · Wholesale',
        sourceClient: 'Velvet Leaf Botanical Bar',
        initialOutput: '1250.0',
        initialStatus: 'Mismatch',
        formula: '=SUMIFS(Bank!D:D,Bank!B:B,A2)',
        evaluatedOutput: '$1,250.00',
        evaluatedStatus: 'Balanced',
      },
      {
        projectIndex: 8,
        rawSource: 'Batch #109 · Insurance',
        sourceClient: 'Pearlescent Orthodontics',
        initialOutput: '840',
        initialStatus: 'Unchecked',
        formula: '=SUMIFS(Bank!D:D,Bank!B:B,A3)',
        evaluatedOutput: '$840.00',
        evaluatedStatus: 'Balanced',
      },
      {
        projectIndex: 14,
        rawSource: 'Batch #110 · Credit',
        sourceClient: 'Apex Logic Estimator',
        initialOutput: '-120?',
        initialStatus: 'Flagged',
        formula: '=IF(C4=D4,"Matched","Flagged")',
        evaluatedOutput: '-$120.00',
        evaluatedStatus: 'Verified',
      },
      {
        projectIndex: 18,
        rawSource: 'Net Variance Check',
        sourceClient: 'Billing Statement Audit',
        initialOutput: 'unreconciled',
        initialStatus: 'Raw',
        formula: '=ROUND(SUM(B2:B4)-Ledger!F1,2)',
        evaluatedOutput: '$0.00 Diff',
        evaluatedStatus: 'Audit Ready',
      },
    ],
  },
  {
    id: 'dedupe',
    numLabel: '04 / 04',
    caseTitle: 'Case 04 · Deduplication & Catalog QA',
    ticketTitle: 'DEDUPLICATION',
    ticketRows: [
      { label: 'FORMULA', value: '=UNIQUE(FILTER(A:D))' },
      { label: 'CLIENT', value: 'COPPER SPROUT' },
      { label: 'STATUS', value: '0 DUPLICATES' },
    ],
    summary:
      'Removes duplicate SKU rows and flags incomplete supplier fields across Shopify, ASM bulk CSV uploads, and vendor ledgers.',
    workbookName: 'Catalog_Deduplication_QA.xlsx',
    projectIndex: 10,
    rows: [
      {
        projectIndex: 10,
        rawSource: 'SKU-441 · Olive Oil (x2)',
        sourceClient: 'The Copper Sprout Bistro',
        initialOutput: 'duplicate row',
        initialStatus: 'Duplicate',
        formula: '=COUNTIF(A$2:A5,A2)>1',
        evaluatedOutput: '1 Unique Kept',
        evaluatedStatus: 'Cleaned',
      },
      {
        projectIndex: 13,
        rawSource: 'SKU-442 · Linen Pack',
        sourceClient: 'Glacier & Grains',
        initialOutput: 'blank unit cost',
        initialStatus: 'Missing',
        formula: '=IF(ISBLANK(C3),"Flag",C3)',
        evaluatedOutput: '$4.85 / unit',
        evaluatedStatus: 'Verified',
      },
      {
        projectIndex: 10,
        rawSource: 'sku-443 · Herb Blend',
        sourceClient: 'Shopify Catalog CSV',
        initialOutput: 'lowercase sku',
        initialStatus: 'Format',
        formula: '=UPPER(LEFT(A4,7))',
        evaluatedOutput: 'SKU-443',
        evaluatedStatus: 'Normalized',
      },
      {
        projectIndex: 17,
        rawSource: 'Master Export Range',
        sourceClient: 'ASM Bulk Upload QA',
        initialOutput: 'raw csv',
        initialStatus: 'Pending',
        formula: '=UNIQUE(FILTER(A2:D4,A2:A4<>""))',
        evaluatedOutput: '100% Ready',
        evaluatedStatus: 'Exported',
      },
    ],
  },
];

interface HeroVisualProps {
  onSelectProject: (project: ProjectItem) => void;
  caseSpec?: FormulaCaseSpec;
  inDiveMode?: boolean;
  flashKey?: number;
  onAutoAdvance?: () => void;
}

interface CellDisplayState {
  output: string;
  status: string;
  isFormulaText: boolean;
  selecting: boolean;
  evaluated: boolean;
  appliedFormula: string;
}

function getInitialRawCells(rows: FormulaRowSpec[]): CellDisplayState[] {
  return rows.map((r) => ({
    output: r.initialOutput,
    status: r.initialStatus,
    isFormulaText: false,
    selecting: false,
    evaluated: false,
    appliedFormula: r.initialOutput,
  }));
}

function getAllEvaluatedCells(rows: FormulaRowSpec[]): CellDisplayState[] {
  return rows.map((r) => ({
    output: r.evaluatedOutput,
    status: r.evaluatedStatus,
    isFormulaText: false,
    selecting: false,
    evaluated: true,
    appliedFormula: r.formula,
  }));
}

export function HeroVisual({
  onSelectProject,
  caseSpec = FORMULA_CASES[0],
  inDiveMode = false,
  flashKey = 0,
  onAutoAdvance,
}: HeroVisualProps) {
  const sheetRows = caseSpec.rows;
  const [cells, setCells] = useState<CellDisplayState[]>(() =>
    getInitialRawCells(sheetRows)
  );
  const [activeRow, setActiveRow] = useState<number | null>(null);
  const [inspectedRow, setInspectedRow] = useState<number>(0);
  const [mode, setMode] = useState<'raw' | 'typing' | 'clean'>('raw');
  const [manualLock, setManualLock] = useState<'raw' | 'clean' | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [cycleKey, setCycleKey] = useState(0);

  const timersRef = useRef<number[]>([]);
  const hoveredRef = useRef(false);
  const pendingAdvanceRef = useRef(false);
  const autoAdvanceRef = useRef(onAutoAdvance);
  autoAdvanceRef.current = onAutoAdvance;

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    clearAllTimers();
    setManualLock(null);
    setActiveRow(null);
    setInspectedRow(0);
    setCells(
      reducedMotion
        ? getAllEvaluatedCells(caseSpec.rows)
        : getInitialRawCells(caseSpec.rows)
    );
    setMode(reducedMotion ? 'clean' : 'raw');
    setCycleKey((k) => k + 1);
  }, [caseSpec, reducedMotion]);

  useEffect(() => {
    hoveredRef.current = isHovered;
    if (
      !isHovered &&
      pendingAdvanceRef.current &&
      manualLock === null &&
      !reducedMotion
    ) {
      pendingAdvanceRef.current = false;
      const id = window.setTimeout(() => {
        if (autoAdvanceRef.current) {
          autoAdvanceRef.current();
        } else {
          setCycleKey((k) => k + 1);
        }
      }, 500);
      return () => window.clearTimeout(id);
    }
  }, [isHovered, manualLock, reducedMotion]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setCells(getAllEvaluatedCells(caseSpec.rows));
      setMode('clean');
      setActiveRow(null);
      setInspectedRow(0);
    }
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        clearAllTimers();
        setCells(getAllEvaluatedCells(caseSpec.rows));
        setMode('clean');
        setActiveRow(null);
        setInspectedRow(0);
      }
    };
    mq.addEventListener('change', handler);
    return () => {
      mq.removeEventListener('change', handler);
      clearAllTimers();
    };
  }, [caseSpec.rows]);

  // Live formula-typing engine: types spreadsheet formulas into Column B & fx bar, then evaluates
  useEffect(() => {
    if (reducedMotion || manualLock !== null) return;

    clearAllTimers();

    const schedule = (delay: number, fn: () => void) => {
      const id = window.setTimeout(fn, delay);
      timersRef.current.push(id);
      return id;
    };

    setCells(getInitialRawCells(sheetRows));
    setMode('raw');
    setActiveRow(null);
    setInspectedRow(0);

    let cursorMs = 900;

    schedule(cursorMs, () => {
      setMode('typing');
    });

    sheetRows.forEach((row, rIdx) => {
      schedule(cursorMs, () => {
        setActiveRow(rIdx);
        setInspectedRow(rIdx);
        setCells((prev) =>
          prev.map((c, idx) => (idx === rIdx ? { ...c, selecting: true } : c))
        );
      });
      cursorMs += 150;

      schedule(cursorMs, () => {
        setCells((prev) =>
          prev.map((c, idx) =>
            idx === rIdx
              ? {
                  ...c,
                  output: '',
                  selecting: false,
                  isFormulaText: true,
                  appliedFormula: '',
                }
              : c
          )
        );
      });

      const chars = row.formula.length;
      for (let i = 1; i <= chars; i++) {
        const typed = row.formula.slice(0, i);
        schedule(cursorMs + i * 24, () => {
          setCells((prev) =>
            prev.map((c, idx) =>
              idx === rIdx ? { ...c, output: typed, appliedFormula: typed } : c
            )
          );
        });
      }
      cursorMs += chars * 24 + 160;

      schedule(cursorMs, () => {
        setCells((prev) =>
          prev.map((c, idx) =>
            idx === rIdx
              ? {
                  ...c,
                  output: row.evaluatedOutput,
                  status: row.evaluatedStatus,
                  isFormulaText: false,
                  evaluated: true,
                  appliedFormula: row.formula,
                }
              : c
          )
        );
      });
      cursorMs += 230;
    });

    schedule(cursorMs, () => {
      setActiveRow(null);
      setMode('clean');
    });

    schedule(cursorMs + 3200, () => {
      if (hoveredRef.current) {
        pendingAdvanceRef.current = true;
      } else if (autoAdvanceRef.current) {
        autoAdvanceRef.current();
      } else {
        setCycleKey((k) => k + 1);
      }
    });

    return () => clearAllTimers();
  }, [cycleKey, manualLock, reducedMotion, sheetRows]);

  const handleSelectMode = (target: 'raw' | 'clean') => {
    clearAllTimers();
    setManualLock(target);
    setActiveRow(null);
    setMode(target);
    setCells(
      target === 'raw'
        ? getInitialRawCells(sheetRows)
        : getAllEvaluatedCells(sheetRows)
    );
  };

  const handleReplayTyping = () => {
    clearAllTimers();
    setManualLock(null);
    setCycleKey((k) => k + 1);
  };

  const displayRowIdx = activeRow ?? inspectedRow;
  const activeCellRefLabel = `B${displayRowIdx + 2}`;
  const activeFormulaBarValue =
    activeRow !== null
      ? cells[activeRow]?.appliedFormula ?? ''
      : cells[displayRowIdx]?.evaluated
        ? cells[displayRowIdx].appliedFormula
        : sheetRows[displayRowIdx]?.initialOutput ?? '';

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full mx-auto select-none"
    >
      {/* Real-Life Studio Desk Soft Ground Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 -bottom-4 h-10 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.44) 0%, rgba(0,0,0,0.16) 56%, rgba(0,0,0,0) 82%)',
          filter: 'blur(10px)',
        }}
      />

      {/* Realistic Brushed-Aluminum & Obsidian Laptop Frame With Push-In Pulse on Case Change */}
      <div
        key={`laptop-${flashKey > 0 ? caseSpec.id : 'init'}`}
        className={`relative ${flashKey > 0 ? 'animate-laptop-push' : ''}`}
      >
        <div
          className={`relative rounded-t-[20px] rounded-b-[4px] bg-[#14181D] p-[10px] sm:p-[13px] lg:p-[15px] transition-shadow duration-500 ${
            inDiveMode
              ? 'shadow-[0_32px_70px_-10px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]'
              : 'shadow-[0_24px_54px_-10px_rgba(0,0,0,0.44),inset_0_1px_0_rgba(255,255,255,0.2)]'
          }`}
        >
          {/* Top Webcam Detail */}
          <div
            aria-hidden="true"
            className="mx-auto mb-1.5 sm:mb-2 w-2 h-2 rounded-full bg-[#242B33] ring-1 ring-white/10"
          />

          {/* Live Crisp Glass Screen Surface */}
          <div className="relative rounded-[10px] bg-white overflow-hidden shadow-[inset_0_0_0_1px_rgba(0,0,0,0.25)]">
            {/* Screen Case-Switch Flash (Hidden Under Reduced Motion) */}
            {flashKey > 0 && !reducedMotion && (
              <div
                key={`flash-${flashKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 bg-white animate-screen-flash"
              />
            )}

            {/* Subtle Natural Glass Reflection Across Screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background:
                  'linear-gradient(115deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0) 54%)',
              }}
            />

            {/* Animated Sheet Container (Scales In Smoothly on Case Switch) */}
            <div
              key={`sheet-${caseSpec.id}`}
              className={flashKey > 0 ? 'animate-sheet-arrive' : ''}
            >
              {/* Spreadsheet Top Title & Menu Strip */}
              <div className="bg-[#F8FAFB] border-b border-[#051A24]/12 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded bg-[#188038] flex items-center justify-center shrink-0 shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="3" y1="15" x2="21" y2="15" />
                      <line x1="9" y1="9" x2="9" y2="21" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#051A24] truncate leading-tight">
                      {caseSpec.workbookName}
                    </div>
                    <div className="text-[10px] text-[#273C46]/70 truncate leading-tight hidden sm:block">
                      File · Edit · View · Insert · Format · Data
                    </div>
                  </div>
                </div>

                <span
                  className={`font-mono-label text-[10.5px] whitespace-nowrap shrink-0 ${
                    mode === 'clean'
                      ? 'text-[#188038] font-medium'
                      : mode === 'typing'
                        ? 'text-[#1A73E8] font-medium'
                        : 'text-[#B45309] font-medium'
                  }`}
                >
                  {mode === 'clean'
                    ? 'Formulas Applied ✓'
                    : mode === 'typing'
                      ? 'Writing formula...'
                      : 'Raw Import'}
                </span>
              </div>

              {/* Authentic Formula Bar (fx) */}
              <div className="bg-white border-b border-[#051A24]/12 px-3 py-1.5 flex items-center gap-2 text-xs">
                <span className="w-9 text-center py-0.5 bg-[#F4F6F8] border border-[#051A24]/12 rounded text-[10.5px] font-mono-label text-[#051A24] tabular-nums shrink-0">
                  {activeCellRefLabel}
                </span>
                <span className="font-serif-accent italic text-[14px] leading-none text-[#188038] select-none shrink-0 px-1">
                  fx
                </span>
                <span className="h-3.5 w-px bg-[#051A24]/15 shrink-0" aria-hidden="true" />
                <div className="font-mono-label text-[11px] truncate flex items-center min-w-0">
                  <span
                    className={`truncate ${
                      activeFormulaBarValue.startsWith('=')
                        ? 'text-[#188038] font-medium'
                        : 'text-[#9A6B2F]'
                    }`}
                  >
                    {activeFormulaBarValue}
                  </span>
                  {activeRow !== null && !cells[activeRow]?.selecting && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[1.5px] h-[13px] bg-[#1A73E8] ml-0.5 shrink-0"
                    />
                  )}
                </div>
              </div>

              {/* Column Letters (A, B, C) */}
              <div className="grid grid-cols-[26px_minmax(0,1fr)_136px_64px] sm:grid-cols-[28px_minmax(0,1fr)_175px_74px] bg-[#F3F5F7] border-b border-[#051A24]/15 text-[10px] font-mono-label font-medium text-[#273C46]">
                <div className="border-r border-[#051A24]/15 py-1 text-center text-[#273C46]/45">
                  ◢
                </div>
                <div className="border-r border-[#051A24]/15 px-2.5 py-1 text-center truncate">
                  A · Source Input
                </div>
                <div
                  className={`border-r border-[#051A24]/15 px-2 py-1 text-center truncate transition-colors ${
                    activeRow !== null
                      ? 'bg-[#D3E3FD] text-[#051A24] font-semibold'
                      : ''
                  }`}
                >
                  B · Formula Output
                </div>
                <div className="px-2 py-1 text-center truncate">C · QA</div>
              </div>

              {/* Real Spreadsheet Cells With Formula Typing & Evaluation */}
              <div className="divide-y divide-[#051A24]/12">
                {sheetRows.map((row, index) => {
                  const project = projects[row.projectIndex] ?? projects[0];
                  const cell = cells[index] ?? getInitialRawCells(sheetRows)[index];
                  const isEditingB = activeRow === index;

                  return (
                    <button
                      key={`${caseSpec.id}-${index}`}
                      type="button"
                      onMouseEnter={() => {
                        if (activeRow === null) setInspectedRow(index);
                      }}
                      onClick={() => onSelectProject(project)}
                      className={`group w-full grid grid-cols-[26px_minmax(0,1fr)_136px_64px] sm:grid-cols-[28px_minmax(0,1fr)_175px_74px] items-stretch text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1A73E8] ${
                        cell.evaluated
                          ? 'bg-white hover:bg-[#F5F9F7]'
                          : isEditingB
                            ? 'bg-[#FAFCFF]'
                            : 'bg-[#FFFDF8] hover:bg-[#FFF8EA]'
                      }`}
                    >
                      {/* Row Gutter Number */}
                      <div
                        className={`border-r border-[#051A24]/15 flex items-center justify-center font-mono-label text-[10.5px] tabular-nums transition-colors ${
                          isEditingB
                            ? 'bg-[#D3E3FD] text-[#051A24] font-semibold'
                            : 'bg-[#F3F5F7] text-[#273C46]/75'
                        }`}
                      >
                        {index + 2}
                      </div>

                      {/* Cell A: Source Input / Client */}
                      <div className="border-r border-[#051A24]/12 px-2.5 py-2.5 min-w-0 flex flex-col justify-center">
                        <span
                          className={`truncate leading-tight ${
                            cell.evaluated
                              ? 'text-[11.5px] font-mono-label text-[#273C46]/85'
                              : 'text-[11px] font-mono-label text-[#7C4A12]'
                          }`}
                        >
                          {row.rawSource}
                        </span>
                        <span className="text-[10px] text-[#273C46]/70 truncate leading-tight mt-0.5">
                          {row.sourceClient}
                        </span>
                      </div>

                      {/* Cell B: Live Formula Typing -> Evaluated Output */}
                      <div
                        className={`relative border-r border-[#051A24]/12 px-2 py-2.5 flex items-center tabular-nums min-w-0 ${
                          isEditingB ? 'ring-2 ring-inset ring-[#1A73E8] bg-white z-10' : ''
                        }`}
                      >
                        <span
                          className={`truncate ${
                            cell.selecting
                              ? 'bg-[#C2E0FF] text-[#051A24] font-mono-label text-[10.5px] px-0.5'
                              : cell.isFormulaText
                                ? 'text-[10px] sm:text-[10.5px] font-mono-label font-medium text-[#188038]'
                                : cell.evaluated
                                  ? 'text-[11.5px] font-semibold text-[#051A24] group-hover:underline'
                                  : 'text-[10.5px] font-mono-label text-[#B45309]'
                          }`}
                        >
                          {cell.output}
                        </span>
                        {isEditingB && !cell.selecting && cell.isFormulaText && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-[1.5px] h-[13px] bg-[#1A73E8] ml-[1px] shrink-0"
                          />
                        )}
                        {isEditingB && (
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-[3px] -right-[3px] w-[6px] h-[6px] bg-[#1A73E8] border border-white"
                          />
                        )}
                      </div>

                      {/* Cell C: QA Status / Open Workbook */}
                      <div className="px-2 py-2.5 flex items-center justify-end text-[11px] font-medium whitespace-nowrap">
                        {cell.evaluated ? (
                          <>
                            <Check
                              className="w-3.5 h-3.5 text-[#188038] mr-1 group-hover:hidden shrink-0"
                              aria-hidden="true"
                            />
                            <span className="text-[#051A24] group-hover:hidden">
                              {cell.status}
                            </span>
                          </>
                        ) : (
                          <span className="font-mono-label text-[10px] text-[#B45309] group-hover:hidden">
                            {cell.status}
                          </span>
                        )}
                        <span className="hidden group-hover:inline-flex items-center gap-0.5 text-[#188038]">
                          Open <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Sheet Tabs Bar */}
              <div className="bg-[#EEF2F5] border-t border-[#051A24]/15 px-3 pt-1.5 flex items-end justify-between gap-2">
                <div className="flex items-end gap-1 text-[10.5px] font-mono-label">
                  <button
                    type="button"
                    onClick={() => handleSelectMode('raw')}
                    className={`px-2.5 py-1.5 rounded-t border border-b-0 transition-colors cursor-pointer ${
                      mode === 'raw'
                        ? 'bg-white text-[#B45309] font-semibold border-[#051A24]/15'
                        : 'bg-[#E3E9EE] text-[#273C46] border-transparent hover:bg-white/70'
                    }`}
                  >
                    Raw_Import
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectMode('clean')}
                    className={`px-2.5 py-1.5 rounded-t border border-b-0 transition-colors cursor-pointer ${
                      mode === 'clean' || mode === 'typing'
                        ? 'bg-white text-[#188038] font-semibold border-[#051A24]/15'
                        : 'bg-[#E3E9EE] text-[#273C46] border-transparent hover:bg-white/70'
                    }`}
                  >
                    Formulas_QA
                  </button>
                  <button
                    type="button"
                    onClick={handleReplayTyping}
                    className="px-2 py-1.5 text-[#1A73E8] hover:underline cursor-pointer"
                  >
                    Replay
                  </button>
                </div>

                <a
                  href="#portfolio"
                  className="pb-1.5 pr-1 text-[10.5px] font-medium text-[#051A24] hover:opacity-70 transition-opacity whitespace-nowrap"
                >
                  All 20 sheets →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Realistic Brushed Aluminum Laptop Deck Lip */}
        <div
          aria-hidden="true"
          className="relative mx-auto w-full sm:w-[104%] sm:-ml-[2%] h-3 sm:h-4 rounded-b-[12px] bg-gradient-to-b from-[#E5E9ED] via-[#CBD2D9] to-[#98A2AC] shadow-[0_8px_18px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          <div className="mx-auto w-14 sm:w-16 h-1 rounded-b-md bg-[#9AA3AC] border-t border-black/10" />
        </div>
      </div>
    </div>
  );
}
