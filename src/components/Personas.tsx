import { useState } from "react";

const TABS = ["Controllers", "Founders", "Bookkeepers", "Accountants"];

type PersonaItem = { h: string; p: string };

const CONTENT: PersonaItem[][] = [
  // Controllers
  [
    { h: "Close the month without chasing PDFs", p: "Export statements from your bank, drop them into Lumio. By Monday, every line is typed, categorized, and waiting for your review." },
    { h: "Audit trail that explains itself", p: "Every rule, every override, every human touch is logged with a diff. Hand your auditor a read-only link; go home early." },
    { h: "Multi-entity, no spreadsheets", p: "Consolidate across entities with a single source of truth. No more reconstructions from a frozen trial balance." },
    { h: "Deduplication you can trust", p: "Lumio detects and merges duplicate transactions automatically, so your ledger stays clean without manual triage." },
  ],
  // Founders
  [
    { h: "Know your burn and runway at a glance", p: "P&L, cash flow, burn, runway — rebuilt live from your reconciled transactions. No waiting for the accountant to send a spreadsheet." },
    { h: "Self-host in one command", p: "Clone the repo, run make quick-dev, and you're live. Your financial data stays on your own infrastructure, always." },
    { h: "No vendor lock-in, ever", p: "MIT-licensed and free forever. If you stop using Lumio, your data is yours — export it and walk away." },
    { h: "AI-powered categorization", p: "Train once per merchant. Lumio applies the same split across every account, forever — powered by built-in AI categorization." },
  ],
  // Bookkeepers
  [
    { h: "Handle multiple clients in one workspace", p: "Multi-tenant workspaces with role-based access. Each client's data is fully isolated; you switch between them in seconds." },
    { h: "Receive receipts automatically", p: "Sync receipts directly from Gmail. Lumio matches them to transactions without you lifting a finger." },
    { h: "Google Drive & Dropbox support", p: "Pull statements straight from Drive or Dropbox. No manual downloads, no inbox chaos." },
    { h: "Granular roles for every team", p: "Viewer, approver, poster, admin — assign exactly the right level of access to every person on every client account." },
  ],
  // Accountants
  [
    { h: "Balance sheet workflows built in", p: "Accounts payable, balance sheet tie-outs, and roll-forwards — Lumio keeps them current as transactions land." },
    { h: "Telegram bot for scheduled reports", p: "Schedule P&L, burn, and cash flow reports to be delivered via Telegram on whatever cadence you set." },
    { h: "OCR for scanned statements", p: "Got a scanned PDF or a photo of a statement? Tesseract-powered OCR parses it into clean, typed transactions." },
    { h: "Open source — read every line", p: "The entire codebase is on GitHub under MIT. No black-box reconciliation engine, no surprises in the numbers." },
  ],
];

export default function Personas() {
  const [active, setActive] = useState(0);

  return (
    <section className="personas" id="workflows">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Built for the whole finance team</span>
          <h2>
            One tool. Four <em>very different</em> jobs to be done.
          </h2>
        </div>

        <div className="tabs" role="tablist">
          {TABS.map((t, i) => (
            <button
              key={t}
              className={`tab${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="persona-grid">
          <div className="persona-list">
            {CONTENT[active].map((item, i) => (
              <div className="persona-item" key={i}>
                <span className="n">0{i + 1}</span>
                <div>
                  <h4>{item.h}</h4>
                  <p>{item.p}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="persona-art">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)" }}>
                CLOSE CHECKLIST · MARCH 2026
              </div>
              <span className="badge ok">● on track</span>
            </div>
            <div className="mini">
              <div className="row"><span>Kaspi · operating (KZT)</span><span style={{ color: "var(--g-700)" }}>98.7% matched</span></div>
              <div className="bar"><i style={{ width: "98%" }}></i></div>
              <div className="row"><span>Bereke · reserve (KZT)</span><span style={{ color: "var(--g-700)" }}>94.2% matched</span></div>
              <div className="bar"><i style={{ width: "94%" }}></i></div>
              <div className="row"><span>USD account</span><span style={{ color: "var(--g-400)" }}>88.0% matched</span></div>
              <div className="bar"><i style={{ width: "88%" }}></i></div>
            </div>
            <div className="receipt">
              <div className="r"><span>Inbound transfer</span><span>₸ 1,200,000</span></div>
              <div className="r"><span>Dedup check</span><span>0 duplicates</span></div>
              <div className="r"><span>AI categorization</span><span>✓ applied</span></div>
              <div className="r total"><span>Consolidated</span><span>✓ balanced</span></div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span className="tag">multi-entity</span>
              <span className="tag">KZT · USD</span>
              <span className="tag">MIT</span>
              <span className="tag">audit-ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
