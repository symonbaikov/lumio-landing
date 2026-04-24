function InboxRow({
  kind,
  name,
  meta,
  status,
  dashed,
}: {
  kind: string;
  name: string;
  meta: string;
  status?: React.ReactNode;
  dashed?: boolean;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "36px 1fr auto",
        gap: 12,
        alignItems: "center",
        padding: 12,
        border: dashed ? "1px dashed var(--line-2)" : "1px solid var(--line)",
        borderRadius: 10,
        background: dashed ? "transparent" : "var(--soft-bg)",
        color: dashed ? "var(--muted)" : undefined,
        fontSize: dashed ? 13 : undefined,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: dashed ? "#f0f2e8" : "var(--accent-soft)",
          color: "var(--accent)",
          display: "grid",
          placeItems: "center",
          fontFamily: "var(--mono)",
          fontSize: 11,
        }}
      >
        {kind}
      </div>
      <div>
        <div style={{ fontWeight: dashed ? undefined : 500, fontSize: 14 }}>{name}</div>
        {meta && (
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)" }}>
            {meta}
          </div>
        )}
      </div>
      {status}
    </div>
  );
}

export default function SplitImport() {
  return (
    <section>
      <div className="wrap">
        <div className="split">
          <div className="copy">
            <span className="eyebrow">01 · Import</span>
            <h2>
              Any bank. Any format. <em>Parsed in seconds.</em>
            </h2>
            <p className="lead">
              Export a statement from your bank, drop it into the upload zone,
              or sync receipts directly via Gmail. Lumio parses it with OCR and
              figures out the rest.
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
              <li>— PDF, CSV, XLSX and image files supported</li>
              <li>— OCR-powered parsing for scanned statements</li>
              <li>— Gmail receipt sync, Google Drive &amp; Dropbox</li>
              <li>— Native parsers for Kaspi Bank &amp; Bereke Bank</li>
            </ul>
            <div>
              <a className="btn btn-ghost" href="https://symonbaikov.github.io/lumio/" target="_blank" rel="noopener noreferrer">Read the ingestion docs →</a>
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
              <div style={{ fontWeight: 600 }}>Statement inbox</div>
              <span className="badge ok">● live</span>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              <InboxRow
                kind="PDF"
                name="kaspi_statement_mar.pdf"
                meta="upload · 08:12 · 412 tx found"
                status={<span className="badge ok">● parsed</span>}
              />
              <InboxRow
                kind="CSV"
                name="bereke_export_q1.csv"
                meta="drag-drop · 1,118 tx found"
                status={<span className="badge ok">● parsed</span>}
              />
              <InboxRow
                kind="GML"
                name="Gmail receipt sync"
                meta="receipts · last synced 4 min ago"
                status={<span className="badge ok">● live</span>}
              />
              <InboxRow
                kind="+"
                name="Drop a file, or paste a URL"
                meta=""
                status={<span style={{ fontFamily: "var(--mono)", fontSize: 11 }}>⌘U</span>}
                dashed
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
