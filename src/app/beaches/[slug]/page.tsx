import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BEACHES, beachBySlug, regionById } from "@/data/beaches";
import { TYPE_LABEL } from "@/components/BeachCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Temp } from "@/components/Units";
import { classify, getCurrentConditions, getHourlyForecast } from "@/lib/conditions";
import { compass, hourOf, kmh, metres, readingTime, seconds, weather } from "@/lib/format";

export const revalidate = 1800;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BEACHES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const beach = beachBySlug((await params).slug);
  if (!beach) return {};
  return {
    title: `${beach.name}, ${beach.locality}`,
    description: `Live sea temperature, waves and wind at ${beach.name}. ${beach.description}`,
  };
}

export default async function BeachPage({ params }: Props) {
  const beach = beachBySlug((await params).slug);
  if (!beach) notFound();

  const region = regionById(beach.region);
  const [current, hourly] = await Promise.all([getCurrentConditions([beach]), getHourlyForecast(beach)]);
  const c = current.get(beach.slug);
  const sky = weather(c?.weatherCode ?? null, c?.time);
  const nearby = BEACHES.filter((b) => b.region === beach.region && b.slug !== beach.slug).slice(0, 6);

  return (
    <main className="container-wide stack-lg">
      <div className="stack-sm">
        <p className="small">
          <Link href="/">Beaches</Link> / <Link href={`/#${region.id}`}>{region.name}</Link>
        </p>
        <div className="row between">
          <h1>{beach.name}</h1>
          <StatusBadge status={classify(c, beach.lake)} />
        </div>
        <p className="muted">
          {beach.locality} · {TYPE_LABEL[beach.type]}
          {c?.time && <> · Readings from {readingTime(c.time)}</>}
        </p>
      </div>

      <section className="stats">
        <div className="stat">
          <span className="stat-label">Air</span>
          <span className="stat-value"><Temp c={c?.airTemp ?? null} /></span>
          {sky.text && <span className="muted small">{sky.icon} {sky.text}</span>}
        </div>
        {!beach.lake && (
          <div className="stat">
            <span className="stat-label">Sea</span>
            <span className="stat-value"><Temp c={c?.seaTemp ?? null} /></span>
          </div>
        )}
        {!beach.lake && (
          <div className="stat">
            <span className="stat-label">Waves</span>
            <span className="stat-value">{metres(c?.waveHeight ?? null)}</span>
            <span className="muted small">Period {seconds(c?.wavePeriod ?? null)}</span>
          </div>
        )}
        <div className="stat">
          <span className="stat-label">Wind</span>
          <span className="stat-value">{kmh(c?.windSpeed ?? null)}</span>
          <span className="muted small">From the {compass(c?.windDirection ?? null)}</span>
        </div>
      </section>

      <section className="card stack-sm">
        <p>{beach.description}</p>
        {beach.access && (
          <p>
            <strong>Getting there:</strong> {beach.access}
          </p>
        )}
        <div className="row">
          <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${beach.lat},${beach.lon}`} target="_blank" rel="noreferrer">
            Directions
          </a>
          <Link className="btn btn-quiet" href={`/map?beach=${beach.slug}`}>
            Show on map
          </Link>
        </div>
      </section>

      {hourly.length > 0 && (
        <section className="stack-sm">
          <h2>Next 24 hours</h2>
          <div className="table-scroll">
            <table className="hourly">
              <thead>
                <tr>
                  <th scope="row">Time</th>
                  {hourly.map((h) => <th key={h.time} scope="col">{hourOf(h.time)}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Sky</th>
                  {hourly.map((h) => <td key={h.time} title={weather(h.weatherCode, h.time).text}>{weather(h.weatherCode, h.time).icon}</td>)}
                </tr>
                <tr>
                  <th scope="row">Air</th>
                  {hourly.map((h) => <td key={h.time}><Temp c={h.airTemp} /></td>)}
                </tr>
                {!beach.lake && (
                  <tr>
                    <th scope="row">Waves</th>
                    {hourly.map((h) => <td key={h.time}>{metres(h.waveHeight)}</td>)}
                  </tr>
                )}
                <tr>
                  <th scope="row">Wind</th>
                  {hourly.map((h) => (
                    <td key={h.time}>
                      {h.windSpeed === null ? "–" : Math.round(h.windSpeed)} <span className="muted">{compass(h.windDirection)}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="muted small">Wind in km/h.</p>
        </section>
      )}

      {nearby.length > 0 && (
        <section className="stack-sm">
          <h2>More in {region.name}</h2>
          <ul className="chips">
            {nearby.map((b) => (
              <li key={b.slug}>
                <Link href={`/beaches/${b.slug}`}>{b.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
