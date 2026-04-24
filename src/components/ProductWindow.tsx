export default function ProductWindow() {
  return (
    <div className="product">
      <div className="product-bar">
        <div className="tl">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="url">app.lumio.finance / dashboard / march</div>
        <div style={{ width: 52 }}></div>
      </div>
      <div className="product-body">
        <aside className="side">
          <div className="side-title">Workspace</div>
          <div className="side-item"><span className="ico"></span> Overview</div>
          <div className="side-item active"><span className="ico"></span> Transactions</div>
          <div className="side-item"><span className="ico"></span> Reconciliation</div>
          <div className="side-item"><span className="ico"></span> Statements</div>
          <div className="side-item"><span className="ico"></span> Rules</div>
          <div className="side-item"><span className="ico"></span> Reports</div>
          <div className="side-title" style={{ marginTop: 18 }}>Accounts</div>
          <div className="side-item"><span className="ico"></span> Operating · USD</div>
          <div className="side-item"><span className="ico"></span> Payroll · USD</div>
          <div className="side-item"><span className="ico"></span> FX Reserve · EUR</div>
        </aside>
        <div className="main">
          <div className="main-top">
            <h4>March — Transactions</h4>
            <div className="search">⌘K · search transactions, rules, merchants…</div>
          </div>

          <div className="kpis">
            <div className="kpi"><div className="k">Net cash flow</div><div className="v">+$128,402</div><div className="d up">↑ 12.4% vs Feb</div></div>
            <div className="kpi"><div className="k">Matched</div><div className="v">98.7%</div><div className="d up">↑ 3.1 pts</div></div>
            <div className="kpi"><div className="k">Unreviewed</div><div className="v">14</div><div className="d dn">↓ 62 this week</div></div>
            <div className="kpi"><div className="k">Close est.</div><div className="v">2.1 days</div><div className="d up">▲ on track</div></div>
          </div>

          <div className="chart">
            <div className="chart-head">
              <div>
                <div className="t">Cash position — rolling 30 days</div>
              </div>
              <div className="s">USD · operating + reserve</div>
            </div>
            <svg viewBox="0 0 600 170" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gg" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#3e9c35" stopOpacity=".35" />
                  <stop offset="100%" stopColor="#3e9c35" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="#e3e4dc" strokeWidth="1">
                <line x1="0" y1="40" x2="600" y2="40" />
                <line x1="0" y1="85" x2="600" y2="85" />
                <line x1="0" y1="130" x2="600" y2="130" />
              </g>
              <path
                d="M0,120 C60,110 100,90 150,95 C210,100 240,70 300,60 C360,50 400,80 450,65 C500,50 550,40 600,30 L600,170 L0,170 Z"
                fill="url(#gg)"
              />
              <path
                d="M0,120 C60,110 100,90 150,95 C210,100 240,70 300,60 C360,50 400,80 450,65 C500,50 550,40 600,30"
                fill="none"
                stroke="#157811"
                strokeWidth="2"
              />
              <circle cx="450" cy="65" r="4" fill="#036704" />
              <circle cx="450" cy="65" r="9" fill="#036704" fillOpacity=".15" />
            </svg>
          </div>

          <div className="table">
            <div className="trow thead">
              <span>Merchant</span>
              <span>Category</span>
              <span>Status</span>
              <span style={{ textAlign: "right" }}>Amount</span>
            </div>
            <div className="trow">
              <span>Stripe payout · ref 8892</span>
              <span><span className="tag">revenue</span></span>
              <span><span className="badge ok">● reconciled</span></span>
              <span className="amt" style={{ textAlign: "right", color: "var(--g-700)" }}>+$42,180.00</span>
            </div>
            <div className="trow">
              <span>AWS us-east-1</span>
              <span><span className="tag">infra</span></span>
              <span><span className="badge ok">● auto-matched</span></span>
              <span className="amt" style={{ textAlign: "right" }}>−$8,942.17</span>
            </div>
            <div className="trow">
              <span>Gusto — payroll run 03/15</span>
              <span><span className="tag">payroll</span></span>
              <span><span className="badge ok">● split · 12 rows</span></span>
              <span className="amt" style={{ textAlign: "right" }}>−$86,204.44</span>
            </div>
            <div className="trow">
              <span>Wire — Acme GmbH</span>
              <span><span className="tag">revenue</span></span>
              <span><span className="badge warn">● review FX</span></span>
              <span className="amt" style={{ textAlign: "right", color: "var(--g-700)" }}>+€12,000.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
