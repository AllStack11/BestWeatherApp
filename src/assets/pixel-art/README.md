# Pixel Art Assets Organization

This directory contains all the pixel art assets for the weather app's simplified scene system.

## Simplified Folder Structure

### `/locations/`
Complete location scenes with day and night versions:

#### `/city/`
- `day.png` - City scene during daytime
- `night.png` - City scene during nighttime

#### `/suburban/`
- `day.png` - Suburban scene during daytime
- `night.png` - Suburban scene during nighttime

#### `/beach/`
- `day.png` - Beach scene during daytime
- `night.png` - Beach scene during nighttime

### `/conditions/`
Transparent weather condition overlays with day and night versions:

#### `/sunny/`
- `day.png` - Sunny overlay for daytime
- `night.png` - Clear night overlay

#### `/cloudy/`
- `day.png` - Cloudy overlay for daytime
- `night.png` - Cloudy overlay for nighttime

#### `/rainy/`
- `day.png` - Rainy overlay for daytime
- `night.png` - Rainy overlay for nighttime

#### `/snowy/`
- `day.png` - Snowy overlay for daytime
- `night.png` - Snowy overlay for nighttime

#### `/stormy/`
- `day.png` - Stormy overlay for daytime
- `night.png` - Stormy overlay for nighttime

### `/overlays/`
Animated weather effect overlays:
- `rain.png` - Falling rain animation
- `snow.png` - Falling snow animation
- `lightning.png` - Lightning flash effects

## Asset Specifications

- **Resolution**: 320x480 pixels (or scalable vector)
- **Style**: Low-res pixel art (8-bit or 16-bit style)
- **Format**: PNG with transparency
- **Color Palette**: Consistent across all assets

## Composition System

The scene is composed in this order:
1. **Location Background**: Complete scene based on location and time of day
2. **Condition Overlay**: Transparent weather overlay matching time of day
3. **Weather Effects**: Animated overlays for rain, snow, lightning

## Usage

Assets are dynamically selected by the `PixelArtScene` component based on:
1. Current weather conditions
2. User's location type
3. Time of day (day/night)

The system automatically selects appropriate day/night versions of locations and conditions.
