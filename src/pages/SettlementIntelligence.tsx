import { useState } from 'react'
import { Download, TrendingDown, TrendingUp, Clock3, Landmark, CircleDollarSign } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Badge, KpiCard } from '../components'

const trend = [
  {day:'12 Dec',expected:8700,actual:8400},{day:'13 Dec',expected:9400,actual:9100},{day:'14 Dec',expected:8600,actual:8200},
  {day:'15 Dec',expected:10800,actual:10400},{day:'16 Dec',expected:10100,actual:9750},{day:'17 Dec',expected:11500,actual:10950},{day:'18 Dec',expected:11114,actual:10620},
]
const refunds = [{day:'12',refund:280},{day:'13',refund:390},{day:'14',refund:310},{day:'15',refund:520},{day:'16',refund:360},{day:'17',refund:480},{day:'18',refund:450}]
const providers = [{name:'UPI',expected:'₹5,430',actual:'₹5,210',delay:'0.2d',status:'On track'}, {name:'Cards',expected:'₹3,320',actual:'₹3,160',delay:'0.8d',status:'Delayed'}, {name:'Wallet',expected:'₹1,650',actual:'₹1,540',delay:'1.1d',status:'Delayed'}, {name:'Net banking',expected:'₹714',actual:'₹710',delay:'0.1d',status:'On track'}]

export default function SettlementIntelligence() {
  const [range,setRange] = useState('7D')
  const [toast,setToast] = useState(false)
  const download = () => { setToast(true); setTimeout(() => setToast(false), 2600) }
  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div><div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Financial analytics</div><h1 className="text-[24px] font-bold text-slate-900">Settlement Intelligence</h1><p className="mt-1 text-xs text-slate-500">Forecasting and settlement performance for UrbanKart Retail.</p></div>
        <button onClick={download} className="flex h-10 items-center gap-2 rounded-lg bg-navy px-4 text-xs font-semibold text-white shadow-sm"><Download size={15}/>Download report</button>
      </div>
      {toast && <div className="fixed right-6 top-20 z-50 rounded-lg bg-navy px-4 py-3 text-xs font-semibold text-white shadow-xl">Demo report download started</div>}

      <div className="mb-5 grid grid-cols-4 gap-4">
        <KpiCard title="Average settlement" value="₹9,846" change="+5.2% from previous period" tone="teal" icon={<CircleDollarSign size={16}/>}/>
        <KpiCard title="Settlement delay" value="0.6 days" change="Simulated average delay" tone="amber" icon={<Clock3 size={16}/>}/>
        <KpiCard title="Refund trend" value="−₹450" change="+3.1% refund volume" tone="amber" icon={<TrendingDown size={16}/>}/>
        <KpiCard title="Outstanding" value="₹494" change="Needs investigation" tone="red" icon={<Landmark size={16}/>}/>
      </div>

      <div className="mb-5 grid grid-cols-[1.55fr_1fr] gap-5">
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between"><div><div className="section-title">Expected vs actual settlement</div><div className="mt-1 text-[11px] text-slate-400">Daily settlement trend · simulated</div></div><div className="flex rounded-lg border border-slate-200 p-1">{['7D','30D','90D'].map(r => <button onClick={()=>setRange(r)} key={r} className={`h-7 rounded-md px-3 text-[10px] font-semibold ${range===r?'bg-navy text-white':'text-slate-400'}`}>{r}</button>)}</div></div>
          <div className="h-[250px]"><ResponsiveContainer><LineChart data={trend} margin={{left:-15}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1F5"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}} tickFormatter={v=>`₹${v/1000}k`}/><Tooltip/><Legend wrapperStyle={{fontSize:'10px',paddingTop:'10px'}}/><Line type="monotone" dataKey="expected" name="Expected" stroke="#0F766E" strokeWidth={2.5} dot={false}/><Line type="monotone" dataKey="actual" name="Actual" stroke="#9FB0BF" strokeWidth={2} dot={false}/></LineChart></ResponsiveContainer></div>
        </div>
        <div className="card p-5">
          <div className="section-title">Settlement delays</div><div className="mt-1 text-[11px] text-slate-400">Simulated provider delay</div>
          <div className="mt-6 space-y-5">{providers.map(p => <div key={p.name}><div className="mb-2 flex items-center justify-between text-[11px]"><span className="font-semibold text-slate-700">{p.name}</span><span className={p.status==='Delayed'?'font-bold text-amber-600':'font-bold text-teal-700'}>{p.delay}</span></div><div className="h-2 rounded-full bg-slate-100"><div className={`h-full rounded-full ${p.status==='Delayed'?'bg-amber-400':'bg-teal-500'}`} style={{width:`${Math.min(parseFloat(p.delay)*55+15,90)}%`}}/></div></div>)}</div>
        </div>
      </div>

      <div className="mb-5 card overflow-hidden">
        <div className="flex h-14 items-center justify-between border-b border-slate-100 px-5"><div><div className="section-title">Provider-wise settlement</div></div><Badge tone="slate">Simulated information</Badge></div>
        <table className="w-full text-left text-[11px]"><thead className="bg-slate-50 text-[9px] uppercase text-slate-400"><tr>{['Provider','Expected','Actual','Avg. delay','Status',''].map(h=><th className="px-5 py-3" key={h}>{h}</th>)}</tr></thead><tbody>{providers.map(p=><tr className="border-t border-slate-100" key={p.name}><td className="px-5 py-4 font-semibold text-slate-800">{p.name}</td><td className="py-4">{p.expected}</td><td className="py-4 font-semibold">{p.actual}</td><td className="py-4">{p.delay}</td><td className="py-4"><Badge tone={p.status==='On track'?'green':'amber'}>{p.status}</Badge></td><td className="pr-5 text-right text-slate-400">›</td></tr>)}</tbody></table>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="card p-5"><div className="mb-4 flex justify-between"><div><div className="section-title">Refund trends</div><div className="mt-1 text-[11px] text-slate-400">Last 7 days</div></div><TrendingDown size={18} className="text-amber-500"/></div><div className="h-[190px]"><ResponsiveContainer><AreaChart data={refunds}><defs><linearGradient id="refund" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D6A85D" stopOpacity={0.25}/><stop offset="100%" stopColor="#D6A85D" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1F5"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}}/><Tooltip/><Area type="monotone" dataKey="refund" stroke="#C08A3A" strokeWidth={2} fill="url(#refund)"/></AreaChart></ResponsiveContainer></div></div>
        <div className="card p-5"><div className="mb-4"><div className="section-title">Fee analysis</div><div className="mt-1 text-[11px] text-slate-400">Provider fees by payment method</div></div><div className="h-[190px]"><ResponsiveContainer><BarChart data={[{name:'UPI',fee:108},{name:'Card',fee:74},{name:'Wallet',fee:38},{name:'Net',fee:16}]}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF1F5"/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94A3B8'}}/><Tooltip/><Bar dataKey="fee" fill="#3C9F91" radius={[5,5,0,0]} barSize={28}/></BarChart></ResponsiveContainer></div></div>
      </div>
    </div>
  )
}
