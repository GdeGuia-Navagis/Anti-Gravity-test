import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { Box } from '@mui/material';
import { useState, useEffect } from 'react';
import type { EarthquakeMarker } from '../data/mockEarthquakes';

export default function MapContainer() {
  // Use a fallback key or restrict this in production via the proxy plan
  // For the React Maps wrapper, we need a key to load the JS API.
  const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const [earthquakes, setEarthquakes] = useState<EarthquakeMarker[]>([]);

  useEffect(() => {
    // Fetch live earthquake data from our Node backend proxy
    fetch('http://localhost:5000/api/earthquakes')
      .then(res => res.json())
      .then(data => {
        // Option to filter out very small micro-quakes (< 2.0) to prevent map clutter, based on the design visualization
        const significantQuakes = data.filter((eq: EarthquakeMarker) => eq.magnitude >= 2.0);
        setEarthquakes(significantQuakes);
      })
      .catch(err => console.error("Error fetching earthquake data:", err));
  }, []);

  return (
    <Box sx={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      {/* We conditionally render the provider so it doesn't crash if totally unset, 
          though it will warn in console without a valid key */}
      <APIProvider apiKey={API_KEY}>
        <Map
          defaultCenter={{ lat: 12.8797, lng: 121.7740 }} // Center on Philippines matching design
          defaultZoom={6}
          gestureHandling={'greedy'}
          disableDefaultUI={true} // We are building our own UI overlays
          mapId="EARTHQUAKE_MAP_ID" // Required for Advanced Markers if used later
          styles={[
            // Minimal dark mode style to match the sea color from the design roughly
            { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
            { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
            { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
            {
              featureType: "administrative.locality",
              elementType: "labels.text.fill",
              stylers: [{ color: "#d59563" }],
            },
            {
              featureType: "water",
              elementType: "geometry",
              stylers: [{ color: "#17263c" }],
            },
            {
              featureType: "water",
              elementType: "labels.text.fill",
              stylers: [{ color: "#515c6d" }],
            },
            {
              featureType: "water",
              elementType: "labels.text.stroke",
              stylers: [{ color: "#17263c" }],
            },
          ]}
        >
          {earthquakes.map((eq) => {
            // Determine pin color based on magnitude
            let pinBg = '#FFD54F'; // Yellow for < 5
            if (eq.magnitude >= 5 && eq.magnitude < 6) pinBg = '#FF9800'; // Orange
            if (eq.magnitude >= 6 && eq.magnitude < 7) pinBg = '#F44336'; // Red
            if (eq.magnitude >= 7) pinBg = '#9C27B0'; // Purple

            return (
              <AdvancedMarker key={eq.id} position={eq.location}>
                <Pin background={pinBg} borderColor={'#1E1E1E'} glyphColor={'#1E1E1E'}>
                  <Box sx={{ color: '#1E1E1E', fontWeight: 'bold', fontSize: 10, px: 0.5, py: 0.2 }}>
                    {eq.magnitude.toFixed(1)}
                  </Box>
                </Pin>
              </AdvancedMarker>
            );
          })}
        </Map>
      </APIProvider>
    </Box>
  );
}
