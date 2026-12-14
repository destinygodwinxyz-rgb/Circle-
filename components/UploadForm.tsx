 "use client";
import { useState } from "react";
export function UploadForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage("");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/upload", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Upload failed.");
      window.location.href = "/admin";
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed.");
      setBusy(false);
    }
  }
  return <form onSubmit={submit} className="stack"><label>Choose file<input type="file" name="file" required/></label><label>Display title<input name="title" maxLength={120} placeholder="e.g. Brand Guidelines" required/></label><label>Description<textarea name="description" rows={3} maxLength={500} placeholder="What is this file about?"/></label><label>Category<input name="category" maxLength={60} placeholder="e.g. Documents, Design, Resources" defaultValue="Other"/></label><label className="check-row"><input type="checkbox" name="visible" defaultChecked/> Make this file publicly available</label><button className="primary-button" disabled={busy}>{busy ? "Uploading…" : "Upload to Circle →"}</button>{message && <p className="error">{message}</p>}<p className="hint">Large files may take a while depending on your connection and your Supabase plan.</p></form>;
}
