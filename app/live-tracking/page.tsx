"use client";

import { useEffect, useMemo, useState } from "react";
import TrackingMap from "@/components/maps/TrackingMap";
import AgentStatusCard from "@/components/tracking/AgentStatusCard";
import { apiGet, apiPost } from "@/lib/api";
import { AgentLocationUpdate, TrackingStatusResponse } from "@/lib/types";
import { getSocket } from "@/lib/socket";

export default function LiveTrackingPage() {
  const [connection, setConnection] = useState<
    "connected" | "disconnected" | "connecting"
  >("connecting");
  const [latest, setLatest] = useState<AgentLocationUpdate | null>(null);
  const [points, setPoints] = useState<AgentLocationUpdate[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<"start" | "stop" | null>(null);

  useEffect(() => {
    apiGet<TrackingStatusResponse>("/api/tracking/status")
      .then((status) => {
        if (status.lat && status.lng) {
          const seed: AgentLocationUpdate = {
            agentId: status.agentId,
            lat: status.lat,
            lng: status.lng,
            sequence: status.sequence ?? 0,
            timestamp: status.lastUpdated ?? new Date().toISOString()
          };
          setLatest(seed);
          setPoints([seed]);
        }
        setStatusMessage(`Simulation status: ${status.status}`);
      })
      .catch((err) => setStatusMessage(err.message ?? "Unable to load status."));
  }, []);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    setConnection(socket.connected ? "connected" : "connecting");

    const handleConnect = () => setConnection("connected");
    const handleDisconnect = () => setConnection("disconnected");
    const handleUpdate = (payload: AgentLocationUpdate) => {
      setLatest(payload);
      setPoints((prev) => {
        const next = [...prev, payload];
        return next.slice(-50);
      });
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("agent:location:update", handleUpdate);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("agent:location:update", handleUpdate);
    };
  }, []);

  const pointsMemo = useMemo(() => points, [points]);

  const handleStart = async () => {
    try {
      setActionLoading("start");
      await apiPost("/api/tracking/start");
      setStatusMessage("Simulation started.");
    } catch (err) {
      setStatusMessage((err as Error).message ?? "Unable to start simulation.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleStop = async () => {
    try {
      setActionLoading("stop");
      await apiPost("/api/tracking/stop");
      setStatusMessage("Simulation stopped.");
    } catch (err) {
      setStatusMessage((err as Error).message ?? "Unable to stop simulation.");
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <span className="badge">Live Tracking</span>
        <h2 className="text-2xl font-semibold text-ink md:text-3xl">
          Track delivery agents in real time.
        </h2>
        <p className="text-sm text-ink/60">
          Socket updates stream directly onto the map. Start or stop the
          simulation when needed.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <div className="card flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-ink">Simulation Control</h3>
              <span className="badge">{connection}</span>
            </div>
            <p className="text-sm text-ink/60">{statusMessage ?? "Ready."}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleStart}
                disabled={actionLoading !== null}
              >
                {actionLoading === "start" ? "Starting…" : "Start Simulation"}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleStop}
                disabled={actionLoading !== null}
              >
                {actionLoading === "stop" ? "Stopping…" : "Stop Simulation"}
              </button>
            </div>
          </div>

          <AgentStatusCard connection={connection} latest={latest} />
        </div>

        <div className="space-y-4">
          <div className="card space-y-2">
            <h3 className="text-lg font-semibold text-ink">Live Map</h3>
            <p className="text-sm text-ink/60">
              The latest agent marker updates automatically as events arrive.
            </p>
          </div>
          <TrackingMap points={pointsMemo} />
        </div>
      </div>
    </section>
  );
}


