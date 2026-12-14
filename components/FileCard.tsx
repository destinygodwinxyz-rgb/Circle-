import { Download } from "lucide-react";
import type { CircleFile } from "@/lib/types";
import { formatBytes } from "@/lib/types";
export function FileCard({ file }: { file: CircleFile }) {
  const ext = file.original_name.split(".").pop()?.toUpperCase().slice(0, 5) || "FILE";
  return <article className="file-card"><div className="file-icon">{ext}</div><div className="file-info"><span className="eyebrow">{file.category || "Other"}</span><h3>{file.title}</h3><p>{file.description || file.original_name}</p><div className="file-meta"><span>{formatBytes(file.size)}</span><span>{new Date(file.created_at).toLocaleDateString()}</span></div></div><a className="download-link" href={`/api/download/${file.id}`} aria-label={`Download ${file.title}`}><Download size={18}/></a></article>;
}
