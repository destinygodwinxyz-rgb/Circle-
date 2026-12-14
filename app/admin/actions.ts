 "use server";
import { isAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteFile(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const id = String(formData.get("id") || "");
  const db = supabaseAdmin();
  const { data } = await db.from("files").select("storage_path").eq("id", id).single();
  if (data?.storage_path) await db.storage.from("circle-files").remove([data.storage_path]);
  await db.from("files").delete().eq("id", id);
  revalidatePath("/"); revalidatePath("/admin");
}
export async function toggleVisibility(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const id = String(formData.get("id") || "");
  const visible = String(formData.get("visible")) === "true";
  await supabaseAdmin().from("files").update({ visible: !visible }).eq("id", id);
  revalidatePath("/"); revalidatePath("/admin");
}
export async function logoutAction() {
  const { logout } = await import("./login/actions");
  await logout();
}
