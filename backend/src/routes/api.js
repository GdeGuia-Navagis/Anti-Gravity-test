const express = require('express');
const router = express.Router();
const { getEarthquakeData } = require('../services/usgs');

router.get('/earthquakes', async (req, res) => {
  try {
    const data = await getEarthquakeData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error while fetching earthquakes.' });
  }
});

// Example route for fetching configuration or maps API keys to frontend safely
// In a true secure setup with Google Maps JS, the key is still public but origin-restricted.
// We can pass it dynamically so we don't hardcode it in the frontend build if preferred.
router.get('/config', (req, res) => {
  res.json({
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || ''
  });
});

module.exports = router;
