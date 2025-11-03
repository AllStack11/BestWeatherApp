/**
 * Best Weather App 
 * 
 * @format
 */

import React, { useState, useEffect } from 'react';
import { StatusBar, useColorScheme, View, Text, TouchableOpacity } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import WeatherDisplay from './src/components/WeatherDisplay';
import { WeatherData } from './src/types/weather';
import { globalStyles, colors } from './src/styles/styles';
import { fetchWeatherByCity, fetchWeatherByCoords } from './src/services/weatherService';
import { getLocationWithPermission, LocationData } from './src/services/locationService';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentLocation, setCurrentLocation] = useState<{ type: 'city' | 'coordinates'; value: string | LocationData }>({
    type: 'city',
    value: 'New York'
  });

  // Load weather data for a city
  const loadWeatherData = async (city: string = 'New York') => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherByCity(city);
      setWeatherData(data);
      setCurrentLocation({ type: 'city', value: city });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load weather data');
      // Fallback to hardcoded data if API fails
      setWeatherData({
        city: 'Pixel City',
        temperature: 72,
        description: 'Sunny',
        humidity: 65,
        windSpeed: 12,
        weatherCode: 0, // Clear sky
        latitude: 40.7128,
        longitude: -74.0060,
      });
    } finally {
      setLoading(false);
    }
  };

  // Load weather data by current location
  const loadWeatherByLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      const location = await getLocationWithPermission();
      if (!location) {
        throw new Error('Location permission denied or unavailable');
      }
      console.log('📍 App: Location coordinates to send to weather service:', location);
      const data = await fetchWeatherByCoords(location.latitude, location.longitude);
      setWeatherData(data);
      setCurrentLocation({ type: 'coordinates', value: location });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get location or weather data');
    } finally {
      setLoading(false);
    }
  };

  // Refresh current weather data
  const refreshCurrentWeather = async () => {
    setLoading(true);
    setError(null);

    try {
      if (currentLocation.type === 'city') {
        const data = await fetchWeatherByCity(currentLocation.value as string);
        setWeatherData(data);
      } else {
        const location = currentLocation.value as LocationData;
        const data = await fetchWeatherByCoords(location.latitude, location.longitude);
        setWeatherData(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh weather data');
    } finally {
      setLoading(false);
    }
  };

  // Load default weather data on component mount
  useEffect(() => {
    loadWeatherByLocation().catch((error) => {
      console.log('📍 Location-based weather failed, falling back to default city:', error.message);
      // Fallback to default city if location fails
      loadWeatherData();
    });
  }, []);

  const handleRefresh = () => {
    refreshCurrentWeather();
  };

  const handleUseLocation = () => {
    loadWeatherByLocation();
  };

  return (
    <View style={[globalStyles.container, { paddingTop: safeAreaInsets.top }]}>
      {/* Main Content Area */}
      <View style={{ flex: 1, paddingBottom: safeAreaInsets.bottom }}>
        {loading && <Text style={globalStyles.loadingText}>Loading weather data...</Text>}
        {error && <Text style={globalStyles.errorText}>{error}</Text>}
        
        {weatherData && (
          <WeatherDisplay weatherData={weatherData} />
        )}
      </View>

      {/* Action Buttons */}
      <View style={[globalStyles.actionButtonsContainer, { bottom: safeAreaInsets.bottom + 56 }]}>
        <TouchableOpacity 
          style={globalStyles.locationButton} 
          onPress={handleUseLocation} 
          accessibilityLabel="My Location"
        >
          <Text style={globalStyles.pixelText}>📍</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default App;
