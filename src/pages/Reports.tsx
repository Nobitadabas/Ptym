import { useState } from 'react'
import { Download, Eye, FileBarChart, FileSpreadsheet, FileText, X } from 'lucide-react'
import { Badge, KpiCard } from '../components'
import { transactions, Transaction } from '../data'

type Report = {
  title: string
  description: string
  generated: string
  format: string
  kind: 'sales' | 'settlement' | 'transactions' | 'refunds' | 'fees' | 'exceptions'
}

const reports: Report[] = [
  { title: 'Daily Sales Report', description: 'Daily sales totals, payment mix, and transaction activity.', generated: '18 Dec 2026 · 09:00', format: 'CSV · PDF preview', kind: 'sales' },
  { title: 'Settlement Summary', description: 'Expected settlement, provider fees, refunds, and bank credit.', generated: '18 Dec 2026 · 09:05', format: 'CSV · PDF preview', kind: 'settlement' },
  { title: 'Transaction Report', description: 'Transaction-level activity across all demo payment methods.', generated: '18 Dec 2026 · 09:10', format: 'CSV · PDF preview', kind: 'transactions' },
  { title: 'Refund Report', description: 'Refunded amounts and related demo transaction records.', generated: '18 Dec 2026 · 09:15', format: 'CSV · PDF preview', kind: 'refunds' },
  { title: 'Fee Analysis', description: 'Provider fee totals and sample transaction fee breakdowns.', generated: '18 Dec 2026 · 09:20', format: 'CSV · PDF preview', kind: 'fees' },
  { title: 'Exception Report', description: 'Demo transactions flagged for review and their statuses.', generated: '18 Dec 2026 · 09:25', format: 'CSV · PDF preview', kind: 'exceptions' },
]

const reportRows = (report: Report): Transaction[] => {
  if (report.kind === 'refunds') return transactions.filter(t => t.refund > 0)
  if (report.kind === 'exceptions') return transactions.filter(t => t.status === 'Exception')
  return transactions
}

