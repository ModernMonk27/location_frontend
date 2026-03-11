import { AgentLocationUpdate } from "@/lib/types";
import { formatTimestamp } from "@/lib/utils";

type AgentStatusCardProps = {
  connection: "connected" | "disconnected" | "connecting";
  latest?: AgentLocationUpdate | null;
};

export default function AgentStatusCard({ connection, latest }: AgentStatusCardProps) {
  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink">Agent Status</h3>
        <span className="badge">{connection}</span>
      </div>

      <div className="grid gap-3 text-sm text-ink/70 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">Agent ID</p>
          <p className="font-medium text-ink">{latest?.agentId ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">Sequence</p>
          <p className="font-medium text-ink">{latest?.sequence ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">Latitude</p>
          <p className="font-medium text-ink">{latest?.lat ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">Longitude</p>
          <p className="font-medium text-ink">{latest?.lng ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">Last Updated</p>
          <p className="font-medium text-ink">{formatTimestamp(latest?.timestamp)}</p>
        </div>
      </div>
    </div>
  );
}


