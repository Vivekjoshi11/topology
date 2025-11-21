# Crypto Exchange Latency Topology

A real-time visualization of network latency between global cryptocurrency exchanges using Next.js, Three.js, and Cloudflare API.

## Features

- **Interactive 3D Globe**: Visualize exchange locations worldwide
- **Real-time Latency Data**: Live latency measurements between exchanges
- **Multi-Cloud Provider Support**: AWS, GCP, Azure exchange locations
- **Responsive Dashboard**: Network statistics and latency charts
- **Hybrid Data Architecture**: API-first with simulation fallback
- **Theme**: Dark and light theme


## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **3D Visualization**: Three.js, React Three Fiber
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **API**: Cloudflare Radar API (with simulation fallback)
- **Data Fetching**: SWR for caching and real-time updates

## Architecture

### Data Flow
1. **API Layer**: Fetches real latency data from Cloudflare
2. **Transformation**: Converts API data to latency pairs between exchanges
3. **Fallback**: Uses geographical simulation when API unavailable
4. **Visualization**: Renders 3D globe with arcs and markers
5. **State**: Managed via Zustand store with real-time updates

### Key Components
- `GlobeVisualization`: Three.js globe with exchange markers and latency arcs
- `LatencyChart`: Real-time chart showing provider latency trends
- `StatsPanel`: Network statistics (avg/min/max latency)
- `useLatencyData`: SWR hook for data fetching and caching

## Setup Instructions

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd topology
   npm install
   ```

   or
   **Extract the reposatory folder**

2. **Environment Variables**
   Create `.env.local`:
   ```
   CLOUDFLARE_API_TOKEN=your_token_here
   CLOUDFLARE_ACCOUNT_ID=your_account_id
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## API Integration

- **Primary**: Cloudflare Radar API (free tier)
- **Fallback**: Distance-based latency simulation
- **Real-time**: 5-second refresh intervals
- **Error Handling**: Graceful degradation to simulation

## Project Structure

```
topology/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   └── page.tsx          # Main page
├── components/            # React components
│   ├── Globe/            # 3D visualization
│   └── Dashboard/        # Stats and charts
├── lib/                  # Business logic
│   ├── apiIntegration.ts # API handling
│   ├── exchangeData.ts   # Static exchange data
│   └── latencySimulator.ts # Fallback simulation
├── hooks/                # Custom React hooks
├── store/                # Zustand state management
└── types/                # TypeScript definitions
```

## Architecture Diagram

```mermaid
graph TB
    A[User Interface] --> B[useLatencyData Hook]
    B --> C[SWR Cache]
    C --> D[fetchHybridLatencyData]
    D --> E{API Available?}
    E -->|Yes| F[Cloudflare API]
    E -->|No| G[Latency Simulator]
    F --> H[Transform Data]
    G --> H
    H --> I[Zustand Store]
    I --> J[Globe Visualization]
    I --> K[Dashboard Components]
```

## API Documentation

### GET /api/cloudflare-latency

Fetches latency data from Cloudflare API.

**Response:**
```json
{
  "success": true,
  "data": {
    "result": {
      "latency": 45.2,
      "location": "global"
    }
  }
}
```

## Demo

Visit [http://localhost:3000](http://localhost:3000) after running `npm run dev` to see the application in action.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
