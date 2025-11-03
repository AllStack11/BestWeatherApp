// Asset manager for simplified pixel art system with placeholder assets

import { PixelArtAssets, WeatherCondition, LocationType } from '../types/pixelArt';

// Placeholder assets - in a real app, these would be actual image paths
export const placeholderAssets: PixelArtAssets = {
  locations: {
    urban: {
      day: 'urban_day_placeholder',
      night: 'urban_night_placeholder',
    },
    suburban: {
      day: 'suburban_day_placeholder',
      night: 'suburban_night_placeholder',
    },
    beach: {
      day: 'beach_day_placeholder',
      night: 'beach_night_placeholder',
    },
    mountain: {
      day: 'mountain_day_placeholder',
      night: 'mountain_night_placeholder',
    },
    desert: {
      day: 'desert_day_placeholder',
      night: 'desert_night_placeholder',
    },
    lake: {
      day: 'lake_day_placeholder',
      night: 'lake_night_placeholder',
    },
    rural: {
      day: 'rural_day_placeholder',
      night: 'rural_night_placeholder',
    },
  },
  conditions: {
    sunny: 'sunny_condition_placeholder',
    cloudy: 'cloudy_condition_placeholder',
    rainy: 'rainy_condition_placeholder',
    snowy: 'snowy_condition_placeholder',
    stormy: 'stormy_condition_placeholder',
  },
  overlays: {
    rain: 'rain_overlay_placeholder',
    snow: 'snow_overlay_placeholder',
    lightning: 'lightning_overlay_placeholder',
    cloudy: 'cloudy_overlay_palceholder'
  },
};

// Color mappings for placeholder visualization
export const placeholderColors = {
  locations: {
    urban: {
      day: '#87CEEB', // Sky Blue (day)
      night: '#191970', // Midnight Blue (night)
    },
    suburban: {
      day: '#90EE90', // Light Green (day)
      night: '#006400', // Dark Green (night)
    },
    beach: {
      day: '#87CEEB', // Sky Blue (day)
      night: '#000080', // Navy (night)
    },
    mountain: {
      day: '#8B4513', // Saddle Brown (day)
      night: '#654321', // Dark Brown (night)
    },
    desert: {
      day: '#F4A460', // Sandy Brown (day)
      night: '#CD853F', // Peru (night)
    },
    lake: {
      day: '#4682B4', // Steel Blue (day)
      night: '#2F4F4F', // Dark Slate Gray (night)
    },
    rural: {
      day: '#228B22', // Forest Green (day)
      night: '#006400', // Dark Green (night)
    },
  },
  conditions: {
    sunny: '#FFD700', // Gold
    cloudy: '#B0C4DE', // Light Steel Blue
    rainy: '#4682B4', // Steel Blue
    snowy: '#F0F8FF', // Alice Blue
    stormy: '#2F4F4F', // Dark Slate Gray
  },
  overlays: {
    rain: 'rgba(0, 100, 200, 0.3)',
    snow: 'rgba(255, 255, 255, 0.4)',
    lightning: 'rgba(255, 255, 0, 0.2)',
    cloudy: 'rgba(113, 166, 208, 0.5)'
  },
};

// Weather condition mapping from WMO codes
export const mapWeatherCodeToCondition = (weatherCode: number, isDay: boolean): WeatherCondition => {
  if (weatherCode === 0) return 'sunny'; // Clear sky
  if (weatherCode <= 3) return 'cloudy'; // Mainly clear, partly cloudy, overcast
  if (weatherCode <= 67) return 'rainy'; // Rain, drizzle
  if (weatherCode <= 77) return 'snowy'; // Snow
  if (weatherCode <= 99) return 'stormy'; // Thunderstorm
  
  return 'sunny'; // Default fallback
};

// Get all assets for a scene
export const getSceneAssets = (
  weatherCode: number, 
  locationType: LocationType, 
  temperature: number,
  isDay: boolean
) => {
  const condition = mapWeatherCodeToCondition(weatherCode, isDay);
  const timeOfDay = isDay ? 'day' : 'night';

  return {
    condition,
    location: locationType,
    timeOfDay,
    assets: {
      location: placeholderAssets.locations[locationType][timeOfDay], // Day/night for locations
      condition: placeholderAssets.conditions[condition], // Single asset for conditions
      overlay: condition === 'rainy' ? placeholderAssets.overlays.rain :
               condition === 'snowy' ? placeholderAssets.overlays.snow :
               condition === 'stormy' ? placeholderAssets.overlays.lightning : null,
    },
    colors: {
      location: placeholderColors.locations[locationType][timeOfDay], // Day/night for locations
      condition: placeholderColors.conditions[condition], // Single color for conditions
      overlay: condition === 'rainy' ? placeholderColors.overlays.rain :
               condition === 'snowy' ? placeholderColors.overlays.snow :
               condition === 'cloudy' ? placeholderColors.overlays.cloudy :
               condition === 'stormy' ? placeholderColors.overlays.lightning : null,
    }
  };
};
