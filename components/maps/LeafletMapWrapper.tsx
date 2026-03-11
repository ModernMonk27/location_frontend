"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), {
  ssr: false
});
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), {
  ssr: false
});
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), {
  ssr: false
});
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false
});
const Polyline = dynamic(() => import("react-leaflet").then((mod) => mod.Polyline), {
  ssr: false
});

export { Marker, Popup, Polyline };

export type LeafletMapWrapperProps = {
  center: [number, number];
  zoom?: number;
  className?: string;
  children?: React.ReactNode;
};

export default function LeafletMapWrapper({
  center,
  zoom = 14,
  className = "h-[320px] w-full",
  children
}: LeafletMapWrapperProps) {
  useEffect(() => {
    let mounted = true;
    import("leaflet").then((module) => {
      if (!mounted) return;
      const L = module.default;
      delete (L.Icon.Default.prototype as { _getIconUrl?: string })._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom
        className={className}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {children}
      </MapContainer>
    </div>
  );
}
