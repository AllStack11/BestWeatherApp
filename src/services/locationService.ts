// Location service for getting user's current coordinates

import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';

export interface LocationData {
  latitude: number;
  longitude: number;
}

/**
 * Check if we're running in an emulator
 * @returns boolean
 */
const isEmulator = (): boolean => {
  // Check for common emulator indicators
  if (__DEV__) {
    console.log('🔍 Checking if running in emulator...');
    return true; // For now, assume dev mode means emulator for testing
  }
  return false;
};

/**
 * Get better test coordinates for emulator
 * @returns LocationData
 */
const getEmulatorTestCoordinates = (): LocationData => {
  // Return coordinates that will give better geocoding results
  const testLocations = [
    // Major Cities (should detect as 'city')
    { latitude: 40.7829, longitude: -73.9654, name: 'New York - Central Park' }, // NYC
    { latitude: 34.0522, longitude: -118.2437, name: 'Los Angeles - Downtown' }, // LA
    { latitude: 41.8781, longitude: -87.6298, name: 'Chicago - Loop' }, // Chicago
    { latitude: 29.7604, longitude: -95.3698, name: 'Houston - Downtown' }, // Houston
    { latitude: 39.9526, longitude: -75.1652, name: 'Philadelphia - Center City' }, // Philly
    { latitude: 33.4484, longitude: -112.0740, name: 'Phoenix - Downtown' }, // Phoenix
    { latitude: 32.7157, longitude: -117.1611, name: 'San Diego - Downtown' }, // San Diego
    { latitude: 32.7767, longitude: -96.7970, name: 'Dallas - Downtown' }, // Dallas
    { latitude: 37.7749, longitude: -122.4194, name: 'San Francisco - Financial District' }, // SF
    { latitude: 47.6062, longitude: -122.3321, name: 'Seattle - Downtown' }, // Seattle
    
    // Suburban Areas (should detect as 'suburban')
    { latitude: 40.1106, longitude: -88.2073, name: 'Champaign, IL' }, // College town
    { latitude: 42.3601, longitude: -71.0589, name: 'Cambridge, MA' }, // Boston suburb
    { latitude: 38.9072, longitude: -77.0369, name: 'Arlington, VA' }, // DC suburb
    { latitude: 33.9792, longitude: -118.0328, name: 'Culver City, CA' }, // LA suburb
    { latitude: 42.3314, longitude: -83.0458, name: 'Dearborn, MI' }, // Detroit suburb
    { latitude: 39.1031, longitude: -84.5120, name: 'Covington, KY' }, // Cincinnati suburb
    { latitude: 33.8353, longitude: -117.9145, name: 'Fullerton, CA' }, // Orange County suburb
    { latitude: 42.6526, longitude: -73.7562, name: 'Albany, NY' }, // Capital city but suburban feel
    { latitude: 35.2271, longitude: -80.8431, name: 'Charlotte, NC' }, // Growing city with suburban areas
    { latitude: 36.1627, longitude: -86.7816, name: 'Nashville, TN' }, // Music city with suburban zones
    
    // Beach Areas (should detect as 'beach')
    { latitude: 33.9850, longitude: -118.4695, name: 'Santa Monica Beach, CA' }, // Famous beach
    { latitude: 25.7617, longitude: -80.1918, name: 'Miami Beach, FL' }, // Iconic beach
    { latitude: 36.9641, longitude: -122.0176, name: 'Santa Cruz Beach, CA' }, // Beach town
    { latitude: 32.8666, longitude: -117.2511, name: 'La Jolla Shores, CA' }, // Beach area
    { latitude: 21.2787, longitude: -157.8355, name: 'Waikiki Beach, HI' }, // Tropical beach
    { latitude: 27.7694, longitude: -82.5892, name: 'St. Pete Beach, FL' }, // Gulf beach
    { latitude: 34.0089, longitude: -118.4993, name: 'Venice Beach, CA' }, // Famous beach boardwalk
    { latitude: 40.5806, longitude: -73.9756, name: 'Coney Island, NY' }, // NYC beach
    { latitude: 33.5928, longitude: -117.8728, name: 'Laguna Beach, CA' }, // Beach town
    { latitude: 26.1224, longitude: -80.1373, name: 'Fort Lauderdale Beach, FL' }, // Beach area
    
    // International Test Cases
    { latitude: 51.5074, longitude: -0.1278, name: 'London, UK - City Center' }, // Major global city
    { latitude: 48.8566, longitude: 2.3522, name: 'Paris, France - Eiffel Tower' }, // European capital
    { latitude: 35.6762, longitude: 139.6503, name: 'Tokyo, Japan - Shibuya' }, // Asian megacity
    { latitude: 52.5200, longitude: 13.4050, name: 'Berlin, Germany - Mitte' }, // European capital
    { latitude: 55.7558, longitude: 37.6173, name: 'Moscow, Russia - Red Square' }, // European capital
    { latitude: 19.4326, longitude: -99.1332, name: 'Mexico City, Mexico - Centro' }, // Latin American capital
    { latitude: -33.8688, longitude: 151.2093, name: 'Sydney, Australia - CBD' }, // Australian city
    { latitude: 43.6532, longitude: -79.3832, name: 'Toronto, Canada - Downtown' }, // Canadian city
    { latitude: 22.3193, longitude: 114.1694, name: 'Hong Kong - Central' }, // Asian financial hub
    { latitude: 1.3521, longitude: 103.8198, name: 'Singapore - Marina Bay' }, // City-state
    
    // Edge Cases
    { latitude: 36.1699, longitude: -115.1398, name: 'Las Vegas Strip' }, // Urban entertainment district
    { latitude: 39.7392, longitude: -104.9903, name: 'Denver - Downtown' }, // Mountain city
    { latitude: 45.5152, longitude: -122.6784, name: 'Portland - Pearl District' }, // Pacific NW city
    { latitude: 30.2672, longitude: -97.7431, name: 'Austin - Downtown' }, // Growing tech city
    { latitude: 42.3601, longitude: -71.0942, name: 'Boston - Back Bay' }, // Historic urban area
  ];
  
  const randomLocation = testLocations[Math.floor(Math.random() * testLocations.length)];
  console.log(`🎯 Using emulator test coordinates: ${randomLocation.latitude}, ${randomLocation.longitude} (${randomLocation.name})`);
  return { latitude: randomLocation.latitude, longitude: randomLocation.longitude };
};

/**
 * Request location permission on Android
 * @returns Promise<boolean>
 */
export const requestLocationPermission = async (): Promise<boolean> => {
  if (Platform.OS === 'ios') {
    // iOS handles permissions differently, but for now we'll assume granted
    return true;
  }

  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission',
        message: 'This app needs access to your location to show local weather.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      }
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    console.warn('Location permission error:', err);
    return false;
  }
};

/**
 * Get current location coordinates
 * @returns Promise<LocationData>
 */
export const getCurrentLocation = (): Promise<LocationData> => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        console.error('❌ Location error:', error);
        reject(new Error(`Location error: ${error.message}`));
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  });
};

/**
 * Get location with permission check
 * @returns Promise<LocationData | null>
 */
export const getLocationWithPermission = async (): Promise<LocationData | null> => {
  try {
    // If we're in emulator/dev mode, use better test coordinates
    if (isEmulator()) {
      console.log('🎮 Running in emulator - using test coordinates instead of Googleplex');
      return getEmulatorTestCoordinates();
    }

    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      throw new Error('Location permission denied');
    }

    return await getCurrentLocation();
  } catch (error) {
    console.error('Error getting location:', error);
    throw error;
  }
};
