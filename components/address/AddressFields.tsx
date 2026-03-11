import { AddressResult } from "@/lib/types";

const fields: Array<keyof AddressResult> = [
  "displayName",
  "addressLine",
  "locality",
  "city",
  "district",
  "state",
  "pincode",
  "country",
  "lat",
  "lng",
  "source"
];

type AddressFieldsProps = {
  address?: AddressResult | null;
};

export default function AddressFields({ address }: AddressFieldsProps) {
  if (!address) {
    return (
      <div className="card">
        <p className="text-sm text-ink/60">
          No address selected yet. Use current location or search manually.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink">Address Details</h3>
        <span className="badge">{address.source}</span>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field} className="space-y-1">
            <p className="text-xs uppercase tracking-wide text-ink/50">
              {field}
            </p>
            <p className="text-sm font-medium text-ink">
              {String(address[field] ?? "—")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


