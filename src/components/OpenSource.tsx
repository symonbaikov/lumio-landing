export default function OpenSource() {
  return (
    <section id="open" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Open source · MIT</span>
          <h2>
            Software you can <em>read</em>, <em>fork</em>, and{" "}
            <em>run yourself.</em>
          </h2>
          <p className="lead">
            Every line of Lumio — the parsers, the reconciliation engine, the
            UI, the infra templates — lives on GitHub under a permissive MIT
            license. No "open core" tricks, no proprietary enterprise tier. What
            you see is what you get.
          </p>
        </div>

        <div className="opensource-grid">
          <div className="terminal">
            <div className="terminal-bar">
              <div className="tl">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="path">~/lumio — zsh</span>
            </div>
            <pre>
              <span className="c-mute"># clone, build, run — fully offline if you want</span>
              {"\n"}
              <span className="c-prompt">$</span> git clone https://github.com/lumio/lumio.git{"\n"}
              <span className="c-prompt">$</span> cd lumio && docker compose up{"\n"}
              <span className="c-mute">✓ 49 services healthy  • 0 external calls  • http://localhost:3000</span>
              {"\n\n"}
              <span className="c-prompt">$</span> lumio ingest ./chase_march.pdf{"\n"}
              <span className="c-mute">✓ parsed 412 transactions in 1.8s  • stored locally  • nothing uploaded</span>
              {"\n\n"}
              <span className="c-prompt">$</span> lumio audit --trail{"\n"}
              <span className="c-mute">✓ every row signed • every rule versioned • every actor logged</span>
            </pre>
          </div>

          <div className="oss-side">
            <div className="card" style={{ margin: 0 }}>
              <span className="eyebrow">Code</span>
              <h3>Read before you commit.</h3>
              <p>
                The entire codebase — backend in Go, frontend in TypeScript,
                infra in Terraform — is public, documented, and audited by the
                community.
              </p>
              <div className="oss-stats">
                <span className="stars">★ 12.4k</span>
                <span>482 contributors</span>
                <span>MIT</span>
              </div>
            </div>
            <div className="card" style={{ margin: 0 }}>
              <span className="eyebrow">Governance</span>
              <h3>Community, not captured.</h3>
              <p>
                Public roadmap on GitHub Projects. Every RFC is discussed in the
                open. No secret enterprise branch, no "pro" lock-ins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
