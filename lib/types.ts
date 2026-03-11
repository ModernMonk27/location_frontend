export type AddressResult = {
  displayName: string;
  addressLine: string;
  locality: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  country: string;
  lat: number;
  lng: number;
  source: "cache" | "api" | "manual";
};

export type GeocodeSearchResponse = {
  results: AddressResult[];
};

export type AgentLocationUpdate = {
  agentId: string;
  lat: number;
  lng: number;
  sequence: number;
  timestamp: string;
};

export type TrackingStatusResponse = {
  agentId: string;
  status: "idle" | "running" | "unknown";
  lastUpdated?: string;
  sequence?: number;
  lat?: number;
  lng?: number;
};


