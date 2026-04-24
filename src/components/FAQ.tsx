type QA = { q: string; a: string };

const ITEMS: QA[] = [
  {
    q: "Is my bank data actually safe?",
    a: "Every workspace is encrypted at rest with its own key, never commingled. The hosted version runs in EU or US regions of your choice; self-hosted stays on your hardware. We hold SOC 2 Type II and publish quarterly pen-test reports.",
  },
  {
    q: "Can I try it without connecting my real accounts?",
    a: "Yes. Every new workspace ships with a demo company loaded with twelve months of realistic, anonymized transactions, so you can explore the full product before wiring anything up.",
  },
  {
    q: "Does it replace QuickBooks / Xero / NetSuite?",
    a: "Lumio can run as your general ledger, or sit on top of an existing one as the reconciliation and close layer — whichever fits your team better. We have two-way sync for QuickBooks Online, Xero, and NetSuite out of the box.",
  },
  {
    q: "What if my bank isn't supported?",
    a: "If we don't parse your format today, send us a sample statement and we usually ship a parser in 48 hours. Enterprise plans get custom parsers as part of onboarding.",
  },
  {
    q: "Wait — it's really, actually, totally free?",
    a: "Yes. Lumio is MIT-licensed and free forever, with no paid tier hiding behind the good features. No seat limits, no transaction limits, no \"contact sales\" walls. You can self-host it or use our hosted version — both are free.",
  },
  {
    q: "How do you keep the lights on, then?",
    a: "Lumio is maintained by a small core team and a growing community of contributors. If your company wants paid support, custom parsers, or a dedicated instance, we offer that as a separate service — but the product itself stays free for everyone.",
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
