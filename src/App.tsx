import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Minus, Plus } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  PizzaWorksheetCanvas,
  THEME_OPTIONS,
} from './components/PizzaWorksheetCanvas';
import type {
  ActivityMode,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
  ToppingStyle,
  TotalSlices,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface PizzaFormState extends Record<string, unknown> {
  title: string;
  instructions: string;
  showStudentHeader: boolean;
  activityMode: ActivityMode;
  totalSlices: TotalSlices;
  prePlacedCount: number;
  toppingStyle: ToppingStyle;
  showGuideOutlines: boolean;
  includeDecoySlice: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'cutting-pizza-activity-worksheet-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const MODE_DEFAULT_INSTRUCTIONS: Record<ActivityMode, string> = {
  'cut-glue':
    'Cut out the pizza slices and glue them in the correct place to complete the whole pizza.',
  counting:
    'Count the toppings on each slice, cut them out, and glue them onto the matching number.',
  fractions:
    'Cut out the matching fraction slices and glue them onto the pan to complete 1 whole pizza.',
};

const ACTIVITY_MODE_OPTIONS: Array<{ id: ActivityMode; label: string }> = [
  { id: 'cut-glue', label: 'Cut & Glue' },
  { id: 'counting', label: 'Counting' },
  { id: 'fractions', label: 'Fractions' },
];

const SLICE_COUNT_OPTIONS: TotalSlices[] = [4, 6, 8];

const TOPPING_STYLE_OPTIONS: Array<{ id: ToppingStyle; label: string }> = [
  { id: 'supreme', label: 'Supreme' },
  { id: 'pepperoni', label: 'Pepperoni' },
  { id: 'veggie', label: 'Veggie' },
  { id: 'cheese', label: 'Cheese & Basil' },
];

const DEFAULT_FORM_STATE: PizzaFormState = {
  title: 'PIZZA TIME',
  instructions: MODE_DEFAULT_INSTRUCTIONS['cut-glue'],
  showStudentHeader: false,
  activityMode: 'cut-glue',
  totalSlices: 8,
  prePlacedCount: 4,
  toppingStyle: 'supreme',
  showGuideOutlines: true,
  includeDecoySlice: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_ACTIVITY_MODES = new Set<ActivityMode>(['cut-glue', 'counting', 'fractions']);
const VALID_TOTAL_SLICES = new Set<TotalSlices>([4, 6, 8]);
const VALID_TOPPING_STYLES = new Set<ToppingStyle>([
  'supreme',
  'pepperoni',
  'veggie',
  'cheese',
]);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: PizzaFormState
): PizzaFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 40) : defaults.title;
  const instructions =
    typeof raw.instructions === 'string'
      ? raw.instructions.slice(0, 120)
      : defaults.instructions;
  const showStudentHeader =
    typeof raw.showStudentHeader === 'boolean'
      ? raw.showStudentHeader
      : defaults.showStudentHeader;
  const activityMode: ActivityMode =
    typeof raw.activityMode === 'string' &&
    VALID_ACTIVITY_MODES.has(raw.activityMode as ActivityMode)
      ? (raw.activityMode as ActivityMode)
      : defaults.activityMode;
  const totalSlices: TotalSlices =
    typeof raw.totalSlices === 'number' &&
    VALID_TOTAL_SLICES.has(raw.totalSlices as TotalSlices)
      ? (raw.totalSlices as TotalSlices)
      : defaults.totalSlices;
  const maxPrePlaced = totalSlices - 1;
  const rawPrePlaced =
    typeof raw.prePlacedCount === 'number' && Number.isFinite(raw.prePlacedCount)
      ? Math.round(raw.prePlacedCount)
      : defaults.prePlacedCount;
  const prePlacedCount = Math.max(0, Math.min(maxPrePlaced, rawPrePlaced));
  const toppingStyle: ToppingStyle =
    typeof raw.toppingStyle === 'string' &&
    VALID_TOPPING_STYLES.has(raw.toppingStyle as ToppingStyle)
      ? (raw.toppingStyle as ToppingStyle)
      : defaults.toppingStyle;
  const showGuideOutlines =
    typeof raw.showGuideOutlines === 'boolean'
      ? raw.showGuideOutlines
      : defaults.showGuideOutlines;
  const includeDecoySlice =
    typeof raw.includeDecoySlice === 'boolean'
      ? raw.includeDecoySlice
      : defaults.includeDecoySlice;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title,
    instructions,
    showStudentHeader,
    activityMode,
    totalSlices,
    prePlacedCount,
    toppingStyle,
    showGuideOutlines,
    includeDecoySlice,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    title,
    instructions,
    showStudentHeader,
    activityMode,
    totalSlices,
    prePlacedCount,
    toppingStyle,
    showGuideOutlines,
    includeDecoySlice,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof PizzaFormState>(field: K, value: PizzaFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleActivityModeChange = useCallback(
    (nextMode: ActivityMode) => {
      setFormState((prev) => {
        if (prev.activityMode === nextMode) return prev;
        const isUsingModeDefault = Object.values(MODE_DEFAULT_INSTRUCTIONS).includes(
          prev.instructions.trim()
        );
        return {
          ...prev,
          activityMode: nextMode,
          instructions: isUsingModeDefault
            ? MODE_DEFAULT_INSTRUCTIONS[nextMode]
            : prev.instructions,
        };
      });
    },
    [setFormState]
  );

  const handleTotalSlicesChange = useCallback(
    (nextTotal: TotalSlices) => {
      setFormState((prev) => {
        if (prev.totalSlices === nextTotal) return prev;
        const defaultHalf = Math.floor(nextTotal / 2);
        const clampedPrePlaced =
          prev.prePlacedCount >= nextTotal ? defaultHalf : prev.prePlacedCount;
        return {
          ...prev,
          totalSlices: nextTotal,
          prePlacedCount: clampedPrePlaced,
        };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Worksheet reset',
      detail: 'Restored default 8-slice Pizza Time activity, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const missingCount = totalSlices - prePlacedCount;
  const maxPrePlaced = totalSlices - 1;

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Worksheet Content */}
      <section aria-labelledby="section-content" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Worksheet Content
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="worksheet-title" className="text-xs font-medium text-slate-700">
              Worksheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/40
            </span>
          </div>
          <input
            id="worksheet-title"
            type="text"
            value={title}
            maxLength={40}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="PIZZA TIME"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="worksheet-instructions"
              className="text-xs font-medium text-slate-700"
            >
              Instructions
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {instructions.length}/120
            </span>
          </div>
          <textarea
            id="worksheet-instructions"
            rows={2}
            value={instructions}
            maxLength={120}
            onChange={(e) => updateFormField('instructions', e.target.value)}
            placeholder={MODE_DEFAULT_INSTRUCTIONS[activityMode]}
            className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-none leading-snug"
          />
        </div>

        <label className="flex items-center justify-between gap-3 py-1 cursor-pointer select-none">
          <div className="min-w-0">
            <span className="text-xs font-medium text-slate-700 block">
              Student Name &amp; Date Line
            </span>
            <span className="text-[11px] text-slate-500 block leading-snug">
              Add write-in classroom header fields above the title
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showStudentHeader}
            onClick={() => updateFormField('showStudentHeader', !showStudentHeader)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              showStudentHeader ? 'bg-slate-900' : 'bg-slate-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                showStudentHeader ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Pizza & Activity Setup */}
      <section aria-labelledby="section-pizza" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-pizza" className="text-xs font-semibold text-slate-900">
            2. Pizza &amp; Activity Setup
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {`${prePlacedCount} placed · ${missingCount + (includeDecoySlice ? 1 : 0)} cut-outs`}
          </span>
        </div>

        {/* Activity Mode */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Activity Mode</span>
          <div
            role="group"
            aria-label="Activity mode"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {ACTIVITY_MODE_OPTIONS.map((opt) => {
              const isSelected = activityMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleActivityModeChange(opt.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Total Slices */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Total Pizza Slices</span>
          <div
            role="group"
            aria-label="Total pizza slices"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {SLICE_COUNT_OPTIONS.map((count) => {
              const isSelected = totalSlices === count;
              return (
                <button
                  key={count}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleTotalSlicesChange(count)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {`${count} Slices`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pre-Placed Slices Stepper & Range */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="preplaced-range" className="text-xs font-medium text-slate-700">
              Pre-Placed Slices on Pan
            </label>
            <span className="text-xs font-semibold text-slate-900 font-tabular">
              {prePlacedCount} of {totalSlices}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                updateFormField('prePlacedCount', Math.max(0, prePlacedCount - 1))
              }
              disabled={prePlacedCount <= 0}
              aria-label="Decrease pre-placed slices"
              className="w-8 h-8 rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <input
              id="preplaced-range"
              type="range"
              min={0}
              max={maxPrePlaced}
              step={1}
              value={prePlacedCount}
              onChange={(e) =>
                updateFormField('prePlacedCount', Number(e.target.value))
              }
              className="flex-1 accent-slate-900 cursor-pointer"
            />
            <button
              type="button"
              onClick={() =>
                updateFormField(
                  'prePlacedCount',
                  Math.min(maxPrePlaced, prePlacedCount + 1)
                )
              }
              disabled={prePlacedCount >= maxPrePlaced}
              aria-label="Increase pre-placed slices"
              className="w-8 h-8 rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-[11px] text-slate-500 font-tabular">
            {`${missingCount} missing ${missingCount === 1 ? 'spot' : 'spots'} to glue${includeDecoySlice ? ' · +1 extra decoy slice below' : ''}`}
          </p>
        </div>

        {/* Topping Style */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Topping Style</span>
          <div
            role="group"
            aria-label="Topping style"
            className="grid grid-cols-2 gap-2"
          >
            {TOPPING_STYLE_OPTIONS.map((opt) => {
              const isSelected = toppingStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('toppingStyle', opt.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Guide Outlines & Decoy Slice Switches */}
        <div className="space-y-2.5 pt-0.5">
          <label className="flex items-center justify-between gap-3 py-0.5 cursor-pointer select-none">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-700 block">
                Dashed Empty Spot Guides
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Show slice wedge outlines inside missing pan spaces
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showGuideOutlines}
              onClick={() => updateFormField('showGuideOutlines', !showGuideOutlines)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                showGuideOutlines ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  showGuideOutlines ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>

          <label className="flex items-center justify-between gap-3 py-0.5 cursor-pointer select-none">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-700 block">
                Extra Decoy Cut-Out Slice
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Add 1 bonus slice to the bottom strip for extra challenge
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includeDecoySlice}
              onClick={() => updateFormField('includeDecoySlice', !includeDecoySlice)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                includeDecoySlice ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  includeDecoySlice ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Craft Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–65 lb (90–176 gsm) paper or light cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so every cut-out
          slice matches the exact 1:1 scale of the pizza pan.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Easy Scissor &amp; Glue Prep
          </strong>
          Cut straight across the dashed scissor line first, then let kids trim individual
          slices and glue them into place on standard paper or 65 lb cardstock.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Color-and-Cut Classroom Mode
          </strong>
          Choose the free Ink Saver theme for low-ink black-and-white copies where students
          color toppings before cutting and assembling.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Cutting Pizza Activity Worksheet Maker"
      toolSubtitle="Customize slices, toppings, learning modes & print themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PizzaWorksheetCanvas
          title={title}
          instructions={instructions}
          showStudentHeader={showStudentHeader}
          activityMode={activityMode}
          totalSlices={totalSlices}
          prePlacedCount={prePlacedCount}
          toppingStyle={toppingStyle}
          showGuideOutlines={showGuideOutlines}
          includeDecoySlice={includeDecoySlice}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
