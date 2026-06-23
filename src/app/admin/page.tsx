import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getSettings, getExperiences, getProjects, val } from "@/lib/content";
import {
  logout,
  saveSettings,
  createExperience,
  updateExperience,
  deleteExperience,
  createProject,
  updateProject,
  deleteProject,
} from "./actions";

export const dynamic = "force-dynamic";

type S = Record<string, string>;

function Field({
  s,
  k,
  label,
  area = false,
  placeholder = "",
}: {
  s: S;
  k: string;
  label: string;
  area?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      {area ? (
        <textarea id={k} name={k} defaultValue={val(s, k)} placeholder={placeholder} />
      ) : (
        <input id={k} name={k} defaultValue={val(s, k)} placeholder={placeholder} />
      )}
    </div>
  );
}

const toastText: Record<string, string> = {
  settings: "İçerik kaydedildi ✔",
  exp: "Deneyimler güncellendi ✔",
  proj: "Projeler güncellendi ✔",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: { saved?: string };
}) {
  requireAuth();

  const [s, experiences, projects] = await Promise.all([
    getSettings(),
    getExperiences(),
    getProjects(),
  ]);

  const saved = searchParams?.saved;

  return (
    <div className="admin">
      <div className="admin-top">
        <div>
          <h1>Yönetim Paneli</h1>
          <p className="sub">Tüm metinleri düzenle · deneyim & proje ekle</p>
        </div>
        <div className="admin-actions">
          <Link className="abtn abtn-ghost" href="/" target="_blank">
            Siteyi gör ↗
          </Link>
          <form action={logout}>
            <button className="abtn abtn-ghost" type="submit">
              Çıkış
            </button>
          </form>
        </div>
      </div>

      {saved && toastText[saved] && <div className="admin-toast">{toastText[saved]}</div>}

      {/* ---------- HERO ---------- */}
      <form className="admin-card" action={saveSettings}>
        <h2>Ana Sayfa (Hero)</h2>
        <Field s={s} k="hero.eyebrow" label="Üst etiket (eyebrow)" />
        <div className="field-row">
          <Field s={s} k="hero.namePre" label="İsim (ana kısım)" />
          <Field s={s} k="hero.nameAccent" label="İsim (vurgulu son)" />
        </div>
        <Field s={s} k="hero.role" label="Unvan / rol" />
        <Field s={s} k="hero.pitch" label="Tanıtım cümlesi (pitch)" area />
        <div className="field-row">
          <Field s={s} k="hero.ctaPrimary" label="Birincil buton" />
          <Field s={s} k="hero.ctaSecondary" label="İkincil buton" />
        </div>
        <Field s={s} k="hero.photoUrl" label="Fotoğraf URL'si (boşsa yer tutucu görünür)" placeholder="/portre.jpg veya https://..." />
        <div className="field-row">
          <Field s={s} k="hero.cvUrl" label="CV bağlantısı (boşsa buton gizli)" placeholder="/cv.pdf" />
          <Field s={s} k="hero.cvLabel" label="CV buton metni" placeholder="CV indir" />
        </div>
        <div className="field-row">
          <Field s={s} k="hero.plateName" label="Fotoğraf altı isim" />
          <Field s={s} k="hero.plateCoords" label="Fotoğraf altı koordinat" />
        </div>
        <Field s={s} k="hero.figCaption" label="Fotoğraf üst etiketi" />
        <button className="abtn abtn-primary" type="submit">Hero'yu kaydet</button>
      </form>

      {/* ---------- HAKKIMDA ---------- */}
      <form className="admin-card" action={saveSettings}>
        <h2>Hakkımda</h2>
        <Field s={s} k="about.lead" label="Giriş cümlesi (lead)" area />
        <Field s={s} k="about.leadAccent" label="Lead içinde vurgulanacak kelime" placeholder="örn. matematik mühendisiyim" />
        <Field s={s} k="about.body" label="Açıklama paragrafı" area />
        <div className="field-row">
          <Field s={s} k="about.eduSchool" label="Üniversite" />
          <Field s={s} k="about.eduDept" label="Bölüm" />
        </div>
        <div className="field-row">
          <Field s={s} k="about.location" label="Konum" />
          <Field s={s} k="about.focus" label="Odak" />
        </div>
        <button className="abtn abtn-primary" type="submit">Hakkımda'yı kaydet</button>
      </form>

      {/* ---------- BÖLÜM BAŞLIKLARI ---------- */}
      <form className="admin-card" action={saveSettings}>
        <h2>Bölüm Başlıkları</h2>
        <div className="field-row">
          <Field s={s} k="skills.label" label="Beceriler bölümü başlığı" />
          <Field s={s} k="skills.intro" label="Beceriler bölümü açıklaması" />
        </div>
        <div className="field-row">
          <Field s={s} k="exp.label" label="Deneyim bölümü başlığı" />
          <Field s={s} k="exp.intro" label="Deneyim bölümü açıklaması" />
        </div>
        <div className="field-row">
          <Field s={s} k="projects.label" label="Projeler bölümü başlığı" />
          <Field s={s} k="projects.intro" label="Projeler bölümü açıklaması" />
        </div>
        <button className="abtn abtn-primary" type="submit">Başlıkları kaydet</button>
      </form>

      {/* ---------- İLETİŞİM ---------- */}
      <form className="admin-card" action={saveSettings}>
        <h2>İletişim</h2>
        <Field s={s} k="contact.lead" label="Büyük başlık" />
        <Field s={s} k="contact.text" label="Açıklama" area />
        <Field s={s} k="contact.email" label="E-posta" />
        <div className="field-row">
          <Field s={s} k="contact.github" label="GitHub URL" />
          <Field s={s} k="contact.linkedin" label="LinkedIn URL" />
        </div>
        <button className="abtn abtn-primary" type="submit">İletişimi kaydet</button>
      </form>

      {/* ---------- DENEYİM ---------- */}
      <div className="admin-card">
        <h2>Deneyim & Liderlik ({experiences.length})</h2>

        {experiences.map((e) => (
          <div className="admin-item" key={e.id}>
            <form action={updateExperience}>
              <input type="hidden" name="id" value={e.id} />
              <div className="field-row">
                <div className="field">
                  <label>Rol / pozisyon</label>
                  <input name="role" defaultValue={e.role} />
                </div>
                <div className="field">
                  <label>Kurum / organizasyon</label>
                  <input name="org" defaultValue={e.org} />
                </div>
              </div>
              <div className="field">
                <label>Tarih</label>
                <input name="period" defaultValue={e.period} placeholder="2023 – 2024" />
              </div>
              <div className="field">
                <label>Açıklama</label>
                <textarea name="description" defaultValue={e.description} />
              </div>
              <div className="item-foot">
                <div className="order-field">
                  <label>Sıra</label>
                  <input name="order" type="number" defaultValue={e.order} />
                </div>
                <button className="abtn abtn-primary" type="submit">Kaydet</button>
              </div>
            </form>
            <form action={deleteExperience} style={{ textAlign: "right", marginTop: 10 }}>
              <input type="hidden" name="id" value={e.id} />
              <button className="abtn abtn-danger" type="submit">Sil</button>
            </form>
          </div>
        ))}

        <details style={{ marginTop: 8 }}>
          <summary style={{ cursor: "pointer", fontFamily: "var(--font-mono), monospace", fontSize: 13, color: "var(--teal)" }}>
            + Yeni deneyim ekle
          </summary>
          <form action={createExperience} className="admin-item" style={{ marginTop: 14 }}>
            <div className="field-row">
              <div className="field">
                <label>Rol / pozisyon</label>
                <input name="role" placeholder="Gönüllü Koordinatör" />
              </div>
              <div className="field">
                <label>Kurum / organizasyon</label>
                <input name="org" placeholder="XYZ Gönüllüleri" />
              </div>
            </div>
            <div className="field">
              <label>Tarih</label>
              <input name="period" placeholder="2023 – 2024" />
            </div>
            <div className="field">
              <label>Açıklama</label>
              <textarea name="description" placeholder="Ne yaptın?" />
            </div>
            <button className="abtn abtn-primary" type="submit">Ekle</button>
          </form>
        </details>
      </div>

      {/* ---------- PROJELER ---------- */}
      <div className="admin-card">
        <h2>Projeler ({projects.length})</h2>

        {projects.map((p) => (
          <div className="admin-item" key={p.id}>
            <form action={updateProject}>
              <input type="hidden" name="id" value={p.id} />
              <div className="field">
                <label>Başlık</label>
                <input name="title" defaultValue={p.title} />
              </div>
              <div className="field">
                <label>Açıklama</label>
                <textarea name="description" defaultValue={p.description} />
              </div>
              <Field2 name="tech" label="Teknolojiler" defaultValue={p.tech} placeholder="React · Node.js" />
              <Field2 name="image" label="Görsel URL (thumbnail)" defaultValue={p.image} placeholder="/projeler/sema.png veya https://..." />
              <div className="field-row">
                <Field2 name="url" label="Canlı bağlantı (URL)" defaultValue={p.url} placeholder="https://..." />
                <Field2 name="repoUrl" label="Repo bağlantısı" defaultValue={p.repoUrl} placeholder="https://github.com/..." />
              </div>
              <div className="item-foot">
                <div className="order-field">
                  <label>Sıra</label>
                  <input name="order" type="number" defaultValue={p.order} />
                </div>
                <button className="abtn abtn-primary" type="submit">Kaydet</button>
              </div>
            </form>
            <form action={deleteProject} style={{ textAlign: "right", marginTop: 10 }}>
              <input type="hidden" name="id" value={p.id} />
              <button className="abtn abtn-danger" type="submit">Sil</button>
            </form>
          </div>
        ))}

        <details style={{ marginTop: 8 }}>
          <summary style={{ cursor: "pointer", fontFamily: "var(--font-mono), monospace", fontSize: 13, color: "var(--teal)" }}>
            + Yeni proje ekle
          </summary>
          <form action={createProject} className="admin-item" style={{ marginTop: 14 }}>
            <div className="field">
              <label>Başlık</label>
              <input name="title" placeholder="Proje adı" />
            </div>
            <div className="field">
              <label>Açıklama</label>
              <textarea name="description" placeholder="Kısa açıklama" />
            </div>
            <Field2 name="tech" label="Teknolojiler" placeholder="React · Node.js" />
            <Field2 name="image" label="Görsel URL (thumbnail)" placeholder="/projeler/sema.png veya https://..." />
            <div className="field-row">
              <Field2 name="url" label="Canlı bağlantı (URL)" placeholder="https://..." />
              <Field2 name="repoUrl" label="Repo bağlantısı" placeholder="https://github.com/..." />
            </div>
            <button className="abtn abtn-primary" type="submit">Ekle</button>
          </form>
        </details>
      </div>
    </div>
  );
}

function Field2({
  name,
  label,
  defaultValue = "",
  placeholder = "",
}: {
  name: string;
  label: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <input name={name} defaultValue={defaultValue} placeholder={placeholder} />
    </div>
  );
}
