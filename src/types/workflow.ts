export type LaneTone =
  | 'green'
  | 'amber'
  | 'blue'
  | 'purple'
  | 'red'
  | 'teal';

export type NodeIconKey =
  | 'target'
  | 'fileText'
  | 'users'
  | 'upload'
  | 'checkSquare'
  | 'shieldCheck'
  | 'database'
  | 'cpu'
  | 'gitBranch'
  | 'clock'
  | 'calendar'
  | 'truck'
  | 'calculator'
  | 'wallet'
  | 'award'
  | 'graduationCap'
  | 'barChart'
  | 'lock'
  | 'bell'
  | 'checkCircle'
  | 'alertTriangle'
  | 'refreshCw'
  | 'search'
  | 'settings'
  | 'building'
  | 'userCheck'
  | 'send'
  | 'layers';

export interface StepNode {
  id: string;
  kind: 'step' | 'gate';
  title: string;
  subtitle?: string;
  bullets?: string[];
  roleTag?: string;
  icon: NodeIconKey;
}

export interface DecisionBranch {
  question: string;
  yesLabel: string;
  noLabel: string;
  noActionTitle: string;
  noActionSubtitle?: string;
  icon?: NodeIconKey;
}

export interface Swimlane {
  laneNumber: number;
  laneTitle: string;
  tone: LaneTone;
  steps: StepNode[];
  decision?: DecisionBranch;
  nextLaneArrow?: 'down' | 'yes' | 'loop';
}

export interface SidebarItem {
  index: number;
  label: string;
  tone: LaneTone;
}

export interface RoleEntry {
  level: string;
  title: string;
  scope: string;
  icon: NodeIconKey;
}

export interface ModuleWorkflow {
  id: string; // '01' .. '14'
  pageNumber: number; // 1 .. 14
  titleAr: string;
  titleEn: string;
  phaseNumber: number; // 1 .. 5
  phaseTitleAr: string;
  phaseTone: LaneTone;
  inputsFrom: string;
  outputsTo: string;
  responsible: string;
  approvalGate: string;
  goalAr: string;
  lanes: Swimlane[];
  masterSummarySteps: {
    stepNum: number;
    label: string;
    detail: string;
    role: string;
    kind: 'normal' | 'accent' | 'decision' | 'gate' | 'output';
  }[];
  masterDecisionQuestion: string;
  sidebarDataItems: SidebarItem[];
  sidebarRoles: RoleEntry[];
}

export interface GovernanceLevel {
  level: string;
  titleAr: string;
  scopeAr: string;
  supervisesAr: string;
  authorityAr: string;
}
