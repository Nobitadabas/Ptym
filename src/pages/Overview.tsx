import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, ArrowDownRight, ArrowRight, Download, IndianRupee, Landmark, SearchCheck, WalletCards } from 'lucide-react'
import { KpiCard, Badge } from '../components'
import { salesTrend, transactions } from '../data'

const methods = [
  { name: 'UPI', value: 48, color: '#159A83' },
  { name: 'Cards', value: 32, color: '#244A78' },
  { name: 'Wallet', value: 12, color: '#83BFAF' },
  { name: 'Net banking', value: 8, color: '#BACAD3' },
]

const volume = [
  { day: '12', count: 46 }, { day: '13', count: 62 }, { day: '14', count: 52 },
  { day: '15', count: 74 }, { day: '16', count: 68 }, { day: '17', count: 86 }, { day: '18', count: 71 },
]

export default function Overview() {
  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Financial overview</div>
          <h1 className="text-[24px] font-bold tracking-tight text-slate-900">Good morning, UrbanKart</h1>
          <p className="mt-1 text-xs text-slate-500">Here is your financial position for 18 December 2026.</p>
        </div>
        <button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 shadow-sm">
          18 Dec 2026 <ArrowDownRight size={14} />
        </button>
      </div>

      <div className="mb-5 grid grid-cols-6 gap-3">
        <KpiCard title="Total Sales" value="₹11,800" change="+8.4% vs. yesterday" icon={<IndianRupee size={16}/>} />
        <KpiCard title="Provider Fees" value="₹236" change="2.0% of gross sales" icon={<WalletCards size={16}/>} />
        <KpiCard title="Refunds" value="₹450" change="3.8% refund rate" tone="amber" icon={<ArrowDownRight size={16}/>} />
        <KpiCard title="Expected Settlement" value="₹11,114" change="After fees & refunds" tone="teal" icon={<Landmark size={16}/>} />
        <KpiCard title="Actual Bank Credit" value="₹10,620" change="Bank statement" tone="teal" icon={<Landmark size={16}/>} />
        <div className="rounded-[14px] border border-red-200 bg-red-50 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-red-700">Unexplained Difference</span>
            <AlertTriangle size={16} className="text-red-500"/>
          </div>
          <div className="text-[24px] font-bold tracking-tight text-red-600">₹494</div>
          <div className="mt-2 text-[11px] font-medium text-red-500">Unresolved exception</div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-[1.55fr_1fr] gap-5">
        <div className="card p-5">
          <div className="mb-5 flex items-center justify-between">
            <div><div className="section-title">Sales vs settlements</div><div className="mt-1 text-[11px] text-slate-400">Last 7 days</div></div>
            <div className="flex gap-4 text-[10px] text-slate-500"><span><i className="status-dot bg-teal-600"/>Sales</span><span><i className="status-dot bg-sky-300"/>Settlement</span></div>
          </div>
          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrend} margin={{ left: -18, right: 5 }}>
                <defs><linearGradient id="sales" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0F766E" stopOpacity={0.16}/><stop offset="100%" stopColor="#0F766E" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1F5"/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }}/>
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} tickFormatter={(v) => `${v/1000}k`}/>
                <Tooltip/>
                <Area type="monotone" dataKey="sales" stroke="#0F766E" strokeWidth={2} fill="url(#sales)" />
                <Area type="monotone" dataKey="settlement" stroke="#94BBD2" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <div className="section-title">Payment methods</div>
          <div className="mt-1 text-[11px] text-slate-400">Distribution by transaction value</div>
          <div className="mt-2 flex h-[210px] items-center">
            <div className="h-[175px] w-[55%]">
              <ResponsiveContainer><PieChart><Pie data={methods} dataKey="value" innerRadius={52} outerRadius={72} paddingAngle={2}>{methods.map(m => <Cell key={m.name} fill={m.color}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer>
            </div>
            <div className="w-[45%] space-y-3">{methods.map(m => <div key={m.name} className="flex items-center justify-between text-[11px]"><span className="flex items-center text-slate-600"><i className="status-dot" style={{ background:m.color }}/>{m.name}</span><b className="text-slate-800">{m.value}%</b></div>)}</div>
          </div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-[1fr_1fr] gap-5">
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between"><div><div className="section-title">Daily transaction volume</div><div className="mt-1 text-[11px] text-slate-400">Number of transactions</div></div><Badge tone="green">↑ 12.6%</Badge></div>
          <div className="h-[150px]"><ResponsiveContainer><BarChart data={volume}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF2F5"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill:'#94A3B8' }}/><YAxis axisLine={false} tickLine={false} tick={{ fontSize:10, fill:'#94A3B8' }}/><Tooltip/><Bar dataKey="count" fill="#3C9F91" radius={[4,4,0,0]} barSize={20}/></BarChart></ResponsiveContainer></div>
        </div>
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between"><div className="section-title">Settlement status</div><button className="text-[11px] font-semibold text-teal-700">View details <ArrowRight size={12} className="inline"/></button></div>
          <div className="space-y-4">
            {[['Matched', '₹10,620', '95.4%', 'green'], ['Unmatched', '₹494', '4.6%', 'red']] .map(([label, amount, pct, tone]) => (
              <div key={label} className="flex items-center gap-3"><div className={`h-9 w-1 rounded-full ${tone==='green'?'bg-emerald-500':'bg-red-500'}`}/><div className="flex-1"><div className="text-xs font-semibold">{label}</div><div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className={`h-full rounded-full ${tone==='green'?'bg-emerald-500':'bg-red-500'}`} style={{width:pct}}/></div></div><div className="text-right"><div className="text-xs font-bold">{amount}</div><div className="text-[10px] text-slate-400">{pct}</div></div></div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1.7fr_1fr] gap-5">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div className="section-title">Recent transactions</div><button className="text-[11px] font-semibold text-teal-700">View all <ArrowRight size={12} className="inline"/></button></div>
          <table className="w-full text-left"><thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{['Transaction','Customer','Amount','Status'].map(h => <th className="px-5 py-3 font-semibold" key={h}>{h}</th>)}</tr></thead><tbody>{transactions.slice(0,4).map(t => <tr key={t.id} className="border-t border-slate-100 text-[11px]"><td className="px-5 py-3 font-semibold text-slate-700">{t.id}<div className="mt-1 text-[9px] font-normal text-slate-400">{t.time}</div></td><td className="px-5 py-3">{t.customer}</td><td className="px-5 py-3 font-semibold">₹{t.gross.toLocaleString('en-IN')}</td><td className="px-5 py-3"><Badge tone={t.status==='Settled'?'green':t.status==='Exception'?'red':t.status==='Refunded'?'slate':'amber'}>{t.status}</Badge></td></tr>)}</tbody></table>
        </div>
        <div className="card p-5">
          <div className="mb-4 section-title">Quick actions</div>
          <div className="grid grid-cols-2 gap-3">
            {[['Investigate ₹494', SearchCheck], ['Download report', Download], ['Start reconciliation', ScaleIcon], ['Review exceptions', AlertTriangle]].map(([label, Icon]) => {
              const I = Icon as typeof SearchCheck
              return <button key={label as string} className="flex h-[72px] flex-col items-start justify-between rounded-lg border border-slate-200 p-3 text-left text-[11px] font-semibold text-slate-700 hover:border-teal-300 hover:bg-teal-50/30"><I size={17} className="text-teal-700"/>{label as string}</button>
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function ScaleIcon(props: { size?: number; className?: string }) { return <SearchCheck {...props}/> }
