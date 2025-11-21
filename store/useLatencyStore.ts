// store/useLatencyStore.ts
import { create } from 'zustand';
import { LatencyData, LatencyArc, NetworkStats, ChartDataPoint, ExchangeLocation } from '@/types';

interface LatencyStore {
  latencyData: LatencyData[];
  latencyArcs: LatencyArc[];
  chartData: ChartDataPoint[];
  networkStats: NetworkStats;
  selectedExchange: ExchangeLocation | null;
  selectedLocation: {lat: number, lng: number, country?: string} | null;
  isLoading: boolean;
  theme: 'light' | 'dark';

  setLatencyData: (data: LatencyData[]) => void;
  setLatencyArcs: (arcs: LatencyArc[]) => void;
  addChartDataPoint: (point: ChartDataPoint) => void;
  updateNetworkStats: (stats: NetworkStats) => void;
  setSelectedExchange: (exchange: ExchangeLocation | null) => void;
  setSelectedLocation: (location: {lat: number, lng: number, country?: string} | null) => void;
  setIsLoading: (loading: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useLatencyStore = create<LatencyStore>((set) => ({
  latencyData: [],
  latencyArcs: [],
  chartData: [],
  networkStats: {
    avgLatency: 0,
    minLatency: 0,
    maxLatency: 0,
    totalConnections: 0
  },
  selectedExchange: null,
  selectedLocation: null,
  isLoading: true,
  theme: 'light',

  setLatencyData: (data) => set({ latencyData: data }),

  setLatencyArcs: (arcs) => set({ latencyArcs: arcs }),

  addChartDataPoint: (point) => set((state) => ({
    chartData: [...state.chartData.slice(-19), point] // Keep last 20 points
  })),

  updateNetworkStats: (stats) => set({ networkStats: stats }),

  setSelectedExchange: (exchange) => set({ selectedExchange: exchange }),

  setSelectedLocation: (location) => set({ selectedLocation: location }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setTheme: (theme) => set({ theme })
}));