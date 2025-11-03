// AI-powered location detection service using OpenAI
// Cost-effective implementation with caching and fallbacks

import { LocationType } from '../types/pixelArt';
import { detectLocationTypeWithRules, createLocationCacheKey } from './locationDetectionService';
import { OPENAI_API_KEY, API_ENDPOINTS } from '../config/api';

// Configuration - follows OpenAI best practices
const OPENAI_CONFIG = {
  apiKey: OPENAI_API_KEY,
  model: 'gpt-3.5-turbo', // Cost-effective model for classification
  maxTokens: 10, // Minimal tokens needed for classification
  temperature: 0.1, // Low temperature for consistent results
  timeout: 10000, // 10 second timeout
  maxRetries: 2, // Number of retry attempts
  endpoint: API_ENDPOINTS.openai,
};

// Simple in-memory cache to reduce API calls
const locationCache = new Map<string, LocationType>();

/**
 * AI-powered location type detection using OpenAI
 * @param geoapifyData - Geoapify reverse geocoding response data
 * @returns Promise<LocationType> - AI-detected location type
 */
export const detectLocationTypeWithAI = async (geoapifyData: any): Promise<LocationType> => {
  try {
    // Create cache key from the most important data
    const cacheKey = createCacheKey(geoapifyData);
    
    // Check cache first
    const cachedResult = locationCache.get(cacheKey);
    if (cachedResult) {
      console.log('🤖 AI Location: Using cached result');
      return cachedResult;
    }
    
    // First try rule-based detection (cheaper)
    const ruleBasedResult = detectLocationTypeWithRules(geoapifyData);
    if (ruleBasedResult.confidence === 'high') {
      console.log('🤖 AI Location: Using high-confidence rule-based result');
      locationCache.set(cacheKey, ruleBasedResult.type);
      return ruleBasedResult.type;
    }
    
    // For ambiguous cases, use AI
    console.log('🤖 AI Location: Using OpenAI for ambiguous case');
    const aiResult = await callOpenAIForLocation(geoapifyData);
    
    // Cache the AI result
    locationCache.set(cacheKey, aiResult);
    
    return aiResult;
    
  } catch (error) {
    console.error('❌ AI Location detection error:', error);
    // Fallback to basic rule-based detection
    return detectLocationTypeWithRules(geoapifyData).type;
  }
};

/**
 * Create cache key from Geoapify data
 */
const createCacheKey = (data: any): string => {
  return createLocationCacheKey(data);
};

/**
 * Call OpenAI API for location classification with retry logic
 */
const callOpenAIForLocation = async (geoapifyData: any, retryCount = 0): Promise<LocationType> => {
  const prompt = createAIPrompt(geoapifyData);
  console.log('🤖 AI Prompt:', prompt);
  
  try {
    // Check if API key is configured
    if (!OPENAI_CONFIG.apiKey) {
      console.warn('⚠️ OpenAI API key not configured. Using mock implementation.');
      return getMockAIDetection(geoapifyData);
    }
    
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), OPENAI_CONFIG.timeout);
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_CONFIG.apiKey}`,
        'OpenAI-Beta': 'assistants=v1' // Include beta headers if needed
      },
      body: JSON.stringify({
        model: OPENAI_CONFIG.model,
        messages: [
          {
            role: 'system',
            content: 'You are a location classification expert. Respond with ONLY the location type from the provided list. Do not include any explanations or additional text.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: OPENAI_CONFIG.maxTokens,
        temperature: OPENAI_CONFIG.temperature,
        top_p: 0.1
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`OpenAI API error: ${response.status} ${response.statusText} - ${errorData.error?.message || ''}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response format from OpenAI API');
    }
    
    const aiResponse = data.choices[0].message.content.trim().toLowerCase();
    console.log('🤖 OpenAI Response:', aiResponse);
    
    return validateAIClassification(aiResponse);
    
  } catch (error) {
    console.error(`❌ OpenAI API call failed (attempt ${retryCount + 1}/${OPENAI_CONFIG.maxRetries + 1}):`, error);
    
    // Retry logic for network errors or rate limits
    if (retryCount < OPENAI_CONFIG.maxRetries && 
        (error.name === 'AbortError' || error.message.includes('rate limit') || error.message.includes('timeout'))) {
      console.log(`🔄 Retrying OpenAI API call...`);
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, retryCount) * 1000));
      return callOpenAIForLocation(geoapifyData, retryCount + 1);
    }
    
  // Fallback to mock implementation
  console.log('🔄 Falling back to mock implementation');
  return getMockAIDetection(geoapifyData);
  }
};

