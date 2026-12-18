import { NavLink, Route, Routes } from 'react-router-dom'
import {
  LayoutDashboard, ReceiptText, Scale, Bot, TrendingUp, FolderKanban,
  MessageSquareText, FileBarChart, Settings, Search, Bell, ChevronDown,
  Building2
} from 'lucide-react'
import Overview from './pages/Overview'
import Transactions from './pages/Transactions'
import Reconciliation from './pages/Reconciliation'
import SettlementIntelligence from './pages/SettlementIntelligence'
import AIInvestigation from './pages/AIInvestigation'
import CaseManagement from './pages/CaseManagement'
import AIAssistant from './pages/AIAssistant'

const nav = [
  { name: 'Overview', path: '/', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: ReceiptText },
  { name: 'Reconciliation', path: '/reconciliation', icon: Scale },
  { name: 'AI Investigation', path: '/investigation', icon: Bot },
  { name: 'Settlement Intelligence', path: '/settlement-intelligence', icon: TrendingUp },
  { name: 'Case Management', path: '/cases', icon: FolderKanban },
  { name: 'AI Assistant', path: '/assistant', icon: MessageSquareText },
  { name: 'Reports', path: '/reports', icon: FileBarChart },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <aside className="fixed left-0 top-0 z-40 flex h-screen w-[248px] flex-col bg-[#10233F] text-white">
        <div className="flex h-[72px] items-center gap-3 px-6">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#19A789] text-white shadow-lg shadow-teal-950/20">
            <Building2 size={19} strokeWidth={2.2} />
          </div>
          <div>
            <div className="text-[15px] font-bold tracking-tight">SettleSense</div>
            <div className="text-[9px] font-bold tracking-[0.22em] text-teal-300">AI</div>
          </div>
        </div>
        <nav className="mt-3 flex-1 px-3">
          {nav.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `mb-1 flex h-11 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/[0.06] hover:text-slate-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} className={isActive ? 'text-teal-300' : ''} />
                  <span>{name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mx-4 mb-5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> System status
          </div>
          <div className="text-[11px] text-slate-400">All demo services operational</div>
        </div>
      </aside>

      <div className="ml-[248px] min-h-screen">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-8 backdrop-blur">
          <div className="relative w-[340px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
            <input className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-teal-500" placeholder="Search transactions, cases..." />
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-500">DEMO DATA · PROTOTYPE</span>
            <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500">
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-500" />
            </button>
            <button className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-[#DDEAE8] text-xs font-bold text-teal-800">UK</div>
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-800">UrbanKart</div>
                <div className="text-[10px] text-slate-400">Retail Merchant</div>
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </button>
          </div>
        </header>
        <main className="p-8">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/reconciliation" element={<Reconciliation />} />
            <Route path="/investigation" element={<AIInvestigation />} />
            <Route path="/settlement-intelligence" element={<SettlementIntelligence />} />
            <Route path="/cases" element={<CaseManagement />} />
            <Route path="/assistant" element={<AIAssistant />} />
            <Route path="*" element={<Overview />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
