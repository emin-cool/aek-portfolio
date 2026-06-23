import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";
import { login } from "../actions";

export const dynamic = "force-dynamic";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  if (isAuthed()) redirect("/admin");

  return (
    <div className="login-wrap">
      <form className="login-card" action={login}>
        <span className="eyebrow">
          <span className="dot" /> Yönetim
        </span>
        <h1>Giriş yap</h1>
        <p className="hint">İçeriği düzenlemek için yönetici şifreni gir.</p>

        {searchParams?.error && (
          <div className="login-error">Şifre hatalı. Tekrar dene.</div>
        )}

        <div className="field">
          <label htmlFor="password">Yönetici şifresi</label>
          <input
            id="password"
            name="password"
            type="password"
            autoFocus
            required
            placeholder="••••••••"
          />
        </div>

        <button className="abtn abtn-primary" type="submit" style={{ width: "100%", justifyContent: "center" }}>
          Giriş yap →
        </button>
      </form>
    </div>
  );
}
