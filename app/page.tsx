// app/page.tsx
'use client';

import dynamic from 'next/dynamic';
import { useLatencyData } from '@/hooks/useLatencyData';
import { useLatencyStore } from '@/store/useLatencyStore';
import Header from '@/components/Layout/Header';
import LatencyChart from '@/components/Dashboard/LatencyChart';
import StatsPanel from '@/components/Dashboard/StatsPanel';
import Legend from '@/components/Dashboard/Legend';

// Dynamically import Globe to avoid SSR issues with Three.js
const GlobeVisualization = dynamic(
  () => import('@/components/Globe/GlobeVisualization'),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-[600px] md:h-[700px] lg:h-[800px] bg-gray-900 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading 3D Globe...</p>
        </div>
      </div>
    )
  }
);

export default function Home() {
  // Initialize data fetching
  useLatencyData();
  const { theme } = useLatencyStore();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-black' : 'bg-linear-to-br from-gray-50 via-blue-50 to-purple-50'}`}>
      <Header />

      <main className="container mx-auto px-4 py-6 lg:py-8">
        {/* Two-column layout */}
        <div className="flex gap-8 min-h-[800px]">
          {/* Left side - Globe (60% width) */}
          <div className="w-3/5">
            <div className="sticky top-0">
              <GlobeVisualization />
            </div>
          </div>

          {/* Right side - Dashboard panels (40% width) */}
          <div className="w-2/5">
            <div className="space-y-6 pr-4">
              {/* Fixed top section */}
              <div className="space-y-6">
                {/* Controls */}
                <div className="bg-linear-to-br from-blue-900/90 to-purple-900/90 backdrop-blur-md text-white p-4 rounded-xl shadow-lg border border-blue-400/20">
                  <div className="font-bold mb-2 text-blue-200">🎮 Controls</div>
                  <div className="space-y-1 text-xs text-blue-100">
                    <div>🖱️ Drag - Rotate Globe</div>
                    <div>🔍 Scroll - Zoom In/Out</div>
                    <div>👆 Click Areas - View Region Details</div>
                  </div>
                </div>

                {/* Legend */}
                <Legend />

                {/* Stats Panel */}
                <StatsPanel />
              </div>

              
            </div>
          </div>
        </div>

        <div className="mt-8">
          <LatencyChart />
              <footer className="text-center text-gray-600 text-sm pt-6 border-t border-gray-200 mt-6">
                <p>GoQuant Latency Topology Visualizer - Real-time network monitoring</p>
                <p className="mt-2">Data refreshes every 5 seconds</p>
              </footer>
        </div>
      </main>
    </div>
  );
}