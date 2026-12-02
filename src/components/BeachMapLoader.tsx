"use client";

import dynamic from "next/dynamic";
import type { MapBeach } from "./BeachMap";

// Leaflet touches `window` on import, so it only loads in the browser.
const BeachMap = dynamic(() => import("./BeachMap"), {
  ssr: false,
  loading: () => <div className="map map-loading">Loading map…</div>,
});

export function BeachMapLoader(props: { beaches: MapBeach[]; focus?: string }) {
  return <BeachMap {...props} />;
}
