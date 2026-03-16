# Technical Specification: Earthquake Visualization Application

## Overview
This technical specification outlines the architecture, data structures, and security considerations for a React-based application that visualizes earthquake data on a map using the Google Maps API. The system consists of a frontend client and a secure backend proxy to ensure API key protection.

## Frontend Client Core Requirements
The frontend will handle rendering the map and overlaying earthquake data points based on magnitude.
- **Framework**: React.js (via Vite or Next.js for optimized builds)
- **Map Integration**: `@vis.gl/react-google-maps` or standard Google Maps JavaScript API.
- **State Management**: React Context or Zustand for map state and earthquake data.
- **Styling**: Tailwind CSS or vanilla CSS modules for clean UI.

## Backend Proxy & Security Plan
To prevent Google Maps API keys and other sensitive tokens from being exposed in frontend network requests, all map data fetching and external API calls will be routed through a secure backend proxy.

### Architecture
- **Tech Stack**: Node.js with Express / Fastify (or a Serverless framework like Next.js API Routes/Cloudflare Workers).
- **Functionality**:
  1. The React app requests Google Maps initialization data or proxied API content from the backend endpoint.
  2. The proxy injects the `GOOGLE_MAPS_API_KEY` stored securely in backend environment variables (`.env`) before making outgoing network requests to Google Web Services (if using Geocoding, Places, etc.). *Note: For the Maps JavaScript API map loads, the key must still be present on the client, so domain restrictions on the Google Cloud Console are fundamentally required to secure it.* 
  3. The proxy enforces Cross-Origin Resource Sharing (CORS) policies to only accept requests originating from authorized frontend domains.
  4. Rate limiting will be implemented on the proxy to prevent abuse and restrict API usage costs.

## Data Structure Design
The data structure for an earthquake marker must cleanly encapsulate the physical location of the event along with critical metadata.

### Earthquake Marker Interface (TypeScript)

```typescript
type Coordinate = {
  lat: number;
  lng: number;
};

interface EarthquakeMarker {
  /** Unique identifier for the earthquake event */
  id: string;
  
  /** Geographical coordinates of the epicenter */
  location: Coordinate;
  
  /** Earthquake magnitude on the Richter/Moment Magnitude scale */
  magnitude: number;
  
  /** Depth of the earthquake in kilometers */
  depth: number;
  
  /** ISO 8601 formatted timestamp of when the earthquake occurred */
  timestamp: string;
  
  /** Optional metadata describing the readable location string (e.g., "5km W of Cobb, California") */
  placeName?: string;
}
```

## Next Steps
1. Set up the React repository and configure the backend proxy skeleton.
2. Provision a Google Maps API key in the Google Cloud Console with HTTP referrers restricted.
3. Integrate real-time earthquake data via the USGS (United States Geological Survey) Earthquake Hazards Program GeoJSON feed.
