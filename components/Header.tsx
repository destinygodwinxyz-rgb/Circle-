import Link from "next/link";
export function Header() {
  return <header className="topbar"><Link className="brand" href="/"><span className="brand-mark">C</span><span>CIRCLE</span></Link><nav><Link href="/">Explore files</Link><Link className="nav-cta" href="/admin/login">Admin</Link></nav></header>;
}
