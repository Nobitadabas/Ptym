import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bot, BriefcaseBusiness,
  Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ClipboardCheck,
  Clock3, Copy, FileSearch, FileText, Headphones, LayoutDashboard, Menu,
  MoreHorizontal, Plus, Search, Send, ShieldCheck, Sparkles,
  X,
} from "lucide-react";

type CaseStatus = "Open" | "Under Review" | "Resolved";
type Priority = "High" | "Medium" | "Low";
type DemoCase = {
  id: string;
  merchant: string;
  issue: string;
  amount: number;
  priority: Priority;
  status: CaseStatus;
  created: string;
  notes: string[];
};

const initialCases: DemoCase[] = [
  { id: "CASE-0042", merchant: "UrbanKart Retail", issue: "Settlement discrepancy", amount: 494, priority: "High", status: "Open", created: "18 Dec 2026", notes: ["AI investigation flagged an unexplained ₹494 difference.", "Provider settlement breakdown requested for review."] },
  { id: "CASE-0041", merchant: "MetroMart", issue: "Refund mismatch", amount: 250, priority: "Medium", status: "Under Review", created: "17 Dec 2026", notes: ["Refund record and settlement entry require comparison."] },
  { id: "CASE-0040", merchant: "DailyNeeds", issue: "Delayed settlement", amount: 1200, priority: "High", status: "Open", created: "16 Dec 2026", notes: ["Settlement timing is being checked against the demo schedule."] },
  { id: "CASE-0039", merchant: "FreshBasket", issue: "Fee discrepancy", amount: 180, priority: "Low", status: "Resolved", created: "15 Dec 2026", notes: ["Demo case marked resolved. No live provider verification was performed."] },
];

