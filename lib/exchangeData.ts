// lib/exchangeData.ts
import { CloudProvider, ExchangeLocation } from '@/types';

export const exchangeLocations: ExchangeLocation[] = [
  // Binance
  {
    id: 'binance-tokyo',
    name: 'Binance',
    lat: 35.6762,
    lng: 139.6503,
    city: 'Tokyo',
    country: 'Japan',
    provider: 'AWS',
    region: 'ap-northeast-1'
  },
  {
    id: 'binance-singapore',
    name: 'Binance',
    lat: 1.3521,
    lng: 103.8198,
    city: 'Singapore',
    country: 'Singapore',
    provider: 'AWS',
    region: 'ap-southeast-1'
  },
  {
    id: 'binance-frankfurt',
    name: 'Binance',
    lat: 50.1109,
    lng: 8.6821,
    city: 'Frankfurt',
    country: 'Germany',
    provider: 'AWS',
    region: 'eu-central-1'
  },
  {
    id: 'binance-virginia',
    name: 'Binance',
    lat: 37.4316,
    lng: -78.6569,
    city: 'Virginia',
    country: 'USA',
    provider: 'AWS',
    region: 'us-east-1'
  },
  
  // OKX
  {
    id: 'okx-hongkong',
    name: 'OKX',
    lat: 22.3193,
    lng: 114.1694,
    city: 'Hong Kong',
    country: 'Hong Kong',
    provider: 'GCP',
    region: 'asia-east2'
  },
  {
    id: 'okx-london',
    name: 'OKX',
    lat: 51.5074,
    lng: -0.1278,
    city: 'London',
    country: 'UK',
    provider: 'GCP',
    region: 'europe-west2'
  },
  {
    id: 'okx-oregon',
    name: 'OKX',
    lat: 45.5152,
    lng: -122.6784,
    city: 'Oregon',
    country: 'USA',
    provider: 'GCP',
    region: 'us-west1'
  },
  
  // Coinbase
  {
    id: 'coinbase-california',
    name: 'Coinbase',
    lat: 37.7749,
    lng: -122.4194,
    city: 'San Francisco',
    country: 'USA',
    provider: 'Azure',
    region: 'westus2'
  },
  {
    id: 'coinbase-dublin',
    name: 'Coinbase',
    lat: 53.3498,
    lng: -6.2603,
    city: 'Dublin',
    country: 'Ireland',
    provider: 'Azure',
    region: 'northeurope'
  },
  
  // Kraken
  {
    id: 'kraken-montreal',
    name: 'Kraken',
    lat: 45.5017,
    lng: -73.5673,
    city: 'Montreal',
    country: 'Canada',
    provider: 'AWS',
    region: 'ca-central-1'
  },
  {
    id: 'kraken-amsterdam',
    name: 'Kraken',
    lat: 52.3676,
    lng: 4.9041,
    city: 'Amsterdam',
    country: 'Netherlands',
    provider: 'Azure',
    region: 'westeurope'
  },
  
  // Bybit
  {
    id: 'bybit-sydney',
    name: 'Bybit',
    lat: -33.8688,
    lng: 151.2093,
    city: 'Sydney',
    country: 'Australia',
    provider: 'AWS',
    region: 'ap-southeast-2'
  },
  {
    id: 'bybit-mumbai',
    name: 'Bybit',
    lat: 19.0760,
    lng: 72.8777,
    city: 'Mumbai',
    country: 'India',
    provider: 'GCP',
    region: 'asia-south1'
  },
  
  // Bitfinex
  {
    id: 'bitfinex-zurich',
    name: 'Bitfinex',
    lat: 47.3769,
    lng: 8.5417,
    city: 'Zurich',
    country: 'Switzerland',
    provider: 'Azure',
    region: 'switzerlandnorth'
  },
  {
    id: 'bitfinex-seoul',
    name: 'Bitfinex',
    lat: 37.5665,
    lng: 126.9780,
    city: 'Seoul',
    country: 'South Korea',
    provider: 'GCP',
    region: 'asia-northeast3'
  }
];

export const providerColors = {
  AWS: '#FF9900',
  GCP: '#4285F4',
  Azure: '#0078D4'
};

export const getColorForProvider = (provider: CloudProvider): string => {
  return providerColors[provider];
};