const FEATURES = [
  "Unlimited transactions & statements",
  "Unlimited seats & entities",
  "Kaspi Bank & Bereke Bank parsers built-in",
  "Gmail, Google Drive & Dropbox sync",
  "Close checklist & approvals",
  "Telegram bot for scheduled reports",
  "Self-host with Docker in one command",
  "Read-only auditor seats",
];

export default function Free() {
  return (
    <section id="free" className="free-section">
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">Totally free</span>
          <h2>
            No plans. No seats. <em>No credit card.</em>
          </h2>
          <p className="lead">
            Lumio is a free, open-source product. Every feature, every
            integration, every entity — included for everyone, forever. We don't
            sell your data, and there's nothing to upgrade to.
          </p>
        </div>

        <div className="free-card">
          <div className="free-head">
            <div>
              <div className="kicker">Lumio · the whole thing</div>
              <div className="price">
                $0<small> / forever</small>
              </div>
            </div>
            <span className="badge ok" style={{ fontSize: 12, padding: "4px 12px" }}>
              ● free &amp; open source
            </span>
          </div>

          <ul className="free-list">
            {FEATURES.map((f) => (
              <li key={f}>
                <span className="check">✓</span> {f}
              </li>
            ))}
          </ul>

          <div className="free-cta">
            <a href="https://github.com/symonbaikov/lumio" className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">Get Lumio →</a>
            <a href="https://github.com/symonbaikov/lumio" className="btn btn-ghost btn-lg" target="_blank" rel="noopener noreferrer">Star on GitHub</a>
            <a href="https://github.com/symonbaikov/lumio#readme" className="btn btn-ghost btn-lg" target="_blank" rel="noopener noreferrer">Read the install docs</a>
          </div>
        </div>

        <p className="free-footer-note">
          MIT-licensed · no tracking · no telemetry by default · no paid tier,
          ever
        </p>
      </div>
    </section>
  );
}
