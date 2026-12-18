import { AlertCircle, ArrowRight, CheckCircle2, CircleDollarSign, Landmark } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Badge, KpiCard } from '../components'

const comparison = [
  { name: 'Gross sales', expected: 11800, actual: 10620 },
  { name: 'Net settlement', expected: 11114, actual: 10620 },
]

export default function Reconciliation() {
  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div><div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Reconciliation workspace</div><h1 className="text-[24px] font-bold text-slate-900">UrbanKart Retail</h1><p className="mt-1 text-xs text-slate-500">Daily settlement reconciliation · 18 December 2026</p></div>
        <Badge tone="amber">Fictional demonstration data</Badge>
      </div>

      <div className="mb-5 grid grid-cols-4 gap-4">
        <KpiCard title="Expected settlement" value="₹11,114" tone="teal" icon={<CircleDollarSign size={16}/>}/>
        <KpiCard title="Actual bank credit" value="₹10,620" tone="teal" icon={<Landmark size={16}/>}/>
        <KpiCard title="Matched amount" value="₹10,620" change="95.4% matched" icon={<CheckCircle2 size={16}/>}/>
        <div className="card border-red-200 bg-red-50 p-5"><div className="mb-3 flex justify-between text-[12px] font-semibold text-red-700"><span>Unmatched amount</span><AlertCircle size={16}/></div><div className="text-[22px] font-bold text-red-600">₹494</div><div className="mt-2 text-[11px] text-red-500">4.6% requires review</div></div>
      </div>

      <div className="mb-5 grid grid-cols-[1.4fr_1fr] gap-5">
        <div className="card p-5">
          <div className="mb-5 flex items-center justify-between"><div><div className="section-title">Reconciliation progress</div><div className="mt-1 text-[11px] text-slate-400">Daily settlement cycle</div></div><b className="text-lg text-teal-700">95.4%</b></div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[95.4%] rounded-full bg-teal-600"/></div>
          <div className="mt-4 flex justify-between text-[10px] text-slate-400"><span>Matched: ₹10,620</span><span>Review: ₹494</span></div>
        </div>
        <div className="card p-5">
          <div className="section-title">Difference summary</div>
          <div className="mt-4 space-y-2 text-xs">
            {[['Gross sales','₹11,800'],['Provider fees','−₹236'],['Refund','−₹450'],['Expected net','₹11,114'],['Actual credit','₹10,620'],['Unexplained difference','₹494']].map(([k,v]) => <div key={k} className={`flex justify-between ${k==='Unexplained difference'?'border-t border-red-100 pt-2 font-bold text-red-600':k==='Expected net'||k==='Actual credit'?'font-semibold':''}`}><span className={k==='Unexplained difference'?'':'text-slate-500'}>{k}</span><span>{v}</span></div>)}
          </div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-5">
        <div className="card overflow-hidden">
          <div className="flex h-14 items-center justify-between border-b border-slate-100 px-5"><div><span className="mr-2 h-2 w-2 rounded-full bg-emerald-500 inline-block"/> <b className="text-xs">Matched transactions</b></div><Badge tone="green">24 matched</Badge></div>
          <table className="w-full text-left text-[11px]"><thead className="bg-slate-50 text-[9px] uppercase text-slate-400"><tr><th className="px-5 py-3">Transaction</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead><tbody>{[
            ['TXN-80421','UPI','₹2,480','Matched'],['TXN-80420','Card','₹1,750','Matched'],['TXN-80417','Net Banking','₹1,420','Matched']
          ].map(r => <tr key={r[0]} className="border-t border-slate-100"><td className="px-5 py-3 font-semibold">{r[0]}</td><td>{r[1]}</td><td className="font-semibold">{r[2]}</td><td><Badge tone="green">{r[3]}</Badge></td></tr>)}</tbody></table>
        </div>
        <div className="card overflow-hidden">
          <div className="flex h-14 items-center justify-between border-b border-slate-100 px-5"><div><span className="mr-2 h-2 w-2 rounded-full bg-red-500 inline-block"/> <b className="text-xs">Unmatched transactions</b></div><Badge tone="red">3 exceptions</Badge></div>
          <table className="w-full text-left text-[11px]"><thead className="bg-slate-50 text-[9px] uppercase text-slate-400"><tr><th className="px-5 py-3">Transaction</th><th>Reason</th><th>Amount</th><th>Status</th></tr></thead><tbody>{[
            ['TXN-80416','Refund mismatch','₹210','Review'],['TXN-80412','Timing gap','₹184','Review'],['TXN-80398','Bank variance','₹100','Review']
          ].map(r => <tr key={r[0]} className="border-t border-slate-100"><td className="px-5 py-3 font-semibold">{r[0]}</td><td>{r[1]}</td><td className="font-semibold">{r[2]}</td><td><Badge tone="red">{r[3]}</Badge></td></tr>)}</tbody></table>
        </div>
      </div>

      <div className="card p-5">
        <div className="mb-4 flex items-center justify-between"><div><div className="section-title">Settlement comparison</div><div className="mt-1 text-[11px] text-slate-400">Expected versus actual bank credit</div></div><button className="text-[11px] font-semibold text-teal-700">Open investigation <ArrowRight size={12} className="inline"/></button></div>
        <div className="h-[220px]"><ResponsiveContainer><BarChart data={comparison} margin={{left:-10}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1F5"/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}} tickFormatter={v=>`₹${v/1000}k`}/><Tooltip/><Bar dataKey="expected" fill="#0F766E" radius={[5,5,0,0]} barSize={38}/><Bar dataKey="actual" fill="#9CB7C7" radius={[5,5,0,0]} barSize={38}/></BarChart></ResponsiveContainer></div>
      </div>
      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[10px] text-slate-500">Fictional demonstration data · This prototype does not verify or explain the ₹494 discrepancy.</div>
    </div>
  )
}
