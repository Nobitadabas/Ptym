import { FormEvent, useState } from 'react'
import { AlertTriangle, ArrowRight, Bot, CheckCircle2, ClipboardList, MessageSquareText, Search, Send, Sparkles } from 'lucide-react'
import { Badge, KpiCard } from '../components'

type WorkspaceType = 'investigation' | 'cases' | 'assistant'

const copy = {
  investigation: { eyebrow: 'Simulated exception review', title: 'AI Investigation', description: 'Review a fictional settlement variance with a transparent, simulated explanation.' },
  cases: { eyebrow: 'Exception operations', title: 'Case Management', description: 'Track sample investigation cases and their review status.' },
  assistant: { eyebrow: 'Demo copilot', title: 'AI Assistant', description: 'Explore a scripted assistant experience using fictional merchant data.' },
}

const cases = [
  { id: 'CASE-1042', subject: 'Settlement variance · ₹494', txn: '18 Dec 2026', owner: 'Unassigned', status: 'Open' },
  { id: 'CASE-1038', subject: 'Refund timing check · ₹210', txn: '17 Dec 2026', owner: 'Demo analyst', status: 'In review' },
  { id: 'CASE-1031', subject: 'Provider fee review · ₹84', txn: '16 Dec 2026', owner: 'Demo analyst', status: 'Resolved' },
]

