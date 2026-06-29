# API Documentation
## SkyPulse — Weather Application

---

**Document Version:** 1.0  
**Date:** June 29, 2026  

---

## 1. Overview

The SkyPulse Weather App uses the **OpenWeatherMap** REST API to fetch real-time weather data. The free tier allows 60 API calls per minute and provides access to current weather and 5-day/3-hour forecast data.

**API Provider:** [OpenWeatherMap](https://openweathermap.org/api)  
**Authentication:** API key (query parameter `appid`)  
**Data Format:** JSON  
**Units:** Metric (Celsius, m/s)

---

## 2. Base URL

```
https://api.openweathermap.org/data/2.5
```

---

## 3. Endpoints

### 3.1 Current Weather

| Attribute | Value |
|-----------|-------|
| **Endpoint** | `/weather` |
| **Full URL** | `https://api.openweathermap.org/data/2.5/weather` |
| **Method** | `GET` |
| **Auth** | API key via `appid` query parameter |

#### Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | Yes | City name (e.g., "London", "New York") |
| `appid` | string | Yes | Your API key |
| `units` | string | No | `metric` (Celsius), `imperial` (Fahrenheit), default: Kelvin |

#### Example Request

```
GET https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_KEY&units=metric
```

#### Example Response

```json
{
  "coord": { "lon": -0.1257, "lat": 51.5085 },
  "weather": [
    {
      "id": 802,
      "main": "Clouds",
      "description": "scattered clouds",
      "icon": "03d"
    }
  ],
  "main": {
    "temp": 18.5,
    "feels_like": 17.2,
    "temp_min": 16.8,
    "temp_max": 20.1,
    "pressure": 1015,
    "humidity": 72
  },
  "wind": {
    "speed": 4.1,
    "deg": 250
  },
  "sys": {
    "country": "GB",
    "sunrise": 1624766400,
    "sunset": 1624825200
  },
  "name": "London",
  "cod": 200
}
```

#### Fields Used by the App

| Field | Path | Description |
|-------|------|-------------|
| City Name | `name` | Name of the city |
| Country | `sys.country` | ISO country code |
| Temperature | `main.temp` | Current temp in °C |
| Feels Like | `main.feels_like` | Perceived temp in °C |
| Humidity | `main.humidity` | Humidity percentage |
| Pressure | `main.pressure` | Atmospheric pressure in hPa |
| Wind Speed | `wind.speed` | Wind speed in m/s |
| Description | `weather[0].description` | Weather description |
| Icon Code | `weather[0].icon` | Icon code for image URL |

---

### 3.2 5-Day / 3-Hour Forecast

| Attribute | Value |
|-----------|-------|
| **Endpoint** | `/forecast` |
| **Full URL** | `https://api.openweathermap.org/data/2.5/forecast` |
| **Method** | `GET` |
| **Auth** | API key via `appid` query parameter |

#### Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | Yes | City name |
| `appid` | string | Yes | Your API key |
| `units` | string | No | `metric` / `imperial` / default (Kelvin) |

#### Example Request

```
GET https://api.openweathermap.org/data/2.5/forecast?q=London&appid=YOUR_KEY&units=metric
```

#### Example Response (abbreviated)

```json
{
  "list": [
    {
      "dt": 1624780800,
      "dt_txt": "2026-06-30 12:00:00",
      "main": {
        "temp": 20.5,
        "feels_like": 19.8,
        "humidity": 65,
        "pressure": 1013
      },
      "weather": [
        {
          "description": "light rain",
          "icon": "10d"
        }
      ],
      "wind": { "speed": 3.2 }
    }
  ],
  "city": {
    "name": "London",
    "country": "GB"
  }
}
```

#### Data Processing

The API returns 40 entries (8 per day × 5 days) at 3-hour intervals. The app processes this by:
1. Grouping entries by date
2. Calculating daily high/low temperatures from all entries for that day
3. Using the noon (12:00) or 15:00 entry for the weather icon/description
4. Skipping today's date and displaying the next 5 days

---

## 4. Weather Icons

Weather icons are fetched from OpenWeatherMap's CDN:

```
https://openweathermap.org/img/wn/{icon_code}@2x.png
```

#### Available Sizes

| Size | URL Pattern |
|------|------------|
| 1x (50×50) | `https://openweathermap.org/img/wn/{code}.png` |
| 2x (100×100) | `https://openweathermap.org/img/wn/{code}@2x.png` |
| 4x (200×200) | `https://openweathermap.org/img/wn/{code}@4x.png` |

#### Common Icon Codes

| Code | Day | Night | Description |
|------|-----|-------|-------------|
| `01d` / `01n` | ☀️ | 🌙 | Clear sky |
| `02d` / `02n` | 🌤️ | 🌤️ | Few clouds |
| `03d` / `03n` | ☁️ | ☁️ | Scattered clouds |
| `04d` / `04n` | ☁️ | ☁️ | Broken clouds |
| `09d` / `09n` | 🌧️ | 🌧️ | Shower rain |
| `10d` / `10n` | 🌦️ | 🌦️ | Rain |
| `11d` / `11n` | ⛈️ | ⛈️ | Thunderstorm |
| `13d` / `13n` | 🌨️ | 🌨️ | Snow |
| `50d` / `50n` | 🌫️ | 🌫️ | Mist |

---

## 5. Error Responses

| HTTP Code | Meaning | Example Response |
|-----------|---------|-----------------|
| 400 | Bad Request | `{"cod":"400","message":"Nothing to geocode"}` |
| 401 | Unauthorized | `{"cod":401,"message":"Invalid API key"}` |
| 404 | Not Found | `{"cod":"404","message":"city not found"}` |
| 429 | Rate Limit | `{"cod":429,"message":"API rate limit exceeded"}` |
| 500+ | Server Error | `{"cod":500,"message":"Internal server error"}` |

---

## 6. Rate Limits

| Plan | Calls/Minute | Calls/Month |
|------|-------------|-------------|
| Free | 60 | 1,000,000 |
| Starter | 600 | 10,000,000 |
| Professional | 3,000 | 100,000,000 |

---

## 7. Getting Your API Key

1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Click **Sign Up** and create a free account
3. Navigate to **API Keys** in your account dashboard
4. Copy your default key or generate a new one
5. Paste it into `script.js` replacing `YOUR_API_KEY_HERE`

> **Note:** New API keys may take up to **2 hours** to activate after registration.

---

*End of API Documentation*
