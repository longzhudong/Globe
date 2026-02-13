export interface EconomyComposition {
  consumption: number; // Percentage 0-100
  investment: number;
  government: number;
  netExports: number;
}

export interface CountryEconomy {
  isoA3: string;
  name: string;
  gdpTrillion: number; // GDP in Trillions USD (Nominal)
  gdpPppTrillion: number; // GDP PPP in Trillions Int$
  populationMillion: number;
  gdpPerCapita: number;
  composition: EconomyComposition;
}

export type VisualizationMode = 'total' | 'perCapita' | 'ppp';

// Extended GeoJSON feature property type
export interface GeoFeatureProperties {
  ISO_A3: string;
  ADMIN: string;
  economyData?: CountryEconomy;
  // Dynamic properties added during processing
  color?: string;
  altitudeGdp?: number;
  altitudeCapita?: number;
  altitudePpp?: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill: string;
}