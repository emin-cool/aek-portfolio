import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <div className="blueprint" aria-hidden="true" />
      <main
        className="wrap"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <span className="eyebrow">
          <span className="dot" /> HATA — 404
        </span>
        <h1
          style={{
            fontFamily: "var(--font-serif), serif",
            fontSize: "clamp(64px, 14vw, 160px)",
            fontWeight: 500,
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
          }}
        >
          Sayfa <span style={{ color: "var(--terra)" }}>yok.</span>
        </h1>
        <p style={{ maxWidth: "46ch", color: "var(--ink)", opacity: 0.82, fontSize: 18, lineHeight: 1.7 }}>
          Aradığın koordinatta bir şey bulamadık. Ana sayfaya dönüp baştan başlayalım.
        </p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 8 }}>
          Ana sayfaya dön <span className="arr">↗</span>
        </Link>
      </main>
    </>
  );
}
