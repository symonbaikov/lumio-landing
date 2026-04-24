export default function Features() {
  return (
    <section id="features">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">What Lumio does</span>
          <h2>
            Everything your finance stack <em>should already do</em> — in one
            workspace.
          </h2>
          <p className="lead">
            From raw statement PDFs to signed-off monthly close, Lumio handles
            the tedious parts so humans can focus on the judgment calls.
          </p>
        </div>

        <div className="feat-grid">
          <article className="card c-wide">
            <span className="eyebrow">Ingestion</span>
            <h3>Drop a statement. Keep working.</h3>
            <p>
              PDF, CSV, XLSX, images — Lumio uses OCR to parse bank statements
              and turns them into clean, typed transactions in seconds.
            </p>
            <div className="mini">
              <div className="row"><span>kaspi_mar26.pdf</span><span style={{ color: "var(--g-700)" }}>parsed · 412 tx</span></div>
              <div className="bar"><i style={{ width: "100%" }}></i></div>
              <div className="row"><span>bereke_q1.csv</span><span style={{ color: "var(--g-700)" }}>parsed · 1,118 tx</span></div>
              <div className="bar"><i style={{ width: "100%" }}></i></div>
              <div className="row"><span>statement_scan.jpg</span><span>parsing…</span></div>
              <div className="bar"><i style={{ width: "68%" }}></i></div>
            </div>
          </article>

          <article className="card c-third">
            <span className="eyebrow">Categorize</span>
            <h3>Rules that learn from your ledger.</h3>
            <p>Train once per merchant. Lumio applies the same split across every account, forever.</p>
            <div className="tags">
              <span className="tag">payroll</span>
              <span className="tag">infra · aws</span>
              <span className="tag">cogs · shipping</span>
              <span className="tag">marketing</span>
              <span className="tag">r&amp;d</span>
            </div>
          </article>

          <article className="card c-third">
            <span className="eyebrow">Reconcile</span>
            <h3>Matches you can trust.</h3>
            <p>Three-way matching across bank, ledger, and invoices. Every unmatched line has a reason.</p>
            <div className="receipt">
              <div className="r"><span>Invoice #INV-4410</span><span>$12,480.00</span></div>
              <div className="r"><span>Wire · Acme GmbH</span><span>€12,000.00</span></div>
              <div className="r"><span>FX spread</span><span>$ 38.22</span></div>
              <div className="r total"><span>Matched</span><span>✓ 100%</span></div>
            </div>
          </article>

          <article className="card c-half">
            <span className="eyebrow">Close</span>
            <h3>Monthly close in an afternoon.</h3>
            <p>A guided checklist, owner per task, and a signed audit trail — so sign-off is a formality, not a fire drill.</p>
            <div className="mini">
              <div className="row"><span>01 · Import statements</span><span style={{ color: "var(--g-700)" }}>✓ done</span></div>
              <div className="row"><span>02 · Categorize outliers</span><span style={{ color: "var(--g-700)" }}>✓ done</span></div>
              <div className="row"><span>03 · Accruals &amp; prepaids</span><span style={{ color: "var(--g-400)" }}>3 of 5</span></div>
              <div className="row"><span>04 · Controller review</span><span style={{ color: "var(--muted)" }}>pending</span></div>
              <div className="row"><span>05 · Sign-off</span><span style={{ color: "var(--muted)" }}>pending</span></div>
            </div>
          </article>

          <article className="card c-half">
            <span className="eyebrow">Report</span>
            <h3>Investor-ready numbers on tap.</h3>
            <p>P&amp;L, cash flow, burn, runway — rebuilt live from your reconciled ledger. Export to CSV, PDF, or pipe into your BI tool.</p>
            <div className="kpis" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className="kpi"><div className="k">Burn</div><div className="v">$184k</div></div>
              <div className="kpi"><div className="k">Runway</div><div className="v">19 mo</div></div>
              <div className="kpi"><div className="k">GM</div><div className="v">74%</div></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
