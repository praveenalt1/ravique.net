import { useState } from 'react';
import {
  Activity,
  Bell,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  GitBranch,
  KeyRound,
  LayoutGrid,
  Mail,
  MessageSquare,
  Moon,
  MoreHorizontal,
  MoreVertical,
  Paperclip,
  Plug,
  Plus,
  Search,
  Server,
  Settings,
  Share2,
  SlidersHorizontal,
  Sun,
  Trash2,
  Users
} from 'lucide-react';

type TopTab = 'Overview' | 'Workflows' | 'Integrations';

const TOP_TABS: { id: TopTab; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'Overview', label: 'Dashboard', icon: LayoutGrid },
  { id: 'Workflows', label: 'Workflows', icon: GitBranch },
  { id: 'Integrations', label: 'Integrations', icon: Plug }
];

const RAIL_ICONS = [
  { id: 'home', icon: LayoutGrid, label: 'Dashboard' },
  { id: 'clients', icon: Users, label: 'Clients' },
  { id: 'analytics', icon: Activity, label: 'Analytics', badge: 'NEW' },
  { id: 'alerts', icon: Bell, label: 'Alerts' },
  { id: 'schedule', icon: CalendarIcon, label: 'Schedule' },
  { id: 'logs', icon: Mail, label: 'Logs' },
  { id: 'config', icon: SlidersHorizontal, label: 'Config' },
  { id: 'support', icon: MessageSquare, label: 'Support' }
];

const WEEK_DAYS = [
  { day: 'Mon', date: 7 },
  { day: 'Tue', date: 8 },
  { day: 'Wed', date: 9 },
  { day: 'Thu', date: 10 },
  { day: 'Fri', date: 11 },
  { day: 'Sat', date: 12 },
  { day: 'Sun', date: 13 }
];

const TODAY_ENDPOINTS = [
  {
    name: 'support-chat-llm',
    meta: 'Production • 09:20 AM',
    latency: '42 ms',
    pct: 90,
    refs: 4,
    events: 16,
    elevated: true
  },
  {
    name: 'doc-embeddings',
    meta: 'Production • 12:45 PM',
    latency: '18 ms',
    pct: 50,
    refs: 4,
    events: 'v2.4',
    elevated: false
  },
  {
    name: 'vision-classifier',
    meta: 'Staging • 10:30 AM',
    latency: '84 ms',
    pct: 18,
    refs: 16,
    events: 'v2.3',
    elevated: false
  }
];

function RingProgress({
  pct,
  color,
  isDark
}: {
  pct: number;
  color: string;
  isDark: boolean;
}) {
  const r = 20;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.1)' : '#EDE9E6'}
          strokeWidth="4"
        />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <span
        className={`absolute text-[11px] font-bold ${
          isDark ? 'text-white' : 'text-[#17110E]'
        }`}
      >
        {pct}%
      </span>
    </div>
  );
}

