import React from 'react';
import { Star } from 'lucide-react';
import { ModuleWorkflow, Swimlane } from '../types/workflow';
import { DiagramLegend } from './DiagramLegend';
import { TONE_STYLES, WorkflowNodeIcon } from './WorkflowIcons';

interface SwimlaneDiagramPageProps {
  module: ModuleWorkflow;
  totalPages: number;
}

const FlowArrowLeft: React.FC<{ color?: string; dashed?: boolean }> = ({
  color = '#1e293b',
  dashed = false,
}) => (
  <div className="hidden lg:flex items-center justify-center shrink-0 px-0.5" aria-hidden="true">
    <svg width="24" height="14" viewBox="0 0 24 14">
      <line
        x1="23"
        y1="7"
        x2="6"
        y2="7"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={dashed ? '4,3' : undefined}
      />
      <polygon points="7,3 0,7 7,11" fill={color} />
    </svg>
  </div>
);

const InterLaneArrowDown: React.FC<{
  type: 'down' | 'yes' | 'loop';
}> = ({ type }) => {
  const isYes = type === 'yes';
  const color = isYes ? '#16a34a' : type === 'loop' ? '#7c3aed' : '#1e293b';

  return (
    <div className="flex items-center justify-center py-0.5 relative" aria-hidden="true">
      <div className="flex items-center gap-1.5">
        {isYes && (
          <span className="text-[11px] font-bold text-[#15803d] bg-white px-1.5 rounded">
            نعم
          </span>
        )}
        <svg width="16" height="20" viewBox="0 0 16 20">
          <line
            x1="8"
            y1="0"
            x2="8"
            y2="14"
            stroke={color}
            strokeWidth="2"
            strokeDasharray={type === 'loop' ? '3,2' : undefined}
          />
          <polygon points="4,13 8,20 12,13" fill={color} />
        </svg>
      </div>
    </div>
  );
};

