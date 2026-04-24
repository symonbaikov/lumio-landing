import type { ReactNode } from "react";

function PrivacyCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="card" style={{ margin: 0 }}>
      <div className="privacy-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export default function Privacy() {
  return (
    <section
      id="privacy"
      style={{
        background: "var(--paper-2)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Privacy-first by design</span>
          <h2>
            Your books stay <em>your books.</em>
          </h2>
          <p className="lead">
            Lumio was built for teams that take data residency seriously —
            finance, healthcare, legal, government. The default configuration
            ships zero bytes of your data anywhere outside your infrastructure.
          </p>
        </div>

        <div className="privacy-grid">
          <PrivacyCard
            title="Runs on your hardware"
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            }
          >
            Self-host on a laptop, a VPS, or your own Kubernetes. Data never
            leaves the perimeter you control.
          </PrivacyCard>

          <PrivacyCard
            title="Encrypted end to end"
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4z" />
              </svg>
            }
          >
            Per-workspace keys. AES-256 at rest, TLS 1.3 in transit. Keys are
            yours — even our hosted version can't read them.
          </PrivacyCard>

          <PrivacyCard
            title="Zero telemetry"
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M4.5 9h15M4.5 15h15M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            }
          >
            No analytics scripts, no ping-home, no third-party trackers. Turn
            off the internet — Lumio still works.
          </PrivacyCard>

          <PrivacyCard
            title="GDPR & HIPAA ready"
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3 8-8" />
                <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
              </svg>
            }
          >
            Row-level data residency, automatic PII redaction in exports,
            signed audit trails. Bring your DPA — we'll sign.
          </PrivacyCard>
        </div>

        <div className="privacy-promise">
          <div>
            <div className="kicker">Our promise — in one screen</div>
            <h3>
              We don't have your data. We don't want your data. We'll never sell
              your data.
            </h3>
            <p>
              If we shut down tomorrow, your workspace keeps running on your
              box. If you stop using us, your data is yours to take — it was
              always yours.
            </p>
          </div>
          <div className="metrics">
            <div className="m"><span className="label">Outbound data transfers</span><span className="value">0 bytes</span></div>
            <div className="m"><span className="label">Third-party scripts on dashboard</span><span className="value">0</span></div>
            <div className="m"><span className="label">Cookies set by default</span><span className="value">1 (session only)</span></div>
            <div className="m"><span className="label">Data access by Lumio team</span><span className="value">opt-in, time-boxed</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