function downloadReport(report: Report) {
  const rows = reportRows(report)
  const csvRows = [
    ['Report', report.title],
    ['Merchant', 'UrbanKart Retail'],
    ['Period', '18 Dec 2026'],
    ['Disclosure', 'Fictional demo data; not sourced from connected providers'],
    [],
    ['Transaction ID', 'Date', 'Time', 'Customer', 'Method', 'Gross INR', 'Fees INR', 'Refund INR', 'Net INR', 'Status'],
    ...rows.map(t => [t.id, t.date, t.time, t.customer, t.method, t.gross, t.fees, t.refund, t.net, t.status]),
  ]
  const csv = csvRows.map(row => row.map(value => {
    const text = String(value ?? '')
    return `"${text.replace(/"/g, '""')}"`
  }).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${report.title.toLowerCase().replace(/ /g, '-')}-demo.csv`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function Reports() {
  const [selected, setSelected] = useState<Report | null>(null)
  const [notice, setNotice] = useState('')

  const handleDownload = (report: Report) => {
    downloadReport(report)
    setNotice(`${report.title} demo CSV downloaded`)
    window.setTimeout(() => setNotice(''), 2800)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Financial reporting</div>
          <h1 className="text-[24px] font-bold tracking-tight text-slate-900">Reports</h1>
          <p className="mt-1 text-xs text-slate-500">Explore and download reports built from fictional demonstration records.</p>
        </div>
        <Badge tone="amber">DEMO DATA · 18 DEC 2026</Badge>
      </div>

      <div className="mb-5 grid grid-cols-5 gap-3">
        <KpiCard title="Total Sales" value="₹11,800" />
        <KpiCard title="Total Fees" value="₹236" />
        <KpiCard title="Total Refunds" value="₹450" tone="amber" />
        <KpiCard title="Net Expected Settlement" value="₹11,114" tone="teal" />
        <KpiCard title="Unexplained Difference" value="₹494" tone="red" />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <div><h2 className="section-title">Report library</h2><p className="mt-1 text-[11px] text-slate-400">Previews and CSVs use local demo data only.</p></div>
        <div className="hidden items-center gap-1.5 text-[10px] text-slate-400 sm:flex"><FileSpreadsheet size={14} /> CSV download available</div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {reports.map(report => (
          <article key={report.kind} className="card flex min-h-[218px] flex-col p-5">
            <div className="mb-4 flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700"><FileBarChart size={19} /></div>
              <Badge tone="blue">{report.format}</Badge>
            </div>
            <h3 className="text-sm font-bold text-slate-800">{report.title}</h3>
            <p className="mt-1.5 flex-1 text-[11px] leading-relaxed text-slate-500">{report.description}</p>
            <div className="mt-4 border-t border-slate-100 pt-3">
              <div className="mb-3 text-[9px] text-slate-400">Last generated · {report.generated} <span className="text-amber-600">· Demo</span></div>
              <div className="flex gap-2">
                <button onClick={() => setSelected(report)} className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-[10px] font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50/50"><Eye size={13} /> View report</button>
                <button aria-label={`Download ${report.title} demo CSV`} onClick={() => handleDownload(report)} className="grid h-8 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-teal-300 hover:text-teal-700"><Download size={14} /></button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-[10px] leading-relaxed text-amber-900">
        <FileText size={14} className="mt-0.5 shrink-0" />
        <p><b>Prototype disclosure:</b> reports are examples generated from local fictional data. No provider records are connected and figures are not verified financial statements.</p>
      </div>

      {notice && <div role="status" className="fixed bottom-5 right-5 z-[70] rounded-xl bg-[#10233F] px-4 py-3 text-xs font-semibold text-white shadow-xl">{notice} · Fictional demo data</div>}

      {selected && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-3 backdrop-blur-[2px]" onClick={() => setSelected(null)}>
        <section role="dialog" aria-modal="true" aria-labelledby="report-preview-title" className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="sticky top-0 flex items-start justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
            <div><div className="text-[10px] font-semibold uppercase tracking-wider text-teal-700">Report preview · Demo</div><h2 id="report-preview-title" className="mt-1 text-lg font-bold text-slate-900">{selected.title}</h2><div className="mt-1 text-[10px] text-slate-500">UrbanKart Retail · 18 December 2026</div></div>
            <button aria-label="Close preview" onClick={() => setSelected(null)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"><X size={15} /></button>
          </div>
          <div className="p-5 sm:p-7">
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[['Sales', '₹11,800'], ['Fees', '₹236'], ['Refunds', '₹450'], ['Difference', '₹494']].map(([label, value]) => <div key={label} className="rounded-xl bg-slate-50 p-3"><div className="text-[10px] text-slate-500">{label}</div><div className="mt-1 text-sm font-bold text-slate-800">{value}</div></div>)}
            </div>
            <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-bold text-slate-800">Included records</h3><span className="text-[10px] text-slate-400">{reportRows(selected).length} demo transactions</span></div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[620px] text-left text-[10px]">
                <thead className="bg-slate-50 text-[9px] uppercase text-slate-400"><tr>{['Transaction', 'Customer', 'Method', 'Gross', 'Fees', 'Status'].map(h => <th key={h} className="px-3 py-2.5 font-semibold">{h}</th>)}</tr></thead>
                <tbody>{reportRows(selected).slice(0, 8).map(t => <tr key={t.id} className="border-t border-slate-100"><td className="px-3 py-2.5 font-semibold text-slate-700">{t.id}</td><td className="px-3 py-2.5">{t.customer}</td><td className="px-3 py-2.5">{t.method}</td><td className="px-3 py-2.5">₹{t.gross.toLocaleString('en-IN')}</td><td className="px-3 py-2.5">₹{t.fees}</td><td className="px-3 py-2.5">{t.status}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-slate-400">Fictional demonstration data · This preview is not a financial statement and is not sourced from any live provider.</p>
            <div className="mt-4 flex justify-end"><button onClick={() => handleDownload(selected)} className="flex h-9 items-center gap-2 rounded-lg bg-[#10233F] px-4 text-[11px] font-semibold text-white hover:bg-slate-800"><Download size={14} /> Download demo CSV</button></div>
          </div>
        </section>
      </div>}
    </div>
  )
}
