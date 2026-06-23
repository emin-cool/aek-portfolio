import { Settings, val } from "@/lib/content";

function Highlight({ text, accent }: { text: string; accent: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const i = text.indexOf(accent);
  return (
    <>
      {text.slice(0, i)}
      <em>{accent}</em>
      {text.slice(i + accent.length)}
    </>
  );
}

export default function About({ s }: { s: Settings }) {
  return (
    <section className="section" id="hakkimda">
      <div className="section-grid">
        <aside className="sec-aside reveal-up">
          <h2 className="sec-index">
            <span className="num">01</span> <span className="of">/ 05</span> — {val(s, "about.label", "Hakkımda")}
          </h2>
          <div className="tick" />
        </aside>

        <div className="about-content">
          <p className="about-lead reveal-up">
            <Highlight text={val(s, "about.lead")} accent={val(s, "about.leadAccent")} />
          </p>
          <p className="about-body reveal-up" style={{ transitionDelay: ".08s" }}>
            {val(s, "about.body")}
          </p>

          <dl className="spec reveal-up" style={{ transitionDelay: ".16s" }}>
            <div className="spec-row">
              <dt>Eğitim</dt>
              <dd>
                <span className="big">{val(s, "about.eduSchool")}</span>
                <span className="subm">{val(s, "about.eduDept")}</span>
              </dd>
            </div>
            <div className="spec-row">
              <dt>Konum</dt>
              <dd>
                <span className="plain">{val(s, "about.location")}</span>
              </dd>
            </div>
            <div className="spec-row">
              <dt>Odak</dt>
              <dd>
                <span className="plain">{val(s, "about.focus")}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
