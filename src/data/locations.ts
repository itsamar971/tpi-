/**
 * Where VINSPEQ delivers inspection. Offices coordinate; service locations are where
 * inspectors attend vendor works. Edit this list and the map, the list and the counts follow.
 */
export type Region = 'Americas' | 'Europe' | 'Middle East & Africa' | 'Asia' | 'Pacific';

export type MapPlace = {
  city: string;
  country: string;
  region: Region;
  lat: number;
  lng: number;
  office?: boolean;
  from?: 'hyderabad' | 'melbourne'; // which office coordinates it
};

export const PLACES: MapPlace[] = [
  { city: 'Hyderabad', country: 'India', region: 'Asia', lat: 17.44, lng: 78.38, office: true },
  { city: 'Melbourne', country: 'Australia', region: 'Pacific', lat: -37.82, lng: 144.95, office: true },

  { city: 'Houston', country: 'United States', region: 'Americas', lat: 29.76, lng: -95.37, from: 'hyderabad' },
  { city: 'New York', country: 'United States', region: 'Americas', lat: 40.71, lng: -74.01, from: 'hyderabad' },
  { city: 'Calgary', country: 'Canada', region: 'Americas', lat: 51.05, lng: -114.07, from: 'hyderabad' },

  { city: 'London', country: 'United Kingdom', region: 'Europe', lat: 51.51, lng: -0.13, from: 'hyderabad' },
  { city: 'Paris', country: 'France', region: 'Europe', lat: 48.86, lng: 2.35, from: 'hyderabad' },
  { city: 'Copenhagen', country: 'Denmark', region: 'Europe', lat: 55.68, lng: 12.57, from: 'hyderabad' },
  { city: 'Hamburg', country: 'Germany', region: 'Europe', lat: 53.55, lng: 9.99, from: 'hyderabad' },
  { city: 'Milan', country: 'Italy', region: 'Europe', lat: 45.46, lng: 9.19, from: 'hyderabad' },

  { city: 'Dubai', country: 'United Arab Emirates', region: 'Middle East & Africa', lat: 25.2, lng: 55.27, from: 'hyderabad' },
  { city: 'Riyadh', country: 'Saudi Arabia', region: 'Middle East & Africa', lat: 24.71, lng: 46.68, from: 'hyderabad' },
  { city: 'Johannesburg', country: 'South Africa', region: 'Middle East & Africa', lat: -26.2, lng: 28.05, from: 'hyderabad' },

  { city: 'Mumbai', country: 'India', region: 'Asia', lat: 19.08, lng: 72.88, from: 'hyderabad' },
  { city: 'Singapore', country: 'Singapore', region: 'Asia', lat: 1.35, lng: 103.82, from: 'melbourne' },
  { city: 'Shanghai', country: 'China', region: 'Asia', lat: 31.23, lng: 121.47, from: 'hyderabad' },
  { city: 'Busan', country: 'South Korea', region: 'Asia', lat: 35.18, lng: 129.08, from: 'hyderabad' },

  { city: 'Perth', country: 'Australia', region: 'Pacific', lat: -31.95, lng: 115.86, from: 'melbourne' },
  { city: 'Auckland', country: 'New Zealand', region: 'Pacific', lat: -36.85, lng: 174.76, from: 'melbourne' },
];

export const REGIONS: Region[] = ['Americas', 'Europe', 'Middle East & Africa', 'Asia', 'Pacific'];
export const COUNTRY_COUNT = new Set(PLACES.map((p) => p.country)).size;
