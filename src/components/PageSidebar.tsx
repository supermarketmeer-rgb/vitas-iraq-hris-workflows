import React, { useMemo, useState } from 'react';
import { Search, Layers } from 'lucide-react';
import { MODULES_WORKFLOWS } from '../data/modulesData';
import { TONE_STYLES } from './WorkflowIcons';

interface PageSidebarProps {
  activePage: number;
  viewMode: 'single' | 'all';
  onSelectPage: (pageNumber: number) => void;
}

export const PageSidebar: React.FC<PageSidebarProps> = ({
  activePage,
  viewMode,
  onSelectPage,
}) => {
  const [query, setQuery] = useState('');

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MODULES_WORKFLOWS;
    return MODULES_WORKFLOWS.filter(
      (m) =>
        m.id.includes(q) ||
        m.titleAr.toLowerCase().includes(q) ||
        m.titleEn.toLowerCase().includes(q) ||
        m.phaseTitleAr.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <aside
      aria-label="فهرس صفحات الموديولات"
      className="print:hidden hidden lg:flex flex-col w-[270px] shrink-0 bg-white border-l border-slate-200 sticky top-14 h-[calc(100vh-3.5rem)]"
    >
      {/* Search Input */}
      <div className="p-3 border-b border-slate-200">
        <label htmlFor="module-search" className="sr-only">
          بحث في الموديولات
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="module-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث برقم أو اسم الوحدة..."
            className="w-full pr-9 pl-3 py-2 text-xs rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B2C66] focus:bg-white"
          />
        </div>
      </div>

      {/* Pages 01 - 14 + Final Page 15 */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <div className="px-2 py-1 text-[11px] font-bold text-slate-500">
          صفحات الموديولات (01 – 14)
        </div>

        {filteredModules.length === 0 ? (
          <div className="px-3 py-6 text-center text-xs text-slate-500">
            لا توجد وحدة مطابقة للبحث
          </div>
        ) : (
          filteredModules.map((mod) => {
            const isSelected = viewMode === 'single' && activePage === mod.pageNumber;
            const toneStyle = TONE_STYLES[mod.phaseTone];

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectPage(mod.pageNumber)}
                className={`w-full text-right px-2.5 py-2 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#eff6ff] text-[#0B2C66] border border-[#93c5fd]'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-white font-mono-nums text-[11px] font-bold flex items-center justify-center shrink-0 ${toneStyle.badgeBg}`}
                >
                  {mod.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold truncate">{mod.titleAr}</div>
                  <div className="text-[10px] text-slate-500 truncate">
                    {mod.titleEn}
                  </div>
                </div>
              </button>
            );
          })
        )}

        {/* Final 15th Page Entry */}
        <div className="pt-2 mt-2 border-t border-slate-200">
          <div className="px-2 py-1 text-[11px] font-bold text-slate-500">
            الصفحة الأخيرة (الكل)
          </div>
          <button
            type="button"
            onClick={() => onSelectPage(15)}
            className={`w-full text-right px-2.5 py-2.5 rounded-lg flex items-center gap-2.5 transition-colors cursor-pointer ${
              viewMode === 'single' && activePage === 15
                ? 'bg-[#0B2C66] text-white'
                : 'bg-slate-100 text-[#0B2C66] hover:bg-slate-200/70'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full font-mono-nums text-[11px] font-bold flex items-center justify-center shrink-0 ${
                viewMode === 'single' && activePage === 15
                  ? 'bg-white text-[#0B2C66]'
                  : 'bg-[#0B2C66] text-white'
              }`}
            >
              15
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">جميع الموديولات (01–14)</span>
              </div>
              <div
                className={`text-[10px] truncate ${
                  viewMode === 'single' && activePage === 15
                    ? 'text-sky-200'
                    : 'text-slate-600'
                }`}
              >
                المخطط التكاملي الشامل
              </div>
            </div>
          </button>
        </div>
      </div>
    </aside>
  );
};
