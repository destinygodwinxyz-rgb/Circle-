export type CircleFile = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  original_name: string;
  storage_path: string;
  mime_type: string;
  size: number;
  visible: boolean;
  created_at: string;
};
export function formatBytes(bytes: number) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, i)).toFixed(i ? 1 : 0)} ${units[i]}`;
}
