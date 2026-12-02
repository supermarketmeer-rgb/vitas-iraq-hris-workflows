import React from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  Building2,
  Calculator,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  Cpu,
  Database,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  Lock,
  Bell,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Target,
  Truck,
  UploadCloud,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { LaneTone, NodeIconKey } from '../types/workflow';

export const TONE_STYLES: Record<
  LaneTone,
  {
    laneBg: string;
    laneBorder: string;
    badgeBg: string;
    titleText: string;
    cardBorder: string;
    iconText: string;
    iconBg: string;
    roleText: string;
  }
> = {
  green: {
    laneBg: 'bg-[#eff9f2]',
    laneBorder: 'border-[#7ec498]',
    badgeBg: 'bg-[#176b3a]',
    titleText: 'text-[#14532d]',
    cardBorder: 'border-[#52a673]',
    iconText: 'text-[#176b3a]',
    iconBg: 'bg-[#e1f4e8]',
    roleText: 'text-[#15803d]',
  },
  amber: {
    laneBg: 'bg-[#fff9ed]',
    laneBorder: 'border-[#edb86b]',
    badgeBg: 'bg-[#c96a08]',
    titleText: 'text-[#92400e]',
    cardBorder: 'border-[#e09f43]',
    iconText: 'text-[#c96a08]',
    iconBg: 'bg-[#fef0d4]',
    roleText: 'text-[#b45309]',
  },
  blue: {
    laneBg: 'bg-[#eff6fd]',
    laneBorder: 'border-[#84b7eb]',
    badgeBg: 'bg-[#1354a3]',
    titleText: 'text-[#0c3c78]',
    cardBorder: 'border-[#5395dc]',
    iconText: 'text-[#1354a3]',
    iconBg: 'bg-[#e0eefb]',
    roleText: 'text-[#1d4ed8]',
  },
  purple: {
    laneBg: 'bg-[#f6f1fd]',
    laneBorder: 'border-[#b995e8]',
    badgeBg: 'bg-[#6b28c4]',
    titleText: 'text-[#4c1d95]',
    cardBorder: 'border-[#9a6bd9]',
    iconText: 'text-[#6b28c4]',
    iconBg: 'bg-[#ede2fb]',
    roleText: 'text-[#6d28d9]',
  },
  red: {
    laneBg: 'bg-[#fef2f2]',
    laneBorder: 'border-[#ea9595]',
    badgeBg: 'bg-[#b91c1c]',
    titleText: 'text-[#7f1d1d]',
    cardBorder: 'border-[#dc5e5e]',
    iconText: 'text-[#b91c1c]',
    iconBg: 'bg-[#fee2e2]',
    roleText: 'text-[#b91c1c]',
  },
  teal: {
    laneBg: 'bg-[#edf9f8]',
    laneBorder: 'border-[#73c9c2]',
    badgeBg: 'bg-[#0f6b64]',
    titleText: 'text-[#115e59]',
    cardBorder: 'border-[#3ca89f]',
    iconText: 'text-[#0f6b64]',
    iconBg: 'bg-[#d9f3f0]',
    roleText: 'text-[#0f766e]',
  },
};

export const WorkflowNodeIcon: React.FC<{
  icon: NodeIconKey;
  className?: string;
}> = ({ icon, className = 'w-5 h-5' }) => {
  switch (icon) {
    case 'target':
      return <Target className={className} />;
    case 'fileText':
      return <FileText className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'upload':
      return <UploadCloud className={className} />;
    case 'checkSquare':
      return <CheckSquare className={className} />;
    case 'shieldCheck':
      return <ShieldCheck className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'gitBranch':
      return <GitBranch className={className} />;
    case 'clock':
      return <Clock className={className} />;
    case 'calendar':
      return <Calendar className={className} />;
    case 'truck':
      return <Truck className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'graduationCap':
      return <GraduationCap className={className} />;
    case 'barChart':
      return <BarChart3 className={className} />;
    case 'lock':
      return <Lock className={className} />;
    case 'bell':
      return <Bell className={className} />;
    case 'checkCircle':
      return <CheckCircle2 className={className} />;
    case 'alertTriangle':
      return <AlertTriangle className={className} />;
    case 'refreshCw':
      return <RefreshCw className={className} />;
    case 'search':
      return <Search className={className} />;
    case 'settings':
      return <Settings className={className} />;
    case 'building':
      return <Building2 className={className} />;
    case 'userCheck':
      return <UserCheck className={className} />;
    case 'send':
      return <Send className={className} />;
    case 'layers':
      return <Layers className={className} />;
    default:
      return <FileText className={className} />;
  }
};
