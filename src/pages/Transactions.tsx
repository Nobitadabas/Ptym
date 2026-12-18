import { useMemo, useState } from 'react'
import { CalendarDays, ChevronDown, Filter, Search, SlidersHorizontal, X } from 'lucide-react'
import { Badge } from '../components'
import { transactions, Transaction } from '../data'

export default function Transactions() {
  const [search, setSearch] = useState('')
  const [method, setMethod] = useState('All methods')
  const [status, setStatus] = useState('All statuses')
  const [selected, setSelected] = useState<Transaction | null>(null)
  const filtered = useMemo(() => transactions.filter(t =>
    (!search || `${t.id} ${t.customer}`.toLowerCase().includes(search.toLowerCase())) &&
    (method === 'All methods' || t.method === method) &&
    (status === 'All statuses' || t.status === status)
  ), [search, method, status])

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div><div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Money movement</div><h1 className="text-[24px] font-bold text-slate-900">Transactions</h1><p className="mt-1 text-xs text-slate-500">Search and review all merchant payment activity.</p></div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-bold text-slate-500">DEMO DATA · 18 DEC 2026</span>
      </div>
      <div className="card mb-5 p-4">
        <div className="flex gap-3">
          <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ID or customer..." className="h-10 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-xs outline-none focus:border-teal-500"/></div>
          <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs text-slate-600"><CalendarDays size={15}/>18 Dec 2026<ChevronDown size={13}/></button>
          <Select value={method} setValue={setMethod} options={['All methods','UPI','Card','Wallet','Net Banking']} />
          <Select value={status} setValue={setStatus} options={['All statuses','Settled','Pending','Refunded','Exception']} />
          <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-500"><SlidersHorizontal size={16}/></button>
        </div>
      </div>
      <div className="card overflow-hidden">
        <div className="flex h-12 items-center justify-between border-b border-slate-100 px-5"><div className="text-xs font-semibold text-slate-700">{filtered.length} transactions <span className="ml-1 font-normal text-slate-400">• ₹11,800 gross</span></div><button className="flex items-center gap-1 text-[11px] font-semibold text-slate-500"><Filter size={13}/>Filters</button></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] text-left">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{['Transaction ID','Date & time','Customer','Payment method','Gross','Fees','Refund','Net','Status',''].map(h => <th className="px-4 py-3 font-semibold" key={h}>{h}</th>)}</tr></thead>
            <tbody>{filtered.map(t => (
              <tr key={t.id} onClick={() => setSelected(t)} className="cursor-pointer border-t border-slate-100 text-[11px] text-slate-600 hover:bg-slate-50/70">
                <td className="px-4 py-4 font-bold text-slate-800">{t.id}</td><td className="px-4 py-4">{t.date}<div className="mt-1 text-[9px] text-slate-400">{t.time}</div></td><td className="px-4 py-4 font-medium text-slate-700">{t.customer}</td>
                <td className="px-4 py-4"><span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold">{t.method}</span></td><td className="px-4 py-4 font-semibold text-slate-800">₹{t.gross.toLocaleString('en-IN')}</td><td className="px-4 py-4">₹{t.fees}</td><td className={`px-4 py-4 ${t.refund?'text-red-600':''}`}>{t.refund ? `−₹${t.refund}`:'—'}</td><td className="px-4 py-4 font-bold text-slate-800">₹{t.net.toLocaleString('en-IN')}</td>
                <td className="px-4 py-4"><Badge tone={t.status==='Settled'?'green':t.status==='Exception'?'red':t.status==='Refunded'?'slate':'amber'}>{t.status}</Badge></td><td className="px-4 py-4 text-slate-400">›</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="py-16 text-center text-sm text-slate-400">No transactions match your filters.</div>}
      </div>

      {selected && <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/20 backdrop-blur-[1px]" onClick={() => setSelected(null)}>
        <div className="h-full w-[390px] bg-white p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-5"><div><div className="text-[11px] text-slate-400">Transaction details</div><div className="mt-1 text-lg font-bold">{selected.id}</div></div><button onClick={() => setSelected(null)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200"><X size={15}/></button></div>
          <div className="mt-6 text-center"><div className="text-xs text-slate-400">Net amount</div><div className="mt-2 text-3xl font-bold text-slate-900">₹{selected.net.toLocaleString('en-IN')}</div><div className="mt-3"><Badge tone={selected.status==='Settled'?'green':selected.status==='Exception'?'red':'amber'}>{selected.status}</Badge></div></div>
          <div className="mt-8 space-y-4 text-xs">{[['Customer',selected.customer],['Date',`${selected.date}, ${selected.time}`],['Payment method',selected.method],['Gross amount',`₹${selected.gross.toLocaleString('en-IN')}`],['Provider fee',`₹${selected.fees}`],['Refund',selected.refund?`−₹${selected.refund}`:'₹0']].map(([k,v]) => <div key={k} className="flex justify-between border-b border-slate-100 pb-3"><span className="text-slate-400">{k}</span><b>{v}</b></div>)}</div>
          <button className="mt-8 h-10 w-full rounded-lg bg-navy text-xs font-semibold text-white">View investigation</button>
        </div>
      </div>}
    </div>
  )
}

function Select({ value, setValue, options }: {value:string;setValue:(v:string)=>void;options:string[]}) {
  return <div className="relative"><select value={value} onChange={e => setValue(e.target.value)} className="h-10 min-w-[128px] appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-8 text-xs text-slate-600 outline-none"><option>{options[0]}</option>{options.slice(1).map(o => <option key={o}>{o}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={13}/></div>
}
