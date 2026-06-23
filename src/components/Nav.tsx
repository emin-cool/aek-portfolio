"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#hakkimda", id: "hakkimda", label: "Hakkımda" },
  { href: "#beceriler", id: "beceriler", label: "Beceriler" },
  { href: "#deneyim", id: "deneyim", label: "Deneyim" },
  { href: "#projeler", id: "projeler", label: "Projeler" },
  { href: "#iletisim", id: "iletisim", label: "İletişim" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <nav className="nav">
          <a className="brand" href="#top" aria-label="Ana sayfa">
            A<b>/</b>E<b>/</b>K
          </a>
          <div className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={active === l.id ? "is-active" : ""}>
                {l.label}
              </a>
            ))}
          </div>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-label="Menü"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "KAPAT" : "MENÜ"}
          </button>
        </nav>

        {open && (
          <div className="nav-mobile">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
