import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { formatBytes, type CircleFile } from "@/lib/types";
import { deleteFile, toggleVisibility, logoutAction } from "./actions";
export const dynamic = "force-dynamic";
export default async function Admin() {
  if (!(await isAdmin())) redirect("/admin/login");
  const { data } = await supabaseAdmin().from("files").select("*").order("created_at", { ascending: false });
  const files = (data || []) as CircleFile[];
  const total = files.reduce((n, f) => n + f.size, 0);
  const visible = files.filter(f => f.visible).length;
  return <main className="shell admin-shell"><section className="admin-welcome"><div><span className="eyebrow">CIRCLE CONTROL ROOM</span><h1>Your library,<br/><em>your rules.</em></h1><p>Manage the files your circle can access.</p></div><div className="admin-buttons"><a className="primary-button" href="/admin/upload">＋ Upload files</a><form action={logoutAction}><button className="secondary-button">Log out</button></form></div></section><section className="stats-grid"><div className="stat-card"><span>Total files</span><strong>{files.length}</strong></div><div className="stat-card"><span>Public files</span><strong>{visible}</strong></div><div className="stat-card"><span>Storage used</span><strong>{formatBytes(total)}</strong></div></section><section className="table-panel"><div className="section-heading"><div><span className="eyebrow">LIBRARY MANAGEMENT</span><h2>All files</h2></div><a href="/" className="text-link">View public library ↗</a></div><div className="table-wrap"><table><thead><tr><th>File</th><th>Category</th><th>Size</th><th>Visibility</th><th>Actions</th></tr></thead><tbody>{files.length ? files.map(f => <tr key={f.id}><td><strong>{f.title}</strong><small>{f.original_name}</small></td><td>{f.category}</td><td>{formatBytes(f.size)}</td><td><span className={`status ${f.visible ? "live" : "hidden"}`}>{f.visible ? "Public" : "Hidden"}</span></td><td><div className="actions"><form action={toggleVisibility}><input type="hidden" name="id" value={f.id}/><input type="hidden" name="visible" value={String(f.visible)}/><button className="small-button">{f.visible ? "Hide" : "Publish"}</button></form><form action={deleteFile}><input type="hidden" name="id" value={f.id}/><button className="small-button danger">Delete</button></form></div></td></tr>) : <tr><td colSpan={5} className="table-empty">No files uploaded yet.</td></tr>}</tbody></table></div></section></main>;
}
