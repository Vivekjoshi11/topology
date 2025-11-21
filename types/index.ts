// types/index.ts

export type CloudProvider = 'AWS' | 'GCP' | 'Azure';

export interface ExchangeLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  city: string;
  country: string;
  provider: CloudProvider;
  region: string;
}

export interface LatencyData {
  from: string;
  to: string;
  latency: number;
  timestamp: number;
}

export interface LatencyArc {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  latency: number;
  fromExchange: string;
  toExchange: string;
  provider: CloudProvider;
}

export interface NetworkStats {
  avgLatency: number;
  minLatency: number;
  maxLatency: number;
  totalConnections: number;
}

export interface ChartDataPoint {
  timestamp: string;
  aws: number;
  gcp: number;
  azure: number;
}