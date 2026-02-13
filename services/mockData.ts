import { CountryEconomy } from '../types';

// Approximate 2023/2024 GDP Data (IMF/World Bank Estimates)
// Added PPP (Purchasing Power Parity) estimates
export const MOCK_ECONOMIES: CountryEconomy[] = [
  // --- NORTH AMERICA ---
  { isoA3: 'USA', name: 'United States', gdpTrillion: 27.36, gdpPppTrillion: 27.36, populationMillion: 335, gdpPerCapita: 81600, composition: { consumption: 68, investment: 18, government: 17, netExports: -3 } },
  { isoA3: 'CAN', name: 'Canada', gdpTrillion: 2.12, gdpPppTrillion: 2.38, populationMillion: 40, gdpPerCapita: 53300, composition: { consumption: 57, investment: 23, government: 21, netExports: -1 } },
  { isoA3: 'MEX', name: 'Mexico', gdpTrillion: 1.79, gdpPppTrillion: 3.16, populationMillion: 129, gdpPerCapita: 13900, composition: { consumption: 65, investment: 21, government: 12, netExports: -2 } },
  
  // --- CARIBBEAN & CENTRAL AMERICA ---
  { isoA3: 'GTM', name: 'Guatemala', gdpTrillion: 0.10, gdpPppTrillion: 0.18, populationMillion: 18, gdpPerCapita: 5600, composition: { consumption: 85, investment: 15, government: 10, netExports: -10 } },
  { isoA3: 'PAN', name: 'Panama', gdpTrillion: 0.08, gdpPppTrillion: 0.15, populationMillion: 4.5, gdpPerCapita: 18500, composition: { consumption: 60, investment: 30, government: 15, netExports: -5 } },
  { isoA3: 'CUB', name: 'Cuba', gdpTrillion: 0.11, gdpPppTrillion: 0.25, populationMillion: 11, gdpPerCapita: 9500, composition: { consumption: 70, investment: 10, government: 30, netExports: -10 } },
  { isoA3: 'DOM', name: 'Dominican Rep.', gdpTrillion: 0.12, gdpPppTrillion: 0.25, populationMillion: 11, gdpPerCapita: 11000, composition: { consumption: 70, investment: 25, government: 10, netExports: -5 } },

  // --- SOUTH AMERICA ---
  { isoA3: 'BRA', name: 'Brazil', gdpTrillion: 2.17, gdpPppTrillion: 4.10, populationMillion: 216, gdpPerCapita: 10000, composition: { consumption: 63, investment: 18, government: 18, netExports: 1 } },
  { isoA3: 'ARG', name: 'Argentina', gdpTrillion: 0.64, gdpPppTrillion: 1.20, populationMillion: 46, gdpPerCapita: 13700, composition: { consumption: 65, investment: 17, government: 16, netExports: 2 } },
  { isoA3: 'COL', name: 'Colombia', gdpTrillion: 0.36, gdpPppTrillion: 1.01, populationMillion: 52, gdpPerCapita: 6900, composition: { consumption: 70, investment: 19, government: 16, netExports: -5 } },
  { isoA3: 'CHL', name: 'Chile', gdpTrillion: 0.34, gdpPppTrillion: 0.60, populationMillion: 20, gdpPerCapita: 17000, composition: { consumption: 63, investment: 22, government: 15, netExports: 0 } },
  { isoA3: 'PER', name: 'Peru', gdpTrillion: 0.27, gdpPppTrillion: 0.52, populationMillion: 34, gdpPerCapita: 7800, composition: { consumption: 65, investment: 22, government: 12, netExports: 1 } },
  { isoA3: 'VEN', name: 'Venezuela', gdpTrillion: 0.10, gdpPppTrillion: 0.15, populationMillion: 28, gdpPerCapita: 3500, composition: { consumption: 70, investment: 10, government: 20, netExports: 0 } },
  { isoA3: 'ECU', name: 'Ecuador', gdpTrillion: 0.12, gdpPppTrillion: 0.22, populationMillion: 18, gdpPerCapita: 6600, composition: { consumption: 65, investment: 20, government: 15, netExports: 0 } },
  { isoA3: 'URY', name: 'Uruguay', gdpTrillion: 0.08, gdpPppTrillion: 0.10, populationMillion: 3.5, gdpPerCapita: 22000, composition: { consumption: 70, investment: 15, government: 15, netExports: 0 } },

  // --- WESTERN EUROPE ---
  { isoA3: 'DEU', name: 'Germany', gdpTrillion: 4.46, gdpPppTrillion: 5.55, populationMillion: 84, gdpPerCapita: 52800, composition: { consumption: 52, investment: 22, government: 21, netExports: 5 } },
  { isoA3: 'GBR', name: 'United Kingdom', gdpTrillion: 3.33, gdpPppTrillion: 3.87, populationMillion: 67, gdpPerCapita: 49000, composition: { consumption: 62, investment: 18, government: 22, netExports: -2 } },
  { isoA3: 'FRA', name: 'France', gdpTrillion: 3.03, gdpPppTrillion: 3.87, populationMillion: 68, gdpPerCapita: 44400, composition: { consumption: 53, investment: 24, government: 24, netExports: -1 } },
  { isoA3: 'ITA', name: 'Italy', gdpTrillion: 2.25, gdpPppTrillion: 3.19, populationMillion: 59, gdpPerCapita: 38000, composition: { consumption: 60, investment: 19, government: 19, netExports: 2 } },
  { isoA3: 'ESP', name: 'Spain', gdpTrillion: 1.58, gdpPppTrillion: 2.36, populationMillion: 48, gdpPerCapita: 33000, composition: { consumption: 58, investment: 20, government: 20, netExports: 2 } },
  { isoA3: 'NLD', name: 'Netherlands', gdpTrillion: 1.11, gdpPppTrillion: 1.29, populationMillion: 18, gdpPerCapita: 61000, composition: { consumption: 44, investment: 21, government: 24, netExports: 11 } },
  { isoA3: 'CHE', name: 'Switzerland', gdpTrillion: 0.87, gdpPppTrillion: 0.73, populationMillion: 9, gdpPerCapita: 98000, composition: { consumption: 53, investment: 25, government: 11, netExports: 11 } },
  { isoA3: 'BEL', name: 'Belgium', gdpTrillion: 0.63, gdpPppTrillion: 0.76, populationMillion: 11.7, gdpPerCapita: 53000, composition: { consumption: 50, investment: 23, government: 24, netExports: 3 } },
  { isoA3: 'IRL', name: 'Ireland', gdpTrillion: 0.55, gdpPppTrillion: 0.75, populationMillion: 5.2, gdpPerCapita: 104000, composition: { consumption: 30, investment: 40, government: 10, netExports: 20 } },
  { isoA3: 'AUT', name: 'Austria', gdpTrillion: 0.52, gdpPppTrillion: 0.63, populationMillion: 9, gdpPerCapita: 56000, composition: { consumption: 52, investment: 24, government: 20, netExports: 4 } },
  { isoA3: 'PRT', name: 'Portugal', gdpTrillion: 0.28, gdpPppTrillion: 0.46, populationMillion: 10.4, gdpPerCapita: 27000, composition: { consumption: 64, investment: 20, government: 18, netExports: -2 } },

  // --- NORDICS ---
  { isoA3: 'SWE', name: 'Sweden', gdpTrillion: 0.59, gdpPppTrillion: 0.70, populationMillion: 10.5, gdpPerCapita: 56000, composition: { consumption: 45, investment: 25, government: 26, netExports: 4 } },
  { isoA3: 'NOR', name: 'Norway', gdpTrillion: 0.49, gdpPppTrillion: 0.45, populationMillion: 5.5, gdpPerCapita: 89000, composition: { consumption: 40, investment: 25, government: 22, netExports: 13 } },
  { isoA3: 'DNK', name: 'Denmark', gdpTrillion: 0.41, gdpPppTrillion: 0.44, populationMillion: 6, gdpPerCapita: 68000, composition: { consumption: 47, investment: 22, government: 24, netExports: 7 } },
  { isoA3: 'FIN', name: 'Finland', gdpTrillion: 0.30, gdpPppTrillion: 0.33, populationMillion: 5.6, gdpPerCapita: 54000, composition: { consumption: 50, investment: 23, government: 24, netExports: 3 } },

  // --- EASTERN EUROPE ---
  { isoA3: 'RUS', name: 'Russia', gdpTrillion: 1.86, gdpPppTrillion: 5.06, populationMillion: 144, gdpPerCapita: 13000, composition: { consumption: 49, investment: 23, government: 19, netExports: 9 } },
  { isoA3: 'POL', name: 'Poland', gdpTrillion: 0.81, gdpPppTrillion: 1.63, populationMillion: 37, gdpPerCapita: 22000, composition: { consumption: 58, investment: 19, government: 19, netExports: 4 } },
  { isoA3: 'TUR', name: 'Turkey', gdpTrillion: 1.15, gdpPppTrillion: 3.61, populationMillion: 85, gdpPerCapita: 13500, composition: { consumption: 57, investment: 29, government: 13, netExports: -5 } },
  { isoA3: 'ROU', name: 'Romania', gdpTrillion: 0.35, gdpPppTrillion: 0.78, populationMillion: 19, gdpPerCapita: 18500, composition: { consumption: 65, investment: 25, government: 15, netExports: -5 } },
  { isoA3: 'CZE', name: 'Czechia', gdpTrillion: 0.33, gdpPppTrillion: 0.54, populationMillion: 10.8, gdpPerCapita: 30500, composition: { consumption: 48, investment: 27, government: 20, netExports: 5 } },
  { isoA3: 'UKR', name: 'Ukraine', gdpTrillion: 0.17, gdpPppTrillion: 0.47, populationMillion: 37, gdpPerCapita: 4500, composition: { consumption: 65, investment: 15, government: 30, netExports: -10 } },
  { isoA3: 'HUN', name: 'Hungary', gdpTrillion: 0.20, gdpPppTrillion: 0.42, populationMillion: 9.6, gdpPerCapita: 21000, composition: { consumption: 50, investment: 25, government: 20, netExports: 5 } },
  { isoA3: 'GRC', name: 'Greece', gdpTrillion: 0.24, gdpPppTrillion: 0.41, populationMillion: 10.3, gdpPerCapita: 23000, composition: { consumption: 69, investment: 14, government: 20, netExports: -3 } },

  // --- MIDDLE EAST ---
  { isoA3: 'SAU', name: 'Saudi Arabia', gdpTrillion: 1.07, gdpPppTrillion: 2.25, populationMillion: 36, gdpPerCapita: 30000, composition: { consumption: 40, investment: 25, government: 22, netExports: 13 } },
  { isoA3: 'ARE', name: 'UAE', gdpTrillion: 0.51, gdpPppTrillion: 0.89, populationMillion: 9.5, gdpPerCapita: 53000, composition: { consumption: 40, investment: 25, government: 15, netExports: 20 } },
  { isoA3: 'ISR', name: 'Israel', gdpTrillion: 0.52, gdpPppTrillion: 0.53, populationMillion: 9.8, gdpPerCapita: 53000, composition: { consumption: 55, investment: 22, government: 22, netExports: 1 } },
  { isoA3: 'IRN', name: 'Iran', gdpTrillion: 0.40, gdpPppTrillion: 1.70, populationMillion: 89, gdpPerCapita: 4500, composition: { consumption: 50, investment: 35, government: 15, netExports: 0 } },
  { isoA3: 'IRQ', name: 'Iraq', gdpTrillion: 0.26, gdpPppTrillion: 0.50, populationMillion: 45, gdpPerCapita: 5800, composition: { consumption: 50, investment: 20, government: 20, netExports: 10 } },
  { isoA3: 'QAT', name: 'Qatar', gdpTrillion: 0.24, gdpPppTrillion: 0.32, populationMillion: 2.7, gdpPerCapita: 88000, composition: { consumption: 25, investment: 30, government: 20, netExports: 25 } },
  { isoA3: 'KWT', name: 'Kuwait', gdpTrillion: 0.16, gdpPppTrillion: 0.26, populationMillion: 4.3, gdpPerCapita: 37000, composition: { consumption: 40, investment: 20, government: 20, netExports: 20 } },

  // --- ASIA ---
  { isoA3: 'CHN', name: 'China', gdpTrillion: 17.7, gdpPppTrillion: 35.0, populationMillion: 1412, gdpPerCapita: 12540, composition: { consumption: 38, investment: 43, government: 16, netExports: 3 } },
  { isoA3: 'JPN', name: 'Japan', gdpTrillion: 4.23, gdpPppTrillion: 6.50, populationMillion: 124, gdpPerCapita: 34000, composition: { consumption: 55, investment: 25, government: 20, netExports: 0 } },
  { isoA3: 'IND', name: 'India', gdpTrillion: 3.73, gdpPppTrillion: 13.03, populationMillion: 1428, gdpPerCapita: 2600, composition: { consumption: 60, investment: 30, government: 12, netExports: -2 } },
  { isoA3: 'KOR', name: 'South Korea', gdpTrillion: 1.71, gdpPppTrillion: 2.92, populationMillion: 51, gdpPerCapita: 33100, composition: { consumption: 48, investment: 31, government: 17, netExports: 4 } },
  { isoA3: 'IDN', name: 'Indonesia', gdpTrillion: 1.37, gdpPppTrillion: 4.33, populationMillion: 277, gdpPerCapita: 4900, composition: { consumption: 58, investment: 32, government: 9, netExports: 1 } },
  { isoA3: 'THA', name: 'Thailand', gdpTrillion: 0.51, gdpPppTrillion: 1.58, populationMillion: 71, gdpPerCapita: 7200, composition: { consumption: 55, investment: 23, government: 17, netExports: 5 } },
  { isoA3: 'SGP', name: 'Singapore', gdpTrillion: 0.50, gdpPppTrillion: 0.75, populationMillion: 6, gdpPerCapita: 84000, composition: { consumption: 35, investment: 25, government: 10, netExports: 30 } },
  { isoA3: 'VNM', name: 'Vietnam', gdpTrillion: 0.43, gdpPppTrillion: 1.43, populationMillion: 100, gdpPerCapita: 4300, composition: { consumption: 56, investment: 32, government: 10, netExports: 2 } },
  { isoA3: 'MYS', name: 'Malaysia', gdpTrillion: 0.43, gdpPppTrillion: 1.22, populationMillion: 34, gdpPerCapita: 12500, composition: { consumption: 60, investment: 22, government: 12, netExports: 6 } },
  { isoA3: 'PHL', name: 'Philippines', gdpTrillion: 0.44, gdpPppTrillion: 1.28, populationMillion: 117, gdpPerCapita: 3700, composition: { consumption: 75, investment: 22, government: 10, netExports: -7 } },
  { isoA3: 'BGD', name: 'Bangladesh', gdpTrillion: 0.45, gdpPppTrillion: 1.48, populationMillion: 173, gdpPerCapita: 2600, composition: { consumption: 70, investment: 27, government: 8, netExports: -5 } },
  { isoA3: 'PAK', name: 'Pakistan', gdpTrillion: 0.34, gdpPppTrillion: 1.58, populationMillion: 240, gdpPerCapita: 1400, composition: { consumption: 82, investment: 13, government: 11, netExports: -6 } },
  { isoA3: 'KAZ', name: 'Kazakhstan', gdpTrillion: 0.26, gdpPppTrillion: 0.65, populationMillion: 20, gdpPerCapita: 13000, composition: { consumption: 50, investment: 28, government: 10, netExports: 12 } },
  { isoA3: 'UZB', name: 'Uzbekistan', gdpTrillion: 0.09, gdpPppTrillion: 0.37, populationMillion: 36, gdpPerCapita: 2500, composition: { consumption: 55, investment: 30, government: 15, netExports: 0 } },
  
  // --- OCEANIA ---
  { isoA3: 'AUS', name: 'Australia', gdpTrillion: 1.69, gdpPppTrillion: 1.72, populationMillion: 26, gdpPerCapita: 65000, composition: { consumption: 55, investment: 23, government: 18, netExports: 4 } },
  { isoA3: 'NZL', name: 'New Zealand', gdpTrillion: 0.25, gdpPppTrillion: 0.27, populationMillion: 5.2, gdpPerCapita: 48000, composition: { consumption: 58, investment: 24, government: 20, netExports: -2 } },

  // --- AFRICA ---
  { isoA3: 'NGA', name: 'Nigeria', gdpTrillion: 0.39, gdpPppTrillion: 1.37, populationMillion: 223, gdpPerCapita: 1700, composition: { consumption: 72, investment: 25, government: 8, netExports: -5 } },
  { isoA3: 'EGY', name: 'Egypt', gdpTrillion: 0.38, gdpPppTrillion: 1.80, populationMillion: 112, gdpPerCapita: 3400, composition: { consumption: 85, investment: 15, government: 10, netExports: -10 } },
  { isoA3: 'ZAF', name: 'South Africa', gdpTrillion: 0.38, gdpPppTrillion: 0.99, populationMillion: 60, gdpPerCapita: 6100, composition: { consumption: 64, investment: 15, government: 20, netExports: 1 } },
  { isoA3: 'DZA', name: 'Algeria', gdpTrillion: 0.24, gdpPppTrillion: 0.60, populationMillion: 45, gdpPerCapita: 5300, composition: { consumption: 43, investment: 38, government: 15, netExports: 4 } },
  { isoA3: 'ETH', name: 'Ethiopia', gdpTrillion: 0.16, gdpPppTrillion: 0.39, populationMillion: 126, gdpPerCapita: 1200, composition: { consumption: 75, investment: 20, government: 10, netExports: -5 } },
  { isoA3: 'MAR', name: 'Morocco', gdpTrillion: 0.14, gdpPppTrillion: 0.37, populationMillion: 38, gdpPerCapita: 3700, composition: { consumption: 58, investment: 28, government: 19, netExports: -5 } },
  { isoA3: 'KEN', name: 'Kenya', gdpTrillion: 0.11, gdpPppTrillion: 0.34, populationMillion: 55, gdpPerCapita: 2000, composition: { consumption: 78, investment: 18, government: 12, netExports: -8 } },
  { isoA3: 'AGO', name: 'Angola', gdpTrillion: 0.09, gdpPppTrillion: 0.25, populationMillion: 36, gdpPerCapita: 2500, composition: { consumption: 50, investment: 25, government: 15, netExports: 10 } },
  { isoA3: 'GHA', name: 'Ghana', gdpTrillion: 0.08, gdpPppTrillion: 0.23, populationMillion: 34, gdpPerCapita: 2300, composition: { consumption: 70, investment: 15, government: 15, netExports: 0 } },
  { isoA3: 'CIV', name: 'Ivory Coast', gdpTrillion: 0.08, gdpPppTrillion: 0.20, populationMillion: 28, gdpPerCapita: 2700, composition: { consumption: 65, investment: 20, government: 13, netExports: 2 } },
  { isoA3: 'TZA', name: 'Tanzania', gdpTrillion: 0.08, gdpPppTrillion: 0.23, populationMillion: 67, gdpPerCapita: 1200, composition: { consumption: 65, investment: 25, government: 15, netExports: -5 } },
  { isoA3: 'COD', name: 'DR Congo', gdpTrillion: 0.07, gdpPppTrillion: 0.15, populationMillion: 102, gdpPerCapita: 700, composition: { consumption: 80, investment: 15, government: 10, netExports: -5 } },
  { isoA3: 'UGA', name: 'Uganda', gdpTrillion: 0.05, gdpPppTrillion: 0.14, populationMillion: 48, gdpPerCapita: 1000, composition: { consumption: 75, investment: 20, government: 10, netExports: -5 } },
  { isoA3: 'CMR', name: 'Cameroon', gdpTrillion: 0.05, gdpPppTrillion: 0.13, populationMillion: 28, gdpPerCapita: 1700, composition: { consumption: 70, investment: 20, government: 15, netExports: -5 } },
  { isoA3: 'TUN', name: 'Tunisia', gdpTrillion: 0.05, gdpPppTrillion: 0.17, populationMillion: 12, gdpPerCapita: 4000, composition: { consumption: 65, investment: 15, government: 20, netExports: -5 } }
];

