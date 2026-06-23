import { Settings, val } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero({ s }: { s: Settings }) {
  const photo = val(s, "hero.photoUrl");
  const cvUrl = val(s, "hero.cvUrl");
  const cvLabel = val(s, "hero.cvLabel", "CV indir");
  const github = val(s, "contact.github");
  const linkedin = val(s, "contact.linkedin");
  const email = val(s, "contact.email");

  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <span className="eyebrow reveal" style={{ animationDelay: ".05s" }}>
          <span className="dot" /> {val(s, "hero.eyebrow")}
        </span>

        <h1 className="reveal" style={{ animationDelay: ".12s" }}>
          {val(s, "hero.namePre")} <span className="accent">{val(s, "hero.nameAccent")}</span>
        </h1>

        <p className="role reveal" style={{ animationDelay: ".2s" }}>
          {val(s, "hero.role")}
        </p>

        <p className="pitch reveal" style={{ animationDelay: ".28s" }}>
          {val(s, "hero.pitch")}
        </p>

        <div className="cta-row reveal" style={{ animationDelay: ".36s" }}>
          <a href="#projeler" className="btn btn-primary">
            {val(s, "hero.ctaPrimary")} <span className="arr">↗</span>
          </a>
          <a href="#iletisim" className="btn btn-ghost">
            {val(s, "hero.ctaSecondary")}
          </a>
          {cvUrl && (
            <a href={cvUrl} className="btn-text" download>
              {cvLabel} <span className="arr">↓</span>
            </a>
          )}
        </div>

        <div className="socials reveal" style={{ animationDelay: ".44s" }}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> GitHub
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon /> LinkedIn
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`}>
              <MailIcon /> E-posta
            </a>
          )}
        </div>
      </div>

      <div className="plate reveal" style={{ animationDelay: ".34s" }}>
        <div className="cap top">
          <span>{val(s, "hero.figCaption")}</span>
          <span className="live">AKTİF</span>
        </div>
        <div className="frame">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="Abdullah Emin Kal" />
          ) : (
            <div className="ph">
              <span className="mono-big">AEK</span>
              <small>Fotoğraf buraya · 4:5</small>
            </div>
          )}
          <span className="reticle" aria-hidden="true" />
        </div>
        <div className="cap">
          <span>{val(s, "hero.plateName")}</span>
          <span>{val(s, "hero.plateCoords")}</span>
        </div>
        <div className="scalebar">
          <i />
          <i />
          <i />
          <i />
          <span>0 ——— 100</span>
        </div>
      </div>
    </section>
  );
}
