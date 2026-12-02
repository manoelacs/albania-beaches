import { afterEach, describe, expect, it, vi } from "vitest";
import { BEACHES } from "@/data/beaches";
import { classify, getCurrentConditions } from "./conditions";
import { compass, readingTime, temperature } from "./format";

describe("classify", () => {
  it("is calm with small waves and light wind", () => {
    expect(classify({ waveHeight: 0.2, windSpeed: 8 }).level).toBe("calm");
  });
  it("is fine for swimming with moderate waves", () => {
    expect(classify({ waveHeight: 0.5, windSpeed: 12 }).level).toBe("good");
  });
  it("flags medium hazard from waves or wind", () => {
    expect(classify({ waveHeight: 0.9, windSpeed: 5 }).level).toBe("medium");
    expect(classify({ waveHeight: 0.2, windSpeed: 30 }).level).toBe("medium");
  });
  it("flags high hazard", () => {
    expect(classify({ waveHeight: 1.8, windSpeed: 10 }).level).toBe("high");
    expect(classify({ waveHeight: 0.4, windSpeed: 45 }).level).toBe("high");
  });
  it("has no status without sea data", () => {
    expect(classify(undefined).level).toBe("unknown");
    expect(classify({ waveHeight: null, windSpeed: 10 }).level).toBe("unknown");
  });
  it("uses wind alone for lakes", () => {
    expect(classify({ waveHeight: null, windSpeed: 10 }, true).level).toBe("calm");
    expect(classify({ waveHeight: null, windSpeed: 35 }, true).level).toBe("medium");
  });
});

describe("getCurrentConditions", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("matches batched readings back to beaches, skipping lakes for the marine call", async () => {
    const sea = BEACHES.find((b) => !b.lake)!;
    const lake = BEACHES.find((b) => b.lake)!;
    const urls: string[] = [];
    vi.stubGlobal("fetch", async (url: string) => {
      urls.push(url);
      const body = url.includes("marine")
        ? { current: { time: "2026-07-14T10:15", wave_height: 0.4, wave_period: 5, sea_surface_temperature: 25.2 } }
        : [
            { current: { time: "2026-07-14T10:15", temperature_2m: 30, wind_speed_10m: 12, wind_direction_10m: 315, weather_code: 0 } },
            { current: { time: "2026-07-14T10:15", temperature_2m: 27, wind_speed_10m: 6, wind_direction_10m: 90, weather_code: 1 } },
          ];
      return new Response(JSON.stringify(body));
    });

    const result = await getCurrentConditions([sea, lake]);

    expect(urls.find((u) => u.includes("marine"))).toContain(`latitude=${sea.lat}&`);
    expect(result.get(sea.slug)).toMatchObject({ airTemp: 30, seaTemp: 25.2, waveHeight: 0.4, windSpeed: 12 });
    expect(result.get(lake.slug)).toMatchObject({ airTemp: 27, seaTemp: null, waveHeight: null });
  });

  it("returns empty readings instead of throwing when the API fails", async () => {
    vi.stubGlobal("fetch", async () => new Response("down", { status: 500 }));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await getCurrentConditions(BEACHES.slice(0, 3));
    expect(result.size).toBe(0);
  });
});

describe("format", () => {
  it("converts compass directions", () => {
    expect(compass(0)).toBe("N");
    expect(compass(350)).toBe("N");
    expect(compass(225)).toBe("SW");
    expect(compass(null)).toBe("–");
  });
  it("converts temperatures", () => {
    expect(temperature(25, "C")).toBe("25°C");
    expect(temperature(25, "F")).toBe("77°F");
  });
  it("formats reading times", () => {
    expect(readingTime("2026-07-14T10:15")).toBe("10:15 on 14 Jul");
  });
});

describe("beach data", () => {
  it("has unique slugs and coordinates inside Albania", () => {
    expect(new Set(BEACHES.map((b) => b.slug)).size).toBe(BEACHES.length);
    for (const b of BEACHES) {
      expect(b.lat).toBeGreaterThan(39.6);
      expect(b.lat).toBeLessThan(42.7);
      expect(b.lon).toBeGreaterThan(19.2);
      expect(b.lon).toBeLessThan(21.1);
    }
  });
});
