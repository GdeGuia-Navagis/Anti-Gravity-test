const axios = require('axios');

// Fetch the "All Earthquakes, Past 7 Days" feed
// https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php
const USGS_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson';

/**
 * Fetches earthquake data from USGS and transforms it to the EarthquakeMarker interface.
 */
async function getEarthquakeData() {
  try {
    const response = await axios.get(USGS_URL);
    const features = response.data.features;

    // Transform GeoJSON into our unified frontend representation
    const markers = features.map(feature => {
      // GeoJSON coordinates are [longitude, latitude, depth]
      const [lng, lat, depth] = feature.geometry.coordinates;
      
      return {
        id: feature.id,
        location: { lat, lng },
        magnitude: feature.properties.mag,
        depth: depth,
        timestamp: new Date(feature.properties.time).toISOString(),
        placeName: feature.properties.place,
      };
    });

    // Optionally filter out invalid data or return everything
    return markers.filter(m => m.magnitude != null);
  } catch (error) {
    console.error('Error fetching data from USGS:', error.message);
    throw new Error('Failed to fetch earthquake data');
  }
}

module.exports = {
  getEarthquakeData
};
