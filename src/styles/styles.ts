import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Warm, cozy pixel game color palette
export const colors = {
  // Background colors for different weather conditions
  sunny: '#FFB347', // Warm orange
  cloudy: '#A8DADC', // Soft teal
  rainy: '#6A8EAE', // Muted blue
  snowy: '#E8F4F8', // Soft ice blue
  stormy: '#4A5568', // Dark slate
  night: '#2D3748', // Deep navy
  
  // UI colors - warm and cozy
  pixelDark: '#4A2C2C', // Warm dark brown
  pixelLight: '#F7F3E3', // Warm cream
  pixelAccent: '#E76F51', // Warm coral
  pixelSecondary: '#2A9D8F', // Teal accent
  pixelBorder: '#BC6C25', // Warm brown (softer)
  pixelText: '#2D2D2D', // Dark text
  pixelTextLight: '#F8F4E3', // Light cream text
  pixelShadow: '#3D2C1A', // Warm dark shadow
  pixelHighlight: '#F4A261', // Warm orange highlight
};

// Pixel art inspired styles with warmer theme
export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent', // Make background transparent so scene fills the area
  },
  pixelContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: 'transparent',
  },
  pixelText: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: colors.pixelText,
    textShadowColor: colors.pixelShadow,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  pixelTextLarge: {
    fontFamily: 'monospace',
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.pixelText,
    textShadowColor: colors.pixelShadow,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  pixelTextXLarge: {
    fontFamily: 'monospace',
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.pixelText,
    textShadowColor: colors.pixelShadow,
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
  },
  pixelButton: {
    backgroundColor: colors.pixelAccent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: colors.pixelBorder,
    borderRadius: 4, // Slight rounding for coziness
    margin: 4,
    shadowColor: colors.pixelShadow,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.8,
    shadowRadius: 0,
    elevation: 4,
  },
  pixelButtonText: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.pixelTextLight,
    textShadowColor: colors.pixelShadow,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  iconButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 0,
    margin: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonText: {
    fontFamily: 'monospace',
    fontSize: 18,
    color: colors.pixelTextLight,
    opacity: 0.85,
  },
  pixelCard: {
    backgroundColor: colors.pixelLight,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.pixelBorder,
    borderRadius: 8, // Cozy rounded corners
    marginVertical: 8,
    shadowColor: colors.pixelShadow,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 0,
    elevation: 6,
  },
  pixelPanel: {
    backgroundColor: colors.pixelLight,
    padding: 12,
    borderWidth: 3,
    borderColor: colors.pixelBorder,
    borderRadius: 6,
    marginVertical: 6,
    shadowColor: colors.pixelShadow,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.7,
    shadowRadius: 0,
    elevation: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    borderColor: 'transparent',
    paddingVertical: 10,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderWidth: 0,
    borderColor: 'transparent',
    marginHorizontal: 6,
    backgroundColor: 'transparent',
    borderRadius: 16,
    elevation: 0,
  },
  tabButtonActive: {
    backgroundColor: 'rgba(42,157,143,0.75)',
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: colors.pixelShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  tabButtonActiveForecast: {
    backgroundColor: 'rgba(168,218,220,0.70)', /* subtle "cloudy" teal */
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: colors.pixelShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  tabButtonText: {
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.pixelTextLight,
    textShadowColor: 'transparent',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 0,
  },
  tabButtonBase: {
    position: 'relative',
    overflow: 'visible',
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  tabBlur: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    borderRadius: 16,
  },
  forecastContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  forecastDay: {
    alignItems: 'center',
    backgroundColor: colors.pixelLight,
    padding: 8,
    borderWidth: 2,
    borderColor: colors.pixelBorder,
    borderRadius: 6,
    minWidth: 60,
    shadowColor: colors.pixelShadow,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 0,
    elevation: 4,
  },
  loadingText: {
    fontFamily: 'monospace',
    fontSize: 18,
    color: colors.pixelText,
    textAlign: 'center',
    marginTop: 20,
    textShadowColor: colors.pixelShadow,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  errorText: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: colors.pixelAccent,
    textAlign: 'center',
    marginTop: 20,
    textShadowColor: colors.pixelShadow,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  pixelDivider: {
    height: 2,
    backgroundColor: colors.pixelBorder,
    marginVertical: 8,
    borderRadius: 1,
  },
  pixelBadge: {
    backgroundColor: colors.pixelSecondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.pixelBorder,
  },
  pixelBadgeText: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.pixelTextLight,
    fontWeight: 'bold',
  },
  locationButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: 'transparent',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    margin: 16,
  },
  actionButtonsContainer: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 0,
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  // PixelArtScene styles
  pixelSceneContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  pixelSceneLocationBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pixelSceneConditionOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    height: height / 3,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.7, // Semi-transparent for overlay effect
  },
  pixelSceneOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pixelSceneInfoPanel: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
  },
  pixelScenePlaceholderText: {
    color: 'white',
    fontFamily: 'monospace',
    fontSize: 14,
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  pixelSceneConditionText: {
    color: 'white',
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  pixelSceneOverlayText: {
    color: 'white',
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  pixelSceneInfoTextLarge: {
    color: 'white',
    fontFamily: 'monospace',
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  pixelSceneInfoText: {
    color: 'white',
    fontFamily: 'monospace',
    fontSize: 16,
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
});

// Weather condition backgrounds
export const weatherBackgrounds = {
  sunny: colors.sunny,
  cloudy: colors.cloudy,
  rainy: colors.rainy,
  snowy: colors.snowy,
  stormy: colors.stormy,
  night: colors.night,
  default: colors.sunny,
};

// Helper function to get background color based on weather code
export const getWeatherBackground = (weatherCode: number, isDay: boolean = true) => {
  if (!isDay) return weatherBackgrounds.night;
  
  // WMO weather code mapping to backgrounds
  if (weatherCode === 0) return weatherBackgrounds.sunny; // Clear sky
  if (weatherCode <= 3) return weatherBackgrounds.cloudy; // Mainly clear, partly cloudy, overcast
  if (weatherCode <= 67) return weatherBackgrounds.rainy; // Rain, drizzle
  if (weatherCode <= 77) return weatherBackgrounds.snowy; // Snow
  if (weatherCode <= 99) return weatherBackgrounds.stormy; // Thunderstorm
  
  return weatherBackgrounds.default;
};
