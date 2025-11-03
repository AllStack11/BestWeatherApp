// API configuration file
// In production, use environment variables or secure storage

export const OPENAI_API_KEY = ''; // Set your OpenAI API key here

// Other API configurations
export const GEOAPIFY_API_KEY = 'e777796881494c009fa85ee02e7af5d1';
export const WEATHER_API_KEY = ''; // Add your weather API key if needed

// API endpoints
export const API_ENDPOINTS = {
  openai: 'https://api.openai.com/v1/chat/completions',
  geoapify: 'https://api.geoapify.com/v1/geocode/reverse',
  weather: 'https://api.open-meteo.com/v1/forecast',
};
