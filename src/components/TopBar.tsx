import React from 'react';
import { Printer } from 'lucide-react';

interface TopBarProps {
  activePage: number;
  onNavigatePage: (page: number) => void;
  onOpenExportModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activePage,
  onNavigatePage,
  onOpenExportModal,
}) => {
  const navItems = [
    { label: 'الاستقطاب (01–03)', targetPage: 1, active: activePage >= 1 && activePage <= 3 },
    { label: 'التشغيل (04–06)', targetPage: 4, active: activePage >= 4 && activePage <= 6 },
    { label: 'الرواتب (07–09)', targetPage: 7, active: activePage >= 7 && activePage <= 9 },
    { label: 'الكفاءات والحوكمة (10–14)', targetPage: 10, active: activePage >= 10 && activePage <= 14 },
    { label: 'المخطط الشامل (15)', targetPage: 15, active: activePage === 15 },
  ];

  return (
    <header className="print:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigatePage(1)}
          className="text-base md:text-lg font-extrabold tracking-tight text-[#0B2C66] whitespace-nowrap shrink-0 cursor-pointer"
        >
          خرائط التدفق المؤسسية
        </button>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="التنقل بين مراحل النظام"
          className="hidden lg:flex items-center gap-6 text-sm font-semibold"
        >
          {navItems.map((item) => (
            <button
              key={item.targetPage}
              type="button"
              onClick={() => onNavigatePage(item.targetPage)}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.active
                  ? 'border-[#0B2C66] text-[#0B2C66]'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenExportModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B2C66] text-white text-xs font-bold hover:bg-[#092352] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة / تصدير PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
