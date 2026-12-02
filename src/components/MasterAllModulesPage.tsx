import React from 'react';
import { Database, Star, ArrowDown } from 'lucide-react';
import {
  GOVERNANCE_LEVELS,
  MODULES_WORKFLOWS,
  PHASE_DESCRIPTIONS,
} from '../data/modulesData';
import { ModuleWorkflow, RoleEntry, SidebarItem } from '../types/workflow';
import { DiagramLegend } from './DiagramLegend';
import { TONE_STYLES } from './WorkflowIcons';

interface MasterAllModulesPageProps {
  onSelectModule?: (pageNumber: number) => void;
  totalPages: number;
}

const PHASE_SIDEBAR_ITEMS: SidebarItem[] = PHASE_DESCRIPTIONS.map((p) => ({
  index: p.phaseNumber,
  label: `${p.titleAr} (${p.subtitleAr.match(/\d+\s*–\s*\d+/)?.[0] || ''})`,
  tone: p.tone,
}));

const GOVERNANCE_SIDEBAR_ROLES: RoleEntry[] = GOVERNANCE_LEVELS.map((g) => ({
  level: g.level,
  title: g.titleAr,
  scope: g.authorityAr,
  icon:
    g.level === 'L1'
      ? 'award'
      : g.level === 'L2'
      ? 'building'
      : g.level === 'L3'
      ? 'layers'
      : g.level === 'L4'
      ? 'userCheck'
      : g.level === 'L5'
      ? 'shieldCheck'
      : g.level === 'L6'
      ? 'checkSquare'
      : 'users',
}));

