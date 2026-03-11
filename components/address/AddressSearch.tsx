"use client";

import { useEffect, useRef, useState } from "react";
import { apiGet } from "@/lib/api";
import { AddressResult, GeocodeSearchResponse } from "@/lib/types";
import { useDebouncedValue } from "@/lib/utils";

type AddressSearchProps = {
  onSelect: (result: AddressResult) => void;
};

export default function AddressSearch({ onSelect }: AddressSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AddressResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastSelectedRef = useRef<string | null>(null);
  const debouncedQuery = useDebouncedValue(query, 400);

  useEffect(() => {
    const shouldSearch = debouncedQuery.trim().length >= 3;
    if (!shouldSearch || lastSelectedRef.current === debouncedQuery) {
      setResults([]);
      setError(null);
      return;
    }

    let active = true;
    setLoading(true);
    apiGet<GeocodeSearchResponse | { success: boolean; data: AddressResult[] }>(
      `/api/geocode/search?q=${encodeURIComponent(debouncedQuery)}`
    )
      .then((data) => {
        if (!active) return;
        const results = "data" in data ? data.data : data.results ?? [];
        setResults(results);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message ?? "Unable to fetch suggestions");
        setResults([]);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-ink/80">Search Address</label>
      <div className="relative">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && results.length > 0) {
              event.preventDefault();
              const first = results[0];
              onSelect(first);
              setQuery(first.displayName);
              lastSelectedRef.current = first.displayName;
              setResults([]);
            }
          }}
          placeholder="Type a full address or landmark"
          className="input"
        />
        {loading ? (
          <span className="absolute right-3 top-2.5 text-xs text-ink/50">Searching…</span>
        ) : null}
      </div>

      {error ? <p className="text-xs text-red-500">{error}</p> : null}

      {results.length > 0 ? (
        <div className="rounded-xl border border-ink/10 bg-white shadow-sm">
          {results.map((result) => (
            <button
              key={`${result.lat}-${result.lng}-${result.displayName}`}
              type="button"
              className="flex w-full flex-col gap-1 px-4 py-3 text-left text-sm transition hover:bg-ink/5"
              onClick={() => {
                onSelect(result);
                setQuery(result.displayName);
                lastSelectedRef.current = result.displayName;
                setResults([]);
              }}
            >
              <span className="font-semibold text-ink">{result.displayName}</span>
              <span className="text-xs text-ink/60">{result.addressLine}</span>
            </button>
          ))}
        </div>
      ) : null}

      {!loading && debouncedQuery.trim().length >= 3 && results.length === 0 && !error ? (
        <p className="text-xs text-ink/50">No suggestions found.</p>
      ) : null}
    </div>
  );
}


