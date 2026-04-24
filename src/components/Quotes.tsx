type Testimonial = {
  quote: string;
  initials: string;
  name: string;
  title: string;
  avatarBg?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We used to spend the first nine days of every month chasing PDFs. With Lumio the close is done by Wednesday of week one. I got my weekends back.",
    initials: "MS",
    name: "Maya Seong",
    title: "Controller · Parkway Robotics",
  },
  {
    quote:
      "The rule engine finally made sense of our three-entity, two-currency mess. What took our old accountant a week now runs on a schedule.",
    initials: "JD",
    name: "Joana Duarte",
    title: "Founder/CFO · Verdant Foods",
    avatarBg: "linear-gradient(135deg,#aed8a5,#157811)",
  },
  {
    quote:
      "I like that it's open source. I spun it up on a $5 box for my consulting practice, and later moved to the hosted plan when we grew. Same data, same rules.",
    initials: "TK",
    name: "Tomás Knežević",
    title: "Fractional CFO · Meridian Advisory",
    avatarBg: "linear-gradient(135deg,#7ec175,#036704)",
  },
];

export default function Quotes() {
  return (
    <section className="quotes" id="customers">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">What people say</span>
          <h2>
            Quiet tools for <em>loud</em> month-ends.
          </h2>
        </div>
        <div className="quote-grid">
          {TESTIMONIALS.map((t) => (
            <div className="quote" key={t.name}>
              <blockquote>"{t.quote}"</blockquote>
              <div className="who">
                <div
                  className="avatar"
                  style={t.avatarBg ? { background: t.avatarBg } : undefined}
                >
                  {t.initials}
                </div>
                <div className="meta">
                  <b>{t.name}</b>
                  <span>{t.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
