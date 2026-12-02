import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileStack,
  FileText,
  Loader2,
  Printer,
  X,
} from 'lucide-react';
import { MODULES_WORKFLOWS } from './data/modulesData';
import { TopBar } from './components/TopBar';
import { PageSidebar } from './components/PageSidebar';
import { SwimlaneDiagramPage } from './components/SwimlaneDiagramPage';
import { MasterAllModulesPage } from './components/MasterAllModulesPage';
import { ExportPdfResult, exportWorkflowSheetsToPdf } from './utils/exportPdf';

const TOTAL_PAGES = 15;

export default function App() {
  const [activePage, setActivePage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [exportResult, setExportResult] = useState<ExportPdfResult | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [renderHiddenAll, setRenderHiddenAll] = useState<boolean>(false);

  const visibleCanvasRef = useRef<HTMLDivElement>(null);
  const hiddenAllCanvasRef = useRef<HTMLDivElement>(null);

  const handleSelectPage = (pageNumber: number) => {
    setActivePage(pageNumber);
    setViewMode('single');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevPage = () => {
    if (activePage > 1) {
      handleSelectPage(activePage - 1);
    }
  };

  const handleNextPage = () => {
    if (activePage < TOTAL_PAGES) {
      handleSelectPage(activePage + 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }
      if (e.key === 'Escape' && exportModalOpen && !isExporting) {
        setExportModalOpen(false);
        return;
      }
      if (e.key === 'ArrowLeft') {
        setActivePage((prev) => (prev < TOTAL_PAGES ? prev + 1 : prev));
      } else if (e.key === 'ArrowRight') {
        setActivePage((prev) => (prev > 1 ? prev - 1 : prev));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exportModalOpen, isExporting]);

  useEffect(() => {
    return () => {
      if (exportResult?.blobUrl) {
        URL.revokeObjectURL(exportResult.blobUrl);
      }
    };
  }, [exportResult]);

  const handleOpenExportModal = () => {
    setExportError(null);
    setExportModalOpen(true);
  };

  const handleExportCurrentPage = async () => {
    if (!visibleCanvasRef.current || isExporting) return;

    setIsExporting(true);
    setExportError(null);
    setExportResult(null);

    try {
      const sheets = Array.from(
        visibleCanvasRef.current.querySelectorAll<HTMLElement>('[data-workflow-sheet="true"]')
      );
      const targetSheets = viewMode === 'single' ? sheets.slice(0, 1) : sheets;
      const filename =
        viewMode === 'all'
          ? 'hr-workflows-all-15-pages.pdf'
          : activePage === 15
          ? 'hr-workflow-page-15-master.pdf'
          : `hr-workflow-module-${String(activePage).padStart(2, '0')}.pdf`;

      const result = await exportWorkflowSheetsToPdf(
        targetSheets,
        filename,
        (current, total) => setExportProgress({ current, total })
      );
      setExportResult(result);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'حدث خطأ أثناء تجهيز ملف PDF.'
      );
    } finally {
      setIsExporting(false);
      setExportProgress(null);
    }
  };

  const handleExportAllPages = async () => {
    if (isExporting) return;

    setIsExporting(true);
    setExportError(null);
    setExportResult(null);

    try {
      if (viewMode === 'all' && visibleCanvasRef.current) {
        const sheets = Array.from(
          visibleCanvasRef.current.querySelectorAll<HTMLElement>('[data-workflow-sheet="true"]')
        );
        const result = await exportWorkflowSheetsToPdf(
          sheets,
          'hr-workflows-all-15-pages.pdf',
          (current, total) => setExportProgress({ current, total })
        );
        setExportResult(result);
      } else {
        setRenderHiddenAll(true);
        await new Promise((resolve) => setTimeout(resolve, 250));

        const container = hiddenAllCanvasRef.current;
        if (!container) {
          throw new Error('تعذر تحضير الصفحات للتصدير.');
        }

        const sheets = Array.from(
          container.querySelectorAll<HTMLElement>('[data-workflow-sheet="true"]')
        );

        const result = await exportWorkflowSheetsToPdf(
          sheets,
          'hr-workflows-all-15-pages.pdf',
          (current, total) => setExportProgress({ current, total })
        );
        setExportResult(result);
      }
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'حدث خطأ أثناء تصدير جميع الصفحات.'
      );
    } finally {
      setRenderHiddenAll(false);
      setIsExporting(false);
      setExportProgress(null);
    }
  };

  const handleBrowserPrint = () => {
    setExportModalOpen(false);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const currentModule =
    activePage >= 1 && activePage <= 14
      ? MODULES_WORKFLOWS[activePage - 1]
      : null;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      <TopBar
        activePage={activePage}
        onNavigatePage={handleSelectPage}
        onOpenExportModal={handleOpenExportModal}
      />

      <div className="flex-1 flex">
        <PageSidebar
          activePage={activePage}
          viewMode={viewMode}
          onSelectPage={handleSelectPage}
        />

        <main className="flex-1 min-w-0 p-3 md:p-6 print:p-0">
          {/* Workspace Toolbar (hidden on print) */}
          <div className="print:hidden max-w-[1320px] mx-auto mb-4 bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('single')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'single'
                    ? 'bg-white text-[#0B2C66] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>صفحة مستقلة</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'all'
                    ? 'bg-white text-[#0B2C66] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileStack className="w-3.5 h-3.5" />
                <span>كافة الصفحات (1–15)</span>
              </button>
            </div>

            {/* Mobile Page Selector */}
            <div className="lg:hidden flex-1 min-w-[190px]">
              <label htmlFor="mobile-page-select" className="sr-only">
                اختر الصفحة
              </label>
              <select
                id="mobile-page-select"
                value={activePage}
                onChange={(e) => handleSelectPage(Number(e.target.value))}
                className="w-full px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-200 bg-slate-50 text-slate-900"
              >
                {MODULES_WORKFLOWS.map((m) => (
                  <option key={m.id} value={m.pageNumber}>
                    صفحة {m.id}: {m.titleAr}
                  </option>
                ))}
                <option value={15}>صفحة 15: جميع الموديولات (المخطط الشامل)</option>
              </select>
            </div>

            {/* Pagination Controls */}
            {viewMode === 'single' && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevPage}
                  disabled={activePage <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السابق</span>
                </button>
                <span className="font-mono-nums text-xs font-bold text-[#0B2C66] px-2 whitespace-nowrap">
                  {activePage} / {TOTAL_PAGES}
                </span>
                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={activePage >= TOTAL_PAGES}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Diagram Pages Viewport */}
          <div ref={visibleCanvasRef}>
            {viewMode === 'single' ? (
              currentModule ? (
                <SwimlaneDiagramPage
                  module={currentModule}
                  totalPages={TOTAL_PAGES}
                />
              ) : (
                <MasterAllModulesPage
                  onSelectModule={handleSelectPage}
                  totalPages={TOTAL_PAGES}
                />
              )
            ) : (
              <div className="space-y-8 print:space-y-0">
                {MODULES_WORKFLOWS.map((mod) => (
                  <SwimlaneDiagramPage
                    key={mod.id}
                    module={mod}
                    totalPages={TOTAL_PAGES}
                  />
                ))}
                <MasterAllModulesPage
                  onSelectModule={handleSelectPage}
                  totalPages={TOTAL_PAGES}
                />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Hidden Off-Screen Container for All 15 Pages Export */}
      {renderHiddenAll && (
        <div
          ref={hiddenAllCanvasRef}
          aria-hidden="true"
          className="fixed top-0 left-[-99999px] w-[1320px] bg-white pointer-events-none space-y-6"
        >
          {MODULES_WORKFLOWS.map((mod) => (
            <SwimlaneDiagramPage
              key={`export-${mod.id}`}
              module={mod}
              totalPages={TOTAL_PAGES}
            />
          ))}
          <MasterAllModulesPage totalPages={TOTAL_PAGES} />
        </div>
      )}

      {/* Export PDF & Print Dialog */}
      {exportModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="export-dialog-title"
          className="print:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            if (!isExporting) setExportModalOpen(false);
          }}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2
                id="export-dialog-title"
                className="text-base font-extrabold text-[#0B2C66]"
              >
                طباعة وتصدير المخططات (PDF)
              </h2>
              <button
                type="button"
                disabled={isExporting}
                onClick={() => setExportModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                اختر تنزيل ملف PDF مباشرةً (يعمل داخل نافذة المعاينة وجميع المتصفحات) أو استخدم طباعة المتصفح المباشرة:
              </p>

              {/* Option 1: Export Current Page / Current View */}
              <button
                type="button"
                disabled={isExporting}
                onClick={handleExportCurrentPage}
                className="w-full px-4 py-3 rounded-xl bg-[#0B2C66] text-white text-right flex items-center justify-between gap-3 hover:bg-[#092352] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-xs font-extrabold">
                    {viewMode === 'single'
                      ? `تحميل الصفحة الحالية كملف PDF (صفحة ${activePage})`
                      : 'تحميل العرض الحالي (PDF)'}
                  </div>
                  <div className="text-[11px] text-sky-200 mt-0.5">
                    {viewMode === 'single'
                      ? activePage === 15
                        ? 'المخطط التكاملي الشامل لجميع الموديولات'
                        : `الوحدة ${currentModule?.id}: ${currentModule?.titleAr}`
                      : 'جميع المخططات المعروضة (15 صفحة)'}
                  </div>
                </div>
                <Download className="w-4 h-4 shrink-0" />
              </button>

              {/* Option 2: Export All 15 Pages */}
              {viewMode === 'single' && (
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleExportAllPages}
                  className="w-full px-4 py-3 rounded-xl border border-[#0B2C66] bg-[#eff6ff] text-[#0B2C66] text-right flex items-center justify-between gap-3 hover:bg-[#dbeafe] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-extrabold">
                      تحميل جميع الصفحات (1–15) في ملف PDF واحد
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      يشمل الموديولات الـ 14 كاملةً + المخطط الشامل النهائي
                    </div>
                  </div>
                  <FileStack className="w-4 h-4 shrink-0" />
                </button>
              )}

              {/* Option 3: Browser Print */}
              <button
                type="button"
                disabled={isExporting}
                onClick={handleBrowserPrint}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-right flex items-center justify-between gap-3 hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-xs font-bold">طباعة مباشرة عبر المتصفح</div>
                  <div className="text-[11px] text-slate-500">
                    يفتح نافذة الطباعة عند التشغيل في تبويب مستقل
                  </div>
                </div>
                <Printer className="w-4 h-4 shrink-0 text-slate-500" />
              </button>

              {/* Progress State */}
              {isExporting && (
                <div className="rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-bold text-[#0B2C66]">
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  <span>
                    {exportProgress
                      ? `جاري تجهيز صفحة ${exportProgress.current} من ${exportProgress.total}...`
                      : 'جاري تجهيز ملف PDF...'}
                  </span>
                </div>
              )}

              {/* Error State */}
              {exportError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {exportError}
                </div>
              )}

              {/* Ready / Download Fallback Link */}
              {exportResult && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      تم تجهيز الملف بنجاح ({exportResult.pageCount}{' '}
                      {exportResult.pageCount === 1 ? 'صفحة' : 'صفحات'})
                    </span>
                  </div>
                  <a
                    href={exportResult.blobUrl}
                    download={exportResult.filename}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2C66] underline hover:text-sky-700"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>اضغط هنا لحفظ الملف ({exportResult.filename})</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