export default function DemoWorkspace({ type }: { type: WorkspaceType }) {
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState('')
  const [reviewed, setReviewed] = useState(false)
  const page = copy[type]

  const askAssistant = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!query.trim()) return
    setAnswer('This is a scripted demo response. The sample dashboard shows an unexplained ₹494 difference between expected and actual settlement on 18 Dec 2026. Please verify against your provider and bank records; no live data or AI model was consulted.')
  }

  return (
    <div>
      <div className="mb-6">
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">{page.eyebrow}</div>
        <h1 className="text-[24px] font-bold tracking-tight text-slate-900">{page.title}</h1>
        <p className="mt-1 text-xs text-slate-500">{page.description}</p>
      </div>
      <div className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-[10px] leading-relaxed text-amber-900"><Sparkles size={14} className="mt-0.5 shrink-0" /><p><b>Simulated AI · Demo data.</b> This screen is a frontend-only illustration. It does not analyze real financial records or contact an AI service.</p></div>

      {type === 'investigation' && <>
        <div className="mb-5 grid grid-cols-3 gap-3"><KpiCard title="Expected settlement" value="₹11,114" tone="teal" /><KpiCard title="Actual bank credit" value="₹10,620" /><KpiCard title="Difference to review" value="₹494" tone="red" /></div>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <section className="card p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3"><div><div className="flex items-center gap-2 text-sm font-bold text-slate-800"><Bot size={17} className="text-teal-700" /> Exception overview</div><p className="mt-1 text-[10px] text-slate-400">Reference: DEMO-SETTLEMENT-1812</p></div><Badge tone="red">Needs review</Badge></div>
            <div className="mt-5 space-y-3">
              {[['Expected net', '₹11,114'], ['Actual credit', '₹10,620'], ['Unexplained difference', '₹494']].map(([label, amount], index) => <div key={label} className={`flex justify-between rounded-lg px-3 py-3 text-xs ${index === 2 ? 'bg-red-50 text-red-700' : 'bg-slate-50 text-slate-600'}`}><span>{label}</span><b>{amount}</b></div>)}
            </div>
            <div className="mt-5 rounded-xl border border-slate-200 p-4"><div className="flex items-center gap-2 text-xs font-bold text-slate-700"><AlertTriangle size={15} className="text-amber-600" /> Suggested checks · illustrative</div><ul className="mt-3 list-disc space-y-2 pl-5 text-[10px] leading-relaxed text-slate-500"><li>Compare settlement batch references with the bank statement.</li><li>Review refund timing and fee deductions for the demo period.</li><li>Confirm amounts with the payment provider before taking action.</li></ul></div>
            <button onClick={() => setReviewed(!reviewed)} className="mt-4 flex h-9 items-center gap-2 rounded-lg bg-[#10233F] px-4 text-[11px] font-semibold text-white">{reviewed ? <CheckCircle2 size={14} /> : <ClipboardList size={14} />}{reviewed ? 'Marked reviewed · Demo' : 'Mark reviewed'}</button>
          </section>
          <section className="card p-5"><h2 className="section-title">Investigation activity</h2><p className="mt-1 text-[10px] text-slate-400">Sample timeline · not a real audit log</p><div className="mt-5 space-y-4">{[['09:00', 'Demo exception created'], ['09:05', 'Settlement comparison prepared'], ['09:10', 'Review suggested · no automatic action']].map(([time, event]) => <div key={time} className="flex gap-3"><div className="pt-0.5 text-[10px] font-semibold text-slate-400">{time}</div><div className="flex-1 border-b border-slate-100 pb-3 text-[11px] text-slate-600">{event}</div></div>)}</div></section>
        </div>
      </>}

      {type === 'cases' && <>
        <div className="mb-5 grid grid-cols-3 gap-3"><KpiCard title="Open cases" value="1" tone="amber" /><KpiCard title="In review" value="1" /><KpiCard title="Resolved · demo" value="1" tone="teal" /></div>
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="section-title">Exception cases</h2><p className="mt-1 text-[10px] text-slate-400">Fictional examples · no real cases are created</p></div><Badge tone="blue">3 demo cases</Badge></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-[11px]"><thead className="bg-slate-50 text-[9px] uppercase text-slate-400"><tr>{['Case ID', 'Description', 'Date', 'Owner', 'Status', ''].map(head => <th key={head} className="px-4 py-3 font-semibold">{head}</th>)}</tr></thead><tbody>{cases.map(item => <tr key={item.id} className="border-t border-slate-100"><td className="px-4 py-4 font-bold text-slate-800">{item.id}</td><td className="px-4 py-4">{item.subject}</td><td className="px-4 py-4">{item.txn}</td><td className="px-4 py-4">{item.owner}</td><td className="px-4 py-4"><Badge tone={item.status === 'Resolved' ? 'green' : item.status === 'Open' ? 'red' : 'amber'}>{item.status}</Badge></td><td className="px-4 py-4"><button onClick={() => setAnswer(`${item.id} is a fictional example. No external case actions are available.`)} aria-label={`View ${item.id}`} className="text-teal-700"><ArrowRight size={15} /></button></td></tr>)}</tbody></table></div>
          {answer && <div role="status" className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-[10px] text-slate-500">{answer}</div>}
        </div>
      </>}

      {type === 'assistant' && <div className="mx-auto max-w-3xl">
        <section className="card overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5"><div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700"><MessageSquareText size={19} /></div><div><h2 className="text-sm font-bold text-slate-800">SettleSense demo assistant</h2><p className="mt-1 text-[10px] text-slate-400">Scripted responses · no AI API connected</p></div><span className="ml-auto"><Badge tone="amber">SIMULATED AI</Badge></span></div>
          <div className="min-h-[270px] space-y-4 bg-slate-50/70 p-5">
            <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-600">Hi! I can show a scripted example using fictional UrbanKart figures. Ask about the ₹494 settlement difference.</div>
            {answer && <><div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-teal-700 p-3 text-[11px] text-white">{query}</div><div className="max-w-[85%] rounded-xl rounded-tl-sm border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-600">{answer}</div></>}
          </div>
          <form onSubmit={askAssistant} className="flex gap-2 border-t border-slate-100 p-4"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} /><input value={query} onChange={e => setQuery(e.target.value)} aria-label="Ask the demo assistant" placeholder="Ask about your demo settlement..." className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none focus:border-teal-500" /></div><button type="submit" className="grid h-10 w-10 place-items-center rounded-lg bg-[#10233F] text-white hover:bg-slate-800" aria-label="Send message"><Send size={15} /></button></form>
        </section>
        <p className="mt-3 text-center text-[10px] text-slate-400">Responses are prewritten examples and must not be used for financial decisions.</p>
      </div>}
    </div>
  )
}
