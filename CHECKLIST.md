# The $10K Checklist — Kalite Denetimi

> Bu site Abdullah Emin Kal'ın portfolyosu **ve** aynı zamanda bir vitrin/reklam:
> "Ben bu kalitede siteler yapabilirim." Bu yüzden her bölüm en yüksek kalitede olmalı.
> **Kural:** Her yeni bölüm/bileşen yapıldığında aşağıdaki 8 madde tek tek kontrol edilir.
> Bir madde geçmiyorsa, bir sonraki bölüme geçmeden düzeltilir.

---

## 8 Madde — Bir $10K site ile $200 siteyi ayıran şeyler

### 01 · Bakış açısı, şablon değil
Site belirli bir tasarım yönüne bağlanır (brutalist, editöryal, dark-luxury, retro-modern…) ve
tereddütsüz uygular. $200 site jeneriktir; $10K sitenin **tavrı** vardır.
> **GÜNCEL (Dark-Luxury / Navy):** Zemin derin lacivert `#0C1521`, metin fildişi `#ECE6DA`,
> vurgu terracotta `#D2714F`, ızgara/çizgi teknik teal `#3DAFA6`. Editöryal × mühendislik kimliği
> (blueprint ızgara, koordinat notları, hedefleme/reticle çerçeveler) korunup koyu zeminde keskinleştirildi.

### 02 · İş yapan tipografi
Eşleştirilmiş display + body font; ikisi de Inter veya Roboto değil. Ölçek ve ağırlık hiyerarşiyi taşır.
> **GÜNCEL:** `Instrument Serif` (display, tek ağırlık 400 — hiyerarşi boyutla kurulur, faux-bold yok:
> `font-synthesis-weight: none`) + `Plus Jakarta Sans` (body) + `JetBrains Mono` (etiket/koordinat).

### 03 · Kısıtlı renk sistemi
3–5 renk, tutarlı kullanım. Gökkuşağı yok. Premium his süslemeyle değil, **kısıtlamayla** gelir.
> **GÜNCEL (Navy):** lacivert zemin / fildişi metin / terracotta (birincil vurgu: "Kal." noktası,
> buton hover) / teal (ızgara, çizgi, etiket, reticle). 5 token, tutarlı kullanım — `globals.css :root`.

### 04 · Nefes alan hiyerarşi
Boşluk, ölçek ve kontrast; gözü zorlanmadan yönlendirir. Net birincil / ikincil / üçüncül seviye.
> ✅ `.hero`/`.section` dikey boşlukları `clamp()` ile ekran boyutuna göre esner; mobilde ayrı küçültülmüş değerler.

### 05 · Niyetli görseller
Herkesin gördüğü Unsplash değil. Özel fotoğraf, sanat yönüne uygun üretilmiş görsel ya da
"sipariş edilmiş" hissi veren sıkı kürasyon.
> **GÜNCEL:** Fig.01 (Hero portre) ve proje thumbnail'leri artık **hedefleme reticle** (kenar-orta
> tikleri) + teal köşe braketleriyle çerçeveli — sıradan resim kutusu değil, "commissioned" hissi.
> Gerçek portre/proje görseli hâlâ kullanıcı tarafından eklenecek; stok görsel kullanılmayacak.

### 06 · Fısıldayan hareket
Mikro-etkileşimler ve scroll davranışı el yapımı hissettirir — "AOS-fade-up slop" değil.
Çıta: bir tasarımcı onaylar, gözünü devirmez.
> ✅ Aşağıdan-kayma (`translateY`) reveal animasyonu **kaldırıldı** — artık sadece ince opaklık
> geçişi (`reveal`/`reveal-up`). Hover'larda pürüzsüz renk/çizgi geçişleri, smooth-scroll anchor'lar.

### 07 · Tasarlanmış mobil (küçültülmüş değil)
Telefon düzeni masaüstünün sıkıştırılmışı değil; ayrı kararlar. Ucuz sitelerin %90'ı burada çöker.
> ✅ Mobilde ayrı boşluk/gap/font-size kararları + 560px altı için CTA'lar tam genişlik dikey dizilim,
> min 44–50px dokunma hedefleri (nav-toggle, butonlar, sosyal linkler) — baş parmak ergonomisi.

### 08 · Görünmeyen pahalı işler
Sub-2sn yükleme, WCAG AA kontrast, klavye navigasyonu, semantik HTML, gerçek meta etiketleri.
Görünmez ama "bu site hızlı ve çalışıyor" hissi verir.
> ✅ Başlık hiyerarşisi düzeltildi: her bölüm gerçek bir `<h2>` (önceden `<span>`), `<h1>`'den
> doğrudan `<h3>`'e atlama yok. Proje/deneyim kartları `<article>`. `:focus-visible` halkaları,
> `robots.txt`/`sitemap.xml`, semantik `<main>`. Navy/fildişi kontrast oranı ~13:1 (AA/AAA üstü).

---

## Bölüm Bazlı Denetim

