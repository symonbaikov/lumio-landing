export default function SplitCollab() {
  return (
    <section>
      <div className="wrap">
        <div className="split">
          <div className="copy">
            <span className="eyebrow">03 · Collaborate</span>
            <h2>
              Close <em>together</em>, not in 27 Slack threads.
            </h2>
            <p className="lead">
              Comments live on the transaction, not in a separate app. Tag a
              teammate, attach a receipt, approve a journal — the audit trail
              writes itself.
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
              <li>— Thread per transaction, rule, or journal entry</li>
              <li>— Granular roles: viewer, approver, poster, admin</li>
              <li>— External auditor seats — read-only, time-boxed</li>
              <li>— Slack &amp; Linear two-way sync</li>
            </ul>
            <div>
              <a
                className="btn btn-ghost"
                href="https://symonbaikov.github.io/lumio/"
                target="_blank"
                rel="noopener noreferrer"
              >
                How teams collaborate in Lumio →
              </a>
            </div>
          </div>

          <div className="art">
            <div
              style={{
                borderBottom: "1px solid var(--line)",
                paddingBottom: 14,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>Wire — Acme GmbH · €12,000</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)" }}>
                    tx_3b91e · 2026-03-22
                  </div>
                </div>
                <span className="badge warn">● review FX</span>
              </div>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 12 }}>
                <div className="avatar">SM</div>
                <div>
                  <div style={{ fontSize: 13 }}>
                    <b>Sara Moreno</b>{" "}
                    <span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11 }}>
                      · controller · 14:02
                    </span>
                  </div>
                  <p style={{ fontSize: 14, marginTop: 4, color: "var(--ink)" }}>
                    @ethan can you confirm the FX rate we booked? It's 3bps off
                    from the hedge rate.
                  </p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 12 }}>
                <div
                  className="avatar"
                  style={{ background: "linear-gradient(135deg,#aed8a5,#084f09)" }}
                >
                  EO
                </div>
                <div>
                  <div style={{ fontSize: 13 }}>
                    <b>Ethan Okafor</b>{" "}
                    <span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11 }}>
                      · treasury · 14:08
                    </span>
                  </div>
                  <p style={{ fontSize: 14, marginTop: 4, color: "var(--ink)" }}>
                    Confirmed — rate matches the forward contract. Attaching the
                    dealer ticket.
                  </p>
                  <div
                    style={{
                      marginTop: 8,
                      padding: "8px 12px",
                      border: "1px solid var(--line)",
                      borderRadius: 8,
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      color: "var(--ink-2)",
                      display: "inline-flex",
                      gap: 8,
                      alignItems: "center",
                      background: "var(--soft-bg)",
                    }}
                  >
                    <span style={{ color: "var(--g-700)" }}>◉</span>{" "}
                    dealer_ticket_22mar.pdf · 84 KB
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 12 }}>
                <div
                  className="avatar"
                  style={{ background: "linear-gradient(135deg,#7ec175,#036704)" }}
                >
                  RB
                </div>
                <div>
                  <div style={{ fontSize: 13 }}>
                    <b>Rafi Bhatt</b>{" "}
                    <span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11 }}>
                      · CFO · 14:14
                    </span>
                  </div>
                  <p style={{ fontSize: 14, marginTop: 4, color: "var(--ink)" }}>
                    Approved. Posting to FX gain/loss.
                  </p>
                  <span className="badge ok" style={{ marginTop: 8 }}>
                    ● approved &amp; posted · journal #J-4412
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
