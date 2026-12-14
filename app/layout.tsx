import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Circle — Your files, one place",
  description: "A shared collection of useful files, ready when you need them."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header /><div className="page">{children}</div><footer className="footer"><span>© {new Date().getFullYear()} Circle</span><span>Your files. One place.</span></footer></body></html>;
}
