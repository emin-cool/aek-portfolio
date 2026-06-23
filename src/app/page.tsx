import { getSettings, getExperiences, getProjects, val } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollToTop from "@/components/ScrollToTop";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [s, experiences, projects] = await Promise.all([
    getSettings(),
    getExperiences(),
    getProjects(),
  ]);

  const year = new Date().getFullYear();

  return (
    <>
      <div className="blueprint" aria-hidden="true" />
      <Nav />
      <main className="wrap">
        <Hero s={s} />
        <About s={s} />
        <Skills s={s} />
        <Experience s={s} items={experiences} />
        <Projects s={s} items={projects} />
        <Contact s={s} />
        <footer className="foot">
          <span>© {year} {val(s, "hero.plateName", "A. EMİN KAL")}</span>
          <span>Next.js ile yapıldı ♥</span>
          <span>Sarıyer / İstanbul · 41.10°N</span>
        </footer>
      </main>
      <ScrollToTop />
      <ScrollReveal />
    </>
  );
}
