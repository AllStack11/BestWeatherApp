import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { getSceneAssets } from '../services/assetManager';
import { LocationType } from '../types/pixelArt';
import { globalStyles } from '../styles/styles';

const { width, height } = Dimensions.get('window');

interface PixelArtSceneProps {
  weatherCode: number;
  locationType: LocationType;
  temperature: number;
  isDay: boolean;
  cityName: string;
}

const PixelArtScene: React.FC<PixelArtSceneProps> = ({
  weatherCode,
  locationType,
  temperature,
  isDay,
  cityName,
}) => {
  const sceneAssets = getSceneAssets(weatherCode, locationType, temperature, isDay);
  const rainAnimation = useRef(new Animated.Value(0)).current;
  const snowAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Rain animation
    if (sceneAssets.condition === 'rainy') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(rainAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(rainAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }

    // Snow animation
    if (sceneAssets.condition === 'snowy') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(snowAnimation, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(snowAnimation, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [sceneAssets.condition]);

  const renderRainOverlay = () => {
    if (sceneAssets.condition !== 'rainy') return null;

    const translateY = rainAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 20],
    });

    return (
      <Animated.View
        style={[
          globalStyles.pixelSceneOverlay,
          {
            backgroundColor: sceneAssets.colors.overlay!,
            transform: [{ translateY }],
          },
        ]}
      >
        <Text style={globalStyles.pixelSceneOverlayText}>🌧️ Rain Effect</Text>
      </Animated.View>
    );
  };

  const renderSnowOverlay = () => {
    if (sceneAssets.condition !== 'snowy') return null;

    const translateY = snowAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 30],
    });

    return (
      <Animated.View
        style={[
          globalStyles.pixelSceneOverlay,
          {
            backgroundColor: sceneAssets.colors.overlay!,
            transform: [{ translateY }],
          },
        ]}
      >
        <Text style={globalStyles.pixelSceneOverlayText}>❄️ Snow Effect</Text>
      </Animated.View>
    );
  };

  const renderLightningOverlay = () => {
    if (sceneAssets.condition !== 'stormy') return null;

    const opacity = rainAnimation.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, 1, 0],
    });

    return (
      <Animated.View
        style={[
          globalStyles.pixelSceneOverlay,
          {
            backgroundColor: sceneAssets.colors.overlay!,
            opacity,
          },
        ]}
      >
        <Text style={globalStyles.pixelSceneOverlayText}>⚡ Lightning Effect</Text>
      </Animated.View>
    );
  };

  return (
    <View style={globalStyles.pixelSceneContainer}>
      {/* Location Background Layer */}
      <View
        style={[
          globalStyles.pixelSceneLocationBackground,
          { backgroundColor: sceneAssets.colors.location },
        ]}
      >
        <Text style={globalStyles.pixelScenePlaceholderText}>
          Location: {sceneAssets.location} ({sceneAssets.timeOfDay})
        </Text>
      </View>

      {/* Weather Condition Overlay Layer - Top Third */}
      <View
        style={[
          globalStyles.pixelSceneConditionOverlay,
          { backgroundColor: sceneAssets.colors.condition },
        ]}
      >
        <Text style={globalStyles.pixelSceneConditionText}>
          {sceneAssets.condition === 'sunny' && '☀️'}
          {sceneAssets.condition === 'cloudy' && '⛅'}
          {sceneAssets.condition === 'rainy' && '🌧️'}
          {sceneAssets.condition === 'snowy' && '❄️'}
          {sceneAssets.condition === 'stormy' && '⛈️'}
          {' '}{sceneAssets.condition}
        </Text>
      </View>

      {/* Weather Effect Overlays */}
      {renderRainOverlay()}
      {renderSnowOverlay()}
      {renderLightningOverlay()}

      {/* Location Info */}
      <View style={globalStyles.pixelSceneInfoPanel}>
        <Text style={globalStyles.pixelSceneInfoTextLarge}>{cityName}</Text>
        <Text style={globalStyles.pixelSceneInfoText}>{temperature}° • {sceneAssets.location}</Text>
        <Text style={globalStyles.pixelSceneInfoText}>
          {sceneAssets.condition} • {sceneAssets.timeOfDay}
        </Text>
      </View>
    </View>
  );
};

export default PixelArtScene;
