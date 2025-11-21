/* eslint-disable react-hooks/static-components */
// components/Dashboard/StatsPanel.tsx
'use client';

import { useLatencyStore } from '@/store/useLatencyStore';
import { exchangeLocations } from '@/lib/exchangeData';

export default function StatsPanel() {
  const { networkStats, selectedExchange, selectedLocation, isLoading, theme } = useLatencyStore();

  const StatCard = ({ title, value, unit, color }: { title: string; value: number; unit: string; color: string }) => (
    <div className={`bg-gradient-to-br ${color} rounded-lg p-6 shadow-lg`}>
      <h3 className="text-white text-sm font-medium mb-2 opacity-90">{title}</h3>
      <div className="flex items-baseline">
        <span className="text-4xl font-bold text-white">{value}</span>
        <span className="text-white text-lg ml-2 opacity-75">{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Network Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Average Latency" 
          value={networkStats.avgLatency} 
          unit="ms"
          color="from-blue-500 to-blue-600"
        />
        <StatCard 
          title="Min Latency" 
          value={networkStats.minLatency} 
          unit="ms"
          color="from-green-500 to-green-600"
        />
        <StatCard 
          title="Max Latency" 
          value={networkStats.maxLatency} 
          unit="ms"
          color="from-orange-500 to-orange-600"
        />
        <StatCard 
          title="Total Connections" 
          value={networkStats.totalConnections} 
          unit=""
          color="from-purple-500 to-purple-600"
        />
      </div>

      {/* Selected Exchange Info */}
      {selectedExchange && (
        <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg shadow-lg p-6`}>
          <h3 className="text-xl font-bold mb-4 text-gray-800">Selected Exchange</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Exchange</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedExchange.name}</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Location</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedExchange.city}, {selectedExchange.country}</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Cloud Provider</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedExchange.provider}</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Region</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedExchange.region}</p>
            </div>
          </div>
        </div>
      )}

      {/* Selected Location Details */}
      {selectedLocation && (
        <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg shadow-lg p-6`}>
          <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Selected Location</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Country/Region</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedLocation.country}</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Coordinates</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedLocation.lat.toFixed(2)}°, {selectedLocation.lng.toFixed(2)}°</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Latitude</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedLocation.lat > 0 ? 'North' : 'South'} {Math.abs(selectedLocation.lat).toFixed(2)}°</p>
            </div>
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Longitude</p>
              <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{selectedLocation.lng > 0 ? 'East' : 'West'} {Math.abs(selectedLocation.lng).toFixed(2)}°</p>
            </div>
          </div>
        </div>
      )}

      {/* Exchange Count by Provider */}
      <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg shadow-lg p-6`}>
        <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Deployment Overview</h3>
        <div className="grid grid-cols-3 gap-4">
          {['AWS', 'GCP', 'Azure'].map(provider => {
            const count = exchangeLocations.filter(e => e.provider === provider).length;
            return (
              <div key={provider} className="text-center">
                <p className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{count}</p>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{provider}</p>
              </div>
            );
          })}
        </div>
      </div>

      {isLoading && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">🔄 Fetching real-time latency data...</p>
        </div>
      )}
    </div>
  );
}