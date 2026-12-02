import type { Metadata } from "next";
import { BEACHES } from "@/data/beaches";
import { BeachMapLoader } from "@/components/BeachMapLoader";
import { classify, getCurrentConditions } from "@/lib/conditions";
import { metres, temperature } from "@/lib/format";

export const metadata: Metadata = { title: "Map" };
export const revalidate = 1800;

export default async function MapPage({ searchParams }: { searchParams: Promise<{ beach?: string }> }) {
  const [{ beach: focus }, conditions] = await Promise.all([searchParams, getCurrentConditions(BEACHES)]);
  const beaches = BEACHES.map((b) => {
    const c = conditions.get(b.slug);
    const status = classify(c, b.lake);
    const summary = b.lake
      ? `Air ${temperature(c?.airTemp ?? null, "C")}`
      : `Sea ${temperature(c?.seaTemp ?? null, "C")} · Waves ${metres(c?.waveHeight ?? null)}`;
    return { slug: b.slug, name: b.name, lat: b.lat, lon: b.lon, level: status.level, label: status.label, summary };
  });

  return (
    <main className="container-wide stack">
      <h1>Beach map</h1>
      <ul className="legend small" aria-label="Legend">
        <li><span className="dot dot-calm" /> Calm</li>
        <li><span className="dot dot-good" /> Swimming conditions</li>
        <li><span className="dot dot-medium" /> Medium hazard</li>
        <li><span className="dot dot-high" /> High hazard</li>
      </ul>
      <BeachMapLoader beaches={beaches} focus={focus} />
    </main>
  );
}
