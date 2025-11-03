// Location detection service for determining location types using Geoapify API and AI

import { LocationType, ExtendedLocationType } from '../types/pixelArt';
import { detectLocationTypeWithAI } from './aiLocationService';

// Geoapify API configuration
const GEOAPIFY_API_KEY = 'e777796881494c009fa85ee02e7af5d1';
const GEOAPIFY_BASE_URL = 'https://api.geoapify.com/v1/geocode/reverse';

// Constants for location detection
const BEACH_KEYWORDS = ['beach', 'coast', 'shore', 'waterfront', 'seaside', 'ocean', 'bay', 'gulf'];
const URBAN_KEYWORDS = ['downtown', 'city center', 'central', 'metropolitan', 'urban'];
const SUBURBAN_KEYWORDS = ['suburb', 'neighborhood', 'township', 'borough', 'village'];
const MOUNTAIN_KEYWORDS = ['mountain', 'peak', 'alpine', 'hills', 'highlands', 'ridge', 'summit'];
const DESERT_KEYWORDS = ['desert', 'arid', 'dunes', 'sahara', 'canyon', 'mesa'];
const LAKE_KEYWORDS = ['lake', 'reservoir', 'pond', 'lagoon', 'inland water'];
const RURAL_KEYWORDS = ['rural', 'farm', 'countryside', 'agricultural', 'pasture', 'ranch'];
const BEACH_CATEGORIES = ['beach', 'coast', 'water', 'marina', 'harbor'];

const MAJOR_CITIES = [
  'new york', 'los angeles', 'chicago', 'houston', 'phoenix', 'philadelphia',
  'san antonio', 'san diego', 'dallas', 'san jose', 'austin', 'jacksonville',
  'fort worth', 'columbus', 'charlotte', 'san francisco', 'seattle', 'denver',
  'washington', 'boston', 'nashville', 'detroit', 'oklahoma city', 'portland',
  'las vegas', 'memphis', 'louisville', 'baltimore', 'milwaukee', 'albuquerque',
  'tucson', 'fresno', 'sacramento', 'kansas city', 'long beach', 'mesa',
  'atlanta', 'colorado springs', 'virginia beach', 'raleigh', 'omaha', 'miami',
  'oakland', 'minneapolis', 'tulsa', 'wichita', 'new orleans', 'arlington'
];

/**
 * Detect location type based on coordinates using Geoapify API
 * @param lat - Latitude
 * @param lon - Longitude
 * @returns Promise<LocationType> - Detected location type
 */
