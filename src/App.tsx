
import { useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import {
  AlertTriangle, Bell, Bot, Building2, ChevronDown, ChevronLeft, ChevronRight,
  FileBarChart, FolderKanban, LayoutDashboard, Menu, MessageSquareText, ReceiptText,
  Scale, Search, Settings as SettingsIcon, TrendingUp, X,
} from 'lucide-react'

import Overview from './pages/Overview'
import Transactions from './pages/Transactions'
import Reconciliation from './pages/Reconciliation'
import SettlementIntelligence from './pages/SettlementIntelligence'
import AIInvestigation from './pages/AIInvestigation'
import CaseManagement from './pages/CaseManagement'
import AIAssistant from './pages/AIAssistant'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

const nav = [
  { name: 'Overview', path: '/', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: ReceiptText },
  { name: 'Reconciliation', path: '/reconciliation', icon: Scale },
  { name: 'AI Investigation', path: '/investigation', icon: Bot },
  { name: 'Settlement Intelligence', path: '/settlement-intelligence', icon: TrendingUp },
  { name: 'Case Management', path: '/cases', icon: FolderKanban },
  { name: 'AI Assistant', path: '/assistant', icon: MessageSquareText },
  { name: 'Reports', path: '/reports', icon: FileBarChart },
  { name: 'Settings', path: '/settings', icon: SettingsIcon },
]

const pageTitles: Record<string, string> = {
  '/': 'Overview',
  '/transactions': 'Transactions',
  '/reconciliation': 'Reconciliation',
  '/investigation': 'AI Investigation',
  '/settlement-intelligence': 'Settlement Intelligence',
  '/cases': 'Case Management',
  '/assistant': 'AI Assistant',
  '/reports': 'Reports',
  '/settings': 'Settings',
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const location = useLocation()
  const title = pageTitles[location.pathname] ?? 'Overview'
  const sidebarWidth = collapsed ? 'md:w-[76px]' : 'md:w-[250px]'

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`app-sidebar fixed left-0 top-0 z-50 flex h-screen w-[260px] flex-col bg-[#10233F] text-white transition-all duration-200 ${sidebarWidth} ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div
          className={`flex h-[76px] shrink-0 items-center gap-3 border-b border-white/[0.07] px-5 ${
            collapsed ? 'md:justify-center md:px-0' : ''
          }`}
        >
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#19A789] shadow-lg shadow-teal-950/20">
            <Building2 size={20} strokeWidth={2.2} />
          </div>

          <div className={collapsed ? 'md:hidden' : ''}>
            <div className="text-[15px] font-bold tracking-tight">
              SettleSense <span className="text-teal-300">AI</span>
            </div>
            <div className="mt-0.5 text-[9px] font-medium tracking-wide text-slate-400">
              Every sale. Accounted for.
            </div>
          </div>

          <button
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-white/10 md:hidden"
          >
            <X size={17} />
          </button>
        </div>

        <div
          className={`px-4 pb-2 pt-5 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500 ${
            collapsed ? 'md:hidden' : ''
          }`}
        >
          Workspace
        </div>

        <nav className="hide-scrollbar flex-1 overflow-y-auto px-3">
          {nav.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              title={collapsed ? name : undefined}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `mb-1 flex min-h-11 items-center gap-3 rounded-lg px-3 text-[12px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-white/[0.06] hover:text-slate-100'
                } ${collapsed ? 'md:justify-center md:px-0' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    className={`shrink-0 ${isActive ? 'text-teal-300' : ''}`}
                  />
                  <span className={collapsed ? 'md:hidden' : ''}>{name}</span>
                  {isActive && !collapsed && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-300 md:hidden" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div
          className={`mx-3 mb-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 ${
            collapsed ? 'md:hidden' : ''
          }`}
        >
          <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Demo environment
          </div>
          <div className="text-[10px] leading-relaxed text-slate-400">
            No live provider connections
          </div>
        </div>

        <button
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed(!collapsed)}
          className="hidden h-12 items-center justify-center border-t border-white/[0.07] text-slate-400 transition hover:bg-white/[0.05] hover:text-white md:flex"
        >
          {collapsed ? (
            <ChevronRight size={17} />
          ) : (
            <span className="flex items-center gap-2 text-[11px]">
              <ChevronLeft size={15} />
              Collapse sidebar
            </span>
          )}
        </button>
      </aside>

      <div
        className={`min-h-screen transition-[margin] duration-200 ${
          collapsed ? 'md:ml-[76px]' : 'md:ml-[250px]'
        }`}
      >
        <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 md:hidden"
            >
              <Menu size={18} />
            </button>

            <div className="min-w-0">
              <div className="hidden text-[10px] font-medium text-slate-400 sm:block">
                Workspace <span className="px-1 text-slate-300">/</span> {title}
              </div>
              <div className="mt-1 truncate text-sm font-bold text-slate-800">
                {title}
              </div>
            </div>

            <div className="relative hidden w-[min(30vw,320px)] lg:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                aria-label="Search"
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none transition focus:border-teal-500 focus:bg-white"
                placeholder="Search transactions, cases..."
              />
              <span className="absolute right-2.5 top-2 rounded border border-slate-200 bg-white px-1 text-[9px] text-slate-400">
                ⌘ K
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[9px] font-bold tracking-wide text-amber-800 sm:inline-flex">
              DEMO ENVIRONMENT
            </span>

            <div className="relative">
              <button
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen)
                  setProfileOpen(false)
                }}
                className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50"
              >
                <Bell size={16} />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-500" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-11 z-50 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
                  <div className="text-xs font-bold text-slate-800">
                    Notifications
                  </div>
                  <div className="mt-3 flex gap-2 text-[11px] leading-relaxed text-slate-500">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-500" />
                    ₹494 demo discrepancy is awaiting review.
                  </div>
                  <div className="mt-3 border-t border-slate-100 pt-2 text-[9px] text-slate-400">
                    Simulated notification · Demo data
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen(!profileOpen)
                  setNotificationsOpen(false)
                }}
                className="flex items-center gap-2 rounded-lg py-1 pl-2 pr-1 text-left transition hover:bg-slate-50"
              >
                <div className="grid h-8 w-8 place-items-center rounded-full bg-[#DDEAE8] text-[10px] font-bold text-teal-800">
                  UK
                </div>
                <div className="hidden sm:block">
                  <div className="text-[11px] font-semibold text-slate-800">
                    UrbanKart Retail
                  </div>
                  <div className="text-[9px] text-slate-400">
                    Demo merchant
                  </div>
                </div>
                <ChevronDown size={14} className="text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-11 z-50 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <div className="px-2 py-2 text-[10px] text-slate-500">
                    Signed in as demo user
                  </div>
                  <NavLink
                    onClick={() => setProfileOpen(false)}
                    to="/settings"
                    className="block rounded-lg px-2 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Business settings
                  </NavLink>
                  <div className="border-t border-slate-100 px-2 pt-2 text-[9px] text-slate-400">
                    Prototype · No authentication
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-slate-200/70 bg-[#F9FBFC] px-4 py-2 text-[9px] font-semibold tracking-wide text-slate-500 sm:px-6 lg:px-8">
          <span className="text-teal-800">DEMO DATA</span>
          <span className="text-slate-300">·</span>
          <span>SIMULATED AI</span>
          <span className="text-slate-300">·</span>
          <span>NO LIVE PROVIDER CONNECTIONS</span>
        </div>

        <main className="p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/reconciliation" element={<Reconciliation />} />
            <Route path="/investigation" element={<AIInvestigation />} />
            <Route
              path="/settlement-intelligence"
              element={<SettlementIntelligence />}
            />
            <Route path="/cases" element={<CaseManagement />} />
            <Route path="/assistant" element={<AIAssistant />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Overview />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
