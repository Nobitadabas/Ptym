import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  AlertTriangle, BriefcaseBusiness, Check, ChevronDown, ChevronLeft,
  ChevronRight, Clock3, FileSearch, FileText, Plus, Search, ShieldCheck, X,
} from 'lucide-react'

type CaseStatus = 'Open' | 'Under Review' | 'Resolved'
type CasePriority = 'High' | 'Medium' | 'Low'
type DemoCase = {
  id: string
  merchant: string
  issue: string
  amount: number
  priority: CasePriority
  status: CaseStatus
  created: string
  notes: string[]
}

const initialCases: DemoCase[] = [
  { id: 'CASE-0042', merchant: 'UrbanKart Retail', issue: 'Settlement discrepancy', amount: 494, priority: 'High', status: 'Open', created: '18 Dec 2026', notes: ['AI investigation flagged an unexplained ₹494 difference.', 'Provider settlement breakdown is still required.'] },
  { id: 'CASE-0041', merchant: 'MetroMart', issue: 'Refund mismatch', amount: 250, priority: 'Medium', status: 'Under Review', created: '17 Dec 2026', notes: ['Refund record and settlement entry require comparison.'] },
  { id: 'CASE-0040', merchant: 'DailyNeeds', issue: 'Delayed settlement', amount: 1200, priority: 'High', status: 'Open', created: '16 Dec 2026', notes: ['Demo settlement timing is being reviewed.'] },
  { id: 'CASE-0039', merchant: 'FreshBasket', issue: 'Fee discrepancy', amount: 180, priority: 'Low', status: 'Resolved', created: '15 Dec 2026', notes: ['Demo case marked resolved. No live provider verification was performed.'] },
]

const formatMoney = (value: number) => `₹${value.toLocaleString('en-IN')}`

function PriorityBadge({ priority }: { priority: CasePriority }) {
  const styles: Record<CasePriority, string> = {
    High: 'bg-rose-50 text-rose-700',
    Medium: 'bg-amber-50 text-amber-700',
    Low: 'bg-emerald-50 text-emerald-700',
  }
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[priority]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{priority}</span>
}

function StatusBadge({ status }: { status: CaseStatus }) {
  const styles: Record<CaseStatus, string> = {
    Open: 'bg-amber-50 text-amber-700',
    'Under Review': 'bg-sky-50 text-sky-700',
    Resolved: 'bg-emerald-50 text-emerald-700',
  }
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[status]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>
}

