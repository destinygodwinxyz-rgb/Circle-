import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { login } from "./actions";
export const dynamic = "force-dynamic";
export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const params = await searchParams;
  return <main className="auth-shell"><section className="auth-card"><span className="pill"><i/> PRIVATE ACCESS</span><h1>Welcome<br/><em>back.</em></h1><p>Sign in to manage your Circle library.</p><form action={login} className="stack"><label>Username<input name="username" autoComplete="username" required/></label><label>Password<input name="password" type="password" autoComplete="current-password" required/></label><button className="primary-button" type="submit">Sign in <span>→</span></button>{params.error && <p className="error">Invalid username or password.</p>}</form><a className="back-link" href="/">← Back to public library</a></section></main>;
}
