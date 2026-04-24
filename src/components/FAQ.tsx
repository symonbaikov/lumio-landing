type QA = { q: string; a: string };

const ITEMS: QA[] = [
  {
    q: "Is my bank data actually safe?",
    a: "Lumio is self-hosted — your data stays on your own hardware and never leaves your infrastructure. Every workspace is encrypted at rest, and the entire codebase is open for anyone to audit on GitHub.",
  },
  {
    q: "Can I try it without connecting my real accounts?",
    a: "Yes. Every new workspace ships with a demo company loaded with twelve months of realistic, anonymized transactions, so you can explore the full product before wiring anything up.",
  },
  {
    q: "Does it replace my accounting software?",
    a: "Lumio is not a full general ledger replacement — it's designed to complement your existing accounting tools. It handles the statement ingestion, categorization, and reconciliation layer, so your accountant can focus on the judgment calls.",
  },
  {
    q: "What if my bank isn't supported?",
    a: "Lumio currently has native parsers for Kaspi Bank and Bereke Bank, and uses OCR to handle scanned PDFs from most banks. If your bank's format isn't recognized, open an issue on GitHub with a sample statement and we'll add a parser.",
  },
  {
    q: "Wait — it's really, actually, totally free?",
    a: "Yes. Lumio is MIT-licensed and free forever, with no paid tier hiding behind the good features. No seat limits, no transaction limits, no \"contact sales\" walls. You can self-host it or use our hosted version — both are free.",
  },
  {
    q: "How do you keep the lights on, then?",
    a: "Lumio is built and maintained by Symon Baikov and a growing community of contributors. It's an open-source project — contributions, bug reports, and stars on GitHub are the best way to support it.",
  },
];

export default function FAQ() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">FAQ</span>
          <h2>
            The things you were <em>about to ask.</em>
          </h2>
        </div>
        <div className="faq">
          {ITEMS.map((item, i) => (
            <details className="q" key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <div className="q-body">
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
