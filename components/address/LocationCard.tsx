"use client";

type LocationCardProps = {
  onRequest: () => void;
  loading?: boolean;
  error?: string | null;
  permission?: "granted" | "denied" | "prompt" | "unknown";
};

export default function LocationCard({
  onRequest,
  loading,
  error,
  permission = "unknown"
}: LocationCardProps) {
  const message =
    permission === "denied"
      ? "Location permission denied. Use manual search instead."
      : "Fetch your precise location with one tap.";

  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-ink">Use Current Location</h3>
          <p className="text-sm text-ink/60">{message}</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onRequest}
          disabled={loading}
        >
          {loading ? "Locating…" : "Use Location"}
        </button>
      </div>
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
}


