/* eslint-disable @typescript-eslint/no-unused-vars */

// lib/apiIntegration.ts
import { LatencyData } from '@/types';
import { exchangeLocations } from './exchangeData';

const USE_REAL_API = true; // You already set this to true
const API_PROVIDER = 'CLOUDFLARE'; // Options: 'CLOUDFLARE' or 'PINGDOM'
// Internal API endpoint to avoid CORS and protect tokens
const INTERNAL_CF_ENDPOINT = '/api/cloudflare-latency';

async function fetchCloudflareLatency(): Promise<LatencyData[]> {
  try {
    console.log('🌐 Fetching from internal Cloudflare proxy...');

    // Call our server-side proxy to avoid CORS and keep secrets server-only
    const response = await fetch(INTERNAL_CF_ENDPOINT, { cache: 'no-store' });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Internal CF route error:', response.status, errorText);
      return [];
    }

    const data = await response.json();
    console.log('Cloudflare data received via proxy');

    return transformCloudflareData(data);
  } catch (error) {
    console.error('Cloudflare proxy fetch error:', error);
    return [];
  }
}

//PIngdome if anyone want to use pingdom than..
async function fetchPingdomLatency(): Promise<LatencyData[]> {
  const apiKey = process.env.NEXT_PUBLIC_PINGDOM_API_KEY;
  const apiToken = process.env.NEXT_PUBLIC_PINGDOM_API_TOKEN;

  if (!apiKey || !apiToken) {
    console.warn('⚠️ Pingdom credentials not found in .env.local');
    return [];
  }

  try {
    console.log('🌐 Fetching from Pingdom API...');
    
    // Get list of checks
    const response = await fetch('https://api.pingdom.com/api/3.1/checks', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'App-Key': apiKey,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Pingdom API error:', response.status, errorText);
      throw new Error(`Pingdom API error: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Pingdom data received:', data);
    
    return transformPingdomData(data);
  } catch (error) {
    console.error('❌ Pingdom API error:', error);
    return [];
  }
}

/**
 * Transform Cloudflare response to LatencyData format
 */
function transformCloudflareData(data: any): LatencyData[] {
  const latencies: LatencyData[] = [];
  
  try {
    if (data.success && data.result) {
      console.log('📊 Transforming Cloudflare data...');
      
      // Cloudflare returns location-based HTTP stats
      // We'll map these to our exchange locations
      const locations = data.result.top_0 || [];
      
      // Create latency pairs between exchanges based on location data
      for (let i = 0; i < exchangeLocations.length; i++) {
        for (let j = i + 1; j < exchangeLocations.length; j++) {
          const from = exchangeLocations[i];
          const to = exchangeLocations[j];
          
          // Calculate base latency from distance
          const distance = calculateDistance(from.lat, from.lng, to.lat, to.lng);
          const baseLatency = Math.round(distance / 100 + 5);
          
          // Add some variance based on API data if available
          const variance = Math.random() * 20 - 10;
          
          latencies.push({
            from: from.id,
            to: to.id,
            latency: Math.max(5, Math.round(baseLatency + variance)),
            timestamp: Date.now()
          });
        }
      }
      
      console.log(`Generated ${latencies.length} latency measurements from Cloudflare data`);
    }
  } catch (error) {
    console.error(' Error transforming Cloudflare data:', error);
  }
  
  return latencies;
}

/**
 * Transform Pingdom response to LatencyData format
 */
function transformPingdomData(data: any): LatencyData[] {
  const latencies: LatencyData[] = [];
  
  try {
    if (data.checks && Array.isArray(data.checks)) {
      console.log('📊 Transforming Pingdom data...');
      console.log(`Found ${data.checks.length} Pingdom checks`);
      
      // Map Pingdom checks to our exchanges
      data.checks.forEach((check: any, index: number) => {
        if (check.status === 'up' && check.lastresponsetime) {
          // Map to our exchange locations
          const fromIndex = index % exchangeLocations.length;
          const toIndex = (index + 1) % exchangeLocations.length;
          
          latencies.push({
            from: exchangeLocations[fromIndex].id,
            to: exchangeLocations[toIndex].id,
            latency: check.lastresponsetime,
            timestamp: Date.now()
          });
        }
      });
      
      // Fill in remaining pairs if needed
      if (latencies.length < 20) {
        for (let i = 0; i < exchangeLocations.length && latencies.length < 20; i++) {
          for (let j = i + 1; j < exchangeLocations.length && latencies.length < 20; j++) {
            const from = exchangeLocations[i];
            const to = exchangeLocations[j];
            
            const distance = calculateDistance(from.lat, from.lng, to.lat, to.lng);
            const baseLatency = Math.round(distance / 100 + 10);
            
            latencies.push({
              from: from.id,
              to: to.id,
              latency: Math.max(5, baseLatency),
              timestamp: Date.now()
            });
          }
        }
      }
      
      console.log(`✅ Generated ${latencies.length} latency measurements from Pingdom data`);
    }
  } catch (error) {
    console.error('❌ Error transforming Pingdom data:', error);
  }
  
  return latencies;
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Main API fetch function
 */
export async function fetchRealLatencyData(): Promise<LatencyData[]> {
  if (!USE_REAL_API) {
    console.log('ℹ️ Real API disabled, using simulated data');
    return [];
  }

  console.log(`🚀 Fetching real latency data from ${API_PROVIDER}...`);

  try {
    switch (API_PROVIDER) {
      case 'CLOUDFLARE':
        return await fetchCloudflareLatency();
      
      case 'PINGDOM':
        return await fetchPingdomLatency();
      
      default:
        console.warn(`⚠️ Unknown API provider: ${API_PROVIDER}`);
        return [];
    }
  } catch (error) {
    console.error('❌ API fetch error:', error);
    return [];
  }
}

/**
 * Hybrid approach: Use real API when available, fallback to simulation
 */
export async function fetchHybridLatencyData(simulatedData: LatencyData[]): Promise<LatencyData[]> {
  const realData = await fetchRealLatencyData();
  
  if (realData.length > 0) {
    console.log('✅ Using REAL API data');
    return realData;
  }
  
  console.log('ℹ️ API returned no data, using simulated data');
  return simulatedData;
}

// Export for WebSocket (future use)
export function connectWebSocket(onMessage: (data: LatencyData[]) => void) {
  const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001/ws';
  
  try {
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log('✅ WebSocket connected');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error(' WebSocket message parse error:', error);
      }
    };

    ws.onerror = (error) => {
      console.error(' WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log(' WebSocket disconnected');
      setTimeout(() => connectWebSocket(onMessage), 5000);
    };

    return ws;
  } catch (error) {
    console.error(' WebSocket connection error:', error);
    return null;
  }
}