function CaseDetail({
  item,
  onClose,
  onUpdate,
  onAddNote,
}: {
  item: DemoCase
  onClose: () => void
  onUpdate: (updates: Partial<DemoCase>) => void
  onAddNote: (note: string) => void
}) {
  const [note, setNote] = useState('')
  const submitNote = (event: FormEvent) => {
    event.preventDefault()
    if (!note.trim()) return
    onAddNote(note.trim())
    setNote('')
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside role="dialog" aria-modal="true" aria-labelledby="case-detail-title" className="h-full w-full max-w-lg overflow-y-auto bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2"><span className="text-[11px] font-bold text-teal-700">{item.id}</span><span className="rounded border border-slate-200 px-1.5 py-1 text-[8px] font-bold text-slate-400">DEMO CASE</span></div>
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={onClose} aria-label="Close case details"><X size={17} /></button>
        </div>
        <h2 id="case-detail-title" className="mt-4 text-xl font-bold text-slate-800">{item.issue}</h2>
        <p className="mt-1 text-[11px] text-slate-500">{item.merchant} <span className="px-1 text-slate-300">·</span> Created {item.created}</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Priority
            <select className="mt-1.5 block h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium normal-case tracking-normal text-slate-700 outline-none focus:border-teal-500" value={item.priority} onChange={(event) => onUpdate({ priority: event.target.value as CasePriority })}>
              <option>High</option><option>Medium</option><option>Low</option>
            </select>
          </label>
          <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Status
            <select className="mt-1.5 block h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium normal-case tracking-normal text-slate-700 outline-none focus:border-teal-500" value={item.status} onChange={(event) => onUpdate({ status: event.target.value as CaseStatus })}>
              <option>Open</option><option>Under Review</option><option>Resolved</option>
            </select>
          </label>
        </div>

        <section className="mt-5 border-t border-slate-100 pt-4">
          <h3 className="text-xs font-bold text-slate-700">Case overview</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3"><div className="text-[8px] font-bold tracking-wider text-slate-400">AMOUNT INVOLVED</div><div className="mt-2 text-sm font-bold text-slate-800">{formatMoney(item.amount)}</div></div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3"><div className="text-[8px] font-bold tracking-wider text-slate-400">ASSIGNED TEAM MEMBER</div><div className="mt-2 text-[11px] font-semibold text-slate-700">Aditi Shah</div></div>
          </div>
        </section>

        <section className="mt-5 border-t border-slate-100 pt-4">
          <h3 className="text-xs font-bold text-slate-700">Financial summary</h3>
          <div className="mt-3 space-y-2.5 text-[10px] text-slate-500">
            <div className="flex justify-between"><span>Expected settlement</span><strong className="text-slate-700">{item.id === 'CASE-0042' ? '₹11,114' : '—'}</strong></div>
            <div className="flex justify-between"><span>Amount received</span><strong className="text-slate-700">{item.id === 'CASE-0042' ? '₹10,620' : '—'}</strong></div>
            <div className="flex justify-between border-t border-dashed border-slate-200 pt-2.5 text-amber-700"><span>Difference to investigate</span><strong>{formatMoney(item.amount)}</strong></div>
          </div>
        </section>

        <section className="mt-5 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between"><h3 className="text-xs font-bold text-slate-700">Investigation notes</h3><span className="text-[9px] text-slate-400">{item.notes.length} notes</span></div>
          <div className="mt-3 space-y-3">
            {item.notes.map((content, index) => <div key={`${content}-${index}`} className="flex gap-2"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-50 text-[8px] font-bold text-teal-800">AS</span><div><div className="text-[9px] font-semibold text-slate-700">Aditi Shah <span className="font-normal text-slate-400">· Demo note</span></div><p className="mt-1 text-[10px] leading-4 text-slate-500">{content}</p></div></div>)}
          </div>
          <form onSubmit={submitNote} className="mt-3">
            <textarea className="min-h-16 w-full rounded-lg border border-slate-200 p-2.5 text-[10px] outline-none focus:border-teal-500" placeholder="Add an internal note..." value={note} onChange={(event) => setNote(event.target.value)} />
            <div className="mt-2 flex justify-end"><button className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600 hover:bg-slate-50" type="submit"><Plus size={13} />Add note</button></div>
          </form>
        </section>

        <section className="mt-5 border-t border-slate-100 pt-4">
          <h3 className="text-xs font-bold text-slate-700">Evidence attachments</h3>
          {['settlement_record_demo.pdf', 'bank_credit_demo.csv'].map((file) => <div key={file} className="mt-2 flex items-center gap-2 rounded-lg border border-slate-100 p-2.5"><FileText size={15} className="text-teal-700" /><span className="flex-1 text-[9px] font-medium text-slate-600">{file}</span><span className="text-[8px] font-bold text-slate-400">DEMO</span></div>)}
        </section>

        <section className="mt-5 border-t border-slate-100 pt-4">
          <h3 className="text-xs font-bold text-slate-700">Activity timeline</h3>
          <div className="mt-3 space-y-3">
            <div className="flex gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-50 text-emerald-700"><Check size={11} /></span><div><div className="text-[10px] font-semibold text-slate-600">Case opened</div><div className="mt-0.5 text-[9px] text-slate-400">Demo case created · {item.created}</div></div></div>
            <div className="flex gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-slate-50 text-slate-400"><Clock3 size={11} /></span><div><div className="text-[10px] font-semibold text-slate-600">Supporting evidence pending</div><div className="mt-0.5 text-[9px] text-slate-400">Awaiting provider-level settlement details</div></div></div>
          </div>
        </section>
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-[9px] text-emerald-800"><ShieldCheck size={14} />All case details shown are fictional demo data.</div>
      </aside>
    </div>
  )
}

export default function CaseManagement() {
  const location = useLocation()
  const navigate = useNavigate()
  const [cases, setCases] = useState(initialCases)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [merchant, setMerchant] = useState('')
  const [issue, setIssue] = useState('Settlement discrepancy')
  const [amount, setAmount] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    const state = location.state
    if (typeof state === 'object' && state !== null && 'openCreateCase' in state && state.openCreateCase === true) {
      setMerchant('merchant' in state && typeof state.merchant === 'string' ? state.merchant : 'UrbanKart Retail')
      setIssue('Settlement discrepancy')
      setAmount('amount' in state && typeof state.amount === 'number' ? String(state.amount) : '494')
      setCreateOpen(true)
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location, navigate])

  const selectedCase = cases.find((item) => item.id === selectedId) ?? null
  const filteredCases = useMemo(() => cases.filter((item) => `${item.id} ${item.merchant} ${item.issue} ${item.status}`.toLowerCase().includes(search.toLowerCase())), [cases, search])
  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const createCase = (event: FormEvent) => {
    event.preventDefault()
    const number = 42 + cases.length - 3
    const createdCase: DemoCase = {
      id: `CASE-${String(number).padStart(4, '0')}`,
      merchant: merchant.trim() || 'UrbanKart Retail',
      issue,
      amount: Number(amount) || 494,
      priority: 'Medium',
      status: 'Open',
      created: '18 Dec 2026',
      notes: ['Case created locally for this demo.'],
    }
    setCases((items) => [createdCase, ...items])
    setCreateOpen(false)
    setMerchant('')
    setAmount('')
    notify('Demo case created locally.')
  }

  const updateCase = (id: string, updates: Partial<DemoCase>) => {
    setCases((items) => items.map((item) => item.id === id ? { ...item, ...updates } : item))
  }

  const summary = [
    { title: 'Total Cases', value: '12', note: 'Across demo workspace', icon: BriefcaseBusiness, color: 'bg-slate-100 text-slate-600' },
    { title: 'Open Cases', value: '5', note: 'Need next action', icon: AlertTriangle, color: 'bg-amber-50 text-amber-700' },
    { title: 'Under Review', value: '4', note: 'Currently being reviewed', icon: FileSearch, color: 'bg-sky-50 text-sky-700' },
    { title: 'Resolved', value: '3', note: 'Marked complete', icon: Check, color: 'bg-emerald-50 text-emerald-700' },
  ]

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">Operations / Case workspace</div><h1 className="text-2xl font-bold tracking-tight text-slate-900">Case Management</h1><p className="mt-1 text-xs text-slate-500">Keep payment exceptions organised and moving toward resolution.</p></div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2.5 text-[11px] font-semibold text-white hover:bg-teal-800" onClick={() => setCreateOpen(true)}><Plus size={15} />Create new case</button>
      </div>

      <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50/60 px-3 py-2.5 text-[10px] text-emerald-800"><ShieldCheck size={14} />All case records and activity below are fictional demo data.<span className="ml-auto font-bold tracking-wider">DEMO DATA</span></div>

      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summary.map(({ title, value, note, icon: Icon, color }) => <div key={title} className="card p-4"><div className="flex items-start justify-between"><div className="text-[11px] font-medium text-slate-500">{title}</div><span className={`grid h-8 w-8 place-items-center rounded-lg ${color}`}><Icon size={16} /></span></div><div className="mt-2 text-2xl font-bold text-slate-800">{value}</div><div className="mt-1 text-[9px] text-slate-400">{note}</div></div>)}
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
          <div><h2 className="text-sm font-bold text-slate-800">All cases</h2><p className="mt-1 text-[10px] text-slate-400">{cases.length} visible · Demo records</p></div>
          <div className="flex items-center gap-2">
            <label className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-2.5 text-slate-400"><Search size={14} /><input className="w-28 border-0 text-[10px] text-slate-700 outline-none sm:w-36" aria-label="Search cases" placeholder="Search cases" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <button className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-[10px] text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />All statuses<ChevronDown size={13} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50 text-[9px] font-semibold uppercase tracking-wider text-slate-400"><tr>{['Case ID', 'Merchant', 'Issue type', 'Amount', 'Priority', 'Status', 'Created', ''].map((heading) => <th key={heading} className="px-3 py-3 first:pl-4">{heading}</th>)}</tr></thead>
            <tbody>{filteredCases.map((item) => <tr key={item.id} className="border-t border-slate-100 text-[10px] text-slate-600">
              <td className="px-3 py-3.5 first:pl-4"><button className="font-bold text-teal-700 hover:underline" onClick={() => setSelectedId(item.id)}>{item.id}</button></td>
              <td className="px-3 py-3.5"><span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-lg bg-teal-50 text-[10px] font-bold text-teal-800">{item.merchant[0]}</span><span className="font-semibold text-slate-700">{item.merchant}</span></td>
              <td className="px-3 py-3.5">{item.issue}</td><td className="px-3 py-3.5 font-semibold text-slate-700">{formatMoney(item.amount)}</td>
              <td className="px-3 py-3.5"><PriorityBadge priority={item.priority} /></td><td className="px-3 py-3.5"><StatusBadge status={item.status} /></td><td className="px-3 py-3.5 text-slate-400">{item.created}</td>
              <td className="px-3 py-3.5"><button aria-label={`Open ${item.id}`} onClick={() => setSelectedId(item.id)} className="rounded-md p-1 text-slate-400 hover:bg-teal-50 hover:text-teal-700"><ChevronRight size={16} /></button></td>
            </tr>)}</tbody>
          </table>
          {filteredCases.length === 0 && <div className="p-8 text-center text-xs text-slate-400">No cases match that search.</div>}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-[9px] text-slate-400">
          <span>Showing <strong className="text-slate-600">{filteredCases.length ? `1–${filteredCases.length}` : '0'}</strong> of <strong className="text-slate-600">{cases.length}</strong> local demo cases</span>
          <div className="flex items-center gap-1"><button disabled className="rounded border border-slate-200 p-1 text-slate-300"><ChevronLeft size={13} /></button><span className="rounded border border-teal-100 bg-teal-50 px-2 py-1 text-teal-700">1</span><button disabled className="rounded border border-slate-200 p-1 text-slate-300"><ChevronRight size={13} /></button></div>
        </div>
      </section>
      <div className="mt-3 flex items-center gap-2 text-[9px] text-slate-400"><ShieldCheck size={13} className="text-emerald-700" />Case changes are local to this page session; no cases are submitted or synchronised.</div>

      {selectedCase && <CaseDetail item={selectedCase} onClose={() => setSelectedId(null)} onUpdate={(updates) => updateCase(selectedCase.id, updates)} onAddNote={(note) => updateCase(selectedCase.id, { notes: [...selectedCase.notes, note] })} />}

      {createOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false) }}>
        <form role="dialog" aria-modal="true" className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl" onSubmit={createCase}>
          <div className="flex items-start justify-between"><div><div className="text-[9px] font-bold tracking-widest text-teal-700">LOCAL CASE WORKSPACE</div><h2 className="mt-1 text-lg font-bold text-slate-800">Create a demo case</h2><p className="mt-1 text-[10px] text-slate-500">New cases are kept in this browser session only.</p></div><button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={() => setCreateOpen(false)} aria-label="Close"><X size={16} /></button></div>
          <label className="mt-4 block text-[10px] font-semibold text-slate-600">Merchant<input className="mt-1.5 block h-9 w-full rounded-lg border border-slate-200 px-2.5 text-[11px] outline-none focus:border-teal-500" placeholder="e.g. UrbanKart Retail" value={merchant} onChange={(event) => setMerchant(event.target.value)} /></label>
          <label className="mt-3 block text-[10px] font-semibold text-slate-600">Issue type<select className="mt-1.5 block h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] outline-none focus:border-teal-500" value={issue} onChange={(event) => setIssue(event.target.value)}><option>Settlement discrepancy</option><option>Refund mismatch</option><option>Delayed settlement</option><option>Fee discrepancy</option></select></label>
          <label className="mt-3 block text-[10px] font-semibold text-slate-600">Amount involved<input className="mt-1.5 block h-9 w-full rounded-lg border border-slate-200 px-2.5 text-[11px] outline-none focus:border-teal-500" type="number" min="0" placeholder="494" value={amount} onChange={(event) => setAmount(event.target.value)} /></label>
          <div className="mt-5 flex justify-end gap-2"><button type="button" className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600" onClick={() => setCreateOpen(false)}>Cancel</button><button type="submit" className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-[10px] font-semibold text-white hover:bg-teal-800"><Plus size={13} />Create demo case</button></div>
        </form>
      </div>}
      {toast && <div role="status" className="fixed bottom-5 right-5 z-[60] rounded-xl bg-slate-900 px-4 py-3 text-xs text-white shadow-lg">{toast}</div>}
    </div>
  )
}
