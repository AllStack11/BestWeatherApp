// Types for the simplified pixel art asset system

export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';

// Unified location types - matches ExtendedLocationType from locationDetectionService
export type LocationType = 'beach' | 'urban' | 'suburban' | 'mountain' | 'desert' | 'lake' | 'rural';

// Extended location types for enhanced detection (future use)
export type ExtendedLocationType = 
  | 'beach'        // Beaches, waterfronts, coastal areas
  | 'urban'        // Dense urban centers, downtown areas
  | 'suburban'     // Residential neighborhoods, towns
  | 'rural'        // Farmland, countryside, rural areas
  | 'mountain'     // Mountainous regions, hills, highlands
  | 'desert'       // Arid regions, sand dunes, dry areas
  | 'lake'         // Lakes, reservoirs, inland water bodies
  | 'forest'       // Wooded areas, national forests, wilderness
  | 'park'         // Parks, recreational areas, green spaces
  | 'institutional' // Universities, government buildings
  | 'commercial'   // Shopping districts, business areas
  | 'industrial'   // Factories, warehouses, industrial zones
  | 'tourist'      // Hotels, attractions, resorts
  | 'healthcare'   // Hospitals, clinics, medical centers
  | 'educational'  // Schools, universities, campuses
  | 'transportation' // Airports, train stations, highways
  | 'sports'       // Stadiums, arenas, sports facilities
  | 'retail'       // Shopping malls, retail centers
  | 'dining';      // Restaurants, cafes, food districts

export interface PixelArtAssets {
  locations: Record<LocationType, {
    day: string;    // Location background for daytime
    night: string;  // Location background for nighttime
  }>;
  conditions: Record<WeatherCondition, string>; // Single weather condition asset (no day/night)
  overlays: {
    rain: string;
    snow: string;
    lightning: string;
    cloudy: string;
  };
}

export interface PixelArtSceneProps {
  weatherCondition: WeatherCondition;
  locationType: LocationType;
  temperature: number;
  isDay: boolean;
  cityName: string;
}
