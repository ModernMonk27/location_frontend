"use client";

import LeafletMapWrapper, { Marker, Popup } from "./LeafletMapWrapper";
import { AddressResult } from "@/lib/types";
import { useMapEvents } from "react-leaflet";

const DEFAULT_CENTER: [number, number] = [19.076, 72.8777];

type AddressMapProps = {
  address?: AddressResult | null;
  onPick?: (lat: number, lng: number) => void;
};

function MapClickHandler({ onPick }: { onPick?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(event) {
      onPick?.(event.latlng.lat, event.latlng.lng);
    }
  });
  return null;
}

export default function AddressMap({ address, onPick }: AddressMapProps) {
  const center: [number, number] = address
    ? [address.lat, address.lng]
    : DEFAULT_CENTER;

  return (
    <LeafletMapWrapper center={center} zoom={address ? 16 : 11}>
      <MapClickHandler onPick={onPick} />
      {address ? (
        <Marker position={[address.lat, address.lng]}>
          <Popup>{address.displayName}</Popup>
        </Marker>
      ) : null}
    </LeafletMapWrapper>
  );
}


