import ProductWindow from "./ProductWindow";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="wrap hero-inner">
        <span className="pill">
          <span className="tag">100% OSS</span>
          MIT-licensed · privacy-first · your data never leaves your infra
        </span>
        <h1>
          Finance ops,<br />
          <em>quietly on autopilot.</em>
        </h1>
        <p className="lead">
          Lumio is a{" "}
          <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
            free, open-source
          </strong>{" "}
          finance-ops platform. It ingests bank statements, categorizes every
          transaction, and keeps your books reconciled —{" "}
          <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
            without shipping a single byte of your data to anyone's cloud.
          </strong>
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary btn-lg" href="https://github.com/symonbaikov/lumio" target="_blank" rel="noopener noreferrer">
            Download for free{" "}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
          </a>
          <a
            className="btn btn-ghost btn-lg"
            href="https://symonbaikov.github.io/lumio/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more
          </a>
        </div>
        <div className="hero-meta">
          <span><span className="check">✓</span> 100% open source · MIT</span>
          <span className="dot"></span>
          <span><span className="check">✓</span> Self-host in 5 minutes</span>
          <span className="dot"></span>
          <span><span className="check">✓</span> No telemetry, no tracking, ever</span>
        </div>

        <ProductWindow />
      </div>
    </section>
  );
}
