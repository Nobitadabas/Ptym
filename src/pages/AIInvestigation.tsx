import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertTriangle, ArrowDownRight, ArrowUpRight, Check, ChevronRight,
  CircleHelp, Clock3, Copy, FileText, Search, ShieldCheck, Sparkles, X,
} from 'lucide-react'

const verifiedFacts = [
  'Gross sales recorded: ₹11,800',
  'Provider fees shown: ₹236',
  'Refund shown: ₹450',
  'Expected net settlement: ₹11,114',
  'Bank credit shown: ₹10,620',
  'Difference: ₹494',
]

const possibleExplanations = [
  'Additional settlement adjustment',
  'Separate deduction',
  'Partial settlement',
  'Timing difference',
  'Refund or fee treatment difference',
]

const unknownInformation = [
  'Actual provider settlement breakdown',
  'Bank narration for the credit',
  'Whether additional deductions occurred',
  'Provider-side adjustment records',
]

const timeline = [
  ['Transaction records received', 'Demo sales, fees and refund figures loaded', '10:02 AM', 'done'],
  ['Expected settlement displayed', 'Net expected amount shown as ₹11,114', '10:03 AM', 'done'],
  ['Bank credit displayed', 'Demo bank credit shown as ₹10,620', '10:03 AM', 'done'],
  ['Difference identified', 'Unexplained difference flagged: ₹494', '10:04 AM', 'alert'],
  ['AI investigation generated', 'Evidence summary created using simulated AI', '10:05 AM', 'ai'],
  ['Awaiting supporting evidence', 'Provider-level settlement records needed', 'Awaiting', 'pending'],
]

const complaintTemplate = `Merchant: UrbanKart Retail
Settlement reference: INV-2026-0042
Expected settlement: ₹11,114
Received bank credit: ₹10,620
Unexplained difference: ₹494

Please provide a detailed settlement breakdown for this settlement, including any adjustments, deductions, partial settlement entries, or timing-related items. The demonstration records do not establish the cause of the difference.`

function EvidenceCard({
  title,
  subtitle,
  items,
  tone,
  icon,
}: {
  title: string
  subtitle: string
  items: string[]
  tone: 'green' | 'amber' | 'slate'
  icon: React.ReactNode
}) {
  const styles = {
    green: 'border-emerald-100 bg-emerald-50/40 text-emerald-700',
    amber: 'border-amber-100 bg-amber-50/40 text-amber-700',
    slate: 'border-slate-200 bg-slate-50/70 text-slate-600',
  }
  const dotStyles = {
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    slate: 'bg-slate-400',
  }
  return (
    <section className={`rounded-xl border p-4 ${styles[tone]}`}>
      <div className="flex items-start gap-3">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/80">{icon}</div>
        <div>
          <h3 className="text-[11px] font-bold tracking-[0.08em]">{title}</h3>
          <p className="mt-1 text-[10px] text-slate-500">{subtitle}</p>
        </div>
      </div>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-[11px] leading-4 text-slate-600">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotStyles[tone]}`} />
            {item}
          </li>
        ))}
      </ul>
      {tone === 'amber' && (
        <div className="mt-4 flex items-center gap-1.5 border-t border-amber-100 pt-3 text-[10px] text-amber-800">
          <CircleHelp size={13} /> Hypotheses, not confirmed causes
        </div>
      )}
    </section>
  )
}

