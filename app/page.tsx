import { supabaseAdmin } from "@/lib/supabase";
import { FileCard } from "@/components/FileCard";
import type { CircleFile } from "@/lib/types";
import { Search } from "lucide-react";

export const dynamic = "force-dynamic";
export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams;
  const q = (params.q || "").trim().slice(0, 100);
  const category = (params.category || "").trim().slice(0, 60);
  let query = supabaseAdmin().from("files").select("*").eq("visible", true).order("created_at", { ascending: false });
  if (q) query = query.or(`title.ilike.%${q.replace(/[%_,]/g, " ")}%,description.ilike.%${q.replace(/[%_,]/g, " ")}%,original_name.ilike.%${q.replace(/[%_,]/g, " ")}%`);
  if (category) query = query.eq("category", category);
  const [{ data: files }, { data: categories }, { count }] = await Promise.all([
    query.limit(200),
    supabaseAdmin().from("files").select("category").eq("visible", true),
    supabaseAdmin().from("files").select("*", { count: "exact", head: true }).eq("visible", true)
  ]);
  const cats = [...new Set((categories || []).map((x: any) => x.category).filter(Boolean))].sort();
  return <main className="shell"><section className="hero"><span className="pill"><i/> THE CIRCLE LIBRARY</span><h1>Everything you need,<br/><em>in one place.</em></h1><p>A shared collection of useful files, ready when you need them.</p><form className="search-form" action="/"><label className="search-input"><Search size={18}/><input name="q" defaultValue={q} placeholder="Search files by name or keyword..."/></label><select name="category" defaultValue={category}><option value="">All categories</option>{cats.map(c => <option key={c} value={c}>{c}</option>)}</select><button type="submit">Search <span>→</span></button></form><div className="hero-foot"><span>{count || 0} shared {(count || 0) === 1 ? "file" : "files"}</span><span>Open library · No account needed</span></div></section><section className="library"><div className="section-heading"><div><span className="eyebrow">BROWSE COLLECTION</span><h2>{q || category ? "Search results" : "Latest additions"}</h2></div><span className="result-count">{files?.length || 0} results</span></div><div className="file-grid">{files?.length ? files.map((f: CircleFile) => <FileCard key={f.id} file={f}/>) : <div className="empty"><div className="empty-icon">⌕</div><h3>No files found</h3><p>Try another search or category.</p></div>}</div></section></main>;
}
