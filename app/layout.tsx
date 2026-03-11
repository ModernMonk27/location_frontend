import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Mumbai Firm Delivery Console",
  description: "PWA for address lookup and live delivery agent tracking.",
  applicationName: "Mumbai Firm Delivery",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ]
  }
};

export const viewport: Viewport = {
  themeColor: "#0c1020"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="font-display">
        <header className="border-b border-ink/10 bg-white/90">
          <div className="container-page flex items-center justify-between py-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Mumbai Firm</p>
              <h1 className="text-lg font-semibold text-ink">Delivery Operations</h1>
            </div>
            <nav className="flex gap-3 text-sm font-medium text-ink/70">
              <Link className="rounded-full px-4 py-2 transition hover:bg-ink/5" href="/">
                Home
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-ink/5" href="/address-lookup">
                Address Lookup
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-ink/5" href="/live-tracking">
                Live Tracking
              </Link>
            </nav>
          </div>
        </header>
        <main className="container-page pt-10">{children}</main>
      </body>
    </html>
  );
}
