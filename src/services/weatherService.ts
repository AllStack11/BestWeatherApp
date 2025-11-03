// Weather API service for fetching weather data from Open-Meteo

import { WeatherData, OpenMeteoCurrentResponse, weatherCodeToDescription } from '../types/weather';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Forward geocode city name to get coordinates
 * @param cityName - City name
 * @returns Promise<{lat: number, lon: number}>
 */
const forwardGeocode = async (cityName: string): Promise<{lat: number, lon: number}> => {
  try {
    // Try OpenStreetMap Nominatim first
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}&limit=1`;
    
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Forward geocoding API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data && data.length > 0) {
      const result = data[0];
      return {
        lat: parseFloat(result.lat),
        lon: parseFloat(result.lon)
      };
    }
    
    throw new Error(`No coordinates found for city: ${cityName}`);
  } catch (error) {
    throw error;
  }
};

/**
 * Fetch current weather data by city name
 * @param cityName - City name
 * @returns Promise<WeatherData>
 */
export const fetchWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  try {
    // First, geocode the city name to get coordinates
    const coords = await forwardGeocode(cityName);
    
    // Then fetch weather data using coordinates
    return await fetchWeatherByCoords(coords.lat, coords.lon, cityName);
  } catch (error) {
    throw error;
  }
};

/**
 * Reverse geocode coordinates to get city name
 * @param lat - Latitude
 * @param lon - Longitude
 * @returns Promise<string> - City name
 */
export const reverseGeocode = async (lat: number, lon: number): Promise<string> => {
  try {
    // Try OpenStreetMap Nominatim first (more reliable and free)
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`;
    
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geocoding API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract city name from address components
    const address = data.address;
    
    if (address.city) return address.city;
    if (address.town) return address.town;
    if (address.village) return address.village;
    if (address.municipality) return address.municipality;
    if (address.county) return address.county;
    if (address.state) return address.state;
    
    // If OpenStreetMap fails, try a fallback service
    return await reverseGeocodeFallback(lat, lon);
  } catch (error) {
    // Try fallback service
    return await reverseGeocodeFallback(lat, lon);
  }
};


/**
 * Fallback reverse geocoding service
 * @param lat - Latitude
 * @param lon - Longitude
 * @returns Promise<string> - City name
 */
const reverseGeocodeFallback = async (lat: number, lon: number): Promise<string> => {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
    
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Fallback geocoding API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.city) return data.city;
    if (data.locality) return data.locality;
    
    return 'Current Location';
  } catch (error) {
    return 'Current Location';
  }
};

/**
 * Fetch current weather data by coordinates
 * Open-Meteo requires coordinates, not city names
 * @param lat - Latitude
 * @param lon - Longitude
 * @param cityName - Optional city name for display
 * @returns Promise<WeatherData>
 */
export const fetchWeatherByCoords = async (
  lat: number,
  lon: number,
  cityName?: string
): Promise<WeatherData> => {
  try {
    // If no city name provided, try to get it from reverse geocoding
    let actualCityName = cityName;
    if (!actualCityName) {
      actualCityName = await reverseGeocode(lat, lon);
    }

    const weatherUrl = `${BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m`;
    
    const response = await fetch(weatherUrl);

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data: OpenMeteoCurrentResponse = await response.json();

    const weatherData = {
      city: actualCityName || 'Current Location',
      temperature: Math.round(data.current.temperature_2m),
      description: weatherCodeToDescription(data.current.weather_code),
      humidity: data.current.relative_humidity_2m,
      windSpeed: Math.round(data.current.wind_speed_10m),
      weatherCode: data.current.weather_code,
      latitude: data.latitude,
      longitude: data.longitude,
    };

    return weatherData;
  } catch (error) {
    throw error;
  }
};
