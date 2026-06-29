/* ============================================
   SkyPulse Weather App — Backend Server
   ============================================
   
   Express server that:
   1. Serves the static frontend files from /public
   2. Uses Open-Meteo API (free, no API key required)
   3. Uses Open-Meteo Geocoding to convert city names to coordinates
   4. Handles errors gracefully
*/

const express = require('express');
const cors = require('cors');
const path = require('path');

// ─── Configuration ───────────────────────────────────
const PORT = process.env.PORT || 3000;
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// ─── Express App Setup ──────────────────────────────
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files from /public
app.use(express.static(path.join(__dirname, 'public')));

// ─── Request Logging Middleware ─────────────────────
app.use('/api', (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
    next();
});

// ─── Helper: Geocode city name or pincode to coordinates ───────
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

async function geocodeCity(input) {
    const isPostalCode = /^\d{3,10}$/.test(input.trim());

    if (isPostalCode) {
        return await geocodeByPincode(input.trim());
    }
    return await geocodeByCityName(input);
}

// Geocode using city name via Open-Meteo
async function geocodeByCityName(cityName) {
    const url = `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        return null;
    }

    const result = data.results[0];
    return {
        name: result.name,
        country: result.country_code || result.country || '',
        latitude: result.latitude,
        longitude: result.longitude,
        timezone: result.timezone,
    };
}

// Geocode using pincode/zip code via Nominatim (OpenStreetMap)
async function geocodeByPincode(pincode) {
    const url = `${NOMINATIM_URL}?postalcode=${encodeURIComponent(pincode)}&format=json&limit=1&addressdetails=1`;
    const response = await fetch(url, {
        headers: { 'User-Agent': 'SkyPulse-Weather-App/1.0' },
    });
    const data = await response.json();

    if (!data || data.length === 0) {
        return null;
    }

    const result = data[0];
    const address = result.address || {};
    const cityName = address.city || address.town || address.village || address.county || address.state || result.display_name.split(',')[0];
    const countryCode = address.country_code ? address.country_code.toUpperCase() : '';

    // Get timezone using the coordinates from a lightweight Open-Meteo call
    let timezone = 'auto';
    try {
        const tzUrl = `${WEATHER_URL}?latitude=${result.lat}&longitude=${result.lon}&current=temperature_2m&timezone=auto`;
        const tzRes = await fetch(tzUrl);
        const tzData = await tzRes.json();
        timezone = tzData.timezone || 'auto';
    } catch (e) {
        // Fallback to auto
    }

    return {
        name: cityName,
        country: countryCode,
        latitude: parseFloat(result.lat),
        longitude: parseFloat(result.lon),
        timezone: timezone,
    };
}

// ─── Helper: Get WMO weather description & icon ────
function getWeatherInfo(wmoCode) {
    const weatherCodes = {
        0:  { description: 'clear sky', icon: '01d' },
        1:  { description: 'mainly clear', icon: '02d' },
        2:  { description: 'partly cloudy', icon: '03d' },
        3:  { description: 'overcast', icon: '04d' },
        45: { description: 'foggy', icon: '50d' },
        48: { description: 'depositing rime fog', icon: '50d' },
        51: { description: 'light drizzle', icon: '09d' },
        53: { description: 'moderate drizzle', icon: '09d' },
        55: { description: 'dense drizzle', icon: '09d' },
        56: { description: 'light freezing drizzle', icon: '09d' },
        57: { description: 'dense freezing drizzle', icon: '09d' },
        61: { description: 'slight rain', icon: '10d' },
        63: { description: 'moderate rain', icon: '10d' },
        65: { description: 'heavy rain', icon: '10d' },
        66: { description: 'light freezing rain', icon: '13d' },
        67: { description: 'heavy freezing rain', icon: '13d' },
        71: { description: 'slight snowfall', icon: '13d' },
        73: { description: 'moderate snowfall', icon: '13d' },
        75: { description: 'heavy snowfall', icon: '13d' },
        77: { description: 'snow grains', icon: '13d' },
        80: { description: 'slight rain showers', icon: '09d' },
        81: { description: 'moderate rain showers', icon: '09d' },
        82: { description: 'violent rain showers', icon: '09d' },
        85: { description: 'slight snow showers', icon: '13d' },
        86: { description: 'heavy snow showers', icon: '13d' },
        95: { description: 'thunderstorm', icon: '11d' },
        96: { description: 'thunderstorm with slight hail', icon: '11d' },
        99: { description: 'thunderstorm with heavy hail', icon: '11d' },
    };
    return weatherCodes[wmoCode] || { description: 'unknown', icon: '03d' };
}

// ─── API Routes ─────────────────────────────────────

/**
 * GET /api/weather?city=CityName
 * Fetches current weather data for a city
 */
app.get('/api/weather', async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || !city.trim()) {
            return res.status(400).json({
                error: true,
                message: 'Please provide a city name.',
            });
        }

        // Sanitize & geocode
        const sanitizedCity = city.trim().replace(/<[^>]*>/g, '');
        const location = await geocodeCity(sanitizedCity);

        if (!location) {
            return res.status(404).json({
                error: true,
                message: 'City not found. Please check the spelling and try again.',
            });
        }

        // Fetch current weather from Open-Meteo
        const weatherUrl = `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure&timezone=${encodeURIComponent(location.timezone || 'auto')}`;
        
        const response = await fetch(weatherUrl);
        const data = await response.json();

        if (!response.ok || data.error) {
            return res.status(500).json({
                error: true,
                message: 'Weather service is temporarily unavailable.',
            });
        }

        const current = data.current;
        const weatherInfo = getWeatherInfo(current.weather_code);

        res.json({
            error: false,
            data: {
                city: location.name,
                country: location.country,
                temperature: Math.round(current.temperature_2m),
                feelsLike: Math.round(current.apparent_temperature),
                humidity: current.relative_humidity_2m,
                pressure: Math.round(current.surface_pressure),
                windSpeed: current.wind_speed_10m,
                description: weatherInfo.description,
                icon: weatherInfo.icon,
            },
        });

    } catch (error) {
        console.error('Weather API Error:', error.message);
        res.status(500).json({
            error: true,
            message: 'Unable to fetch weather data. Please try again later.',
        });
    }
});

/**
 * GET /api/forecast?city=CityName
 * Fetches 5-day forecast data for a city
 */
app.get('/api/forecast', async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || !city.trim()) {
            return res.status(400).json({
                error: true,
                message: 'Please provide a city name.',
            });
        }

        const sanitizedCity = city.trim().replace(/<[^>]*>/g, '');
        const location = await geocodeCity(sanitizedCity);

        if (!location) {
            return res.status(404).json({
                error: true,
                message: 'City not found. Please check the spelling and try again.',
            });
        }

        // Fetch 7-day forecast (we'll use 5) from Open-Meteo
        const forecastUrl = `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code,relative_humidity_2m_mean,wind_speed_10m_max&timezone=${encodeURIComponent(location.timezone || 'auto')}&forecast_days=6`;
        
        const response = await fetch(forecastUrl);
        const data = await response.json();

        if (!response.ok || data.error) {
            return res.status(500).json({
                error: true,
                message: 'Forecast service is temporarily unavailable.',
            });
        }

        const daily = data.daily;
        // Skip today (index 0), get next 5 days
        const days = [];
        for (let i = 1; i < daily.time.length && days.length < 5; i++) {
            const weatherInfo = getWeatherInfo(daily.weather_code[i]);
            days.push({
                date: daily.time[i],
                tempHigh: Math.round(daily.temperature_2m_max[i]),
                tempLow: Math.round(daily.temperature_2m_min[i]),
                humidity: daily.relative_humidity_2m_mean ? Math.round(daily.relative_humidity_2m_mean[i]) : null,
                windSpeed: daily.wind_speed_10m_max ? daily.wind_speed_10m_max[i].toFixed(1) : null,
                description: weatherInfo.description,
                icon: weatherInfo.icon,
            });
        }

        res.json({
            error: false,
            city: location.name,
            country: location.country,
            data: days,
        });

    } catch (error) {
        console.error('Forecast API Error:', error.message);
        res.status(500).json({
            error: true,
            message: 'Unable to fetch forecast data. Please try again later.',
        });
    }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'SkyPulse Weather API',
        provider: 'Open-Meteo (free, no API key needed)',
        timestamp: new Date().toISOString(),
    });
});

// ─── Catch-all: serve index.html ────────────────────
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Start Server ───────────────────────────────────
app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════════╗
  ║                                           ║
  ║   ⛅ SkyPulse Weather App                 ║
  ║   Using Open-Meteo API (no key needed!)   ║
  ║                                           ║
  ║   Server running on:                      ║
  ║   → http://localhost:${PORT}                 ║
  ║                                           ║
  ║   API Endpoints:                          ║
  ║   → GET /api/weather?city=London          ║
  ║   → GET /api/forecast?city=London         ║
  ║   → GET /api/health                       ║
  ║                                           ║
  ╚═══════════════════════════════════════════╝
    `);
});