| Bölüm | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | Notlar |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|---|
| Hero | ✅ | ✅ | ✅ | ✅ | ⏳ | ✅ | ✅ | ✅* | Navy zemin, Instrument Serif başlık, reticle çerçeveli Fig.01. 05: gerçek portre bekleniyor (*perf testi sırası gelince) |
| Hakkımda | ✅ | ✅ | ✅ | ✅ | — | ✅ | ✅ | ✅ | Spec-sheet künye (İTÜ — Matematik Müh.). h2 başlık. Semantik dl/dt/dd |
| Beceriler (yeni) | ✅ | ✅ | ✅ | ✅ | — | ✅ | ✅ | ✅ | 3 grup × etiket bulutu (Programlama, Matematik, Araçlar). h2 + h3 grup başlıkları. Admin'den düzenlenebilir (skills.label/intro) |
| Deneyim & Liderlik | ✅ | ✅ | ✅ | ✅ | — | ✅ | ✅ | ✅ | Dikey timeline, DB'den. h2 + h3 (rol). Boş durumda "Yakında" |
| Projeler | ✅ | ✅ | ✅ | ✅ | ⏳ | ✅ | ✅ | ✅ | Kart ızgarası, DB'den, reticle köşeli thumbnail. h2 + h3 (proje adı). 05: görsel admin'den eklenecek |
| İletişim | ✅ | ✅ | ✅ | ✅ | — | ✅ | ✅ | ✅ | h2 (etiket) + h3 (lead). Mail + sosyal |

**Yeni (bu turda eklenen):** Beceriler bölümü, ScrollToTop (yukarı çık) FAB. Bölüm sayısı 4→5 (numaralandırma `/05` olarak güncellendi).

## Backend / Admin (yeni)

- **Stack:** Next.js 14 (App Router) + Tailwind + Prisma + SQLite. Tasarım `globals.css`'te token sistemiyle korundu.
- **Admin:** `/admin` (şifreli, HMAC oturum çerezi). Tüm metinler + deneyim/proje **ekle-düzenle-sil-sırala** formlarla.
- **İçerik:** veritabanından sunucu tarafında render — panelden yazılan kalıcı.
- ⚠️ Yayın öncesi: `.env` içindeki `ADMIN_PASSWORD` değiştirilmeli; SQLite→Postgres (Vercel) geçişi opsiyonel.

## Dark-Luxury / Navy yükseltmesi (bu tur)

- **Palet:** `:root` token'ları (`globals.css`) Navy'ye çevrildi — değişken *adları* (`--paper`, `--ink`...)
  aynı kaldı, sadece *değerleri* değişti, böylece tüm bileşenler otomatik geçti.
- **Tipografi:** Fraunces/Hanken Grotesk → Instrument Serif/Plus Jakarta Sans (`layout.tsx`,
  `tailwind.config.ts`, tüm `var(--font-*)` referansları).
- **Hareket:** Fade-up (kayma) kaldırıldı, sadece opaklık geçişi kaldı.
- **Imagery:** Reticle (hedefleme) çerçeveler — Hero plate + proje thumbnail.
- **Mobil:** 560px altı için ayrı dokunma-hedefi/dizilim kuralları.
- **Semantik düzeltme:** Her bölümün etiketi (`01/05 — ...`) artık gerçek `<h2>` (önceden `<span>`);
  `Contact` bölümünde lead artık `<h3>` — tutarlı `h1→h2→h3` hiyerarşisi, atlama yok.
- **Admin tamlık düzeltmesi:** Beceriler bölümü başlık/açıklaması (`skills.label`, `skills.intro`)
  admin panelinde düzenlenebilir hale getirildi (önceden formda alanı yoktu) + seed'e eklendi.
- ⚠️ OG paylaşım görseli (`opengraph-image.tsx`) ve favicon (`icon.tsx`) yeni Navy renklerine güncellendi.

## Vitrin eklemeleri (madde 05 & 08)

- **SEO + sosyal paylaşım:** `metadataBase`, Open Graph + Twitter meta, otomatik üretilen **og:image** (`opengraph-image.tsx`, edge), **favicon** (`icon.tsx`), `robots.ts`, `sitemap.ts`. ✅
- **CV butonu:** Hero'da, admin'den `hero.cvUrl` girilince görünür.
- **Proje görselleri:** her projeye `image` (thumbnail) — admin'den URL.
- **Sticky nav + aktif bölüm vurgusu** (scroll-spy) + özel **404** sayfası. ✅
- ⚠️ Yayın: `.env` `NEXT_PUBLIC_SITE_URL`'yi gerçek alan adıyla değiştir (og:image + sitemap mutlak URL için).
- Not (Satori/og): ImageResponse çoklu-gradient `backgroundImage`'i desteklemiyor — OG'de düz zemin kullanıldı.

**Lejant:** ✅ geçti · ⚠️ dikkat/iyileştir · ⏳ içerik bekliyor · 🔄 ileride test · — uygulanmadı/sıra gelmedi