const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const navItems = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Transactions", path: "/transactions", icon: Activity },
  { label: "Reconciliation", path: "/reconciliation", icon: ClipboardCheck },
  { label: "AI Investigation", path: "/investigation", icon: FileSearch },
  { label: "Settlement Intelligence", path: "/settlement-intelligence", icon: ShieldCheck },
  { label: "Case Management", path: "/cases", icon: BriefcaseBusiness },
  { label: "AI Assistant", path: "/assistant", icon: Bot },
  { label: "Reports", path: "/reports", icon: FileText },
  { label: "Settings", path: "/settings", icon: CircleHelp },
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const activeTitle = navItems.find((item) => item.path === location.pathname)?.label ?? "AI Investigation";
  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={21} strokeWidth={2.6} /></div>
          <div><strong>SettleSense<span> AI</span></strong><small>MERCHANT INTELLIGENCE</small></div>
          <button className="icon-btn sidebar-close" aria-label="Close navigation" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {navItems.map(({ label, path, icon: Icon }) => {
            const available = ["/investigation", "/cases", "/assistant"].includes(path);
            return (
              <NavLink key={path} to={available ? path : "#"} onClick={(event) => {
                if (!available) event.preventDefault();
                setSidebarOpen(false);
              }} className={({ isActive }) => `nav-link ${isActive && available ? "active" : ""} ${!available ? "nav-muted" : ""}`}>
                <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
                {path === "/investigation" && <span className="nav-indicator" />}
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><Headphones size={17} /></div><div><strong>Need a hand?</strong><small>Explore this demo workspace</small></div><ChevronRight size={15} /></div>
          <div className="profile-mini"><div className="avatar">UK</div><div><strong>UrbanKart Retail</strong><small>Demo merchant</small></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>
      {sidebarOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-btn" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14} /><strong>{activeTitle}</strong></div>
          <div className="topbar-actions"><div className="search-pill"><Search size={16} /><span>Search anything</span><kbd>⌘ K</kbd></div><span className="env-badge"><span /> DEMO ENVIRONMENT</span><button className="top-avatar" title="UrbanKart Retail">UK</button></div>
        </header>
        <div className="content-wrap">
          <Routes>
            <Route path="/investigation" element={<InvestigationPage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="*" element={<Navigate to="/investigation" replace />} />
          </Routes>
          <footer className="global-disclosure"><span><span className="disclosure-dot" /> Demo Data</span><i /> <span>Simulated AI</span><i /><span>Prototype</span><i /><span>No External Provider Connections</span></footer>
        </div>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, right }: { eyebrow: string; title: string; description: string; right?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{right}</div>;
}

function SectionTitle({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return <div className="section-title"><div><h2>{title}</h2>{note && <span>{note}</span>}</div>{action}</div>;
}

function InvestigationPage() {
  const [complaintOpen, setComplaintOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const [toast, setToast] = useState("");
  const [createdCase, setCreatedCase] = useState(false);
  const [showEvidence, setShowEvidence] = useState(false);
  const draft = `Merchant: UrbanKart Retail
Settlement reference: INV-2026-0042
Expected settlement: ₹11,114
Received bank credit: ₹10,620
Unexplained difference: ₹494

Please provide a detailed settlement breakdown for this settlement, including any adjustments, deductions, partial settlement entries, or timing-related items. The demonstration records do not establish the cause of the difference.`;

  const actionToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };
  const copyDraft = async (text: string = draft) => {
    try {
      await navigator.clipboard.writeText(text);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 1800);
    } catch {
      actionToast("Clipboard access is unavailable in this browser.");
    }
  };
  return (
    <div className="page investigation-page">
      <PageHeading eyebrow="INTELLIGENCE WORKSPACE  /  INV-2026-0042" title="AI Investigation" description="A clear, evidence-led view of a settlement exception." right={<div className="heading-status"><span className="status-dot" /> Investigation Required <button className="icon-btn"><MoreHorizontal size={19} /></button></div>} />
      <div className="investigation-banner">
        <div className="banner-symbol"><Sparkles size={20} /></div>
        <div className="banner-copy"><span>SETTLEMENT EXCEPTION <b>·</b> DEMO INVESTIGATION</span><strong>We found a difference that needs a closer look.</strong><p>UrbanKart Retail <i /> Settlement dated 18 Dec 2026 <i /> Reference INV-2026-0042</p></div>
        <div className="banner-amount"><small>UNEXPLAINED DIFFERENCE</small><strong>{money(494)}</strong><span>Cause not yet established</span></div>
      </div>

      <div className="overview-grid">
        <section className="panel settlement-panel">
          <SectionTitle title="Settlement comparison" note="Demo figures · INR" />
          <div className="comparison">
            <div className="comparison-item"><div className="compare-label"><span className="compare-icon expected"><ArrowUpRight size={17} /></span><span>Expected settlement</span></div><strong>₹11,114</strong><small>Net amount expected</small></div>
            <div className="compare-connector"><span><ArrowDownRight size={16} /></span></div>
            <div className="comparison-item actual"><div className="compare-label"><span className="compare-icon received"><ArrowDownRight size={17} /></span><span>Actual bank credit</span></div><strong>₹10,620</strong><small>Credit shown in demo record</small></div>
          </div>
          <div className="comparison-bar"><div /><span /></div>
          <div className="difference-row"><span><span className="difference-dot" /> Difference to investigate</span><strong>− ₹494</strong></div>
          <div className="flow-caption"><span>Expected net settlement</span><span>Amount shown as received</span></div>
        </section>
        <section className="panel summary-panel">
          <div className="summary-top"><div className="ai-orb"><Sparkles size={18} /></div><div><div className="eyebrow">SIMULATED AI SUMMARY</div><span className="summary-confidential"><ShieldCheck size={12} /> Evidence-aware</span></div><span className="summary-tag">DEMO</span></div>
          <p>“An unexplained settlement difference of <strong>₹494</strong> has been identified between the expected net settlement and the bank credit. The available demonstration records do not establish the cause. Further provider-level settlement evidence is required.”</p>
          <div className="summary-foot"><span><Clock3 size={14} /> Generated for this demo</span><span><ShieldCheck size={14} /> No cause assumed</span></div>
        </section>
      </div>

      <section className="facts-section">
        <SectionTitle title="Evidence classification" note="What we know — and what we don’t" />
        <div className="evidence-grid">
          <EvidenceCard variant="verified" icon={<Check size={17} />} label="VERIFIED FACTS" sublabel="Shown in the demonstration records" items={["Gross sales recorded: ₹11,800", "Provider fees shown: ₹236", "Refund shown: ₹450", "Expected net settlement: ₹11,114", "Bank credit shown: ₹10,620", "Difference: ₹494"]} />
          <EvidenceCard variant="possible" icon={<CircleHelp size={17} />} label="POSSIBLE EXPLANATIONS" sublabel="Possibilities only · Not confirmed causes" items={["Additional settlement adjustment", "Separate deduction", "Partial settlement", "Timing difference", "Refund or fee treatment difference"]} />
          <EvidenceCard variant="unknown" icon={<Search size={17} />} label="UNKNOWN INFORMATION" sublabel="Evidence still needed to investigate" items={["Actual provider settlement breakdown", "Bank narration for the credit", "Whether additional deductions occurred", "Provider-side adjustment records"]} />
        </div>
      </section>

      <div className="lower-grid">
        <section className="panel timeline-panel">
          <SectionTitle title="Investigation timeline" note="Simulated demo events" action={<span className="timeline-demo"><span /> DEMO</span>} />
          <div className="timeline">
            {[
              ["Transaction records received", "Demo sales, fees and refund figures loaded", "10:02 AM", "done"],
              ["Expected settlement displayed", "Net expected amount shown as ₹11,114", "10:03 AM", "done"],
              ["Bank credit displayed", "Demo bank credit shown as ₹10,620", "10:03 AM", "done"],
              ["Difference identified", "Unexplained difference flagged: ₹494", "10:04 AM", "alert"],
              ["AI investigation generated", "Evidence summary created using simulated AI", "10:05 AM", "ai"],
              ["Awaiting supporting evidence", "Provider-level settlement records needed", "Awaiting", "pending"],
            ].map(([title, detail, time, state]) => <div className={`timeline-item ${state}`} key={title}><div className="timeline-marker">{state === "done" ? <Check size={11} /> : state === "alert" ? <AlertTriangle size={11} /> : state === "ai" ? <Sparkles size={11} /> : <Clock3 size={11} />}</div><div className="timeline-text"><strong>{title}</strong><span>{detail}</span></div><time>{time}</time></div>)}
          </div>
        </section>
        <section className="recommendation-card">
          <div className="recommendation-heading"><div className="recommendation-icon"><ArrowUpRight size={18} /></div><div><span>RECOMMENDED NEXT STEP</span><small>Evidence-first recommendation</small></div></div>
          <p>Request a detailed settlement breakdown from the payment provider and compare it against the bank credit.</p>
          <div className="recommendation-note"><ShieldCheck size={15} /> No cause can be confirmed without provider evidence.</div>
          <div className="recommendation-actions"><button className="btn btn-primary" onClick={() => { setCreatedCase(true); actionToast("Demo case CASE-0042 is ready in Case Management."); }}><Plus size={15} />{createdCase ? "Case Created" : "Create Case"}</button><button className="btn btn-outline" onClick={() => setComplaintOpen(true)}><FileText size={15} />Draft Provider Complaint</button><button className="text-button" onClick={() => { setShowEvidence(true); document.getElementById("evidence-files")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}>View Evidence <ChevronRight size={14} /></button></div>
        </section>
      </div>
      <section className="panel attachments-panel" id="evidence-files">
        <SectionTitle title="Evidence on file" note="Demo placeholders · No provider files connected" action={<span className="attachment-count">2 items</span>} />
        <div className="attachments">
          <div className="attachment-item"><div className="file-icon"><FileText size={17} /></div><div><strong>settlement_summary_demo.pdf</strong><span>Settlement summary · Demo placeholder · 148 KB</span></div><span className="file-label">DEMO FILE</span><button className="icon-btn" aria-label="View demo settlement evidence" onClick={() => actionToast("This is a visual placeholder; no real evidence file is attached.")}><ChevronRight size={16} /></button></div>
          <div className="attachment-item"><div className="file-icon bank-file"><FileText size={17} /></div><div><strong>bank_credit_record_demo.csv</strong><span>Bank credit record · Demo placeholder · 12 KB</span></div><span className="file-label">DEMO FILE</span><button className="icon-btn" aria-label="View demo bank evidence" onClick={() => actionToast("This is a visual placeholder; no real evidence file is attached.")}><ChevronRight size={16} /></button></div>
        </div>
        {showEvidence && <div className="evidence-disclosure"><Check size={14} /> These visual placeholders do not contain real bank or provider records.<button onClick={() => setShowEvidence(false)} aria-label="Dismiss evidence notice"><X size={14} /></button></div>}
      </section>
      <ComplaintModal open={complaintOpen} onClose={() => setComplaintOpen(false)} draft={draft} editing={editing} setEditing={setEditing} copied={draftCopied} onCopy={copyDraft} />
      {toast && <Toast message={toast} />}
    </div>
  );
}

function EvidenceCard({ variant, icon, label, sublabel, items }: { variant: string; icon: ReactNode; label: string; sublabel: string; items: string[] }) {
  return <div className={`evidence-card ${variant}`}><div className="evidence-head"><span className="evidence-icon">{icon}</span><div><strong>{label}</strong><small>{sublabel}</small></div></div><ul>{items.map((item) => <li key={item}><span />{item}</li>)}</ul>{variant === "possible" && <div className="possibility-note"><CircleHelp size={13} /> Hypotheses, not findings</div>}</div>;
}

function ComplaintModal({ open, onClose, draft, editing, setEditing, copied, onCopy }: { open: boolean; onClose: () => void; draft: string; editing: boolean; setEditing: (value: boolean) => void; copied: boolean; onCopy: (text: string) => void }) {
  const [text, setText] = useState(draft);
  if (!open) return null;
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="modal complaint-modal"><div className="modal-heading"><div><div className="eyebrow">LOCAL DEMO DRAFT</div><h2>Provider complaint draft</h2><p>Review and edit a request for supporting evidence.</p></div><button className="icon-btn" onClick={onClose} aria-label="Close modal"><X size={19} /></button></div><div className="complaint-warning"><ShieldCheck size={16} /><span>This draft is not submitted. No provider connection is active.</span></div>{editing ? <textarea className="draft-editor" value={text} onChange={(event) => setText(event.target.value)} aria-label="Edit provider complaint draft" /> : <pre className="draft-preview">{text}</pre>}<div className="modal-actions"><button className="btn btn-outline" onClick={() => setEditing(!editing)}><FileText size={15} />{editing ? "Done Editing" : "Edit Draft"}</button><button className="btn btn-primary" onClick={() => onCopy(text)}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copied" : "Copy Draft"}</button></div><div className="draft-footer">Use this text in your own provider channel. This prototype does not submit complaints.</div></div></div>;
}

function CasesPage() {
  const [cases, setCases] = useState(initialCases);
  const [selected, setSelected] = useState<DemoCase | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");
  const [newMerchant, setNewMerchant] = useState("");
  const [newIssue, setNewIssue] = useState("Settlement discrepancy");
  const [newAmount, setNewAmount] = useState("");
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };
  const filtered = cases.filter((item) => `${item.id} ${item.merchant} ${item.issue} ${item.status}`.toLowerCase().includes(search.toLowerCase()));
  const updateCase = (id: string, updates: Partial<DemoCase>) => {
    setCases((items) => items.map((item) => item.id === id ? { ...item, ...updates } : item));
    setSelected((item) => item?.id === id ? { ...item, ...updates } : item);
  };
  const createCase = (event: FormEvent) => {
    event.preventDefault();
    const item: DemoCase = { id: `CASE-00${42 + cases.length - 3}`, merchant: newMerchant || "UrbanKart Retail", issue: newIssue, amount: Number(newAmount) || 494, priority: "Medium", status: "Open", created: "18 Dec 2026", notes: ["Case created locally for this demo."] };
    setCases((items) => [item, ...items]);
    setCreateOpen(false);
    setNewMerchant(""); setNewAmount("");
    notify("Demo case created locally.");
  };
  const counts = [
    { label: "Total cases", value: 12, note: "Across demo workspace", icon: BriefcaseBusiness, color: "blue" },
    { label: "Open cases", value: 5, note: "Need next action", icon: AlertTriangle, color: "amber" },
    { label: "Under review", value: 4, note: "Currently being reviewed", icon: FileSearch, color: "teal" },
    { label: "Resolved", value: 3, note: "Marked complete", icon: Check, color: "green" },
  ];
  return <div className="page cases-page">
    <PageHeading eyebrow="OPERATIONS  /  CASE WORKSPACE" title="Case Management" description="Keep payment exceptions organised and moving toward a resolution." right={<button className="btn btn-primary" onClick={() => setCreateOpen(true)}><Plus size={16} />Create new case</button>} />
    <div className="demo-strip"><ShieldCheck size={15} /><span>All case records and activity below are fictional demo data.</span><span className="demo-strip-tag">DEMO DATA</span></div>
    <div className="case-kpis">{counts.map(({ label, value, note, icon: Icon, color }) => <div className="kpi-card" key={label}><div className={`kpi-icon ${color}`}><Icon size={17} /></div><div className="kpi-label">{label}</div><strong>{value}</strong><small>{note}</small></div>)}</div>
    <section className="panel cases-table-panel"><div className="table-heading"><SectionTitle title="All cases" note={`${cases.length} visible · Demo records`} /><div className="table-tools"><label className="table-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search cases" /></label><button className="filter-btn"><span className="filter-dot" /> All statuses <ChevronDown size={14} /></button></div></div>
      <div className="table-scroll"><table className="cases-table"><thead><tr><th>CASE ID</th><th>MERCHANT</th><th>ISSUE TYPE</th><th>AMOUNT</th><th>PRIORITY</th><th>STATUS</th><th>CREATED</th><th /></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td><button className="case-id" onClick={() => setSelected(item)}>{item.id}</button></td><td><div className="merchant-cell"><span className={`merchant-avatar ${item.merchant.startsWith("U") ? "urban" : ""}`}>{item.merchant.slice(0, 1)}</span><strong>{item.merchant}</strong></div></td><td>{item.issue}</td><td className="amount-cell">{money(item.amount)}</td><td><PriorityBadge priority={item.priority} /></td><td><StatusBadge status={item.status} /></td><td className="date-cell">{item.created}</td><td><button className="row-action" aria-label={`Open ${item.id}`} onClick={() => setSelected(item)}><ChevronRight size={17} /></button></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-search">No cases match that search.</div>}</div>
      <div className="table-footer"><span>Showing <strong>{filtered.length === 0 ? 0 : 1}–{filtered.length}</strong> of <strong>{cases.length}</strong> local demo cases</span><div><button className="page-nav" disabled><ChevronLeft size={15} /></button><button className="page-number">1</button><button className="page-nav" disabled><ChevronRight size={15} /></button></div></div>
    </section>
    <div className="case-side-note"><ShieldCheck size={15} /><span>Case statuses, notes and priorities are saved only in this page session. No real cases are submitted or synchronised.</span></div>
    {selected && <CaseDetail item={selected} onClose={() => setSelected(null)} onUpdate={updateCase} onNote={(note) => updateCase(selected.id, { notes: [...selected.notes, note] })} />}
    {createOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false); }}><form className="modal create-modal" onSubmit={createCase}><div className="modal-heading"><div><div className="eyebrow">LOCAL CASE WORKSPACE</div><h2>Create a demo case</h2><p>New cases are kept in this browser session only.</p></div><button type="button" className="icon-btn" onClick={() => setCreateOpen(false)} aria-label="Close"><X size={18} /></button></div><label className="field-label">Merchant<input value={newMerchant} onChange={(event) => setNewMerchant(event.target.value)} placeholder="e.g. UrbanKart Retail" /></label><label className="field-label">Issue type<select value={newIssue} onChange={(event) => setNewIssue(event.target.value)}><option>Settlement discrepancy</option><option>Refund mismatch</option><option>Delayed settlement</option><option>Fee discrepancy</option></select></label><label className="field-label">Amount involved<input type="number" min="0" value={newAmount} onChange={(event) => setNewAmount(event.target.value)} placeholder="494" /></label><div className="modal-actions"><button type="button" className="btn btn-outline" onClick={() => setCreateOpen(false)}>Cancel</button><button className="btn btn-primary" type="submit"><Plus size={15} />Create demo case</button></div></form></div>}
    {toast && <Toast message={toast} />}
  </div>;
}

function PriorityBadge({ priority }: { priority: Priority }) { return <span className={`priority-badge ${priority.toLowerCase()}`}><span />{priority}</span>; }
function StatusBadge({ status }: { status: CaseStatus }) { return <span className={`status-badge ${status.toLowerCase().replace(" ", "-")}`}><span />{status}</span>; }

function CaseDetail({ item, onClose, onUpdate, onNote }: { item: DemoCase; onClose: () => void; onUpdate: (id: string, updates: Partial<DemoCase>) => void; onNote: (note: string) => void }) {
  const [note, setNote] = useState("");
  const addNote = (event: FormEvent) => { event.preventDefault(); if (!note.trim()) return; onNote(note.trim()); setNote(""); };
  return <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><aside className="case-drawer"><div className="drawer-top"><div><span className="drawer-id">{item.id}</span><span className="drawer-demo">DEMO CASE</span></div><button className="icon-btn" onClick={onClose} aria-label="Close case details"><X size={18} /></button></div><h2>{item.issue}</h2><p className="drawer-merchant">{item.merchant} <span>·</span> Created {item.created}</p><div className="drawer-controls"><label>Priority<select value={item.priority} onChange={(event) => onUpdate(item.id, { priority: event.target.value as Priority })}><option>High</option><option>Medium</option><option>Low</option></select></label><label>Status<select value={item.status} onChange={(event) => onUpdate(item.id, { status: event.target.value as CaseStatus })}><option>Open</option><option>Under Review</option><option>Resolved</option></select></label></div><div className="drawer-section"><h3>Case overview</h3><div className="drawer-overview"><div><small>AMOUNT INVOLVED</small><strong>{money(item.amount)}</strong></div><div><small>ASSIGNED TO</small><strong><span className="assigned-avatar">AS</span> Aditi Shah</strong></div></div></div><div className="drawer-section"><h3>Financial summary</h3><div className="financial-list"><span>Expected settlement <b>{item.id === "CASE-0042" ? "₹11,114" : "—"}</b></span><span>Amount received <b>{item.id === "CASE-0042" ? "₹10,620" : "—"}</b></span><span className="financial-diff">Difference to investigate <b>{money(item.amount)}</b></span></div></div><div className="drawer-section"><div className="drawer-section-title"><h3>Investigation notes</h3><span>{item.notes.length} notes</span></div><div className="notes-list">{item.notes.map((content, index) => <div className="note-entry" key={`${content}-${index}`}><div className="note-avatar">AS</div><div><strong>Aditi Shah <small>· Demo note</small></strong><p>{content}</p></div></div>)}</div><form className="add-note" onSubmit={addNote}><textarea placeholder="Add an internal note..." value={note} onChange={(event) => setNote(event.target.value)} /><button className="btn btn-outline" type="submit"><Plus size={14} />Add note</button></form></div><div className="drawer-section"><h3>Evidence attachments</h3><div className="drawer-file"><FileText size={16} /><span><strong>settlement_record_demo.pdf</strong><small>Demo placeholder · 148 KB</small></span><span className="file-label">DEMO</span></div><div className="drawer-file"><FileText size={16} /><span><strong>bank_credit_demo.csv</strong><small>Demo placeholder · 12 KB</small></span><span className="file-label">DEMO</span></div></div><div className="drawer-section"><h3>Activity timeline</h3><div className="activity-entry"><span className="activity-marker"><Check size={10} /></span><div><strong>Case opened</strong><small>Demo case created · {item.created}</small></div></div><div className="activity-entry"><span className="activity-marker muted"><Clock3 size={10} /></span><div><strong>Supporting evidence pending</strong><small>Awaiting provider-level settlement details</small></div></div></div><div className="drawer-disclaimer"><ShieldCheck size={14} /> All case details shown are fictional demo data.</div></aside></div>;
}

type ChatMessage = { role: "assistant" | "user"; text: string };
const welcomeMessage: ChatMessage = { role: "assistant", text: "Hi, I’m your SettleSense demo assistant. I can help explain the figures shown in your workspace and suggest what evidence may help next. My responses are simulated and are not financial verification." };
const suggestedPrompts = ["Why is my settlement short by ₹494?", "Explain my settlement breakdown.", "Draft a complaint to my payment provider.", "Which transactions need investigation?", "Summarise my outstanding cases."];
function getAssistantResponse(message: string) {
  const value = message.toLowerCase();
  if (value.includes("494") || value.includes("short") || value.includes("10,620") || value.includes("difference")) return "Your demonstration records show an expected settlement of ₹11,114 and a bank credit of ₹10,620. This leaves an unexplained difference of ₹494. The available information does not establish the cause. A detailed provider settlement statement would help investigate the difference.";
  if (value.includes("breakdown") || value.includes("explain")) return "The demo figures show gross sales of ₹11,800, provider fees of ₹236 and a refund of ₹450, resulting in an expected net settlement of ₹11,114. A bank credit of ₹10,620 is also shown. The remaining ₹494 is unexplained in the available demo records; no cause is confirmed.";
  if (value.includes("complaint") || value.includes("draft")) return "I can prepare a draft requesting a detailed settlement breakdown for reference INV-2026-0042. It would include the expected amount (₹11,114), the bank credit shown (₹10,620), and the unexplained difference (₹494). This prototype cannot submit it to a provider.";
  if (value.includes("transaction") || value.includes("investigation")) return "The UrbanKart Retail demonstration case INV-2026-0042 is marked Investigation Required because the shown bank credit is ₹494 below the expected settlement. Provider-level settlement evidence and the bank narration are still unknown.";
  if (value.includes("case") || value.includes("outstanding")) return "The demo case dashboard shows 5 open cases and 4 under review (fictional workspace totals). CASE-0042 for UrbanKart Retail concerns an unexplained ₹494 settlement difference and is currently Open.";
  return "I can help explain the figures in this demo. The available records are fictional and don’t establish why any payment difference occurred. Try asking about the ₹494 discrepancy, settlement breakdown, or a provider complaint draft.";
}

function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage, { role: "user", text: "Why did I receive ₹10,620 instead of ₹11,114?" }, { role: "assistant", text: "Your demonstration records show an expected settlement of ₹11,114 and a bank credit of ₹10,620. This leaves an unexplained difference of ₹494. The available information does not establish the cause. A detailed provider settlement statement would help investigate the difference." }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const replyTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
  }, []);
  const clearConversation = () => {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    replyTimer.current = null;
    setTyping(false);
    setMessages([welcomeMessage]);
  };
  const send = (text: string) => {
    if (!text.trim() || typing) return;
    setMessages((items) => [...items, { role: "user", text: text.trim() }]);
    setInput("");
    setTyping(true);
    replyTimer.current = window.setTimeout(() => {
      setMessages((items) => [...items, { role: "assistant", text: getAssistantResponse(text) }]);
      setTyping(false);
      replyTimer.current = null;
    }, 650);
  };
  return <div className="page assistant-page"><PageHeading eyebrow="SETTLESENSE COPILOT  /  DEMO MODE" title="AI Assistant" description="Ask questions about your settlement records and next steps." right={<button className="btn btn-outline clear-chat" onClick={clearConversation}><Activity size={15} />Clear conversation</button>} />
    <div className="assistant-layout"><aside className="assistant-context"><div className="context-card"><div className="context-header"><div className="context-icon"><FileSearch size={17} /></div><div><strong>Investigation context</strong><small>Available demo records</small></div><span className="live-context"><i /> ACTIVE</span></div><div className="context-merchant"><span className="merchant-avatar urban">U</span><div><strong>UrbanKart Retail</strong><small>INV-2026-0042</small></div></div><div className="context-metrics"><div><span>Expected</span><strong>₹11,114</strong></div><div><span>Bank credit</span><strong>₹10,620</strong></div><div className="context-difference"><span>Unexplained</span><strong>₹494</strong></div></div><div className="context-warning"><AlertTriangle size={14} /> Cause is not established by available records.</div></div><div className="prompt-card"><div className="prompt-heading"><Sparkles size={15} /><strong>Suggested prompts</strong></div><span className="prompt-hint">Try asking</span>{suggestedPrompts.map((prompt) => <button key={prompt} onClick={() => send(prompt)}>{prompt}<ChevronRight size={14} /></button>)}</div><div className="ai-disclaimer"><ShieldCheck size={15} /><span>Simulated AI responses. No external AI or provider connections.</span></div></aside>
      <section className="chat-panel"><div className="chat-top"><div className="chat-agent-icon"><Bot size={19} /></div><div><strong>SettleSense Assistant</strong><span><i /> Demo assistant · Ready</span></div><span className="simulated-pill"><Sparkles size={12} /> SIMULATED AI</span></div><div className="chat-messages">{messages.map((message, index) => <div className={`message-row ${message.role}`} key={`${index}-${message.text.slice(0, 10)}`}>{message.role === "assistant" && <div className="message-avatar"><Sparkles size={13} /></div>}<div className="message-content"><span className="message-sender">{message.role === "assistant" ? "SettleSense AI" : "You"} <small>{message.role === "assistant" ? "· Demo response" : ""}</small></span><div className="message-bubble">{message.text}</div>{message.role === "assistant" && index > 0 && <span className="message-feedback"><ShieldCheck size={12} /> Evidence-aware response</span>}</div>{message.role === "user" && <div className="user-message-avatar">UK</div>}</div>)}{typing && <div className="message-row assistant"><div className="message-avatar"><Sparkles size={13} /></div><div className="typing-indicator"><i /><i /><i /></div></div>}</div><form className="chat-input-area" onSubmit={(event) => { event.preventDefault(); send(input); }}><div className="chat-input-wrap"><textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(input); } }} placeholder="Ask about your payments or settlement..." rows={1} /><button type="submit" className="send-btn" disabled={!input.trim() || typing} aria-label="Send message"><Send size={16} /></button></div><div className="input-foot"><span><ShieldCheck size={12} /> Demo information only · Not financial advice</span><span>Press <kbd>Enter</kbd> to send</span></div></form></section></div>
  </div>;
}

function Toast({ message }: { message: string }) { return <div className="toast"><Check size={16} />{message}</div>; }

export default App;
