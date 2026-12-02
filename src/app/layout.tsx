import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { UnitProvider, UnitToggle } from "@/components/Units";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Albania Beaches: which beach today?", template: "%s · Albania Beaches" },
  description: "Live sea temperature, waves and wind for every beach in Albania, from Velipojë to Ksamil.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <UnitProvider>
          <header className="site-header">
            <div className="container-wide row between">
              <Link href="/" className="brand">
                <span aria-hidden>🌊</span> Albania Beaches
              </Link>
              <nav className="row">
                <Link href="/">Beaches</Link>
                <Link href="/map">Map</Link>
                <UnitToggle />
              </nav>
            </div>
          </header>
          {children}
          <footer className="site-footer">
            <div className="container-wide stack-sm">
              <p>
                Conditions come from <a href="https://open-meteo.com/">Open-Meteo</a> forecast models and are updated every
                30 minutes. Readings cover an area of a few kilometres, not one exact spot, and the swimming status is a rough
                guide from waves and wind. Always follow lifeguards and local flags.
              </p>
              <p className="muted">Map data © OpenStreetMap contributors.</p>
            </div>
          </footer>
        </UnitProvider>
      </body>
    </html>
  );
}
