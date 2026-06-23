import { Settings, val } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Contact({ s }: { s: Settings }) {
  const email = val(s, "contact.email");
  const github = val(s, "contact.github");
  const linkedin = val(s, "contact.linkedin");

  return (
    <section className="section" id="iletisim">
      <div className="section-grid">
        <aside className="sec-aside reveal-up">
          <h2 className="sec-index">
            <span className="num">05</span> <span className="of">/ 05</span> — {val(s, "contact.label", "İletişim")}
          </h2>
          <div className="tick" />
        </aside>

        <div className="contact-content">
          <h3 className="contact-lead reveal-up">{val(s, "contact.lead")}</h3>
          <p className="contact-text reveal-up" style={{ transitionDelay: ".08s" }}>
            {val(s, "contact.text")}
          </p>

          {email && (
            <div className="reveal-up" style={{ transitionDelay: ".16s" }}>
              <a className="contact-mail" href={`mailto:${email}`}>
                <MailIcon /> {email}
              </a>
            </div>
          )}

          <div className="contact-links reveal-up" style={{ transitionDelay: ".24s" }}>
            {github && (
              <a className="socials-link" href={github} target="_blank" rel="noopener noreferrer"
                 style={socialStyle}>
                <GitHubIcon /> GitHub
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" style={socialStyle}>
                <LinkedInIcon /> LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const socialStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono), monospace",
  fontSize: 12.5,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "var(--ink-soft)",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
};