const SwimlaneRow: React.FC<{ lane: Swimlane }> = ({ lane }) => {
  const style = TONE_STYLES[lane.tone];

  return (
    <div
      className={`rounded-2xl border-[1.5px] ${style.laneBg} ${style.laneBorder} p-3 flex flex-col md:flex-row items-stretch gap-3`}
    >
      {/* Rightmost Lane Header Badge */}
      <div className="md:w-28 shrink-0 flex md:flex-col items-center justify-center gap-2 md:gap-1.5 text-center md:border-l border-black/10 md:pl-2.5 pb-2 md:pb-0 border-b md:border-b-0">
        <div
          className={`w-9 h-9 rounded-full ${style.badgeBg} text-white font-mono-nums font-bold text-base flex items-center justify-center shrink-0`}
        >
          {lane.laneNumber}
        </div>
        <div className={`text-xs font-extrabold leading-snug ${style.titleText}`}>
          {lane.laneTitle}
        </div>
      </div>

      {/* Flow Nodes (RTL: Right to Left) */}
      <div className="flex-1 flex flex-wrap lg:flex-nowrap items-center gap-2">
        {lane.steps.map((step, index) => {
          const isGate = step.kind === 'gate';
          return (
            <React.Fragment key={step.id}>
              {index > 0 && <FlowArrowLeft color="#1e293b" />}
              <div
                className={`flex-1 min-w-[170px] rounded-xl border-[1.5px] px-3 py-2.5 transition-transform duration-150 ${
                  isGate
                    ? 'bg-[#0B2C66] border-[#0B2C66] text-white'
                    : `bg-white ${style.cardBorder} text-slate-900`
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      isGate
                        ? 'bg-white/15 text-amber-300'
                        : `${style.iconBg} ${style.iconText}`
                    }`}
                  >
                    <WorkflowNodeIcon icon={step.icon} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-xs font-extrabold leading-snug ${
                        isGate ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {step.title}
                    </div>
                    {step.bullets && step.bullets.length > 0 && (
                      <ul
                        className={`mt-1 space-y-0.5 text-[11px] leading-snug ${
                          isGate ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        {step.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-start gap-1">
                            <span aria-hidden="true">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.roleTag && (
                      <div
                        className={`mt-1.5 text-[10px] font-bold ${
                          isGate ? 'text-sky-200' : style.roleText
                        }`}
                      >
                        {step.roleTag}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}

        {/* Decision Diamond + Red Feedback Action */}
        {lane.decision && (
          <>
            <FlowArrowLeft color="#1e293b" />
            <div className="flex items-center justify-center shrink-0 py-1 px-1">
              <div className="relative w-[108px] h-[108px] flex items-center justify-center">
                <div className="w-[78px] h-[78px] rotate-45 bg-[#fffbeb] border-2 border-[#d97706] rounded-md" />
                <div className="relative z-10 text-center px-1.5 max-w-[92px]">
                  <div className="text-[10px] font-extrabold text-[#92400e] leading-tight">
                    {lane.decision.question}
                  </div>
                </div>
              </div>
            </div>

            {/* Red "لا" Arrow + Rejection / Feedback Card */}
            <div className="flex items-center gap-1 shrink-0">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-[#dc2626] mb-0.5">
                  {lane.decision.noLabel}
                </span>
                <svg width="24" height="12" viewBox="0 0 24 12" aria-hidden="true">
                  <line x1="23" y1="6" x2="6" y2="6" stroke="#dc2626" strokeWidth="2" />
                  <polygon points="7,2 0,6 7,10" fill="#dc2626" />
                </svg>
              </div>
              <div className="w-[165px] rounded-xl border-[1.5px] border-[#dc2626] bg-[#fef2f2] px-2.5 py-2 text-right relative">
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#fee2e2] text-[#b91c1c] flex items-center justify-center shrink-0 mt-0.5">
                    <WorkflowNodeIcon
                      icon={lane.decision.icon || 'alertTriangle'}
                      className="w-4 h-4"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-[#991b1b] leading-snug">
                      {lane.decision.noActionTitle}
                    </div>
                    {lane.decision.noActionSubtitle && (
                      <div className="text-[10px] text-[#b91c1c]/90 leading-snug mt-0.5">
                        {lane.decision.noActionSubtitle}
                      </div>
                    )}
                  </div>
                </div>
                {/* Small upward red loop indicator */}
                <div
                  className="hidden lg:flex items-center gap-1 mt-1 text-[9px] font-bold text-[#b91c1c]"
                  title="إرجاع للمعالجة"
                >
                  <span>↺ إعادة للمرحلة السابقة</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const SwimlaneDiagramPage: React.FC<SwimlaneDiagramPageProps> = ({
  module,
  totalPages,
}) => {
  return (
    <section
      data-workflow-sheet="true"
      aria-label={`مخطط الوحدة ${module.id}: ${module.titleAr}`}
      className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 max-w-[1220px] mx-auto print-page-break"
    >
      {/* Top Capsule Header matching Reference Image */}
      <div className="flex flex-col items-center mb-4">
        <div className="bg-[#0B2C66] text-white rounded-2xl px-7 py-2.5 text-center max-w-full">
          <h1 className="text-base md:text-lg font-extrabold tracking-tight">
            Workflow : الوحدة {module.id} — {module.titleAr} ({module.titleEn})
          </h1>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="font-semibold text-[#0B2C66]">{module.phaseTitleAr}</span>
          <span aria-hidden="true">·</span>
          <span>المسؤول: {module.responsible}</span>
          <span aria-hidden="true">·</span>
          <span>الاعتماد: {module.approvalGate}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-nums">
            صفحة {module.pageNumber} من {totalPages}
          </span>
        </div>
      </div>

      {/* Main Poster Body: Swimlanes on Right + 3 Reference Panels on Left (RTL) */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_250px] gap-4 items-start">
        {/* Swimlanes Stack */}
        <div className="space-y-1">
          {module.lanes.map((lane, index) => (
            <React.Fragment key={lane.laneNumber}>
              <SwimlaneRow lane={lane} />
              {index < module.lanes.length - 1 && (
                <InterLaneArrowDown type={lane.nextLaneArrow || 'down'} />
              )}
            </React.Fragment>
          ))}

          {/* Integration / Downstream Handshake Loop Indicator */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-dashed border-[#7c3aed]/50 bg-[#faf5ff] text-[11px] text-[#5b21b6]">
            <div className="flex items-center gap-2 font-bold">
              <span>⇠ مدخلات من:</span>
              <span className="font-semibold text-slate-700">{module.inputsFrom}</span>
            </div>
            <div className="flex items-center gap-2 font-bold">
              <span>مخرجات تغذي ⇢</span>
              <span className="font-semibold text-[#15803d]">{module.outputsTo}</span>
            </div>
          </div>
        </div>

        {/* Left Reference Sidebar (3 Panels) */}
        <DiagramLegend
          topTitle={`محتوى ومدخلات الوحدة ${module.id}`}
          topItems={module.sidebarDataItems}
          middleTitle="الأدوار والصلاحيات (L1–L7)"
          middleRoles={module.sidebarRoles}
        />
      </div>

      {/* Bottom Goal Banner matching Reference Image */}
      <div className="mt-4 rounded-2xl border-[1.5px] border-[#60a5fa] bg-[#eff6ff] px-5 py-2.5 flex items-center justify-center gap-2.5 text-center">
        <Star className="w-4 h-4 text-[#0B2C66] fill-[#0B2C66] shrink-0" />
        <p className="text-xs md:text-sm font-bold text-[#0B2C66]">
          الهدف: {module.goalAr}
        </p>
      </div>
    </section>
  );
};