export const fetchGeoJsonData = async () => {
  // Using a reliable public source for low-res country boundaries
  const response = await fetch('https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson');
  const data = await response.json();
  
  // Merge economic data into GeoJSON properties
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data.features.forEach((feature: any) => {
    let iso = feature.properties.ISO_A3;

    // Political Adjustment: Taiwan is part of China for this specific dataset matching
    if (iso === 'TWN') {
      iso = 'CHN';
      feature.properties.ADMIN = 'China'; 
    }

    const ecoData = MOCK_ECONOMIES.find(e => e.isoA3 === iso);
    
    if (ecoData) {
      feature.properties.economyData = ecoData;
      
      // --- ALTITUDE CALCULATIONS ---
      
      // 1. Total GDP Altitude (Nominal)
      // Normalize: Max GDP ~27.5T (USA). Max altitude 0.7.
      feature.properties.altitudeGdp = Math.max(0.01, (ecoData.gdpTrillion / 27.5) * 0.7);

      // 2. GDP PPP Altitude
      // Normalize: Max GDP PPP ~35.0T (China). Max altitude 0.7.
      feature.properties.altitudePpp = Math.max(0.01, (ecoData.gdpPppTrillion / 35.0) * 0.7);

      // 3. GDP Per Capita Altitude
      // Normalize: Max ~100k-120k.
      const cappedPerCapita = Math.min(ecoData.gdpPerCapita, 120000);
      feature.properties.altitudeCapita = Math.max(0.01, (cappedPerCapita / 120000) * 0.7);

    } else {
      feature.properties.economyData = null;
      feature.properties.altitudeGdp = 0.005;
      feature.properties.altitudePpp = 0.005;
      feature.properties.altitudeCapita = 0.005;
    }
  });

  return data;
};