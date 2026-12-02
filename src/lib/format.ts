const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

/** Where the wind comes from, as a compass point. */
export function compass(degrees: number | null): string {
  if (degrees === null) return "–";
  return COMPASS[Math.round((((degrees % 360) + 360) % 360) / 45) % 8];
}

export type TempUnit = "C" | "F";

export function temperature(celsius: number | null, unit: TempUnit): string {
  if (celsius === null) return "–";
  const value = unit === "F" ? celsius * 1.8 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
}

export function metres(value: number | null): string {
  return value === null ? "–" : `${value.toFixed(1)} m`;
}

export function seconds(value: number | null): string {
  return value === null ? "–" : `${Math.round(value)} s`;
}

export function kmh(value: number | null): string {
  return value === null ? "–" : `${Math.round(value)} km/h`;
}

/** "2026-07-14T10:15" (already in Albanian time) → "10:15 on 14 Jul". */
export function readingTime(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/.exec(iso);
  if (!m) return "";
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(m[2]) - 1];
  return `${m[4]} on ${Number(m[3])} ${month}`;
}

export function hourOf(iso: string): string {
  return iso.slice(11, 16);
}

/** WMO weather code → short text and an emoji. `time` (local ISO) picks night icons. */
export function weather(code: number | null, time?: string): { text: string; icon: string } {
  if (code === null) return { text: "", icon: "" };
  const hour = time ? Number(time.slice(11, 13)) : 12;
  const night = hour < 7 || hour >= 19;
  if (code === 0) return { text: "Clear", icon: night ? "🌙" : "☀️" };
  if (code <= 2) return { text: "Partly cloudy", icon: night ? "☁️" : "⛅" };
  if (code === 3) return { text: "Cloudy", icon: "☁️" };
  if (code <= 48) return { text: "Fog", icon: "🌫️" };
  if (code <= 57) return { text: "Drizzle", icon: "🌦️" };
  if (code <= 67) return { text: "Rain", icon: "🌧️" };
  if (code <= 77) return { text: "Snow", icon: "🌨️" };
  if (code <= 82) return { text: "Showers", icon: "🌦️" };
  return { text: "Thunderstorm", icon: "⛈️" };
}
