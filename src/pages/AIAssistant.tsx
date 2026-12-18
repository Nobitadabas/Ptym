import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import {
  AlertTriangle, Bot, ChevronRight, FileSearch, MessageSquareText,
  Send, ShieldCheck, Sparkles, Trash2,
} from 'lucide-react'

type ChatMessage = { role: 'assistant' | 'user'; text: string }

const welcomeMessage: ChatMessage = {
  role: 'assistant',
  text: 'Hi, I’m your SettleSense demo assistant. I can help explain the figures shown in your workspace and suggest what evidence may help next. My responses are simulated and are not financial verification.',
}

const suggestedPrompts = [
  'Why is my settlement short by ₹494?',
  'Explain my settlement breakdown.',
  'Draft a complaint to my payment provider.',
  'Which transactions need investigation?',
  'Summarise my outstanding cases.',
]

function getAssistantResponse(message: string) {
  const prompt = message.toLowerCase()
  if (prompt.includes('494') || prompt.includes('short') || prompt.includes('10,620') || prompt.includes('difference')) {
    return 'Your demonstration records show an expected settlement of ₹11,114 and a bank credit of ₹10,620. This leaves an unexplained difference of ₹494. The available information does not establish the cause. A detailed provider settlement statement would help investigate the difference.'
  }
  if (prompt.includes('breakdown') || prompt.includes('explain')) {
    return 'The demo figures show gross sales of ₹11,800, provider fees of ₹236 and a refund of ₹450, resulting in an expected net settlement of ₹11,114. A bank credit of ₹10,620 is also shown. The remaining ₹494 is unexplained in the available demo records; no cause is confirmed.'
  }
  if (prompt.includes('complaint') || prompt.includes('draft')) {
    return 'I can prepare a draft requesting a detailed settlement breakdown for reference INV-2026-0042. It would include the expected amount (₹11,114), the bank credit shown (₹10,620), and the unexplained difference (₹494). This prototype cannot submit it to a provider.'
  }
  if (prompt.includes('transaction') || prompt.includes('investigation')) {
    return 'The UrbanKart Retail demonstration case INV-2026-0042 is marked Investigation Required because the shown bank credit is ₹494 below the expected settlement. Provider-level settlement evidence and the bank narration are still unknown.'
  }
  if (prompt.includes('case') || prompt.includes('outstanding')) {
    return 'The demo case dashboard shows 5 open cases and 4 under review (fictional workspace totals). CASE-0042 for UrbanKart Retail concerns an unexplained ₹494 settlement difference and is currently Open.'
  }
  return 'I can help explain the figures in this demo. The available records are fictional and don’t establish why any payment difference occurred. Try asking about the ₹494 discrepancy, settlement breakdown, or a provider complaint draft.'
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    welcomeMessage,
    { role: 'user', text: 'Why did I receive ₹10,620 instead of ₹11,114?' },
    { role: 'assistant', text: 'Your demonstration records show an expected settlement of ₹11,114 and a bank credit of ₹10,620. This leaves an unexplained difference of ₹494. The available information does not establish the cause. A detailed provider settlement statement would help investigate the difference.' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const replyTimer = useRef<number | null>(null)
  const endOfMessages = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing])

  useEffect(() => () => {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current)
  }, [])

  const clearConversation = () => {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current)
    replyTimer.current = null
    setTyping(false)
    setMessages([welcomeMessage])
  }

  const send = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return
    setMessages((items) => [...items, { role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)
    replyTimer.current = window.setTimeout(() => {
      setMessages((items) => [...items, { role: 'assistant', text: getAssistantResponse(trimmed) }])
      setTyping(false)
      replyTimer.current = null
    }, 500)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    send(input)
  }

  const onInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      send(input)
    }
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">SettleSense Copilot / Demo mode</div><h1 className="text-2xl font-bold tracking-tight text-slate-900">AI Assistant</h1><p className="mt-1 text-xs text-slate-500">Ask questions about your settlement records and next steps.</p></div>
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600 hover:bg-slate-50" onClick={clearConversation}><Trash2 size={13} />Clear conversation</button>
      </div>

      <div className="grid min-h-[570px] gap-4 lg:grid-cols-[245px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-3">
          <section className="card p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-50 text-teal-700"><FileSearch size={16} /></span>
              <div className="flex-1"><div className="text-[10px] font-bold text-slate-700">Investigation context</div><div className="mt-0.5 text-[9px] text-slate-400">Available demo records</div></div>
              <span className="flex items-center gap-1 text-[8px] font-bold text-emerald-700"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />ACTIVE</span>
            </div>
            <div className="my-3 flex items-center gap-2 border-y border-slate-100 py-3">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-[9px] font-bold text-emerald-800">U</span>
              <div><div className="text-[10px] font-semibold text-slate-700">UrbanKart Retail</div><div className="mt-0.5 text-[9px] text-slate-400">INV-2026-0042</div></div>
            </div>
            <div className="space-y-2.5 text-[9px]">
              <div className="flex justify-between text-slate-500"><span>Expected</span><strong className="text-slate-700">₹11,114</strong></div>
              <div className="flex justify-between text-slate-500"><span>Bank credit</span><strong className="text-slate-700">₹10,620</strong></div>
              <div className="flex justify-between text-slate-500"><span>Unexplained</span><strong className="text-amber-700">₹494</strong></div>
            </div>
            <div className="mt-3 flex items-start gap-1.5 rounded-lg border border-amber-100 bg-amber-50/60 p-2 text-[9px] leading-4 text-amber-800"><AlertTriangle size={13} className="mt-0.5 shrink-0" />Cause is not established by available records.</div>
          </section>

          <section className="card flex-1 p-4">
            <div className="flex items-center gap-2"><Sparkles size={14} className="text-teal-700" /><h2 className="text-[11px] font-bold text-slate-700">Suggested prompts</h2></div>
            <p className="mb-2 mt-2 text-[9px] text-slate-400">Try asking</p>
            <div className="divide-y divide-slate-100">
              {suggestedPrompts.map((prompt) => <button key={prompt} className="flex w-full items-center justify-between gap-2 py-2.5 text-left text-[9px] leading-4 text-slate-600 hover:text-teal-800" onClick={() => send(prompt)}>{prompt}<ChevronRight size={13} className="shrink-0 text-slate-400" /></button>)}
            </div>
          </section>
          <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[9px] leading-4 text-slate-500"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-emerald-700" />Simulated AI responses. No external AI or provider connections.</div>
        </aside>

        <section className="card flex min-h-[570px] min-w-0 flex-col overflow-hidden">
          <header className="flex h-[60px] shrink-0 items-center gap-3 border-b border-slate-100 px-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-teal-700"><Bot size={19} /></span>
            <div className="flex-1"><div className="text-[11px] font-semibold text-slate-700">SettleSense Assistant</div><div className="mt-1 flex items-center gap-1.5 text-[9px] text-slate-400"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Demo assistant · Ready</div></div>
            <span className="hidden items-center gap-1 rounded border border-emerald-100 bg-emerald-50/50 px-2 py-1 text-[8px] font-bold tracking-wider text-emerald-800 sm:flex"><Sparkles size={11} />SIMULATED AI</span>
          </header>

          <div className="flex-1 space-y-5 overflow-y-auto bg-gradient-to-b from-white to-slate-50/40 p-4 sm:p-5">
            {messages.map((message, index) => <div key={`${index}-${message.text.slice(0, 12)}`} className={`flex items-start gap-2.5 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'assistant' && <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-emerald-100 bg-emerald-50 text-emerald-700"><Sparkles size={12} /></span>}
              <div className={`max-w-[85%] ${message.role === 'user' ? 'text-right' : ''}`}>
                <div className="mb-1 text-[9px] font-bold text-slate-600">{message.role === 'assistant' ? 'SettleSense AI' : 'You'}{message.role === 'assistant' && index > 0 && <span className="font-normal text-slate-400"> · Demo response</span>}</div>
                <div className={`rounded-xl px-3 py-2.5 text-left text-[10px] leading-5 ${message.role === 'assistant' ? 'rounded-tl-sm border border-slate-100 bg-white text-slate-600' : 'rounded-tr-sm bg-teal-700 text-white'}`}>{message.text}</div>
                {message.role === 'assistant' && index > 0 && <div className="mt-1.5 flex items-center gap-1 text-[8px] text-slate-400"><ShieldCheck size={11} className="text-emerald-700" />Evidence-aware response</div>}
              </div>
              {message.role === 'user' && <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#DDEAE8] text-[8px] font-bold text-teal-800">UK</span>}
            </div>)}
            {typing && <div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-md bg-emerald-50 text-emerald-700"><Sparkles size={12} /></span><span className="flex gap-1 rounded-xl border border-slate-100 bg-white px-3 py-3"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-600" /><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-600 [animation-delay:150ms]" /><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-600 [animation-delay:300ms]" /></span></div>}
            <div ref={endOfMessages} />
          </div>

          <form onSubmit={submit} className="shrink-0 border-t border-slate-100 bg-white p-3 sm:p-4">
            <div className="flex items-end gap-2 rounded-xl border border-slate-200 p-2 focus-within:border-teal-400">
              <textarea aria-label="Message the SettleSense assistant" className="max-h-24 min-h-8 flex-1 resize-none border-0 px-1 py-1.5 text-[10px] leading-4 text-slate-700 outline-none placeholder:text-slate-400" placeholder="Ask about your payments or settlement..." rows={1} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={onInputKeyDown} />
              <button type="submit" disabled={!input.trim() || typing} aria-label="Send message" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-700 text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-200"><Send size={14} /></button>
            </div>
            <div className="mt-2 flex items-center justify-between text-[8px] text-slate-400"><span className="flex items-center gap-1"><ShieldCheck size={11} />Demo information only · Not financial advice</span><span className="hidden sm:inline"><MessageSquareText size={10} className="mr-1 inline" />Press Enter to send</span></div>
          </form>
        </section>
      </div>
    </div>
  )
}
