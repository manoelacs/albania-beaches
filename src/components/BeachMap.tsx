"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { StatusLevel } from "@/lib/conditions";

export type MapBeach = {
  slug: string;
  name: string;
  lat: number;
  lon: number;
  level: StatusLevel;
  label: string;
  summary: string;
};

const COLORS: Record<StatusLevel, string> = {
  calm: "#1f9d6b",
  good: "#2a7fb8",
  medium: "#d98a1c",
  high: "#c8372d",
  unknown: "#8a979b",
};

const escape = (s: string) => s.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

export default function BeachMap({ beaches, focus }: { beaches: MapBeach[]; focus?: string }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current) return;
    const map = L.map(el.current, { scrollWheelZoom: true }).setView([40.8, 19.9], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    for (const b of beaches) {
      const marker = L.circleMarker([b.lat, b.lon], {
        radius: 8,
        color: "#ffffff",
        weight: 2,
        fillColor: COLORS[b.level],
        fillOpacity: 0.95,
      })
        .addTo(map)
        .bindPopup(
          `<strong><a href="/beaches/${b.slug}">${escape(b.name)}</a></strong><br>${escape(b.label)}<br><span>${escape(b.summary)}</span>`,
        );
      if (b.slug === focus) {
        map.setView([b.lat, b.lon], 12);
        marker.openPopup();
      }
    }
    return () => {
      map.remove();
    };
  }, [beaches, focus]);

  return <div ref={el} className="map" />;
}
