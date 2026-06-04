// Hero photo for a city. Keyless: uses Wikipedia's REST summary API, which
// is CORS-enabled and returns a representative image for most cities.
// Falls back to `null` so the UI can show a gradient banner instead.
// Docs: https://en.wikipedia.org/api/rest_v1/

import type { City } from "../types";

const SUMMARY = "https://en.wikipedia.org/api/rest_v1/page/summary/";

interface WikiSummary {
  originalimage?: { source: string };
  thumbnail?: { source: string };
}

/** Returns an image URL for the city, or null if none could be found. */
export async function getCityPhoto(city: City): Promise<string | null> {
  // Try the most specific title first, then fall back to the bare city name.
  const candidates = [
    `${city.name}, ${city.country}`,
    city.admin1 ? `${city.name}, ${city.admin1}` : "",
    city.name,
  ].filter(Boolean);

  for (const title of candidates) {
    try {
      const res = await fetch(SUMMARY + encodeURIComponent(title), {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const data: WikiSummary = await res.json();
      const url = data.originalimage?.source ?? data.thumbnail?.source;
      if (url) return url;
    } catch {
      // try next candidate
    }
  }
  return null;
}
