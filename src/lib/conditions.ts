import type { Beach } from "@/data/beaches";

// Live readings from Open-Meteo (free, no API key). The marine model works on a
// grid of a few kilometres, so neighbouring beaches often share one reading.

const MARINE_URL = "https://marine-api.open-meteo.com/v1/marine";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const REVALIDATE_SECONDS = 30 * 60;

export type Conditions = {
  time: string;
  airTemp: number | null;
  seaTemp: number | null;
  waveHeight: number | null;
  wavePeriod: number | null;
  windSpeed: number | null;
  windDirection: number | null;
  weatherCode: number | null;
};

export type HourlyPoint = {
  time: string;
  airTemp: number | null;
  waveHeight: number | null;
  windSpeed: number | null;
  windDirection: number | null;
  weatherCode: number | null;
};

export type StatusLevel = "calm" | "good" | "medium" | "high" | "unknown";

export type Status = { level: StatusLevel; label: string };

type OpenMeteoBlock = Record<string, (number | null)[] | number | string | null>;
type OpenMeteoResponse = { current?: OpenMeteoBlock; hourly?: OpenMeteoBlock };

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

async function getJson(url: string): Promise<OpenMeteoResponse | OpenMeteoResponse[]> {
  const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}: ${await res.text()}`);
  return res.json();
}

function coords(beaches: Beach[]) {
  return `latitude=${beaches.map((b) => b.lat).join(",")}&longitude=${beaches.map((b) => b.lon).join(",")}`;
}

// A single location comes back as an object, several as an array.
const asArray = <T,>(v: T | T[]): T[] => (Array.isArray(v) ? v : [v]);

/** Current conditions for every beach, in two batched requests. Missing data is null, never an error. */
export async function getCurrentConditions(beaches: Beach[]): Promise<Map<string, Conditions>> {
  const result = new Map<string, Conditions>();
  if (beaches.length === 0) return result;
  const sea = beaches.filter((b) => !b.lake);

  const [weather, marine] = await Promise.all([
    getJson(`${WEATHER_URL}?${coords(beaches)}&current=temperature_2m,wind_speed_10m,wind_direction_10m,weather_code&timezone=Europe%2FTirane`)
      .then(asArray)
      .catch((e) => (console.error(e), [] as OpenMeteoResponse[])),
    sea.length
      ? getJson(`${MARINE_URL}?${coords(sea)}&current=wave_height,wave_period,sea_surface_temperature&cell_selection=sea&timezone=Europe%2FTirane`)
          .then(asArray)
          .catch((e) => (console.error(e), [] as OpenMeteoResponse[]))
      : Promise.resolve([] as OpenMeteoResponse[]),
  ]);

  const marineBySlug = new Map(sea.map((b, i) => [b.slug, marine[i]?.current]));
  beaches.forEach((b, i) => {
    const w = weather[i]?.current;
    const m = marineBySlug.get(b.slug);
    if (!w && !m) return;
    result.set(b.slug, {
      time: String(w?.time ?? m?.time ?? ""),
      airTemp: num(w?.temperature_2m),
      windSpeed: num(w?.wind_speed_10m),
      windDirection: num(w?.wind_direction_10m),
      weatherCode: num(w?.weather_code),
      seaTemp: num(m?.sea_surface_temperature),
      waveHeight: num(m?.wave_height),
      wavePeriod: num(m?.wave_period),
    });
  });
  return result;
}

/** The next 24 hours for one beach, hour by hour. */
export async function getHourlyForecast(beach: Beach): Promise<HourlyPoint[]> {
  const loc = `latitude=${beach.lat}&longitude=${beach.lon}`;
  const [weather, marine] = await Promise.all([
    getJson(`${WEATHER_URL}?${loc}&hourly=temperature_2m,wind_speed_10m,wind_direction_10m,weather_code&forecast_hours=24&timezone=Europe%2FTirane`)
      .then((r) => asArray(r)[0])
      .catch((e) => (console.error(e), undefined)),
    beach.lake
      ? Promise.resolve(undefined)
      : getJson(`${MARINE_URL}?${loc}&hourly=wave_height&forecast_hours=24&cell_selection=sea&timezone=Europe%2FTirane`)
          .then((r) => asArray(r)[0])
          .catch((e) => (console.error(e), undefined)),
  ]);

  const times = (weather?.hourly?.time as string[] | undefined) ?? [];
  const at = (block: OpenMeteoBlock | undefined, key: string, i: number) =>
    num((block?.[key] as (number | null)[] | undefined)?.[i]);
  const marineIndex = new Map(((marine?.hourly?.time as string[] | undefined) ?? []).map((t, i) => [t, i]));

  return times.map((time, i) => {
    const mi = marineIndex.get(time);
    return {
      time,
      airTemp: at(weather?.hourly, "temperature_2m", i),
      windSpeed: at(weather?.hourly, "wind_speed_10m", i),
      windDirection: at(weather?.hourly, "wind_direction_10m", i),
      weatherCode: at(weather?.hourly, "weather_code", i),
      waveHeight: mi === undefined ? null : at(marine?.hourly, "wave_height", mi),
    };
  });
}

/**
 * A rough swimming status from waves and wind. This is guidance only, not an
 * official flag: lifeguards and local flags always take precedence.
 */
export function classify(c: Pick<Conditions, "waveHeight" | "windSpeed"> | undefined, lake = false): Status {
  if (!c) return { level: "unknown", label: "No data" };
  const wave = c.waveHeight;
  const wind = c.windSpeed;
  if (wave === null && (!lake || wind === null)) return { level: "unknown", label: "No data" };

  if ((wave ?? 0) >= 1.5 || (wind ?? 0) >= 40) return { level: "high", label: "High hazard" };
  if ((wave ?? 0) >= 0.75 || (wind ?? 0) >= 28) return { level: "medium", label: "Medium hazard" };
  if ((wave ?? 0) < 0.3 && (wind ?? 0) < 15) return { level: "calm", label: "Calm" };
  return { level: "good", label: "Swimming conditions" };
}
