import { useState } from "react";

const TABS = ["Controllers", "Founders", "Bookkeepers", "Accountants"];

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
            <div className="persona-item">
              <span className="n">01</span>
              <div>
                <h4>Close the month without chasing PDFs</h4>
                <p>Statements arrive in an inbox Lumio watches. By Monday, every line is typed, categorized, and waiting for your review.</p>
              </div>
            </div>
            <div className="persona-item">
              <span className="n">02</span>
              <div>
                <h4>Audit trail that explains itself</h4>
                <p>Every rule, every override, every human touch is logged with a diff. Hand your auditor a read-only link; go home early.</p>
              </div>
            </div>
            <div className="persona-item">
              <span className="n">03</span>
              <div>
                <h4>Multi-entity, multi-currency, no spreadsheets</h4>
                <p>Consolidate up to the parent with live FX, intercompany eliminations, and a single source of truth for every subsidiary.</p>
              </div>
            </div>
            <div className="persona-item">
              <span className="n">04</span>
              <div>
                <h4>Roll-forwards that stay rolled</h4>
                <p>Balance sheet tie-outs update as transactions land. No more month-end reconstructions from a frozen trial balance.</p>
              </div>
            </div>
          </div>

          <div className="persona-art">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)" }}>
                CLOSE CHECKLIST · MARCH 2026
              </div>
              <span className="badge ok">● on track</span>
            </div>
            <div className="mini">
              <div className="row"><span>Parent · Lumio Inc (USD)</span><span style={{ color: "var(--g-700)" }}>98.7% matched</span></div>
              <div className="bar"><i style={{ width: "98%" }}></i></div>
              <div className="row"><span>Subsidiary · Lumio EU (EUR)</span><span style={{ color: "var(--g-700)" }}>94.2% matched</span></div>
              <div className="bar"><i style={{ width: "94%" }}></i></div>
              <div className="row"><span>Subsidiary · Lumio UK (GBP)</span><span style={{ color: "var(--g-400)" }}>88.0% matched</span></div>
              <div className="bar"><i style={{ width: "88%" }}></i></div>
            </div>
            <div className="receipt">
              <div className="r"><span>Intercompany · EU → Parent</span><span>€ 48,200</span></div>
              <div className="r"><span>Elimination</span><span>− €48,200</span></div>
              <div className="r"><span>FX · translation adj.</span><span>+ $ 312</span></div>
              <div className="r total"><span>Consolidated</span><span>✓ balanced</span></div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span className="tag">3-entity</span>
              <span className="tag">USD · EUR · GBP</span>
              <span className="tag">IFRS</span>
              <span className="tag">audit-ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
