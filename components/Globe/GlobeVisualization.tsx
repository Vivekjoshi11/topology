/* eslint-disable react-hooks/immutability */
/* eslint-disable @typescript-eslint/no-unused-vars */
// components/Globe/GlobeVisualization.tsx
'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import Globe from 'three-globe';
import { useLatencyStore } from '@/store/useLatencyStore';
import { exchangeLocations, getColorForProvider } from '@/lib/exchangeData';
import { ExchangeLocation } from '@/types';
import * as THREE from 'three';

// Component to set scene background
const SceneBackground = () => {
  const { scene } = useThree();
  const { theme } = useLatencyStore();

  useEffect(() => {
    // Set background based on theme
    scene.background = new THREE.Color(theme === 'dark' ? 0x000000 : 0x0a1929);

    // Create starfield background
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1,
      transparent: true,
      opacity: 0.8
    });

    const starVertices = [];
    for (let i = 0; i < 15000; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      starVertices.push(x, y, z);
    }

    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    return () => {
      scene.remove(stars);
      starGeometry.dispose();
      starMaterial.dispose();
    };
  }, [scene, theme]);

  return null;
};

function GlobeComponent({ setShowModal, setSelectedLocation }: { setShowModal: (show: boolean) => void, setSelectedLocation: (loc: any) => void }) {
  const meshRef = useRef<THREE.Object3D>(null);
  const { latencyArcs, setSelectedExchange } = useLatencyStore();
  const [globe] = useState(() => new Globe());
  const [countries, setCountries] = useState<any>(null);

  useEffect(() => {
    // Fetch countries GeoJSON for boundaries
    fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json')
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(err => console.error('Failed to load countries data:', err));
  }, []);

  useEffect(() => {
    // Globe appearance with blue day texture
    globe
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
      .showAtmosphere(true)
      .atmosphereColor('#4a9eff')
      .atmosphereAltitude(0.15);

    // Add exchange markers as points
    // CORRECTED: Use pointAltitude instead of pointAlt
    globe
      .pointsData(exchangeLocations)
      .pointAltitude(0.01)
      .pointRadius(0.6)
      .pointColor((d: any) => getColorForProvider(d.provider))
      .pointsMerge(false);

    // Add arcs for latency
    globe
      .arcsData(latencyArcs)
      .arcColor((d: any) => {
        const latency = d.latency;
        if (latency < 50) return '#00ff00';
        if (latency < 100) return '#ffff00';
        return '#ff0000';
      })
      .arcDashLength(0.4)
      .arcDashGap(0.2)
      .arcDashAnimateTime(2000)
      .arcStroke(0.8)
      .arcAltitudeAutoScale(0.3);

    // Add labels for exchanges
    globe
      .labelsData(exchangeLocations)
      .labelLat((d: any) => d.lat)
      .labelLng((d: any) => d.lng)
      .labelText((d: any) => d.name)
      .labelSize(1.5)
      .labelDotRadius(0.4)
      .labelColor((d: any) => getColorForProvider(d.provider))
      .labelResolution(2);

  }, [globe, latencyArcs]);

  // Add country boundaries
  useEffect(() => {
    if (countries && globe) {
      (globe as any)
        .polygonsData(countries.features)
        .polygonCapColor(() => 'rgba(255, 255, 255, 0.1)')
        .polygonSideColor(() => 'rgba(255, 255, 255, 0.05)')
        .polygonStrokeColor(() => '#ffffff')
        .polygonsTransitionDuration(300);
    }
  }, [countries, globe]);

  // Handle click on globe points
  useEffect(() => {
    try {
      (globe as any).onPointClick((point: any) => {
        console.log('Point clicked:', point);
        setSelectedExchange(point);
      });
    } catch (error) {
      console.log('Point click handler setup failed:', error);
    }
  }, [globe, setSelectedExchange]);

  return (
    <primitive
      ref={meshRef}
      object={globe}
      onClick={(e: any) => {
        console.log('Globe clicked');
        const clickPoint = e.point; // THREE.Vector3 on globe surface
        const radius = clickPoint.length(); // actual radius from intersection
        const lat = Math.asin(clickPoint.y / radius) * 180 / Math.PI;
        const lng = Math.atan2(clickPoint.z, clickPoint.x) * 180 / Math.PI;
        console.log('Click at lat:', lat, 'lng:', lng);

        // Find closest exchange
        let closest: ExchangeLocation | null = null;
        let minDist = Infinity;
        exchangeLocations.forEach(ex => {
          const dist = Math.sqrt((ex.lat - lat)**2 + (ex.lng - lng)**2);
          if (dist < minDist) {
            minDist = dist;
            closest = ex;
          }
        });

        // Find country
        let countryName = 'Unknown';
        if (countries) {
          let minCountryDist = Infinity;
          countries.features.forEach((feature: any) => {
            if (feature.geometry.type === 'Polygon') {
              const coords = feature.geometry.coordinates[0];
              let centroidLat = 0, centroidLng = 0, count = 0;
              coords.forEach((coord: number[]) => {
                centroidLat += coord[1];
                centroidLng += coord[0];
                count++;
              });
              centroidLat /= count;
              centroidLng /= count;
              const dist = Math.sqrt((lat - centroidLat)**2 + (lng - centroidLng)**2);
              if (dist < minCountryDist) {
                minCountryDist = dist;
                countryName = feature.properties.name || 'Unknown';
              }
            }
          });
        }

        console.log('Country:', countryName);

        setSelectedLocation({ lat, lng, country: countryName });
        setShowModal(true);
      }}
    />
  );
};

export default function GlobeVisualization() {
  const { selectedExchange, selectedLocation, setSelectedLocation, theme } = useLatencyStore();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="w-full h-[600px] md:h-[700px] lg:h-[800px] rounded-xl overflow-hidden shadow-2xl border border-blue-900/20 relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 300]} fov={50} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#4a9eff" />
        <SceneBackground />
        <GlobeComponent setShowModal={setShowModal} setSelectedLocation={setSelectedLocation} />
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={150}
          maxDistance={500}
          autoRotate={true}
          autoRotateSpeed={0.3}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.5}
        />
      </Canvas>

      {/* Modal for location details */}
      {showModal && selectedLocation && (
        <div className="absolute inset-0 backdrop-blur-sm flex items-center justify-center z-50">
          <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg p-6 max-w-md w-full mx-4 shadow-xl`}>
            <h2 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Location Details</h2>
            <div className="space-y-3">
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
            <button
              onClick={() => setShowModal(false)}
              className="mt-6 w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}