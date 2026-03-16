export type Coordinate = {
  lat: number;
  lng: number;
};

export interface EarthquakeMarker {
  id: string;
  location: Coordinate;
  magnitude: number;
  depth: number;
  timestamp: string;
  placeName?: string;
}

// Generate some mock events centered around the Philippines area matching the design vibe
export const mockEarthquakes: EarthquakeMarker[] = [
  {
    id: 'eq-001',
    location: { lat: 13.9, lng: 120.9 }, // Near Batangas
    magnitude: 5.6,
    depth: 10,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    placeName: '15km S of Batangas City, Philippines',
  },
  {
    id: 'eq-002',
    location: { lat: 10.3, lng: 123.9 }, // Near Cebu
    magnitude: 4.2,
    depth: 35,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    placeName: '12km NW of Cebu City, Philippines',
  },
  {
    id: 'eq-003',
    location: { lat: 6.1, lng: 125.1 }, // General Santos area
    magnitude: 6.8,
    depth: 12,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    placeName: '90km SE of General Santos, Philippines',
  },
  {
    id: 'eq-004',
    location: { lat: 16.4, lng: 120.6 }, // Near Baguio
    magnitude: 3.9,
    depth: 5,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    placeName: '5km E of Baguio, Philippines',
  },
  {
    id: 'eq-005',
    location: { lat: 11.2, lng: 125.0 }, // Near Tacloban
    magnitude: 5.1,
    depth: 22,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    placeName: '20km E of Tacloban, Philippines',
  }
];
