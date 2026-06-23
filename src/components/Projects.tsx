import { Settings, val } from "@/lib/content";

type Project = {
  id: number;
  title: string;
  description: string;
  tech: string;
  url: string;
  repoUrl: string;
  image: string;
};

export default function Projects({ s, items }: { s: Settings; items: Project[] }) {
  return (
    <section className="section" id="projeler">
      <div className="section-grid">
        <aside className="sec-aside reveal-up">
          <h2 className="sec-index">
            <span className="num">04</span> <span className="of">/ 05</span> — {val(s, "projects.label", "Projeler")}
          </h2>
          <div className="tick" />
          <p className="sub">{val(s, "projects.intro")}</p>
        </aside>

        <div className="proj-content">
          {items.length === 0 ? (
            <p className="about-body reveal-up" style={{ marginTop: 0 }}>
              Yakında — projeler /admin panelinden eklenecek.
            </p>
          ) : (
            <div className="proj-grid">
              {items.map((p, idx) => {
                const link = p.url || p.repoUrl;
                const Tag = link ? "a" : "article";
                const linkProps = link
                  ? { href: link, target: "_blank", rel: "noopener noreferrer" }
                  : {};
                return (
                  <Tag
                    key={p.id}
                    className="proj-card reveal-up"
                    style={{ transitionDelay: `${Math.min(idx * 0.06, 0.3)}s` }}
                    {...linkProps}
                  >
                    {p.image && (
                      <div className="pc-thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt={p.title} loading="lazy" />
                      </div>
                    )}
                    <span className="pc-idx">{String(idx + 1).padStart(2, "0")}</span>
                    <h3 className="pc-title">{p.title}</h3>
                    {p.description && <p className="pc-desc">{p.description}</p>}
                    <div className="pc-foot">
                      <span className="pc-tech">{p.tech}</span>
                      {link && <span className="pc-arrow">↗</span>}
                    </div>
                  </Tag>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
