import React from 'react';
import { RoleEntry, SidebarItem } from '../types/workflow';
import { TONE_STYLES, WorkflowNodeIcon } from './WorkflowIcons';

interface DiagramLegendProps {
  topTitle: string;
  topItems: SidebarItem[];
  middleTitle: string;
  middleRoles: RoleEntry[];
  compact?: boolean;
}

export const DiagramLegend: React.FC<DiagramLegendProps> = ({
  topTitle,
  topItems,
  middleTitle,
  middleRoles,
  compact = false,
}) => {
  return (
    <aside className="flex flex-col gap-3 w-full">
      {/* Panel 1: Numbered Content / Inputs & Outputs */}
      <div className="rounded-xl border border-[#1e3a6e]/40 bg-white overflow-hidden">
        <div className="bg-[#0B2C66] text-white text-center font-bold text-xs px-3 py-2">
          {topTitle}
        </div>
        <div className={compact ? 'p-2.5 space-y-1.5' : 'p-3 space-y-2'}>
          {topItems.map((item) => {
            const toneStyle = TONE_STYLES[item.tone];
            return (
              <div key={item.index} className="flex items-center gap-2 text-[11px] leading-snug text-slate-800">
                <span
                  className={`w-5 h-5 rounded-full text-white font-mono-nums text-[10px] font-bold flex items-center justify-center shrink-0 ${toneStyle.badgeBg}`}
                >
                  {item.index}
                </span>
                <span className="font-semibold">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Panel 2: Roles / Governance Levels */}
      <div className="rounded-xl border border-[#1e3a6e]/40 bg-white overflow-hidden">
        <div className="bg-[#0B2C66] text-white text-center font-bold text-xs px-3 py-2">
          {middleTitle}
        </div>
        <div className={compact ? 'p-2.5 space-y-2' : 'p-3 space-y-2.5'}>
          {middleRoles.map((role, idx) => (
            <div key={idx} className="flex items-start gap-2 text-[11px] leading-snug">
              <div className="w-6 h-6 rounded-md bg-[#eff6fd] text-[#0B2C66] flex items-center justify-center shrink-0 mt-0.5 border border-[#bfdbfe]">
                <WorkflowNodeIcon icon={role.icon} className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <span>{role.title}</span>
                  <span className="font-mono-nums text-[10px] text-[#1354a3] font-semibold">
                    {role.level}
                  </span>
                </div>
                <div className="text-[10px] text-slate-600">{role.scope}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel 3: Exact Symbol Legend matching Reference Image */}
      <div className="rounded-xl border border-[#1e3a6e]/40 bg-white overflow-hidden">
        <div className="bg-[#0B2C66] text-white text-center font-bold text-xs px-3 py-2">
          مفتاح الرموز
        </div>
        <div className={compact ? 'p-2.5 space-y-1.5 text-[11px]' : 'p-3 space-y-2 text-[11px]'}>
          <div className="flex items-center gap-2.5">
            <span className="w-4 h-4 rounded-full border-2 border-[#176b3a] bg-[#eff9f2] shrink-0" />
            <span className="font-semibold text-slate-800">بداية / قرار إيجابي</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-4 h-4 rounded-full border-2 border-[#b91c1c] bg-[#fef2f2] shrink-0" />
            <span className="font-semibold text-slate-800">قرار سلبي / رفض</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-4 h-3.5 rounded border-2 border-[#1354a3] bg-[#eff6fd] shrink-0" />
            <span className="font-semibold text-slate-800">عملية / خطوة</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-3.5 h-3.5 rotate-45 border-2 border-[#c96a08] bg-[#fef3c7] shrink-0 mx-[1px]" />
            <span className="font-semibold text-slate-800">قرار / بوابة تحقق</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-4 h-3.5 rounded border-2 border-[#6b28c4] bg-[#f6f1fd] shrink-0" />
            <span className="font-semibold text-slate-800">بوابة اعتماد / تكرار</span>
          </div>
          <div className="flex items-center gap-2.5">
            <svg width="22" height="10" viewBox="0 0 22 10" className="shrink-0">
              <line x1="20" y1="5" x2="4" y2="5" stroke="#1e293b" strokeWidth="1.8" />
              <polygon points="5,2 0,5 5,8" fill="#1e293b" />
            </svg>
            <span className="font-semibold text-slate-800">تسلسل رئيسي</span>
          </div>
          <div className="flex items-center gap-2.5">
            <svg width="22" height="10" viewBox="0 0 22 10" className="shrink-0">
              <line x1="20" y1="5" x2="4" y2="5" stroke="#dc2626" strokeWidth="1.8" />
              <polygon points="5,2 0,5 5,8" fill="#dc2626" />
            </svg>
            <span className="font-semibold text-slate-800">مسار لا (إرجاع)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <svg width="22" height="10" viewBox="0 0 22 10" className="shrink-0">
              <line x1="20" y1="5" x2="4" y2="5" stroke="#16a34a" strokeWidth="1.8" />
              <polygon points="5,2 0,5 5,8" fill="#16a34a" />
            </svg>
            <span className="font-semibold text-slate-800">مسار نعم (اعتماد)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <svg width="22" height="10" viewBox="0 0 22 10" className="shrink-0">
              <line
                x1="20"
                y1="5"
                x2="4"
                y2="5"
                stroke="#7c3aed"
                strokeWidth="1.8"
                strokeDasharray="3,2"
              />
              <polygon points="5,2 0,5 5,8" fill="#7c3aed" />
            </svg>
            <span className="font-semibold text-slate-800">ربط / تكرار العملية</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
