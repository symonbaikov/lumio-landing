export default function Logos() {
  return (
    <section className="logos" style={{ padding: "44px 0" }}>
      <div className="wrap">
        <div className="logos-inner">
          <div className="t">Built in the open · audited by anyone who wants to</div>
          <span className="l sans">MIT license</span>
          <span className="l sans">0 trackers</span>
          <span className="l sans">End-to-end encrypted</span>
          <span
            className="l sans"
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            <span style={{ color: "var(--g-600)" }}>●</span> reproducible builds
          </span>
        </div>
      </div>
    </section>
  );
}
