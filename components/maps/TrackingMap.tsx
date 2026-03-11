"use client";

import LeafletMapWrapper, { Marker, Popup, Polyline } from "./LeafletMapWrapper";
import { AgentLocationUpdate } from "@/lib/types";

const DEFAULT_CENTER: [number, number] = [19.076, 72.8777];

type TrackingMapProps = {
  points: AgentLocationUpdate[];
};

export default function TrackingMap({ points }: TrackingMapProps) {
  const latest = points[points.length - 1];
  const center: [number, number] = latest
    ? [latest.lat, latest.lng]
    : DEFAULT_CENTER;

  return (
    <LeafletMapWrapper center={center} zoom={latest ? 15 : 11}>
      {points.length > 1 ? (
        <Polyline positions={points.map((point) => [point.lat, point.lng])} />
      ) : null}
      {latest ? (
        <Marker position={[latest.lat, latest.lng]}>
          <Popup>Agent {latest.agentId}</Popup>
        </Marker>
      ) : null}
    </LeafletMapWrapper>
  );
}


