import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Calendar,
  ChartLine,
  Check,
  CheckSquare,
  ChevronDown,
  CircleDollarSign,
  Clock,
  Ellipsis,
  FileText,
  Home,
  Kanban,
  Layers,
  LayoutGrid,
  ListFilter,
  Mail,
  Menu,
  MessageCircleMore,
  MessageSquareText,
  Mic,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Tag,
  TrendingUp,
  User,
  Users,
  Video,
  X,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  bolt: Zap,
  home: Home,
  kanban: Kanban,
  layers: Layers,
  chart: BarChart3,
  calendar: Calendar,
  money: CircleDollarSign,
  video: Video,
  phone: Phone,
  settings: Settings,
  search: Search,
  message: MessageCircleMore,
  bell: Bell,
  users: Users,
  conversion: ChartLine,
  sms: MessageSquareText,
  mic: Mic,
  trend: TrendingUp,
  down: ChevronDown,
  filter: ListFilter,
  grid: LayoutGrid,
  dots: Ellipsis,
  close: X,
  check: Check,
  checkSquare: CheckSquare,
  clock: Clock,
  user: User,
  menu: Menu,
  mail: Mail,
  plus: Plus,
  file: FileText,
  tag: Tag,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  reset: RotateCcw,
  sparkles: Sparkles,
};

/**
 * Komponen ikon terpusat berbasis lucide-react.
 * @param {{ name: string, size?: number, className?: string }} props
 */
export function Icon({ name, size = 18, className = '' }) {
  const LucideIcon = ICON_MAP[name] || CircleDollarSign;
  return (
    <LucideIcon
      aria-hidden="true"
      size={size}
      className={className}
      strokeWidth={name === 'bolt' ? 1.75 : 1.85}
      fill={name === 'bolt' ? 'currentColor' : 'none'}
    />
  );
}