/**
 * Mock AI detection for development (fallback when OpenAI is not available)
 */
const getMockAIDetection = (data: any): LocationType => {
  const formatted = data.formatted?.toLowerCase() || '';
  const city = data.city?.toLowerCase() || '';
  const category = data.category?.toLowerCase() || '';
  
  // Simple mock logic - replace with actual AI
  if (formatted.includes('beach') || formatted.includes('coast')) {
    return 'beach';
  }
  if (formatted.includes('new york') || formatted.includes('los angeles')) {
    return 'urban';
  }
  if (formatted.includes('suburb') || formatted.includes('neighborhood')) {
    return 'suburban';
  }
  if (formatted.includes('mountain') || formatted.includes('peak') || formatted.includes('alpine')) {
    return 'mountain';
  }
  if (formatted.includes('desert') || formatted.includes('arid') || formatted.includes('dunes')) {
    return 'desert';
  }
  if (formatted.includes('lake') || formatted.includes('reservoir') || formatted.includes('pond')) {
    return 'lake';
  }
  if (formatted.includes('forest') || formatted.includes('woods') || formatted.includes('wilderness')) {
    return 'rural'; // Forest maps to rural
  }
  if (formatted.includes('rural') || formatted.includes('countryside') || formatted.includes('farm')) {
    return 'rural';
  }
  if (category.includes('commercial') || category.includes('business')) {
    return 'urban';
  }
  
  return 'suburban'; // Default
};

/**
 * Create optimized AI prompt for location classification
 */
const createAIPrompt = (data: any): string => {
  const city = data.city || '';
  const state = data.state || '';
  const country = data.country || '';
  const resultType = data.result_type || '';
  const category = data.category || '';
  const formatted = data.formatted || '';
  
  return `Classify this location into exactly one type: beach,urban,suburban,rural,mountain,desert,lake,forest,park,institutional,commercial,industrial,tourist,healthcare,educational,transportation,sports,retail,dining

Location data:
- City: ${city}
- State: ${state}
- Country: ${country}
- Type: ${resultType}
- Category: ${category}
- Address: "${formatted}"

Respond with only the type.`;
};


/**
 * Validate and normalize AI classification
 * Maps extended location types to core LocationType
 */
const validateAIClassification = (aiResponse: string): LocationType => {
  const normalized = aiResponse.trim().toLowerCase();
  
  // Map extended location types to core types
  const typeMapping: Record<string, LocationType> = {
    // Beach types
    'beach': 'beach',
    'coast': 'beach',
    'shore': 'beach',
    'waterfront': 'beach',
    'seaside': 'beach',
    'ocean': 'beach',
    'bay': 'beach',
    'gulf': 'beach',
    'marina': 'beach',
    'harbor': 'beach',
    
    // Urban types
    'urban': 'urban',
    'city': 'urban',
    'downtown': 'urban',
    'metropolitan': 'urban',
    'central': 'urban',
    'commercial': 'urban',
    'business': 'urban',
    'industrial': 'urban',
    'retail': 'urban',
    'dining': 'urban',
    'tourist': 'urban',
    'institutional': 'urban',
    'healthcare': 'urban',
    'educational': 'urban',
    'transportation': 'urban',
    'sports': 'urban',
    
    // Suburban types
    'suburban': 'suburban',
    'suburb': 'suburban',
    'neighborhood': 'suburban',
    'township': 'suburban',
    'borough': 'suburban',
    'village': 'suburban',
    'residential': 'suburban',
    'park': 'suburban',
    
    // Mountain types
    'mountain': 'mountain',
    'peak': 'mountain',
    'alpine': 'mountain',
    'hills': 'mountain',
    'highlands': 'mountain',
    
    // Desert types
    'desert': 'desert',
    'arid': 'desert',
    'dunes': 'desert',
    
    // Lake types
    'lake': 'lake',
    'reservoir': 'lake',
    'pond': 'lake',
    
    // Rural types
    'rural': 'rural',
    'farm': 'rural',
    'countryside': 'rural',
    
    // Forest types (map to rural for now)
    'forest': 'rural',
    'woods': 'rural',
    'wilderness': 'rural'
  };
  
  // Check if the response maps to a core type
  if (typeMapping[normalized]) {
    return typeMapping[normalized];
  }
  
  // Default to suburban for unknown types
  console.log(`🤖 AI Location: Unknown type "${normalized}", defaulting to suburban`);
  return 'suburban';
};

/**
 * Clear cache (useful for testing)
 */
export const clearAICache = (): void => {
  locationCache.clear();
  console.log('🤖 AI Location: Cache cleared');
};
