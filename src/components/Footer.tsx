import LogoMark from "./LogoMark";

const COLUMNS: { title: string; links: string[] }[] = [
  { title: "Product", links: ["Features", "Open source", "Privacy", "Changelog"] },
  { title: "Resources", links: ["Docs", "API reference", "Bank coverage", "Security"] },
  { title: "Company", links: ["About", "Customers", "Blog", "Careers"] },
  { title: "Legal", links: ["Terms", "Privacy", "DPA", "Subprocessors"] },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div className="foot-brand">
            <a className="logo" href="#">
              <LogoMark /> Lumio
            </a>
            <p>
              Finance ops on autopilot — open core, quietly serious, built for
              teams that close every month.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span>© 2026 Lumio Systems · MIT-licensed core</span>
          <span>
            v2.4.0 · build&nbsp;e7a9c3d · status&nbsp;
            <span style={{ color: "var(--g-600)" }}>● all systems</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