const MasterModuleSwimlane: React.FC<{
  mod: ModuleWorkflow;
  onSelectModule?: (pageNumber: number) => void;
}> = ({ mod, onSelectModule }) => {
  const toneStyle = TONE_STYLES[mod.phaseTone];

  return (
    <div
      className={`rounded-xl border-[1.5px] ${toneStyle.laneBg} ${toneStyle.laneBorder} p-2.5 flex flex-col lg:flex-row items-stretch gap-2.5`}
    >
      {/* Rightmost Module Number Circle & Name */}
      <button
        type="button"
        onClick={() => onSelectModule?.(mod.pageNumber)}
        title={`الانتقال إلى صفحة الموديول ${mod.id}`}
        className="lg:w-44 shrink-0 flex lg:flex-col items-center lg:items-start justify-between lg:justify-center gap-1.5 text-right lg:border-l border-black/10 lg:pl-2.5 pb-1.5 lg:pb-0 border-b lg:border-b-0 hover:opacity-85 transition-opacity cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <span
            className={`w-7 h-7 rounded-full ${toneStyle.badgeBg} text-white font-mono-nums text-xs font-bold flex items-center justify-center shrink-0`}
          >
            {mod.id}
          </span>
          <div className={`text-xs font-extrabold leading-tight ${toneStyle.titleText}`}>
            {mod.titleAr}
          </div>
        </div>
        <div className="text-[10px] font-medium text-slate-600 lg:pr-9">
          {mod.titleEn}
        </div>
      </button>

      {/* 5 Sequential Process Nodes (RTL) */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-1.5 items-stretch">
        {mod.masterSummarySteps.map((step, sIdx) => {
          const isGate = step.kind === 'gate';
          const isDecision = step.kind === 'decision';
          const isOutput = step.kind === 'output';

          return (
            <div key={step.stepNum} className="flex items-center gap-1 min-w-0">
              <div
                className={`flex-1 h-full rounded-lg border px-2 py-1.5 flex flex-col justify-between relative ${
                  isGate
                    ? 'bg-[#0B2C66] border-[#0B2C66] text-white'
                    : isDecision
                    ? 'bg-[#fffbeb] border-[#d97706] text-[#92400e]'
                    : isOutput
                    ? 'bg-[#ecfdf5] border-[#10b981] text-[#065f46]'
                    : `bg-white ${toneStyle.cardBorder} text-slate-900`
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-bold truncate ${
                      isGate
                        ? 'text-sky-200'
                        : isDecision
                        ? 'text-[#b45309]'
                        : isOutput
                        ? 'text-[#047857]'
                        : 'text-slate-500'
                    }`}
                  >
                    {step.stepNum}. {step.label}
                  </span>
                  {isDecision && (
                    <span
                      className="w-3.5 h-3.5 rotate-45 bg-[#fef3c7] border border-[#d97706] shrink-0 flex items-center justify-center"
                      title={mod.masterDecisionQuestion}
                    >
                      <span className="-rotate-45 text-[8px] font-extrabold text-[#92400e]">
                        ؟
                      </span>
                    </span>
                  )}
                </div>
                <div
                  className={`text-[11px] font-bold leading-snug mt-0.5 ${
                    isGate
                      ? 'text-white'
                      : isDecision
                      ? 'text-[#78350f]'
                      : isOutput
                      ? 'text-[#064e3b]'
                      : 'text-slate-900'
                  }`}
                >
                  {step.detail}
                </div>
                <div
                  className={`text-[9.5px] mt-1 font-semibold truncate ${
                    isGate
                      ? 'text-amber-300'
                      : isDecision
                      ? 'text-[#b91c1c]'
                      : isOutput
                      ? 'text-[#059669]'
                      : toneStyle.roleText
                  }`}
                >
                  {isDecision ? `${step.role} · نعم/لا` : step.role}
                </div>
              </div>

              {sIdx < mod.masterSummarySteps.length - 1 && (
                <svg
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  className="hidden lg:block shrink-0"
                  aria-hidden="true"
                >
                  <line
                    x1="11"
                    y1="5"
                    x2="3"
                    y2="5"
                    stroke={isDecision ? '#16a34a' : '#334155'}
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="4,2 0,5 4,8"
                    fill={isDecision ? '#16a34a' : '#334155'}
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const MasterAllModulesPage: React.FC<MasterAllModulesPageProps> = ({
  onSelectModule,
  totalPages,
}) => {
  return (
    <section
      data-workflow-sheet="true"
      aria-label="المخطط الشامل لجميع الموديولات الـ 14"
      className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 max-w-[1320px] mx-auto print-page-break"
    >
      {/* Top Capsule Header */}
      <div className="flex flex-col items-center mb-3.5">
        <div className="bg-[#0B2C66] text-white rounded-2xl px-7 py-2.5 text-center max-w-full">
          <h1 className="text-base md:text-lg font-extrabold tracking-tight">
            Workflow : المخطط التكاملي الشامل لجميع الموديولات الـ 14 (Master Integrated Workflow)
          </h1>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="font-semibold text-[#0B2C66]">
            معمارية الربط البيني عبر 5 مراحل تشغيلية متتابعة
          </span>
          <span aria-hidden="true">·</span>
          <span>المكتب الرئيسي + 15 مكتباً بالعراق + مكتب لبنان الإقليمي (435 موظفاً)</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-nums">
            الصفحة {totalPages} من {totalPages} (اللوحة الشاملة)
          </span>
        </div>
      </div>

      {/* Central MySQL Hub Strip */}
      <div className="mb-3.5 rounded-xl bg-[#0B2C66] text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-sky-400 text-[#0B2C66] flex items-center justify-center shrink-0 font-bold">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold">
              محور البيانات المزدوج (Local XAMPP MySQL ↔ Railway Cloud MySQL)
            </div>
            <div className="text-[11px] text-sky-200">
              421 موظفاً بالعراق (367 نشط + 54 أرشيف) + 14 بلبنان · البصمة وتصحيحها · محرك الرواتب والضريبة · سجل التدقيق و RBAC
            </div>
          </div>
        </div>
        <div className="text-[11px] font-mono-nums bg-white/10 rounded-lg px-3 py-1 text-sky-100">
          مزامنة ثنائية فورية (SyncEngine + SSE / Port 5000)
        </div>
      </div>

      {/* Two-Column Poster Body: All 14 Module Swimlanes on Right + 3 Panels on Left (RTL) */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_245px] gap-4 items-start">
        <div className="space-y-2">
          {PHASE_DESCRIPTIONS.map((phase, pIdx) => {
            const phaseModules = MODULES_WORKFLOWS.filter(
              (m) => m.phaseNumber === phase.phaseNumber
            );
            const pTone = TONE_STYLES[phase.tone];

            return (
              <React.Fragment key={phase.phaseNumber}>
                <div className="space-y-1.5">
                  {/* Phase Section Header Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                    <div className={`text-xs font-extrabold ${pTone.titleText}`}>
                      {phase.titleAr} — {phase.subtitleAr}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600">
                      مخرجات المرحلة: {phase.outputAr}
                    </div>
                  </div>

                  {/* All Modules in this Phase as Swimlanes */}
                  {phaseModules.map((mod) => (
                    <MasterModuleSwimlane
                      key={mod.id}
                      mod={mod}
                      onSelectModule={onSelectModule}
                    />
                  ))}
                </div>

                {/* Inter-phase Automated Handshake Arrow */}
                {pIdx < PHASE_DESCRIPTIONS.length - 1 && (
                  <div
                    className="flex items-center justify-center gap-2 py-0.5 text-[10px] font-bold text-[#0B2C66]"
                    aria-hidden="true"
                  >
                    <ArrowDown className="w-3.5 h-3.5 text-[#1354a3]" />
                    <span>
                      ربط آلي للبيانات (Handshake) إلى المرحلة {phase.phaseNumber + 1}
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Left Reference Sidebar (3 Navy-Header Panels) */}
        <DiagramLegend
          topTitle="المراحل التشغيلية (01 – 14)"
          topItems={PHASE_SIDEBAR_ITEMS}
          middleTitle="مستويات الحوكمة (L1 – L7)"
          middleRoles={GOVERNANCE_SIDEBAR_ROLES}
          compact
        />
      </div>

      {/* Automated Handshakes Summary Bar + Goal Banner */}
      <div className="mt-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-slate-700">
        <div>
          <span className="font-extrabold text-[#0B2C66]">المرحلة 1 ← المرحلة 2: </span>
          حفظ الموظف النشط (01–03) يتيح دخوله لتطبيق الموظف (/employee-app) وربط بصمته (04) وإجازاته (05) تلقائياً.
        </div>
        <div>
          <span className="font-extrabold text-[#0B2C66]">المرحلة 2 ← المرحلة 3: </span>
          صافي الغياب البيومتري المصحح (04) والإجازات المعتمدة (05) تغذي محرك الرواتب (07) مع شمول حالتي Active و On Leave فقط.
        </div>
        <div>
          <span className="font-extrabold text-[#0B2C66]">المرحلة 3 ← ESS والتقارير: </span>
          ترحيل المسير الشهري (07) ينشر قسائم الراتب في تطبيق الموظف (12) ويغذي التقارير الشهرية ثنائية اللغة (13).
        </div>
        <div>
          <span className="font-extrabold text-[#0B2C66]">المرحلة 5 ← كافة المراحل: </span>
          صلاحيات الشاشات الدقيقة (allowed_screens) وعزل الفروع وسجل audit_logs والمزامنة الثنائية (Local ↔ Railway) تضبط كافة الوحدات الـ 14.
        </div>
      </div>

      <div className="mt-3 rounded-2xl border-[1.5px] border-[#60a5fa] bg-[#eff6ff] px-5 py-2.5 flex items-center justify-center gap-2.5 text-center">
        <Star className="w-4 h-4 text-[#0B2C66] fill-[#0B2C66] shrink-0" />
        <p className="text-xs md:text-sm font-bold text-[#0B2C66]">
          الهدف: نظام موارد بشرية متكامل لفيتاس العراق من 14 موديول عبر MySQL مزدوج (محلي + Railway) يربط المكتب الرئيسي و 15 مكتباً ومكتب لبنان (435 موظفاً) مع تطبيقات الموظف والإدارة العليا.
        </p>
      </div>
    </section>
  );
};
