import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { UploadForm } from "@/components/UploadForm";
export const dynamic = "force-dynamic";
export default async function UploadPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  return <main className="shell narrow"><a className="back-link" href="/admin">← Dashboard</a><section className="upload-panel"><span className="eyebrow">ADD TO YOUR COLLECTION</span><h1>Upload a <em>file.</em></h1><p>Choose a file, give it a clear name and decide whether it appears in the public library.</p><UploadForm/></section></main>;
}
