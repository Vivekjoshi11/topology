/* eslint-disable @typescript-eslint/no-unused-vars */
// lib/latencySimulator.ts
import { ExchangeLocation, LatencyData, LatencyArc } from '@/types';
import { exchangeLocations } from './exchangeData';

// Calculate distance-based latency between two points
const calculateBaseLatency = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  // Approximate latency: ~1ms per 100km + base overhead
  return Math.round(distance / 100 + 5 + Math.random() * 10);
};

export const generateLatencyData = (): LatencyData[] => {
  const latencyData: LatencyData[] = [];
  const timestamp = Date.now();
  
  // Generate latency between all pairs
  for (let i = 0; i < exchangeLocations.length; i++) {
    for (let j = i + 1; j < exchangeLocations.length; j++) {
      const from = exchangeLocations[i];
      const to = exchangeLocations[j];
      
      const latency = calculateBaseLatency(from.lat, from.lng, to.lat, to.lng);
      
      latencyData.push({
        from: from.id,
        to: to.id,
        latency,
        timestamp
      });
    }
  }
  
  return latencyData;
};

export const generateLatencyArcs = (latencyData: LatencyData[]): LatencyArc[] => {
  const arcs: LatencyArc[] = [];
  
  latencyData.forEach(data => {
    const fromLoc = exchangeLocations.find(loc => loc.id === data.from);
    const toLoc = exchangeLocations.find(loc => loc.id === data.to);
    
    if (fromLoc && toLoc) {
      arcs.push({
        startLat: fromLoc.lat,
        startLng: fromLoc.lng,
        endLat: toLoc.lat,
        endLng: toLoc.lng,
        latency: data.latency,
        fromExchange: fromLoc.name,
        toExchange: toLoc.name,
        provider: fromLoc.provider
      });
    }
  });
  
  // Only show top connections (lowest latency or random selection)
  return arcs.sort((a, b) => a.latency - b.latency).slice(0, 20);
};

// Simulate real-time updates
export const fetchLatencyData = async (): Promise<LatencyData[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return generateLatencyData();
};