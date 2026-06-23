import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const settings = {
  // ---- Hero ----
  "hero.eyebrow": "Matematik Mühendisi — Sarıyer / İstanbul · 41.10°N",
  "hero.namePre": "Abdullah Emin",
  "hero.nameAccent": "Kal.",
  "hero.role": "Analitik düşünceli matematik mühendisi",
  "hero.pitch":
    "Karmaşık problemleri sade ve kullanışlı dijital ürünlere dönüştürüyorum. Matematiğin analitik disiplinini yazılımla birleştiriyor; gönüllü projelerde ekipler kurup süreçleri tasarlıyorum.",
  "hero.ctaPrimary": "Projelere göz at",
  "hero.ctaSecondary": "İletişime geç",
  "hero.figCaption": "FIG. 01 — PORTRE",
  "hero.plateName": "A. EMİN KAL",
  "hero.plateCoords": "EST. 41.10°N · 29.05°E",
  "hero.photoUrl": "",
  "hero.cvUrl": "",
  "hero.cvLabel": "CV indir",

  // ---- Hakkımda ----
  "about.label": "Hakkımda",
  "about.lead":
    "Sayıların arkasındaki yapıyı görmeyi seven bir matematik mühendisiyim. Karmaşık problemleri parçalarına ayırıp sade, işe yarar çözümlere dönüştürüyorum.",
  "about.leadAccent": "matematik mühendisiyim",
  "about.body":
    "Teoriyi ekrandaki gerçek ürünlere taşımak en sevdiğim kısım: bir denklemi de, bir arayüzü de aynı titizlikle kuruyorum. Analitik düşünceyi yazılımla birleştirip insanların gerçekten kullandığı şeyler üretmeye çalışıyorum.",
  "about.eduSchool": "İstanbul Teknik Üniversitesi",
  "about.eduDept": "Matematik Mühendisliği",
  "about.location": "Sarıyer / İstanbul · 41.10°N",
  "about.focus": "Matematik & yazılım — analitik problem çözme",

  // ---- Beceriler ----
  "skills.label": "Beceriler",
  "skills.intro": "Kullandığım teknolojiler ve uzmanlık alanlarım.",

  // ---- Deneyim & Liderlik ----
  "exp.label": "Deneyim & Liderlik",
  "exp.intro": "Gönüllülük ve organizasyon süreçlerinde üstlendiğim roller.",

  // ---- Projeler ----
  "projects.label": "Projeler",
  "projects.intro": "Geliştirdiğim web uygulamaları ve denemeler.",

  // ---- İletişim ----
  "contact.label": "İletişim",
  "contact.lead": "Bir fikrin mi var, birlikte mi çalışalım?",
  "contact.text": "Bana yazmaktan çekinme — projeler, iş birlikleri ya da sadece merhaba demek için.",
  "contact.email": "abdullahkal887@gmail.com",
  "contact.github": "https://github.com/emin-cool",
  "contact.linkedin": "https://www.linkedin.com/in/abdullah-emin-kal-a98881207/",
};

async function main() {
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({
      where: { key },
      update: {}, // mevcut değeri EZME — panelden düzenlediklerin korunur
      create: { key, value },
    });
  }

  // Örnek kayıtlar yalnızca tablo boşsa eklenir (senin eklediklerini ezmez)
  if ((await prisma.experience.count()) === 0) {
    await prisma.experience.create({
      data: {
        org: "Örnek Organizasyon",
        role: "Gönüllü Koordinatör",
        period: "2023 – 2024",
        description:
          "Bu bir örnek kayıttır. /admin panelinden düzenle, sil ya da yeni deneyimler ekle.",
        order: 0,
      },
    });
  }

  if ((await prisma.project.count()) === 0) {
    await prisma.project.create({
      data: {
        title: "Şantiye Görev Panosu",
        description:
          "Saha ekipleri için görev takip ve atama panosu — işleri durumlarına göre izleyen bir web uygulaması.",
        tech: "React · Node.js",
        url: "",
        repoUrl: "",
        order: 0,
      },
    });
  }

  console.log("Seed tamam ✔");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
