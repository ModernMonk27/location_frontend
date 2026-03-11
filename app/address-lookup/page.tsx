"use client";

import { useEffect, useState } from "react";
import AddressFields from "@/components/address/AddressFields";
import AddressSearch from "@/components/address/AddressSearch";
import LocationCard from "@/components/address/LocationCard";
import AddressMap from "@/components/maps/AddressMap";
import { apiGet } from "@/lib/api";
import { AddressResult } from "@/lib/types";

export default function AddressLookupPage() {
  const [address, setAddress] = useState<AddressResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [permission, setPermission] = useState<
    "granted" | "denied" | "prompt" | "unknown"
  >("unknown");

  useEffect(() => {
    if (!navigator?.permissions) return;
    navigator.permissions
      .query({ name: "geolocation" })
      .then((status) => {
        setPermission(status.state);
        status.onchange = () => setPermission(status.state);
      })
      .catch(() => setPermission("unknown"));
  }, []);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported in this browser.");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await apiGet<
            AddressResult | { success: boolean; data: AddressResult }
          >(`/api/geocode/reverse?lat=${latitude}&lng=${longitude}`);
          const result =
            "data" in response ? response.data : (response as AddressResult);
          setAddress({
            ...result,
            lat: result.lat ?? latitude,
            lng: result.lng ?? longitude
          });
        } catch (err) {
          setError((err as Error).message ?? "Unable to fetch address.");
        } finally {
          setLoading(false);
        }
      },
      (geoError) => {
        setLoading(false);
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setPermission("denied");
          setError("Location permission denied. Please search manually.");
          return;
        }
        setError("Unable to retrieve location. Try again or use manual search.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <span className="badge">Address Lookup</span>
        <h2 className="text-2xl font-semibold text-ink md:text-3xl">
          Find and validate delivery addresses quickly.
        </h2>
        <p className="text-sm text-ink/60">
          Use current location or search manually to populate structured address
          details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <LocationCard
            onRequest={handleUseCurrentLocation}
            loading={loading}
            error={error}
            permission={permission}
          />

          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-ink">Manual Search</h3>
              <span className="badge">Typeahead</span>
            </div>
            <AddressSearch
              onSelect={(result) => {
                setAddress(result);
                setError(null);
              }}
            />
          </div>

          <AddressFields address={address} />
        </div>

        <div className="space-y-4">
          <div className="card space-y-3">
            <h3 className="text-lg font-semibold text-ink">Map Preview</h3>
            <p className="text-sm text-ink/60">
              Pinpoint the delivery location and verify the display name.
            </p>
          </div>
          <AddressMap
            address={address}
            onPick={async (lat, lng) => {
              setLoading(true);
              setError(null);
              try {
                const response = await apiGet<
                  AddressResult | { success: boolean; data: AddressResult }
                >(`/api/geocode/reverse?lat=${lat}&lng=${lng}`);
                const result =
                  "data" in response ? response.data : (response as AddressResult);
                setAddress({
                  ...result,
                  lat: result.lat ?? lat,
                  lng: result.lng ?? lng
                });
              } catch (err) {
                setError((err as Error).message ?? "Unable to fetch address.");
              } finally {
                setLoading(false);
              }
            }}
          />
        </div>
      </div>
    </section>
  );
}