export function DashboardMock() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState<TopTab>('Overview');
  const [activeRail, setActiveRail] = useState('home');
  const [activeDay, setActiveDay] = useState(11);
  const [notificationsCleared, setNotificationsCleared] = useState(false);

  const shellBg = isDark
    ? 'bg-[#120C09] text-white border-white/10'
    : 'bg-[#F7F5F3] text-[#17110E] border-black/5';

  const cardBg = isDark
    ? 'bg-[#1B130F] border border-white/10 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]'
    : 'bg-white border border-black/[0.04] shadow-[0_14px_34px_-14px_rgba(23,17,14,0.09)]';

  const softCardBg = isDark
    ? 'bg-white/[0.04] border border-white/10'
    : 'bg-[#FAF8F6] border border-black/[0.04]';

  const mutedText = isDark ? 'text-white/55' : 'text-[#6F655F]';
  const subtleText = isDark ? 'text-white/40' : 'text-[#9A8F88]';

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border transition-colors duration-300 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.55)] ${shellBg}`}
    >
      <div className="flex min-h-[680px]">
        {/* Left Curved Accent Dock */}
        <aside
          className="relative hidden w-[68px] shrink-0 flex-col items-center justify-center py-8 lg:flex"
          aria-label="Workspace navigation"
        >
          {/* Curved pill rail */}
          <div className="relative flex w-14 flex-col items-center gap-2.5 rounded-r-[28px] bg-gradient-to-b from-[#FB923C] via-[#EA580C] to-[#C2410C] py-6 shadow-[8px_12px_30px_-8px_rgba(234,88,12,0.45)]">
            {RAIL_ICONS.map((item) => {
              const Icon = item.icon;
              const isActive = activeRail === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRail(item.id)}
                  aria-label={item.label}
                  className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
                    isActive
                      ? 'bg-white text-[#EA580C] shadow-md'
                      : 'text-white/80 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.badge && (
                    <span className="absolute -right-1.5 -top-1 rounded-full bg-emerald-400 px-1 py-[1px] text-[7px] font-bold uppercase tracking-wider text-[#0E0A08]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Workspace Content */}
        <div className="flex-1 p-4 sm:p-6 lg:pl-3 lg:pr-6">
          {/* Top Header Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 pb-5">
            {/* Left Tabs */}
            <nav className="flex items-center gap-5" aria-label="Dashboard sections">
              {TOP_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-1.5 pb-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? isDark
                          ? 'text-white'
                          : 'text-[#17110E]'
                        : `${mutedText} hover:text-[#EA580C]`
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#EA580C]" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Center Search */}
            <div
              className={`hidden items-center gap-2 rounded-xl border px-3 py-1.5 text-xs md:flex md:w-56 lg:w-64 ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-white/60'
                  : 'border-black/10 bg-white text-[#7A706A]'
              }`}
            >
              <Search className="h-3.5 w-3.5 shrink-0 opacity-60" />
              <span className="truncate">Search or type command</span>
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Light / Dark Toggle */}
              <div
                className={`inline-flex items-center rounded-xl p-0.5 text-[11px] font-semibold ${
                  isDark ? 'bg-white/10' : 'bg-white shadow-sm ring-1 ring-black/5'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIsDark(false)}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${
                    !isDark
                      ? 'bg-[#EA580C] text-white shadow-sm'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Sun className="h-3 w-3" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDark(true)}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${
                    isDark
                      ? 'bg-[#EA580C] text-white shadow-sm'
                      : 'text-[#6F655F] hover:text-[#17110E]'
                  }`}
                >
                  <Moon className="h-3 w-3" />
                  <span>Dark</span>
                </button>
              </div>

              <button
                type="button"
                aria-label="Notifications"
                className={`hidden h-8 w-8 items-center justify-center rounded-xl sm:inline-flex ${
                  isDark
                    ? 'bg-white/[0.06] text-white/75 hover:bg-white/10'
                    : 'bg-white text-[#574E49] shadow-sm ring-1 ring-black/5 hover:bg-orange-50'
                }`}
              >
                <Bell className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                aria-label="Settings"
                className={`hidden h-8 w-8 items-center justify-center rounded-xl sm:inline-flex ${
                  isDark
                    ? 'bg-white/[0.06] text-white/75 hover:bg-white/10'
                    : 'bg-white text-[#574E49] shadow-sm ring-1 ring-black/5 hover:bg-orange-50'
                }`}
              >
                <Settings className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                className={`hidden items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold sm:inline-flex ${
                  isDark
                    ? 'bg-white/[0.06] text-white/85 ring-1 ring-white/10 hover:bg-white/10'
                    : 'bg-white text-[#17110E] shadow-sm ring-1 ring-black/5 hover:bg-orange-50/70'
                }`}
              >
                <Download className="h-3 w-3" />
                <span>Export data</span>
                <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-md bg-[#EA580C] text-[9px] text-white">
                  ↗
                </span>
              </button>

              <button
                type="button"
                className={`rounded-xl px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition hover:brightness-110 ${
                  isDark ? 'bg-[#EA580C]' : 'bg-[#17110E]'
                }`}
              >
                Add new board
              </button>
            </div>
          </header>

          {/* Row 1: Greeting + Dashed Quick Add + 3 Feature Cards */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Greeting */}
            <div className="flex flex-col justify-center text-left lg:col-span-4 lg:pr-2">
              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-[26px]">
                Hi, Admin!
              </h3>
              <p className="mt-1 whitespace-nowrap font-display text-[17px] font-bold leading-snug tracking-tight sm:text-[19px]">
                What are your plans for today?
              </p>
              <p className={`mt-2.5 max-w-xs text-xs leading-relaxed ${mutedText}`}>
                This platform is designed to unify how you organize, govern, and monitor your AI
                model APIs.
              </p>
            </div>

            {/* Dashed Quick-Add Card */}
            <div className="lg:col-span-2">
              <button
                type="button"
                aria-label="Create new gateway board"
                className={`group flex h-full min-h-[120px] w-full items-center justify-center rounded-2xl border-2 border-dashed transition ${
                  isDark
                    ? 'border-white/15 bg-white/[0.02] hover:border-orange-400/50 hover:bg-white/[0.04]'
                    : 'border-[#E2DCD7] bg-[#F2EEEC]/70 hover:border-[#EA580C]/50 hover:bg-orange-50/40'
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EA580C] text-white shadow-md shadow-orange-500/30 transition group-hover:scale-105">
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </div>

            {/* 3 Quick Highlight Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6">
              {/* Card 1 */}
              <div className={`flex flex-col justify-between rounded-2xl p-4 ${cardBg}`}>
                <div className="flex h-16 items-center justify-center">
                  <svg viewBox="0 0 64 56" className="h-14 w-16" fill="none">
                    <rect
                      x="12"
                      y="10"
                      width="38"
                      height="36"
                      rx="6"
                      fill={isDark ? '#2B1D17' : '#FFF1E8'}
                      stroke={isDark ? '#FB923C' : '#17110E'}
                      strokeWidth="1.8"
                    />
                    <path
                      d="M22 6v7M31 6v7M40 6v7"
                      stroke={isDark ? '#FB923C' : '#17110E'}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <rect x="20" y="21" width="12" height="10" rx="2" fill="#EA580C" />
                    <path
                      d="M36 24h8M36 29h6M20 37h20"
                      stroke={isDark ? '#FDBA74' : '#17110E'}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold">Stay organized</p>
                  <p className={`mt-0.5 text-[11px] leading-snug ${subtleText}`}>
                    A clear structure for your APIs
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className={`flex flex-col justify-between rounded-2xl p-4 ${cardBg}`}>
                <div className="flex h-16 items-center justify-center">
                  <svg viewBox="0 0 64 56" className="h-14 w-16" fill="none">
                    <rect
                      x="10"
                      y="16"
                      width="20"
                      height="24"
                      rx="4"
                      transform="rotate(-8 10 16)"
                      fill={isDark ? '#2B1D17' : '#FFF1E8'}
                      stroke={isDark ? '#FB923C' : '#17110E'}
                      strokeWidth="1.8"
                    />
                    <rect
                      x="32"
                      y="14"
                      width="20"
                      height="24"
                      rx="4"
                      transform="rotate(8 32 14)"
                      fill={isDark ? '#1F1511' : '#FFFFFF'}
                      stroke={isDark ? '#FB923C' : '#17110E'}
                      strokeWidth="1.8"
                    />
                    <circle cx="32" cy="26" r="4.5" fill="#EA580C" />
                    <path
                      d="M16 25h8M38 24h8M38 29h6"
                      stroke={isDark ? '#FDBA74' : '#17110E'}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold">Sync your routes</p>
                  <p className={`mt-0.5 text-[11px] leading-snug ${subtleText}`}>
                    Ensure that configs are synced
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className={`flex flex-col justify-between rounded-2xl p-4 ${cardBg}`}>
                <div className="flex h-16 items-center justify-center">
                  <svg viewBox="0 0 64 56" className="h-14 w-16" fill="none">
                    <rect
                      x="12"
                      y="12"
                      width="40"
                      height="28"
                      rx="5"
                      fill={isDark ? '#2B1D17' : '#FFF1E8'}
                      stroke={isDark ? '#FB923C' : '#17110E'}
                      strokeWidth="1.8"
                    />
                    <rect x="20" y="20" width="24" height="7" rx="3" fill="#EA580C" />
                    <circle cx="24" cy="34" r="3" fill={isDark ? '#FDBA74' : '#17110E'} />
                    <circle cx="34" cy="34" r="3" fill="#FB923C" />
                    <path
                      d="M41 34h6"
                      stroke={isDark ? '#FDBA74' : '#17110E'}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold">Collaborate & share</p>
                  <p className={`mt-0.5 text-[11px] leading-snug ${subtleText}`}>
                    Share policies with colleagues
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Notifications + Assignments/Policies + Calendar */}
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            {/* Notifications */}
            <div className={`rounded-2xl p-4 lg:col-span-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold">Notifications</h4>
                <button
                  type="button"
                  onClick={() => setNotificationsCleared((prev) => !prev)}
                  className={`flex items-center gap-1 text-[11px] font-medium transition hover:text-[#EA580C] ${subtleText}`}
                >
                  <Trash2 className="h-3 w-3" />
                  <span>{notificationsCleared ? 'Restore' : 'Clear'}</span>
                </button>
              </div>

              {notificationsCleared ? (
                <div
                  className={`mt-4 flex h-36 items-center justify-center rounded-xl border border-dashed text-xs ${subtleText} ${
                    isDark ? 'border-white/10' : 'border-black/10'
                  }`}
                >
                  All gateway alerts cleared
                </div>
              ) : (
                <div className="mt-3.5 space-y-2.5">
                  {/* Elevated Notification Item */}
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex-1 rounded-xl p-3 ${
                        isDark
                          ? 'bg-[#261B15] ring-1 ring-white/10 shadow-lg'
                          : 'bg-white shadow-[0_12px_28px_-8px_rgba(23,17,14,0.14)] ring-1 ring-black/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold">
                          Upcoming rotation
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        <MoreHorizontal className={`h-3.5 w-3.5 ${subtleText}`} />
                      </div>
                      <p className={`mt-0.5 text-[10px] ${subtleText}`}>
                        Gateway credential sync • Window: 120s
                      </p>
                      <div className={`mt-2 flex items-center gap-3 text-[10px] ${mutedText}`}>
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="h-3 w-3" />
                          Sat, 12 Dec
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          11 AM - 11:45 AM
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        aria-label="Delete notification"
                        className={`flex h-7 w-7 items-center justify-center rounded-lg transition hover:text-[#EA580C] ${softCardBg}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        aria-label="Edit notification"
                        className={`flex h-7 w-7 items-center justify-center rounded-lg transition hover:text-[#EA580C] ${softCardBg}`}
                      >
                        <Edit3 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Secondary Notification Item */}
                  <div className={`rounded-xl p-3 ${softCardBg}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Policy | Prod-web-01</span>
                      <MoreHorizontal className={`h-3.5 w-3.5 ${subtleText}`} />
                    </div>
                    <p className={`mt-0.5 flex items-center gap-1 text-[10px] ${subtleText}`}>
                      <KeyRound className="h-2.5 w-2.5" />
                      Update from Gateway Ops
                    </p>
                    <div
                      className={`mt-2 truncate rounded-lg px-2.5 py-1.5 text-[10px] ${
                        isDark ? 'bg-white/[0.05] text-white/60' : 'bg-white text-[#7A706A]'
                      }`}
                    >
                      All production model endpoints verified healthy...
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Active Policies / Assignments */}
            <div className={`flex flex-col justify-between rounded-2xl p-4 lg:col-span-4 ${cardBg}`}>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold">Assignments</h4>
                  <button
                    type="button"
                    className={`flex items-center gap-1 text-[11px] font-medium hover:text-[#EA580C] ${subtleText}`}
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                </div>

                <div className={`mt-3.5 rounded-xl p-3.5 ${softCardBg}`}>
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center gap-2 text-[10px] font-semibold ${mutedText}`}>
                      <span>Inference</span>
                      <span>Gateway</span>
                    </div>
                    <MoreHorizontal className={`h-3.5 w-3.5 ${subtleText}`} />
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-2">
                    <p className="text-xs font-bold leading-snug">
                      Configure fallback routing for vision-classifier
                    </p>
                    <span className="shrink-0 rounded-md bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-500">
                      High
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between">
                    <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-500">
                      Routing policy
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-medium ${mutedText}`}>Maya Chen</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EA580C] text-[9px] font-bold text-white">
                        MC
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed py-2.5 text-xs font-semibold transition ${
                  isDark
                    ? 'border-white/15 bg-white/[0.03] text-white/80 hover:border-orange-400/50'
                    : 'border-[#DDD6D0] bg-[#FAF8F6] text-[#17110E] hover:border-[#EA580C]/40 hover:bg-orange-50/50'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#EA580C] text-white">
                  <Plus className="h-3 w-3" />
                </span>
                <span>Add new policy</span>
              </button>
            </div>

            {/* Calendar / Schedule */}
            <div className={`rounded-2xl p-4 lg:col-span-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold">Dec 2026</h4>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous week"
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${softCardBg}`}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next week"
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${softCardBg}`}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* 7-day strip */}
              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {WEEK_DAYS.map((d) => {
                  const selected = activeDay === d.date;
                  return (
                    <button
                      key={d.date}
                      type="button"
                      onClick={() => setActiveDay(d.date)}
                      className="flex flex-col items-center gap-1 py-1"
                    >
                      <span className={`text-[10px] ${subtleText}`}>{d.day}</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold transition ${
                          selected
                            ? 'bg-[#EA580C] text-white shadow-sm shadow-orange-500/40'
                            : isDark
                              ? 'text-white/80 hover:bg-white/10'
                              : 'text-[#17110E] hover:bg-orange-50'
                        }`}
                      >
                        {d.date}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Timeline Events */}
              <div className="mt-3 space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold ${subtleText}`}>04:30-05:00 PM</span>
                  <div
                    className={`h-px flex-1 border-b border-dashed ${
                      isDark ? 'border-white/15' : 'border-black/15'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${softCardBg}`}
                    >
                      <Server className="h-3.5 w-3.5 text-[#EA580C]" />
                    </span>
                    <div>
                      <p className="text-xs font-bold">Gateway sync</p>
                      <p className={`text-[10px] ${subtleText}`}>12:00 - 12:30 • Production</p>
                    </div>
                  </div>
                  <MoreVertical className={`h-3.5 w-3.5 ${subtleText}`} />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className={`text-[10px] font-semibold ${subtleText}`}>11:30-12:30 PM</span>
                  <div
                    className={`h-px flex-1 border-b border-dashed ${
                      isDark ? 'border-white/15' : 'border-black/15'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${softCardBg}`}
                    >
                      <Users className="h-3.5 w-3.5 text-[#EA580C]" />
                    </span>
                    <div>
                      <p className="text-xs font-bold">Client scope review</p>
                      <p className={`text-[10px] ${subtleText}`}>12:30 - 01:30 PM • Security</p>
                    </div>
                  </div>
                  <MoreVertical className={`h-3.5 w-3.5 ${subtleText}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Today Endpoints + Accent Promo Card + Ring Stats & Review */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Today Endpoints */}
            <div className={`rounded-2xl p-4 lg:col-span-5 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <h4 className="text-sm font-bold">Today endpoints</h4>
                  <div className="flex -space-x-1.5">
                    {['RK', 'AL', 'MC'].map((init, i) => (
                      <span
                        key={init}
                        className={`flex h-5 w-5 items-center justify-center rounded-full border text-[8px] font-bold text-white ${
                          isDark ? 'border-[#1B130F]' : 'border-white'
                        } ${i === 0 ? 'bg-[#EA580C]' : i === 1 ? 'bg-amber-600' : 'bg-stone-700'}`}
                      >
                        {init}
                      </span>
                    ))}
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border text-[9px] font-bold text-white bg-[#EA580C] ${
                        isDark ? 'border-[#1B130F]' : 'border-white'
                      }`}
                    >
                      +
                    </span>
                  </div>
                </div>

                <div className={`flex items-center gap-2.5 text-[11px] ${subtleText}`}>
                  <span className="flex items-center gap-1">
                    <Edit3 className="h-3 w-3" /> Edit
                  </span>
                  <span className="flex items-center gap-1">
                    <Share2 className="h-3 w-3" /> Share
                  </span>
                </div>
              </div>

              <div className="mt-3.5 space-y-2.5">
                {TODAY_ENDPOINTS.map((ep) => (
                  <div
                    key={ep.name}
                    className={`grid grid-cols-[1.3fr_auto_1fr_auto] items-center gap-3 rounded-xl px-3 py-2.5 ${
                      ep.elevated
                        ? isDark
                          ? 'bg-[#261B15] ring-1 ring-white/10 shadow-md'
                          : 'bg-white shadow-[0_8px_22px_-8px_rgba(23,17,14,0.12)] ring-1 ring-black/[0.04]'
                        : softCardBg
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{ep.name}</p>
                      <p className={`truncate text-[10px] ${subtleText}`}>{ep.meta}</p>
                    </div>

                    <div className="hidden sm:block">
                      <p className={`text-[9px] ${subtleText}`}>Latency</p>
                      <p className="text-[11px] font-bold">{ep.latency}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-7 text-right text-[10px] font-bold">{ep.pct}%</span>
                      <div
                        className={`h-1.5 flex-1 overflow-hidden rounded-full ${
                          isDark ? 'bg-white/10' : 'bg-[#EAE4DF]'
                        }`}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#EA580C] to-[#FB923C]"
                          style={{ width: `${ep.pct}%` }}
                        />
                      </div>
                    </div>

                    <div className={`flex items-center gap-1.5 text-[10px] ${subtleText}`}>
                      <Paperclip className="h-3 w-3" />
                      <span>{ep.refs}</span>
                      <span>•</span>
                      <span>{ep.events}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Accent Promo Card */}
            <div className="flex flex-col items-center justify-between rounded-2xl bg-gradient-to-b from-[#FB923C] via-[#EA580C] to-[#C2410C] p-4 text-center text-white shadow-[0_18px_40px_-14px_rgba(234,88,12,0.6)] lg:col-span-2">
              <div className="mt-1 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
                  <rect
                    x="8"
                    y="15"
                    width="24"
                    height="17"
                    rx="3"
                    fill="#17110E"
                    stroke="#FFF"
                    strokeWidth="1.5"
                  />
                  <path d="M20 15v17M8 21h24" stroke="#FB923C" strokeWidth="1.8" />
                  <path
                    d="M20 15c-3.5 0-6-2-6-4.5S16.5 8 20 15Zm0 0c3.5 0 6-2 6-4.5S23.5 8 20 15Z"
                    stroke="#FFF"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="my-2">
                <h4 className="font-display text-base font-extrabold">Scale faster!</h4>
                <p className="mt-1 text-[10px] leading-relaxed text-white/85">
                  Unlock multi-region failover &amp; live token telemetry
                </p>
              </div>
              <button
                type="button"
                className="w-full rounded-xl bg-[#17110E] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-black"
              >
                Find out more
              </button>
            </div>

            {/* Right Cluster: 2 Circular Progress Cards + Gateway Review */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Ring Card 1 */}
                <div className={`rounded-2xl p-4 ${cardBg}`}>
                  <div className="flex items-center gap-3">
                    <RingProgress pct={90} color="#10B981" isDark={isDark} />
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-500">
                        Model health
                      </p>
                      <p className="truncate text-sm font-bold">Chat &amp; LLM</p>
                    </div>
                  </div>
                  <p className={`mt-2.5 text-[10px] leading-snug ${subtleText}`}>
                    You verified 5/5 endpoints. All routes are healthy!
                  </p>
                </div>

                {/* Ring Card 2 */}
                <div className={`rounded-2xl p-4 ${cardBg}`}>
                  <div className="flex items-center gap-3">
                    <RingProgress pct={65} color="#EA580C" isDark={isDark} />
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[#EA580C]">
                        Quota usage
                      </p>
                      <p className="truncate text-sm font-bold">Embeddings</p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <p className={`text-[10px] leading-snug ${subtleText}`}>
                      3/5 clusters active
                    </p>
                    <button
                      type="button"
                      className="rounded-lg bg-[#EA580C] px-2.5 py-1 text-[10px] font-semibold text-white transition hover:brightness-110"
                    >
                      Check
                    </button>
                  </div>
                </div>
              </div>

              {/* Board / Gateway Review Card */}
              <div className={`flex flex-1 flex-col justify-between rounded-2xl p-4 ${cardBg}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold">Gateway review</h4>
                    <p className={`mt-0.5 flex items-center gap-1 text-[10px] ${subtleText}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                      Today at 4:00 PM
                    </p>
                  </div>
                  <button
                    type="button"
                    className={`flex items-center gap-1 text-[11px] font-medium hover:text-[#EA580C] ${subtleText}`}
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className={`text-[11px] leading-snug ${mutedText}`}>
                    Sync with Gateway Ops,
                    <br />
                    Cluster US-East-1
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold transition ${
                        isDark
                          ? 'border-white/15 text-white/80 hover:bg-white/10'
                          : 'border-black/10 text-[#17110E] hover:bg-black/5'
                      }`}
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-[#EA580C] px-3 py-1.5 text-[10px] font-semibold text-white shadow-sm transition hover:brightness-110"
                    >
                      Accept invite
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
