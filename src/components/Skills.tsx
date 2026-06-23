import { Settings, val } from "@/lib/content";

const skillGroups = [
  {
    title: "Programlama & Yazılım",
    skills: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "HTML / CSS", "SQL"],
  },
  {
    title: "Matematik & Analiz",
    skills: ["Lineer Cebir", "Diferansiyel Denklemler", "İstatistik", "Sayısal Analiz", "Optimizasyon", "LaTeX"],
  },
  {
    title: "Araçlar & Platformlar",
    skills: ["Git / GitHub", "VS Code", "Figma", "Prisma", "PostgreSQL", "Vercel"],
  },
];

export default function Skills({ s }: { s: Settings }) {
  return (
    <section className="section" id="beceriler">
      <div className="section-grid">
        <aside className="sec-aside reveal-up">
          <h2 className="sec-index">
            <span className="num">02</span> <span className="of">/ 05</span> — {val(s, "skills.label", "Beceriler")}
          </h2>
          <div className="tick" />
          <p className="sub">{val(s, "skills.intro", "Kullandığım teknolojiler ve uzmanlık alanlarım.")}</p>
        </aside>

        <div className="skills-content">
          {skillGroups.map((group, gIdx) => (
            <div
              key={group.title}
              className="skills-group reveal-up"
              style={{ transitionDelay: `${gIdx * 0.08}s` }}
            >
              <h3>{group.title}</h3>
              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
