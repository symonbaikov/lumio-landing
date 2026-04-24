export default function SplitAnalyze() {
  return (
    <section
      style={{
        background: "var(--paper-2)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="wrap">
        <div className="split rev">
          <div className="copy">
            <span className="eyebrow">02 · Analyze</span>
            <h2>
              Ask your ledger <em>a question.</em> Get a chart.
            </h2>
            <p className="lead">
              Lumio's analysis layer sits on top of the reconciled ledger — not
              a BI dashboard bolted on. Ask in plain English; get a chart backed
              by transactions you can drill into.
            </p>
            <ul
              style={{
                padding: 0,
                listStyle: "none",
                display: "grid",
                gap: 10,
                margin: "4px 0 0",
                fontSize: 15,
                color: "var(--ink-2)",
              }}
            >
              <li>— Cohort P&amp;L by department, project, or customer</li>
              <li>— Burn &amp; runway that update as transactions land</li>
              <li>— Anomaly alerts with transaction-level context</li>
              <li>— Export to Looker, Metabase, or your warehouse</li>
            </ul>
            <div>
              <a className="btn btn-ghost" href="#">See analysis examples →</a>
            </div>
          </div>

          <div className="art">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>Burn by department</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)" }}>
                  Q1 2026 · monthly
                </div>
              </div>
              <span className="tag">drill-in</span>
            </div>
            <svg viewBox="0 0 560 220" style={{ width: "100%", height: 220 }}>
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#6b7669">
                <text x="0" y="20">$200k</text>
                <text x="0" y="110">$100k</text>
                <text x="0" y="200">$0</text>
              </g>
              <g stroke="#e3e4dc" strokeWidth="1">
                <line x1="42" y1="15" x2="560" y2="15" />
                <line x1="42" y1="105" x2="560" y2="105" />
                <line x1="42" y1="195" x2="560" y2="195" />
              </g>
              <g>
                <rect x="80" y="80" width="50" height="115" fill="#084f09" />
                <rect x="80" y="50" width="50" height="30" fill="#157811" />
                <rect x="80" y="35" width="50" height="15" fill="#3e9c35" />
                <rect x="80" y="25" width="50" height="10" fill="#aed8a5" />

                <rect x="160" y="70" width="50" height="125" fill="#084f09" />
                <rect x="160" y="38" width="50" height="32" fill="#157811" />
                <rect x="160" y="22" width="50" height="16" fill="#3e9c35" />
                <rect x="160" y="10" width="50" height="12" fill="#aed8a5" />

                <rect x="240" y="90" width="50" height="105" fill="#084f09" />
                <rect x="240" y="60" width="50" height="30" fill="#157811" />
                <rect x="240" y="42" width="50" height="18" fill="#3e9c35" />
                <rect x="240" y="30" width="50" height="12" fill="#aed8a5" />

                <rect x="320" y="95" width="50" height="100" fill="#084f09" fillOpacity=".35" stroke="#084f09" strokeDasharray="3 2" />
                <rect x="400" y="100" width="50" height="95" fill="#084f09" fillOpacity=".35" stroke="#084f09" strokeDasharray="3 2" />
                <rect x="480" y="105" width="50" height="90" fill="#084f09" fillOpacity=".35" stroke="#084f09" strokeDasharray="3 2" />
              </g>
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#6b7669" textAnchor="middle">
                <text x="105" y="212">jan</text>
                <text x="185" y="212">feb</text>
                <text x="265" y="212">mar</text>
                <text x="345" y="212">apr*</text>
                <text x="425" y="212">may*</text>
                <text x="505" y="212">jun*</text>
              </g>
            </svg>
            <div
              style={{
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                marginTop: 10,
                fontSize: 12,
                color: "var(--ink-2)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, background: "#084f09", borderRadius: 2 }}></span> Payroll
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, background: "#157811", borderRadius: 2 }}></span> Infra
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, background: "#3e9c35", borderRadius: 2 }}></span> Marketing
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, background: "#aed8a5", borderRadius: 2 }}></span> Other
              </span>
              <span style={{ marginLeft: "auto", fontFamily: "var(--mono)", color: "var(--muted)" }}>
                * forecast
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
