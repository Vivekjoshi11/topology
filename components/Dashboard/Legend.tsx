// components/Dashboard/Legend.tsx
'use client';

import { providerColors } from '@/lib/exchangeData';
import { useLatencyStore } from '@/store/useLatencyStore';

export default function Legend() {
  const { theme } = useLatencyStore();
  const providers = [
    { name: 'AWS', color: providerColors.AWS, description: 'Amazon Web Services' },
    { name: 'GCP', color: providerColors.GCP, description: 'Google Cloud Platform' },
    { name: 'Azure', color: providerColors.Azure, description: 'Microsoft Azure' }
  ];

  return (
    <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg shadow-lg p-6`}>
      <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Cloud Provider Legend</h3>
      <div className="space-y-3">
        {providers.map(provider => (
          <div key={provider.name} className="flex items-center space-x-3">
            <div 
              className="w-4 h-4 rounded-full" 
              style={{ backgroundColor: provider.color }}
            />
            <div>
              <p className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{provider.name}</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{provider.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'} mb-3`}>Latency Color Code</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded-full bg-green-500" />
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>&lt; 50ms - Excellent</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded-full bg-yellow-500" />
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>50-100ms - Good</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded-full bg-red-500" />
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>&gt; 100ms - High</span>
          </div>
        </div>
      </div>
    </div>
  );
}