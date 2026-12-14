 "use server";
import { createAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";

function safeEqual(a: string, b: string) {
  const ah = createHash("sha256").update(a).digest();
  const bh = createHash("sha256").update(b).digest();
  return timingSafeEqual(ah, bh);
}
export async function login(formData: FormData) {
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  const expectedUser = process.env.ADMIN_USERNAME || "admin";
  const expectedPass = process.env.ADMIN_PASSWORD || "";
  if (!expectedPass || !safeEqual(username, expectedUser) || !safeEqual(password, expectedPass)) redirect("/admin/login?error=1");
  await createAdminSession();
  redirect("/admin");
}
export async function logout() {
  const jar = await cookies();
  jar.delete("circle_admin");
  redirect("/");
}
