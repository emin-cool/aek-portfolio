import { Settings, val } from "@/lib/content";

type Exp = {
  id: number;
  org: string;
  role: string;
  period: string;
  description: string;
};

export default function Experience({ s, items }: { s: Settings; items: Exp[] }) {
  return (
    <section className="section" id="deneyim">
      <div className="section-grid">
        <aside className="sec-aside reveal-up">
          <h2 className="sec-index">
            <span className="num">03</span> <span className="of">/ 05</span> — {val(s, "exp.label", "Deneyim & Liderlik")}
          </h2>
          <div className="tick" />
          <p className="sub">{val(s, "exp.intro")}</p>
        </aside>

        <div className="exp-content">
          {items.length === 0 ? (
            <p className="about-body reveal-up" style={{ marginTop: 0 }}>
              Yakında — deneyimler /admin panelinden eklenecek.
            </p>
          ) : (
            <div className="timeline">
              {items.map((e, idx) => (
                <article
                  key={e.id}
                  className="tl-row reveal-up"
                  style={{ transitionDelay: `${Math.min(idx * 0.06, 0.3)}s` }}
                >
                  <div className="tl-period">{e.period}</div>
                  <div className="tl-main">
                    <h3 className="tl-role">{e.role}</h3>
                    {e.org && <p className="tl-org">{e.org}</p>}
                    {e.description && <p className="tl-desc">{e.description}</p>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
