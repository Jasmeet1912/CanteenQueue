import "./globals.css";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: { default: "Canteen Queue", template: "%s | Canteen Queue" },
  description: "Order ahead, get a token, skip the shouting. Canteen ordering and queue management.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main className="page-shell mx-auto w-full">{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner mx-auto w-full max-w-[1100px] px-6">
            <Link href="/" className="footer-brand"><span className="brand-mark" aria-hidden="true">CQ</span><span>Canteen Queue</span></Link>
            <p>Good food, a little less waiting.</p>
            <Link href="/queue" className="footer-link">Check the live queue <span aria-hidden="true">→</span></Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
