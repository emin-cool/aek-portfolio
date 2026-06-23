import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yönetim Paneli — AEK",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="blueprint" aria-hidden="true" />
      {children}
    </>
  );
}
