import { useState } from 'react'
import { Bell, Building2, Check, CircleHelp, CreditCard, Globe2, Landmark, LockKeyhole, Mail, Moon, ShieldCheck, Sun, WalletCards } from 'lucide-react'
import { Badge } from '../components'

const sections = ['Business profile', 'Payment providers', 'Notifications', 'Security & privacy', 'Preferences'] as const
type Section = typeof sections[number]

const providers = [
  { name: 'Paytm', type: 'Payment provider', icon: WalletCards, connected: true },
  { name: 'Razorpay', type: 'Payment provider', icon: CreditCard, connected: false },
  { name: 'PhonePe', type: 'Payment provider', icon: WalletCards, connected: false },
  { name: 'Bank Account', type: 'Settlement account', icon: Landmark, connected: false },
]

const initialNotifications = {
  discrepancy: true,
  refunds: true,
  summaries: false,
  cases: true,
  email: true,
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-teal-600' : 'bg-slate-300'}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`} /></button>
}

function Field({ label, value, onChange, readOnly = false }: { label: string; value: string; onChange?: (value: string) => void; readOnly?: boolean }) {
  return <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-slate-500">{label}</span><input readOnly={readOnly} value={value} onChange={e => onChange?.(e.target.value)} className={`h-10 w-full rounded-lg border border-slate-200 px-3 text-xs text-slate-700 outline-none focus:border-teal-500 ${readOnly ? 'bg-slate-50 text-slate-500' : 'bg-white'}`} /></label>
}

