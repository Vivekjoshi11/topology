
// hooks/useLatencyData.ts
import { useEffect } from 'react';
import useSWR from 'swr';
import { useLatencyStore } from '@/store/useLatencyStore';
import { fetchLatencyData, generateLatencyArcs } from '@/lib/latencySimulator';
import { fetchHybridLatencyData } from '@/lib/apiIntegration';
import { ChartDataPoint, NetworkStats } from '@/types';

const fetcher = async () => {
  // Get simulated data as fallback
  const simulatedData = await fetchLatencyData();
  // Try real API, fallback to simulated
  return await fetchHybridLatencyData(simulatedData);
};

export const useLatencyData = () => {
  const { data, error, isLoading } = useSWR('latency-data', fetcher, {
    refreshInterval: 5000, // Refresh every 5 seconds
    revalidateOnFocus: false
  });

  const {
    setLatencyData,
    setLatencyArcs,
    addChartDataPoint,
    updateNetworkStats,
    setIsLoading
  } = useLatencyStore();

  useEffect(() => {
    setIsLoading(isLoading);
  }, [isLoading, setIsLoading]);

  useEffect(() => {
    if (data) {
      setLatencyData(data);
      
      // Generate arcs for visualization
      const arcs = generateLatencyArcs(data);
      setLatencyArcs(arcs);
      
      // Calculate network stats
      const latencies = data.map(d => d.latency);
      const stats: NetworkStats = {
        avgLatency: Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length),
        minLatency: Math.min(...latencies),
        maxLatency: Math.max(...latencies),
        totalConnections: data.length
      };
      updateNetworkStats(stats);
      
      // Add chart data point
      const timestamp = new Date().toLocaleTimeString();
      const awsLatencies = data.filter(d => d.from.includes('binance') || d.from.includes('kraken') || d.from.includes('bybit'));
      const gcpLatencies = data.filter(d => d.from.includes('okx') || d.from.includes('bybit-mumbai'));
      const azureLatencies = data.filter(d => d.from.includes('coinbase') || d.from.includes('bitfinex'));
      
      const chartPoint: ChartDataPoint = {
        timestamp,
        aws: awsLatencies.length > 0 ? Math.round(awsLatencies.reduce((a, b) => a + b.latency, 0) / awsLatencies.length) : 0,
        gcp: gcpLatencies.length > 0 ? Math.round(gcpLatencies.reduce((a, b) => a + b.latency, 0) / gcpLatencies.length) : 0,
        azure: azureLatencies.length > 0 ? Math.round(azureLatencies.reduce((a, b) => a + b.latency, 0) / azureLatencies.length) : 0
      };
      
      addChartDataPoint(chartPoint);
    }
  }, [data, setLatencyData, setLatencyArcs, addChartDataPoint, updateNetworkStats]);

  return {
    data,
    error,
    isLoading
  };
};