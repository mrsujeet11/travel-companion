// Shared types for TravelMate

/** A place returned by the Open-Meteo geocoding API. */
export interface City {
  id: number;
  name: string;
  country: string;
  countryCode: string; // ISO-3166 alpha-2, e.g. "JP"
  admin1?: string; // state / region, helps disambiguate
  latitude: number;
  longitude: number;
  timezone?: string;
}

/** A single day's weather. */
export interface DayWeather {
  date: string; // ISO yyyy-mm-dd
  weatherCode: number; // WMO code
  tempMax: number;
  tempMin: number;
  precipMm: number;
  precipProb: number | null; // % chance, null for historical
}

/** Result of a weather lookup: either a live forecast or a seasonal estimate. */
export interface WeatherResult {
  mode: "forecast" | "seasonal";
  days: DayWeather[];
  avgHigh: number;
  avgLow: number;
  summary: string;
}

/** Emergency contact numbers for a country. */
export interface EmergencyInfo {
  countryCode: string;
  general?: string; // single all-purpose number, if any
  police?: string;
  ambulance?: string;
  fire?: string;
  note?: string;
}

/** Curated, city-specific content for the non-weather tabs. */
export interface CityContent {
  places: string[];
  pack: string[];
  avoid: string[];
  tips: string[];
}

export interface Trip {
  city: City;
  startDate: string; // ISO yyyy-mm-dd
  endDate: string; // ISO yyyy-mm-dd
}
