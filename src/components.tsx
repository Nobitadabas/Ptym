import { ReactNode } from 'react'

export function KpiCard({ title, value, change, tone = 'slate', icon }: {
  title: string; value: string; change?: string; tone?: 'slate'|'teal'|'red'|'amber'; icon?: ReactNode
}) {
  const tones = {
    slate: 'text-slate-900',
    teal: 'text-teal-700',
    red: 'text-red-600',
    amber: 'text-amber-600',
  }
  return (
    <div className="card min-w-0 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12px] font-medium text-slate-500">{title}</span>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>
      <div className={`text-[22px] font-bold tracking-tight ${tones[tone]}`}>{value}</div>
      {change && <div className="mt-2 text-[11px] text-slate-400">{change}</div>}
    </div>
  )
}

export function Badge({ children, tone = 'slate' }: { children: ReactNode; tone?: 'green'|'amber'|'red'|'slate'|'blue' }) {
  const styles = {
    green: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-700',
    slate: 'bg-slate-100 text-slate-600',
    blue: 'bg-sky-50 text-sky-700',
  }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[tone]}`}>{children}</span>
}
