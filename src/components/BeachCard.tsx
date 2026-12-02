import Link from "next/link";
import type { Beach } from "@/data/beaches";
import { classify, type Conditions } from "@/lib/conditions";
import { compass, kmh, metres, seconds } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";
import { Temp } from "./Units";

const TYPE_LABEL = { sandy: "Sandy", pebble: "Pebble", mixed: "Sand & pebble" } as const;

export function BeachCard({ beach, conditions }: { beach: Beach; conditions?: Conditions }) {
  const c = conditions;
  return (
    <Link href={`/beaches/${beach.slug}`} className={`beach-card region-${beach.region}`}>
      <div className="beach-card-head">
        <div>
          <h3>{beach.name}</h3>
          <p className="muted small">
            {beach.locality} · {TYPE_LABEL[beach.type]}
            {beach.access ? " · Hard to reach" : ""}
          </p>
        </div>
        <StatusBadge status={classify(c, beach.lake)} />
      </div>
      <dl className="readings">
        <div>
          <dt>Air</dt>
          <dd><Temp c={c?.airTemp ?? null} /></dd>
        </div>
        <div>
          <dt>{beach.lake ? "Lake" : "Sea"}</dt>
          <dd>{beach.lake ? "–" : <Temp c={c?.seaTemp ?? null} />}</dd>
        </div>
        <div>
          <dt>Waves</dt>
          <dd>
            {metres(c?.waveHeight ?? null)}
            {c?.wavePeriod != null && <span className="muted"> · {seconds(c.wavePeriod)}</span>}
          </dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>
            {kmh(c?.windSpeed ?? null)} <span className="muted">{compass(c?.windDirection ?? null)}</span>
          </dd>
        </div>
      </dl>
    </Link>
  );
}

export { TYPE_LABEL };
