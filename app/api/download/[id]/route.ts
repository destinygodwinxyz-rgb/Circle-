import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
export const runtime = "nodejs";
export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const db = supabaseAdmin();
  const { data, error } = await db.from("files").select("title,original_name,storage_path,mime_type,visible").eq("id", id).eq("visible", true).single();
  if (error || !data) return NextResponse.json({ error: "File not found." }, { status: 404 });
  const { data: signed, error: signError } = await db.storage.from("circle-files").createSignedUrl(data.storage_path, 60);
  if (signError || !signed?.signedUrl) return NextResponse.json({ error: "Could not prepare download." }, { status: 500 });
  return NextResponse.redirect(signed.signedUrl);
}
