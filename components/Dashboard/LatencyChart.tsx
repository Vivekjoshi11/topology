// components/Dashboard/LatencyChart.tsx
'use client';

import { useLatencyStore } from '@/store/useLatencyStore';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { providerColors } from '@/lib/exchangeData';

export default function LatencyChart() {
  const { chartData, theme } = useLatencyStore();

  return (
    <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg shadow-lg p-6`}>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Real-Time Latency Trends</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="timestamp" 
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="aws" 
            stroke={providerColors.AWS} 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="AWS"
          />
          <Line 
            type="monotone" 
            dataKey="gcp" 
            stroke={providerColors.GCP} 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="GCP"
          />
          <Line 
            type="monotone" 
            dataKey="azure" 
            stroke={providerColors.Azure} 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Azure"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}