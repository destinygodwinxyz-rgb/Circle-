import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { randomUUID } from "crypto";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Choose a file first." }, { status: 400 });
    const max = 4 * 1024 * 1024;
    if (file.size > max) return NextResponse.json({ error: "This simple Vercel upload form supports files up to 4 MB. Larger uploads need a direct-to-Supabase upload flow." }, { status: 413 });
    const title = String(form.get("title") || file.name).trim().slice(0, 120);
    const description = String(form.get("description") || "").trim().slice(0, 500);
    const category = String(form.get("category") || "Other").trim().slice(0, 60) || "Other";
    const visible = form.get("visible") === "on";
    const safeName = file.name.replace(/[^\w.\-() ]/g, "_").slice(0, 160);
    const storagePath = `${new Date().toISOString().slice(0,10)}/${randomUUID()}-${safeName}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    const db = supabaseAdmin();
    const { error: uploadError } = await db.storage.from("circle-files").upload(storagePath, bytes, { contentType: file.type || "application/octet-stream", upsert: false });
    if (uploadError) throw uploadError;
    const { error: insertError } = await db.from("files").insert({
      title, description, category, original_name: file.name, storage_path: storagePath,
      mime_type: file.type || "application/octet-stream", size: file.size, visible
    });
    if (insertError) {
      await db.storage.from("circle-files").remove([storagePath]);
      throw insertError;
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Circle upload error:", error);
    return NextResponse.json({ error: "Upload failed. Check storage setup and try again." }, { status: 500 });
  }
}
