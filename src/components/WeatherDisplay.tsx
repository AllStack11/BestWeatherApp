import React, { useState, useEffect } from 'react';
import { WeatherData } from '../types/weather';
import { LocationType } from '../types/pixelArt';
import { detectLocationType } from '../services/locationDetectionService';
import PixelArtScene from './PixelArtScene';

interface WeatherDisplayProps {
  weatherData: WeatherData;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weatherData }) => {
  const [locationType, setLocationType] = useState<LocationType>('suburban');

  useEffect(() => {
    const detectLocation = async () => {
      if (weatherData.latitude && weatherData.longitude) {
        try {
          const detectedType = await detectLocationType(weatherData.latitude, weatherData.longitude);
          setLocationType(detectedType);
        } catch (error) {
          console.error('Error detecting location type:', error);
          setLocationType('suburban'); // Fallback to suburban on error
        }
      }
    };

    detectLocation();
  }, [weatherData.latitude, weatherData.longitude]);

  return (
    <PixelArtScene
      weatherCode={weatherData.weatherCode}
      locationType={locationType}
      temperature={weatherData.temperature}
      isDay={true} // Assuming day for now, could be dynamic based on time
      cityName={weatherData.city}
    />
  );
};

export default WeatherDisplay;
