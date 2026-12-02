import { BEACHES, REGIONS } from "@/data/beaches";
import { BeachCard } from "@/components/BeachCard";
import { getCurrentConditions } from "@/lib/conditions";
import { readingTime } from "@/lib/format";

export const revalidate = 1800;

export default async function Home() {
  const conditions = await getCurrentConditions(BEACHES);
  const top = BEACHES.filter((b) => b.top);
  const time = conditions.values().next().value?.time;

  return (
    <main>
      <section className="hero">
        <div className="container-wide">
          <h1>Albania&rsquo;s beaches, right now.</h1>
          <p>Sea temperature, waves and wind for {BEACHES.length} beaches, from Velipojë to Ksamil.</p>
          {time && <p className="small">Readings from {readingTime(time)} (Albanian time)</p>}
          <nav className="region-links" aria-label="Regions">
            {REGIONS.map((r) => (
              <a key={r.id} href={`#${r.id}`}>{r.name}</a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container-wide stack-lg">
        <section className="stack">
          <h2>Top beaches</h2>
          <div className="grid">
            {top.map((b) => (
              <BeachCard key={b.slug} beach={b} conditions={conditions.get(b.slug)} />
            ))}
          </div>
        </section>

        {REGIONS.map((r) => (
          <section key={r.id} id={r.id} className="stack">
            <div>
              <h2>{r.name}</h2>
              <p className="muted">{r.blurb}</p>
            </div>
            <div className="grid">
              {BEACHES.filter((b) => b.region === r.id).map((b) => (
                <BeachCard key={b.slug} beach={b} conditions={conditions.get(b.slug)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
