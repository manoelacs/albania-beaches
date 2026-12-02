import type { Status } from "@/lib/conditions";

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge badge-${status.level}`}>{status.label}</span>;
}