export default function AIInvestigation() {
  const navigate = useNavigate()
  const [complaintOpen, setComplaintOpen] = useState(false)
  const [draft, setDraft] = useState(complaintTemplate)
  const [editing, setEditing] = useState(false)
  const [toast, setToast] = useState('')

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2800)
  }

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      notify('Draft copied to clipboard.')
    } catch {
      notify('Clipboard access is unavailable in this browser.')
    }
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">
            Intelligence workspace / INV-2026-0042
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">AI Investigation</h1>
          <p className="mt-1 text-xs text-slate-500">A clear, evidence-led view of a settlement exception.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-800">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Investigation Required
        </span>
      </div>

      <section className="mb-4 flex flex-wrap items-center gap-4 rounded-2xl bg-gradient-to-r from-[#10233F] to-[#15524F] p-5 text-white shadow-sm sm:p-6">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-teal-200/20 bg-teal-300/10 text-teal-200">
          <Sparkles size={21} />
        </div>
        <div className="min-w-[220px] flex-1">
          <div className="text-[9px] font-bold tracking-[0.18em] text-teal-100/70">SETTLEMENT EXCEPTION · DEMO INVESTIGATION</div>
          <h2 className="mt-1.5 text-base font-semibold">A difference needs a closer look.</h2>
          <p className="mt-1 text-[10px] text-slate-200">UrbanKart Retail <span className="px-1.5 text-teal-200/60">·</span> 18 Dec 2026 <span className="px-1.5 text-teal-200/60">·</span> INV-2026-0042</p>
        </div>
        <div className="border-l border-white/15 pl-5 sm:min-w-[180px]">
          <div className="text-[9px] font-bold tracking-wider text-teal-100/70">UNEXPLAINED DIFFERENCE</div>
          <div className="mt-0.5 text-[28px] font-bold tracking-tight">₹494</div>
          <div className="text-[10px] text-teal-50/70">Cause not yet established</div>
        </div>
      </section>

      <div className="mb-5 grid gap-4 lg:grid-cols-2">
        <section className="card p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-800">Settlement comparison</h2>
            <span className="text-[10px] text-slate-400">Demo figures · INR</span>
          </div>
          <div className="my-5 grid grid-cols-[1fr_32px_1fr] items-center">
            <div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500"><ArrowUpRight size={16} className="text-emerald-600" />Expected settlement</div>
              <div className="mt-2 text-2xl font-bold tracking-tight text-slate-800">₹11,114</div>
              <div className="mt-1 text-[9px] text-slate-400">Net amount expected</div>
            </div>
            <div className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 text-slate-400"><ArrowDownRight size={15} /></div>
            <div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500"><ArrowDownRight size={16} className="text-amber-600" />Actual bank credit</div>
              <div className="mt-2 text-2xl font-bold tracking-tight text-amber-700">₹10,620</div>
              <div className="mt-1 text-[9px] text-slate-400">Credit shown in demo record</div>
            </div>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-amber-100"><div className="h-full w-[96%] rounded-full bg-gradient-to-r from-emerald-400 to-teal-500" /></div>
          <div className="mt-3 flex items-center justify-between text-[10px]">
            <span className="flex items-center gap-2 text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" />Difference to investigate</span>
            <strong className="text-amber-700">− ₹494</strong>
          </div>
        </section>

        <section className="card p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-teal-700"><Sparkles size={18} /></div>
            <div className="flex-1">
              <div className="text-[9px] font-bold tracking-[0.14em] text-slate-500">SIMULATED AI SUMMARY</div>
              <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-700"><ShieldCheck size={12} /> Evidence-aware · No cause assumed</div>
            </div>
            <span className="rounded border border-slate-200 px-1.5 py-1 text-[8px] font-bold text-slate-400">DEMO</span>
          </div>
          <p className="mt-4 text-[12px] leading-6 text-slate-600">“An unexplained settlement difference of <strong className="text-slate-800">₹494</strong> has been identified between the expected net settlement and the bank credit. The available demonstration records do not establish the cause. Further provider-level settlement evidence is required.”</p>
          <div className="mt-3 flex gap-4 border-t border-slate-100 pt-3 text-[9px] text-slate-400">
            <span className="flex items-center gap-1"><Clock3 size={12} /> Generated for this demo</span>
            <span className="flex items-center gap-1"><ShieldCheck size={12} /> No cause assumed</span>
          </div>
        </section>
      </div>

      <section className="mb-5">
        <div className="mb-3">
          <h2 className="text-sm font-bold text-slate-800">Evidence classification</h2>
          <p className="mt-1 text-[10px] text-slate-500">What the demo records show — and what they don’t.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <EvidenceCard title="VERIFIED FACTS" subtitle="Shown in the demonstration records" tone="green" icon={<Check size={16} />} items={verifiedFacts} />
          <EvidenceCard title="POSSIBLE EXPLANATIONS" subtitle="Possibilities only · Not confirmed causes" tone="amber" icon={<CircleHelp size={16} />} items={possibleExplanations} />
          <EvidenceCard title="UNKNOWN INFORMATION" subtitle="Evidence still needed to investigate" tone="slate" icon={<Search size={16} />} items={unknownInformation} />
        </div>
      </section>

      <div className="mb-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="card p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div><h2 className="text-sm font-bold text-slate-800">Investigation timeline</h2><p className="mt-1 text-[10px] text-slate-400">Simulated demo events</p></div>
            <span className="rounded border border-emerald-100 px-2 py-1 text-[8px] font-bold tracking-wider text-emerald-700">DEMO</span>
          </div>
          <ol className="mt-4 space-y-3">
            {timeline.map(([title, detail, time, state]) => (
              <li key={title} className="relative flex gap-3">
                <span className={`z-10 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${state === 'alert' ? 'border-amber-200 bg-amber-50 text-amber-700' : state === 'pending' ? 'border-slate-200 bg-slate-50 text-slate-400' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`}>
                  {state === 'alert' ? <AlertTriangle size={11} /> : state === 'pending' ? <Clock3 size={11} /> : <Check size={11} />}
                </span>
                <div className="flex min-w-0 flex-1 justify-between gap-3">
                  <div><div className="text-[10px] font-semibold text-slate-700">{title}</div><div className="mt-0.5 text-[9px] text-slate-400">{detail}</div></div>
                  <time className="shrink-0 pt-0.5 text-[9px] text-slate-400">{time}</time>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-100 text-emerald-800"><ArrowUpRight size={18} /></div>
            <div><div className="text-[9px] font-bold tracking-[0.12em] text-emerald-800">RECOMMENDED NEXT STEP</div><div className="mt-1 text-[10px] text-emerald-700/70">Evidence-first recommendation</div></div>
          </div>
          <p className="mt-4 text-[13px] font-semibold leading-5 text-slate-700">Request a detailed settlement breakdown from the payment provider and compare it against the bank credit.</p>
          <div className="mt-3 flex gap-2 rounded-lg border border-emerald-100 bg-white/70 p-2.5 text-[9px] text-slate-500"><ShieldCheck size={14} className="shrink-0 text-emerald-700" />No cause can be confirmed without provider evidence.</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded-lg bg-teal-700 px-3 py-2 text-[10px] font-semibold text-white hover:bg-teal-800" onClick={() => navigate('/cases', { state: { openCreateCase: true, merchant: 'UrbanKart Retail', issue: 'Settlement discrepancy', amount: 494 } })}>Create Case</button>
            <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600 hover:bg-slate-50" onClick={() => setComplaintOpen(true)}><FileText size={13} className="mr-1 inline" />Draft Provider Complaint</button>
            <button className="px-2 py-2 text-[10px] font-semibold text-teal-800" onClick={() => document.getElementById('evidence-files')?.scrollIntoView({ behavior: 'smooth' })}>View Evidence <ChevronRight size={13} className="inline" /></button>
          </div>
        </section>
      </div>

      <section id="evidence-files" className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div><h2 className="text-xs font-bold text-slate-800">Evidence on file</h2><p className="mt-1 text-[9px] text-slate-400">Demo placeholders · No provider files connected</p></div>
          <span className="text-[9px] text-slate-400">2 items</span>
        </div>
        {['settlement_summary_demo.pdf', 'bank_credit_record_demo.csv'].map((file) => (
          <div key={file} className="flex items-center gap-3 border-b border-slate-50 px-4 py-3 last:border-0">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-teal-50 text-teal-700"><FileText size={16} /></div>
            <div className="min-w-0 flex-1"><div className="truncate text-[10px] font-semibold text-slate-700">{file}</div><div className="mt-1 text-[9px] text-slate-400">Visual placeholder · No real records attached</div></div>
            <span className="rounded border border-slate-200 px-1.5 py-1 text-[8px] font-bold text-slate-400">DEMO FILE</span>
          </div>
        ))}
      </section>

      {complaintOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setComplaintOpen(false) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="complaint-title" className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div><div className="text-[9px] font-bold tracking-widest text-teal-700">LOCAL DEMO DRAFT</div><h2 id="complaint-title" className="mt-1 text-lg font-bold text-slate-800">Provider complaint draft</h2><p className="mt-1 text-[10px] text-slate-500">Review and edit a request for supporting evidence.</p></div>
              <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={() => setComplaintOpen(false)} aria-label="Close dialog"><X size={17} /></button>
            </div>
            <div className="my-4 flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-[10px] text-emerald-800"><ShieldCheck size={15} />This draft is not submitted. No provider connection is active.</div>
            {editing ? <textarea aria-label="Edit provider complaint draft" className="min-h-56 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] leading-5 text-slate-700 outline-none focus:border-teal-500" value={draft} onChange={(event) => setDraft(event.target.value)} /> : <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-lg border border-slate-100 bg-slate-50 p-3 text-[11px] leading-5 text-slate-600">{draft}</pre>}
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600" onClick={() => setEditing((value) => !value)}>{editing ? 'Done Editing' : 'Edit Draft'}</button>
              <button className="rounded-lg bg-teal-700 px-3 py-2 text-[10px] font-semibold text-white hover:bg-teal-800" onClick={copyDraft}><Copy size={13} className="mr-1 inline" />Copy Draft</button>
            </div>
            <p className="mt-3 border-t border-slate-100 pt-3 text-center text-[9px] text-slate-400">Use this text in your own provider channel. This prototype does not submit complaints.</p>
          </section>
        </div>
      )}
      {toast && <div role="status" className="fixed bottom-5 right-5 z-[60] rounded-xl bg-slate-900 px-4 py-3 text-xs text-white shadow-lg">{toast}</div>}
    </div>
  )
}
