// City search / autocomplete via the free Open-Meteo geocoding API.
// No API key required. Docs: https://open-meteo.com/en/docs/geocoding-api

import type { City } from "../types";

interface GeoApiResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

const ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";

/**
 * Search cities by (partial) name. Returns up to `count` matches.
 * Throws on network/HTTP errors so the caller can show a message.
 */
export async function searchCities(query: string, count = 6): Promise<City[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const url = `${ENDPOINT}?name=${encodeURIComponent(
    q
  )}&count=${count}&language=en&format=json`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Geocoding failed (${res.status})`);

  const data: { results?: GeoApiResult[] } = await res.json();
  if (!data.results) return [];

  return data.results.map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country ?? "",
    countryCode: r.country_code ?? "",
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  }));
}