export const detectLocationType = async (lat: number, lon: number): Promise<LocationType> => {
  console.log(`🏞️ Starting Geoapify location type detection for coordinates: ${lat}, ${lon}`);
  
  try {
    // Use Geoapify reverse geocoding API
    const url = `${GEOAPIFY_BASE_URL}?lat=${lat}&lon=${lon}&format=json&apiKey=${GEOAPIFY_API_KEY}`;
    console.log(`🌐 Calling Geoapify API for location detection: ${url}`);
    
    const response = await fetch(url);

    if (!response.ok) {
      console.error(`❌ Geoapify API error for location detection: ${response.status}`);
      throw new Error(`Location detection API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('📄 Geoapify location detection response:', JSON.stringify(data, null, 2));
    
    if (!data.results || data.results.length === 0) {
      console.log('⚠️ No location data found in Geoapify response');
      return 'suburban'; // Default fallback
    }

    const result = data.results[0];
    const properties = result; // Properties are directly on the result object
    
    console.log('🏠 Geoapify properties:', Object.keys(properties));
    console.log('📍 Formatted address:', properties.formatted);
    console.log('🏛️ Result type:', properties.result_type);
    console.log('📊 Category:', properties.category);
    console.log('🎯 Confidence:', properties.rank?.confidence);
    
    // Enhanced location type detection using AI-powered system
    const detectedType = await detectLocationTypeWithAI(properties);
    console.log(`🎯 Final AI-powered detection: ${detectedType}`);
    
    return detectedType;
    
  } catch (error) {
    console.error('❌ Error detecting location type with Geoapify:', error);
    // Fallback to simple coordinate-based detection
    console.log('🔄 Using fallback coordinate-based location detection');
    
    // Simple fallback based on coordinates
    const isCoastal = Math.abs(lat) < 45; // Rough coastal approximation
    if (isCoastal) {
      console.log('🏖️ Fallback detected location type: beach');
      return 'beach';
    }
    
    const isUrban = Math.abs(lon) > 70; // Rough urban approximation
    if (isUrban) {
      console.log('🏙️ Fallback detected location type: city');
      return 'urban';
    }
    
    console.log('🏡 Fallback detected location type: suburban');
    return 'suburban';
  }
};

/**
 * Rule-based detection for clear cases (no AI needed)
 * Returns both the type and confidence level
 */
export const detectLocationTypeWithRules = (data: any): { type: LocationType; confidence: 'high' | 'low' } => {
  const city = data.city?.toLowerCase() || '';
  const state = data.state?.toLowerCase() || '';
  const country = data.country?.toLowerCase() || '';
  const resultType = data.result_type?.toLowerCase() || '';
  const category = data.category?.toLowerCase() || '';
  const formatted = data.formatted?.toLowerCase() || '';
  
  // High-confidence beach detection
  if (BEACH_KEYWORDS.some(keyword => 
    formatted.includes(keyword) || category.includes(keyword)
  )) {
    return { type: 'beach', confidence: 'high' };
  }
  
  // High-confidence major cities
  if (MAJOR_CITIES.some(cityName => formatted.includes(cityName))) {
    return { type: 'urban', confidence: 'high' };
  }
  
  // High-confidence administrative areas
  if (['city', 'district'].includes(resultType)) {
    return { type: 'urban', confidence: 'high' };
  }
  
  if (['suburb', 'county', 'postcode'].includes(resultType)) {
    return { type: 'suburban', confidence: 'high' };
  }
  
  // High-confidence mountain detection
  if (MOUNTAIN_KEYWORDS.some(keyword => 
    formatted.includes(keyword) || category.includes(keyword)
  )) {
    return { type: 'mountain', confidence: 'high' };
  }
  
  // High-confidence desert detection
  if (DESERT_KEYWORDS.some(keyword => 
    formatted.includes(keyword) || category.includes(keyword)
  )) {
    return { type: 'desert', confidence: 'high' };
  }
  
  // High-confidence lake detection
  if (LAKE_KEYWORDS.some(keyword => 
    formatted.includes(keyword) || category.includes(keyword)
  )) {
    return { type: 'lake', confidence: 'high' };
  }
  
  // High-confidence rural detection
  if (RURAL_KEYWORDS.some(keyword => 
    formatted.includes(keyword) || category.includes(keyword)
  )) {
    return { type: 'rural', confidence: 'high' };
  }
  
  // Low confidence - needs AI
  return { type: 'suburban', confidence: 'low' };
};

/**
 * Create cache key from Geoapify data
 */
export const createLocationCacheKey = (data: any): string => {
  const city = data.city || '';
  const state = data.state || '';
  const country = data.country || '';
  const resultType = data.result_type || '';
  const category = data.category || '';
  
  return `${city}-${state}-${country}-${resultType}-${category}`.toLowerCase();
};

/**
 * Get extended location type for more detailed classification
 * This can be used for future enhancements
 */
export const getExtendedLocationType = async (lat: number, lon: number): Promise<ExtendedLocationType> => {
  try {
    const url = `${GEOAPIFY_BASE_URL}?lat=${lat}&lon=${lon}&format=json&apiKey=${GEOAPIFY_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geoapify API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      return 'suburban';
    }

    const result = data.results[0];
    const properties = result; // Properties are directly on the result object
    const resultType = properties.result_type?.toLowerCase() || '';
    const category = properties.category?.toLowerCase() || '';
    const formatted = properties.formatted?.toLowerCase() || '';
    
    // Enhanced classification for extended types
    if (isBeachLocation(resultType, category, formatted)) return 'beach';
    if (isUrbanLocation(resultType, category, formatted)) return 'urban';
    if (isSuburbanLocation(resultType, category, formatted)) return 'suburban';
    
    // Additional extended type detection can be added here
    // For now, default to suburban
    return 'suburban';
    
  } catch (error) {
    console.error('Error getting extended location type:', error);
    return 'suburban';
  }
};

// Helper functions for extended location type detection
const isBeachLocation = (resultType: string, category: string, formatted: string): boolean => {
  // Check category for beach-related classifications
  if (BEACH_CATEGORIES.some(beachCat => category.includes(beachCat))) {
    return true;
  }
  
  // Check result type for coastal areas
  if (resultType === 'amenity' && category.includes('beach')) {
    return true;
  }
  
  // Check formatted address for beach keywords
  if (BEACH_KEYWORDS.some(keyword => formatted.includes(keyword))) {
    return true;
  }
  
  return false;
};

const isUrbanLocation = (resultType: string, category: string, formatted: string): boolean => {
  // High-level administrative areas are typically urban
  if (['city', 'district'].includes(resultType)) {
    return true;
  }
  
  // Commercial and dense areas
  if (category.includes('commercial') || category.includes('business')) {
    return true;
  }
  
  // Check for urban keywords in address
  if (URBAN_KEYWORDS.some(keyword => formatted.includes(keyword))) {
    return true;
  }
  
  // Major cities by name recognition
  if (MAJOR_CITIES.some(city => formatted.includes(city))) {
    return true;
  }
  
  return false;
};

const isSuburbanLocation = (resultType: string, category: string, formatted: string): boolean => {
  // Suburban administrative areas
  if (['suburb', 'county', 'postcode'].includes(resultType)) {
    return true;
  }
  
  // Residential areas
  if (category.includes('residential')) {
    return true;
  }
  
  // Check for suburban keywords
  if (SUBURBAN_KEYWORDS.some(keyword => formatted.includes(keyword))) {
    return true;
  }
  
  // If it's not clearly urban or beach, and has lower administrative level
  if (['street', 'building'].includes(resultType)) {
    return true;
  }
  
  return false;
};