export default function Settings() {
  const [section, setSection] = useState<Section>('Business profile')
  const [businessName, setBusinessName] = useState('UrbanKart Retail')
  const [email, setEmail] = useState('demo@urbankart.example')
  const [notifications, setNotifications] = useState(initialNotifications)
  const [providerPreview, setProviderPreview] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const [language, setLanguage] = useState('English')
  const [dateFormat, setDateFormat] = useState('DD MMM YYYY')
  const [theme, setTheme] = useState<'Light' | 'Dark'>('Light')
  const [compact, setCompact] = useState(false)

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }
  const toggleNotification = (key: keyof typeof initialNotifications) => setNotifications(current => ({ ...current, [key]: !current[key] }))
  const saveProfile = () => showNotice('Profile preference saved in this demo session')

  return (
    <div className={theme === 'Dark' ? 'settings-dark' : ''}>
      <div className="mb-6">
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-700">Workspace preferences</div>
        <h1 className="text-[24px] font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-1 text-xs text-slate-500">Manage demo profile preferences and simulated integrations.</p>
      </div>

      <div className="mb-5 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-[10px] leading-relaxed text-sky-900">
        <CircleHelp size={15} className="mt-0.5 shrink-0" />
        <p>Settings are local prototype preferences only. No account, payment provider, bank, or security service is connected.</p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Settings sections" className="card flex gap-1 overflow-x-auto p-2 lg:flex-col">
          {sections.map(item => <button key={item} onClick={() => setSection(item)} className={`flex shrink-0 items-center rounded-lg px-3 py-2.5 text-left text-[11px] font-semibold transition ${section === item ? 'bg-teal-50 text-teal-800' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>{item}</button>)}
        </nav>

        <div className="card min-w-0 p-5 sm:p-6">
          <div className="mb-5 border-b border-slate-100 pb-4"><h2 className="text-sm font-bold text-slate-800">{section}</h2><p className="mt-1 text-[10px] text-slate-400">Demo configuration · Changes do not connect to external services</p></div>

          {section === 'Business profile' && <div>
            <div className="mb-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4"><div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-100 text-teal-800"><Building2 size={20} /></div><div><div className="text-xs font-bold text-slate-800">{businessName}</div><div className="mt-1 text-[10px] text-slate-500">Retail merchant · Demo profile</div></div><Badge tone="amber">DEMO</Badge></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Business name" value={businessName} onChange={setBusinessName} />
              <Field label="Business category" value="Retail" readOnly />
              <Field label="Merchant ID" value="DEMO-MERCHANT-001" readOnly />
              <Field label="Business email" value={email} onChange={setEmail} />
              <Field label="Currency" value="INR · Indian Rupee" readOnly />
              <Field label="Time zone" value="Asia/Kolkata (UTC+05:30)" readOnly />
            </div>
            <div className="mt-5 flex justify-end"><button onClick={saveProfile} className="h-9 rounded-lg bg-[#10233F] px-4 text-[11px] font-semibold text-white hover:bg-slate-800">Save demo profile</button></div>
          </div>}

          {section === 'Payment providers' && <div className="grid gap-3 sm:grid-cols-2">
            {providers.map(({ name, type, icon: Icon, connected }) => {
              const isPreviewConnected = providerPreview.includes(name)
              return <div key={name} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-start justify-between"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600"><Icon size={18} /></div><div><div className="text-xs font-bold text-slate-800">{name}</div><div className="mt-0.5 text-[10px] text-slate-400">{type}</div></div></div><Badge tone={connected || isPreviewConnected ? 'green' : 'slate'}>{connected || isPreviewConnected ? 'Demo' : 'Not connected'}</Badge></div>
                <p className="mt-3 text-[10px] leading-relaxed text-slate-500">{connected ? 'Example provider status for the prototype.' : 'No credentials or provider connection are configured.'}</p>
                <button onClick={() => { setProviderPreview(current => current.includes(name) ? current.filter(value => value !== name) : [...current, name]); showNotice(`${name} demo state updated · No live connection`) }} className="mt-3 h-8 w-full rounded-lg border border-slate-200 text-[10px] font-semibold text-slate-600 hover:border-teal-300 hover:bg-teal-50">{connected || isPreviewConnected ? 'View demo connection' : 'Preview demo connection'}</button>
              </div>
            })}
          </div>}

          {section === 'Notifications' && <div className="divide-y divide-slate-100">
            {([
              ['discrepancy', 'Settlement discrepancy alerts', 'Get a demo alert when a settlement difference needs review.', Bell],
              ['refunds', 'Refund notifications', 'See simulated updates when a refund is recorded.', CreditCard],
              ['summaries', 'Daily settlement summaries', 'Receive a sample summary for the day’s settlement activity.', Landmark],
              ['cases', 'Case status updates', 'Show sample updates when investigation cases change.', ShieldCheck],
              ['email', 'Email notification preference', 'Use the fictional demo email address for notification previews.', Mail],
            ] as const).map(([key, title, description, Icon]) => <div key={key} className="flex items-center justify-between gap-4 py-4"><div className="flex items-start gap-3"><Icon size={16} className="mt-0.5 shrink-0 text-slate-400" /><div><div className="text-xs font-semibold text-slate-700">{title}</div><div className="mt-1 text-[10px] leading-relaxed text-slate-400">{description}</div></div></div><Toggle label={title} checked={notifications[key]} onChange={() => toggleNotification(key)} /></div>)}
            <p className="pt-4 text-[10px] text-slate-400">Switches update this page only. No email or push notifications are sent.</p>
          </div>}

          {section === 'Security & privacy' && <div className="space-y-4">
            <div className="flex gap-3 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-700" /><div><div className="text-xs font-bold text-emerald-900">Demo account overview</div><p className="mt-1 text-[10px] leading-relaxed text-emerald-800">This prototype does not implement authentication, encryption controls, or account security. All displayed values are fictional.</p></div></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4"><div className="flex items-center gap-2 text-xs font-bold text-slate-700"><LockKeyhole size={15} /> Session management</div><p className="mt-2 text-[10px] leading-relaxed text-slate-500">No authenticated sessions are active. Sign-in and session controls are visual placeholders.</p><button disabled className="mt-3 h-8 rounded-lg border border-slate-200 px-3 text-[10px] font-semibold text-slate-400">No active sessions</button></div>
              <div className="rounded-xl border border-slate-200 p-4"><div className="flex items-center gap-2 text-xs font-bold text-slate-700"><ShieldCheck size={15} /> Access control</div><p className="mt-2 text-[10px] leading-relaxed text-slate-500">Role and permission management is not implemented in this frontend prototype.</p><Badge tone="slate">Demo user · Admin preview</Badge></div>
            </div>
            <div className="rounded-xl border border-slate-200 p-4"><div className="text-xs font-bold text-slate-700">Data privacy</div><p className="mt-1 text-[10px] leading-relaxed text-slate-500">Sample merchant and transaction information is fictional and stored only in this frontend demo. No real financial data is processed.</p><a href="#privacy" onClick={e => { e.preventDefault(); showNotice('Privacy policy placeholder') }} className="mt-3 inline-block text-[10px] font-semibold text-teal-700 hover:underline">Privacy policy <span aria-hidden="true">↗</span></a></div>
          </div>}

          {section === 'Preferences' && <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-slate-500">Language</span><select value={language} onChange={e => setLanguage(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-teal-500"><option>English</option><option>Hindi</option></select></label>
              <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-slate-500">Currency</span><select defaultValue="INR" className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-teal-500"><option value="INR">INR · Indian Rupee</option><option value="USD">USD · US Dollar (preview only)</option></select></label>
              <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-slate-500">Date format</span><select value={dateFormat} onChange={e => setDateFormat(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-teal-500"><option>DD MMM YYYY</option><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option></select></label>
              <div><span className="mb-1.5 block text-[10px] font-semibold text-slate-500">Appearance</span><div className="flex h-10 gap-2">{(['Light', 'Dark'] as const).map(value => <button key={value} onClick={() => setTheme(value)} className={`flex flex-1 items-center justify-center gap-2 rounded-lg border text-[11px] font-semibold ${theme === value ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200 text-slate-500'}`}>{value === 'Light' ? <Sun size={14} /> : <Moon size={14} />}{value}</button>)}</div></div>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4"><div><div className="text-xs font-semibold text-slate-700">Compact dashboard cards</div><div className="mt-1 text-[10px] text-slate-400">Save a local display preference.</div></div><Toggle label="Compact dashboard cards" checked={compact} onChange={() => setCompact(!compact)} /></div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400"><Globe2 size={14} /> Preferences are preview-only and are not synced to an account.</div>
            {theme === 'Dark' && <div className="rounded-lg bg-slate-900 px-3 py-2 text-[10px] text-slate-100">Dark appearance preview is applied to this settings panel only.</div>}
            <div className="flex justify-end"><button onClick={() => showNotice('Preferences saved locally for this demo session')} className="flex h-9 items-center gap-1.5 rounded-lg bg-[#10233F] px-4 text-[11px] font-semibold text-white hover:bg-slate-800"><Check size={14} /> Save preferences</button></div>
          </div>}
        </div>
      </div>
      {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#10233F] px-4 py-3 text-xs font-semibold text-white shadow-xl">{notice}</div>}
    </div>
  )
}
